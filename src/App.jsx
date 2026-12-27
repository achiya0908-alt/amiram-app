import React, { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from './data/words.js';
import { EXAMS } from './data/exams.js';
import { listeningSections } from './data/listening.js';

// Admin code is stored only as a SHA-256 hash (never in plain text).
const ADMIN_HASH = '293d4ceaa26d3090954717b5e4d0bd402cbfc2ce388bae3412875d228016f210';
const LEVELS = { easy: 'קל', medium: 'בינוני', hard: 'קשה' };
const TYPE_HE = { sc: 'השלמת משפטים', rc: 'הבנת הנקרא', restate: 'ניסוח מחדש', listen: 'הרצאה/שיחה + שאלות 🎧', listenCont: 'השלמת קטע שמע 🎧' };

async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
// Phone TTS often cuts off one very long utterance mid-clip, so long texts
// are queued sentence by sentence (each chunk well under ~15 seconds).
function speechChunks(text) {
  const parts = String(text).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [String(text)];
  const chunks = [];
  for (const p of parts) {
    const s = p.trim();
    if (!s) continue;
    if (s.length <= 180) { chunks.push(s); continue; }
    let rest = s;
    while (rest.length > 180) {
      let cut = rest.lastIndexOf(', ', 180);
      if (cut < 80) cut = rest.lastIndexOf(' ', 180);
      if (cut < 80) cut = 180;
      chunks.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks.length ? chunks : [String(text)];
}
function speakText(text, { rate = 1 } = {}) {
  try {
    speechSynthesis.cancel();
    for (const chunk of speechChunks(text)) {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = 'en-US'; u.rate = rate;
      speechSynthesis.speak(u);
    }
  } catch {}
}
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

function scoreExam(level, correct, total = 23) {
  // AMIRAM scale 50-150, exemption from 134. A perfect exam always scores 150,
  // at every level (in the real adaptive test a perfect run escalates to the
  // hardest sections). Difficulty affects partial scores: the same number of
  // correct answers is worth more on a harder exam (flatter curve).
  const exponent = { easy: 1.6, medium: 1.25, hard: 1.0 }[level] || 1.25;
  if (correct >= total) return 150;
  if (correct <= 0) return 50;
  return Math.min(150, Math.max(50, Math.round(50 + 100 * Math.pow(correct / total, exponent))));
}
function levelOf(score) {
  if (score >= 134) return 'פטור מאנגלית 🎓';
  if (score >= 120) return 'מתקדמים ב׳';
  if (score >= 100) return 'מתקדמים א׳';
  if (score >= 85) return 'בסיסי';
  if (score >= 70) return 'טרום־בסיסי ב׳';
  return 'טרום־בסיסי א׳';
}
const TYPE_EN = { sc: 'Sentence Completion', rc: 'Reading Comprehension', restate: 'Restatement', listen: 'Lecture/Conversation + Questions (experimental)', listenCont: 'Listening Text Continuation (experimental)' };
const SECTION_ORDER = ['sc', 'sc', 'rc', 'restate', 'restate', 'sc'];
const INSTRUCTIONS = {
  sc: 'Choose the word or phrase that best completes the sentence.',
  rc: 'Read the text carefully and answer the questions that follow it.',
  restate: 'Choose the sentence that is closest in meaning to the original sentence.',
  listen: 'You will hear a recording that is about 30, 60 or 90 seconds in length, followed by one or two questions about what you heard. For each question, choose the most appropriate answer based on the recording. Please put your headphones on. Click ▶ to start the recording. There is no limit on the number of times you can listen, but the section time includes listening and answering.',
  listenCont: 'You will hear a recording that is about 20 seconds in length. The recording ends with a tone before the last sentence is complete. Choose the word or words which continue the recording most appropriately. Please put your headphones on. Click ▶ to start the recording. There is no limit on the number of times you can listen, but the section time includes listening and answering.',
};
function orderedSections(exam) {
  const pool = [...exam.sections];
  const core = SECTION_ORDER.map(t => { const i = pool.findIndex(x => x.type === t); return i >= 0 ? pool.splice(i, 1)[0] : pool.shift(); }).filter(Boolean);
  if (!exam.listening) return core;
  const variant = Math.max(0, parseInt(String(exam.id).split('-').pop(), 10) - 1) || 0;
  return [...core, ...listeningSections(exam.level, variant)];
}
const isListeningType = t => t === 'listen' || t === 'listenCont';

export default function App() {
  const [splash, setSplash] = useState(true);
  const [screen, setScreenRaw] = useState(() => load('amiram_session', null) ? 'home' : 'gate'); // gate|login|signup|home|words|cards|exams|exam|results|plan|pricing|admin
  const [user, setUser] = useState(() => load('amiram_session', null)); // {email,name,guest,admin,subscribed}
  const [progress, setProgress] = useState({ known: [], mistakes: [], attempts: [], placement: null });
  const [msg, setMsg] = useState('');
  const [showFingerprint, setShowFingerprint] = useState(false);
  const [offerFingerprint, setOfferFingerprint] = useState(false);
  const [tour, setTour] = useState(null); // null | step index
  const [pendingExit, setPendingExit] = useState(null); // {target, viaPop} — leaving a running exam needs confirmation

  // Phone back button: every screen is a real history entry, so Android back
  // (in the TWA/APK and in the browser) returns to the previous in-app screen
  // instead of closing the app. Only back from the root screen exits.
  const screenRef = useRef(screen);
  const userRef = useRef(user);
  const stackRef = useRef([screen]); // mirrors the history entries we pushed
  const allowExamExitRef = useRef(false);
  useEffect(() => { screenRef.current = screen; }, [screen]);
  useEffect(() => { userRef.current = user; }, [user]);

  const setScreen = (next, { replace = false } = {}) => {
    const cur = screenRef.current;
    if (next === cur && !replace) return;
    // Leaving a running exam (back button, logo, any navigation) must not
    // silently throw away the answers — ask first.
    if (cur === 'exam' && next !== 'exam' && window.__examPhase === 'run' && !allowExamExitRef.current) {
      setPendingExit({ target: next, viaPop: false });
      return;
    }
    if (replace) {
      allowExamExitRef.current = false;
      stackRef.current[stackRef.current.length - 1] = next;
      try { history.replaceState({ amiram: next }, ''); } catch {}
      screenRef.current = next; setScreenRaw(next);
      return;
    }
    // Navigating "back" to the previous screen pops the history entry
    // instead of pushing a duplicate, so phone-back stays in sync.
    if (stackRef.current[stackRef.current.length - 2] === next) {
      history.back(); // popstate applies the change (and consumes allowExamExit)
      return;
    }
    allowExamExitRef.current = false;
    stackRef.current.push(next);
    try { history.pushState({ amiram: next }, ''); } catch {}
    screenRef.current = next; setScreenRaw(next);
  };

  useEffect(() => {
    try { history.replaceState({ amiram: screenRef.current }, ''); } catch {}
    const onPop = e => {
      const target = e.state?.amiram;
      if (!target) return;
      const cur = screenRef.current;
      if (cur === 'exam' && target !== 'exam' && window.__examPhase === 'run' && !allowExamExitRef.current) {
        // Restore the exam entry we just popped and ask before leaving.
        try { history.pushState({ amiram: 'exam' }, ''); } catch {}
        setPendingExit({ target, viaPop: true });
        return;
      }
      allowExamExitRef.current = false;
      const i = stackRef.current.lastIndexOf(target);
      stackRef.current = i >= 0 ? stackRef.current.slice(0, i + 1) : [target];
      // Entries from before login/logout no longer match the auth state:
      // keep traversing back (toward exiting) instead of showing a blank screen.
      const authScreen = ['gate', 'login', 'signup'].includes(target);
      if ((userRef.current && authScreen) || (!userRef.current && !authScreen)) {
        history.back();
        return;
      }
      screenRef.current = target; setScreenRaw(target);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => { const t = setTimeout(() => setSplash(false), 3400); return () => clearTimeout(t); }, []);
  // First-entry guided tour (learning features only); shown once, replayable from home.
  useEffect(() => {
    if (!splash && user && screen === 'home' && !offerFingerprint && tour === null && !load('amiram_tour_seen', false)) {
      const t = setTimeout(() => setTour(0), 450);
      return () => clearTimeout(t);
    }
  }, [splash, user, screen, offerFingerprint, tour]);
  const endTour = () => { save('amiram_tour_seen', true); setTour(null); };
  useEffect(() => {
    if (user) {
      setProgress(user.guest ? (JSON.parse(sessionStorage.getItem('amiram_guest_progress') || 'null') || progress) : load('amiram_progress_' + user.email, { known: [], mistakes: [], attempts: [], placement: null }));
    } else if (load('amiram_passkey', null)) {
      setShowFingerprint(true);
    }
    // eslint-disable-next-line
  }, []);

  const persistProgress = p => {
    setProgress(p);
    if (!user) return;
    if (user.guest) sessionStorage.setItem('amiram_guest_progress', JSON.stringify(p));
    else save('amiram_progress_' + user.email, p);
  };
  const loginAs = u => {
    setUser(u); userRef.current = u;
    if (!u.guest) save('amiram_session', u);
    setProgress(u.guest ? { known: [], mistakes: [], attempts: [], placement: null } : load('amiram_progress_' + u.email, { known: [], mistakes: [], attempts: [], placement: null }));
    setScreen('home', { replace: true }); setShowFingerprint(false);
    if (!u.guest && !u.admin && window.PublicKeyCredential && !load('amiram_passkey', null)) setOfferFingerprint(true);
  };
  const logout = () => {
    localStorage.removeItem('amiram_session'); sessionStorage.removeItem('amiram_guest_progress');
    setUser(null); userRef.current = null; setScreen('gate', { replace: true });
    if (load('amiram_passkey', null)) setShowFingerprint(true);
  };
  // Admin entry unlocks everything, exactly like a subscription — no free-tier limits at all.
  const fullAccess = !!(user && (user.admin || user.subscribed));
  const isSample = exam => EXAMS.filter(e => e.level === exam.level)[0]?.id === exam.id;
  // Optional level test: never forced. Anyone can start it from the top button whenever they want.
  const startPlacement = (listening = false) => {
    window.__exam = { ...EXAMS.find(e => e.level === 'medium'), placement: true, title: 'מבחן רמה', listening: !!listening };
    setScreen('exam');
  };

  if (splash) return (
    <div className="splash">
      <div className="script-logo" dir="ltr" aria-label="AMIRAM">{[...'AMIRAM'].map((c, i) => <span key={i} className="script-letter" style={{ animationDelay: (0.25 + i * 0.32) + 's' }}>{c}</span>)}
        <svg className="script-underline" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M6 14 C 70 4, 150 22, 220 10 S 285 8, 294 12" /></svg>
      </div>
      <div className="splash-sub">הכנה למבחן אמיר״ם</div>
    </div>
  );

  return (
    <div className="app">
      <header className="top">
        <div className="logo" dir="ltr" onClick={() => user && setScreen('home')}>AMIRAM</div>
        {user ? <div className="top-actions">{screen !== 'exam' && <button className="btn orange level-btn" onClick={() => startPlacement()} title="מבחן רמה — רשות, לא חובה">🎯 מבחן רמה</button>}<span className="who">{user.admin ? 'מנהל' : user.guest ? 'אורח' : user.name}{fullAccess && !user.admin ? ' • מנוי' : ''}</span><button className="btn ghost" onClick={logout}>יציאה</button></div>
          : <span className="who">הכנה למבחן אמיר״ם</span>}
      </header>
      {msg && <div className="toast" onClick={() => setMsg('')}>{msg}</div>}
      {showFingerprint && !user && <FingerprintModal onClose={() => setShowFingerprint(false)} onDone={loginAs} setMsg={setMsg} />}
      {offerFingerprint && user && <FingerprintSetup user={user} onClose={() => setOfferFingerprint(false)} setMsg={setMsg} />}

      {!user && screen === 'gate' && <Gate go={setScreen} loginAs={loginAs} onFingerprint={() => setShowFingerprint(true)} />}
      {!user && screen === 'login' && <Login go={setScreen} loginAs={loginAs} onFingerprint={() => setShowFingerprint(true)} />}
      {!user && screen === 'signup' && <Signup go={setScreen} loginAs={loginAs} />}

      {user && screen === 'home' && (
        <main className="main">
          <h1>שלום{user.name ? ' ' + user.name : ''} 👋</h1>
          {user.guest && <p className="warn">אתה כאורח — ההתקדמות לא נשמרת ותימחק בסגירת האפליקציה. כדי לשמור, הירשם או התחבר.</p>}
          <div className="level-banner" data-tour="level">
            <div>
              <b>🎯 מבחן רמה</b>
              <span>{progress.placement ? `הציון שלך: ${progress.placement.score} • אפשר לעשות שוב מתי שרוצים` : 'רשות בלבד — לא חובה. עשה אותו מתי שתרצה כדי לקבל תוכנית לימוד אישית.'}</span>
            </div>
            <div className="level-banner-actions">
              <button className="btn orange" onClick={() => startPlacement()}>{progress.placement ? 'עשה שוב' : 'התחל'}</button>
              {progress.placement && <button className="btn ghost" onClick={() => setScreen('plan')}>🗺️ תוכנית לימוד</button>}
            </div>
          </div>
          <div className="stats" data-tour="stats">
            <div><b>{progress.known.length}/{WORDS.length}</b><span>מילים ידועות</span></div>
            <div><b>{progress.attempts.length}</b><span>מבחנים</span></div>
            <div><b>{progress.placement ? progress.placement.score : '—'}</b><span>ציון רמה</span></div>
          </div>
          <div className="grid">
            <button className="card-btn" data-tour="words" onClick={() => setScreen('words')}>📚<span>תרגול מילים</span></button>
            <button className="card-btn" data-tour="cards" onClick={() => setScreen('cards')}>🃏<span>כרטיסיות</span></button>
            <button className="card-btn" data-tour="exams" onClick={() => setScreen('exams')}>📝<span>מבחנים</span></button>
            <button className="card-btn" data-tour="plan" onClick={() => setScreen('plan')}>🗺️<span>תוכנית לימוד</span></button>
          </div>
          <button className="btn ghost big" onClick={() => setTour(0)}>🧭 צפה שוב בסיור הלימוד</button>
          {!fullAccess && <button className="btn orange big" onClick={() => setScreen('pricing')}>⭐ פתח את כל המבחנים במנוי</button>}
          {user.admin && <p className="ok center">👑 כניסת מנהל — כל הפיצ׳רים וכל המבחנים פתוחים חופשי</p>}
          {user.admin && <button className="btn ghost big" onClick={() => setScreen('admin')}>🛠️ פאנל מנהל</button>}
        </main>
      )}
      {user && screen === 'words' && <Words progress={progress} persist={persistProgress} back={() => setScreen('home')} />}
      {user && screen === 'cards' && <Cards progress={progress} persist={persistProgress} back={() => setScreen('home')} />}
      {user && screen === 'exams' && <ExamList fullAccess={fullAccess} isAdmin={!!user.admin} isSample={isSample} progress={progress} go={setScreen} start={(e, listening) => { window.__exam = { ...e, listening: !!listening }; setScreen('exam'); }} startPlacement={startPlacement} />}
      {user && screen === 'exam' && <ExamRun exam={window.__exam} progress={progress} persist={persistProgress} go={setScreen} />}
      {user && screen === 'plan' && <Plan progress={progress} go={setScreen} back={() => setScreen('home')} startPlacement={startPlacement} />}
      {user && screen === 'pricing' && <Pricing user={user} back={() => setScreen('home')} setMsg={setMsg} />}
      {user && screen === 'admin' && user.admin && <Admin back={() => setScreen('home')} setMsg={setMsg} />}
      {tour !== null && user && screen === 'home' && <GuidedTour step={tour} setStep={setTour} end={endTour} />}
      {pendingExit && (
        <div className="modal"><div className="modal-box">
          <h2>לצאת מהמבחן?</h2>
          <p>המבחן עדיין פעיל — היציאה תמחק את התשובות שענית עד עכשיו.</p>
          <button className="btn primary big" onClick={() => setPendingExit(null)}>להישאר במבחן</button>
          <button className="btn ghost big" onClick={() => {
            const { target, viaPop } = pendingExit;
            setPendingExit(null);
            allowExamExitRef.current = true;
            if (viaPop) history.back();
            else setScreen(target);
          }}>כן, לצאת מהמבחן</button>
        </div></div>
      )}
    </div>
  );
}

// Guided first-entry tour: a friendly character explains only the learning
// parts of the app (words, flashcards, mistakes, exams, level test, study
// plan, scores) — never signup/subscription/settings.
const TOUR_STEPS = [
  { target: null, title: 'שלום! אני המדריך שלך 🦉', text: 'בוא נעשה סיבוב קצר על כלי הלימוד באפליקציה, כדי שתדע בדיוק איך להתקדם לציון 134.' },
  { target: 'level', title: '🎯 מבחן רמה', text: 'מבחן קצר בתבנית מאל״ו שבודק את הרמה שלך. הוא רשות בלבד — עשה אותו מתי שתרצה, והוא בונה לך תוכנית לימוד אישית.' },
  { target: 'words', title: '📚 תרגול מילים', text: 'מילה באנגלית וארבעה פירושים בעברית. בחר את הפירוש הנכון, שמע את ההגייה וראה דוגמה במשפט.' },
  { target: 'words', title: '🔁 חזרה על טעויות', text: 'כל מילה שטעית בה נשמרת, ובתרגול המילים יש לשונית ״טעויות״ לחזרה ממוקדת עד שהיא נכנסת לראש.' },
  { target: 'cards', title: '🃏 כרטיסיות', text: 'רואה מילה, מנסה להיזכר בפירוש ולוחץ להפיכה. סמן ״ידעתי״ או ״עוד לא יודע״ והאפליקציה עוקבת אחרי ההתקדמות.' },
  { target: 'exams', title: '📝 מבחנים', text: 'מבחנים מלאים בתבנית מאל״ו: 6 פרקים, 23 שאלות, 39 דקות, ברמות קל, בינוני וקשה. אפשר לבחור מבחן עם פרקי שמיעה כמו בפיילוט, או בלי — עם הסברים בעברית לכל תשובה.' },
  { target: 'stats', title: '🏆 ציונים והתקדמות', text: 'כאן רואים כמה מילים כבר ידועות, כמה מבחנים עשית ומה ציון הרמה שלך. הציון הוא בין 50 ל־150, ופטור מאנגלית מקבלים מ־134.' },
  { target: 'plan', title: '🗺️ תוכנית לימוד', text: 'אחרי מבחן הרמה, התוכנית מסדרת לך מה לחזק קודם — מילים, סוגי שאלות ומבחנים — לפי החולשות שלך. בהצלחה! 🎓' },
];

function TourCharacter() {
  return (
    <svg className="tour-character" viewBox="0 0 120 120" role="img" aria-label="המדריך">
      <ellipse cx="60" cy="70" rx="38" ry="42" fill="#1e7a4f" />
      <ellipse cx="60" cy="82" rx="24" ry="28" fill="#fff3df" />
      <circle cx="45" cy="58" r="13" fill="#fff" /><circle cx="75" cy="58" r="13" fill="#fff" />
      <circle cx="46" cy="59" r="6" fill="#263238" /><circle cx="74" cy="59" r="6" fill="#263238" />
      <circle cx="48" cy="57" r="2" fill="#fff" /><circle cx="76" cy="57" r="2" fill="#fff" />
      <path d="M52 72 L68 72 L60 82 Z" fill="#f28020" />
      <path d="M22 78 Q6 92 18 104 Q30 96 30 84 Z" fill="#f28020" />
      <path d="M98 78 Q114 92 102 104 Q90 96 90 84 Z" fill="#f28020" />
      <path d="M60 8 L104 26 L60 44 L16 26 Z" fill="#263238" />
      <path d="M38 34 L38 50 Q60 60 82 50 L82 34 L60 44 Z" fill="#37474f" />
      <path d="M104 26 L104 48" stroke="#f28020" strokeWidth="4" strokeLinecap="round" />
      <circle cx="104" cy="52" r="5" fill="#f28020" />
    </svg>
  );
}

function GuidedTour({ step, setStep, end }) {
  const [rect, setRect] = useState(null);
  const current = TOUR_STEPS[step];
  const last = step === TOUR_STEPS.length - 1;

  useEffect(() => {
    if (!current.target) { setRect(null); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const el = document.querySelector(`[data-tour="${current.target}"]`);
    if (!el) { setRect(null); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const update = () => { const r = el.getBoundingClientRect(); setRect({ top: r.top, left: r.left, width: r.width, height: r.height }); };
    const t = setTimeout(update, 350);
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => { clearTimeout(t); window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true); };
  }, [step, current.target]);

  return (
    <div className="tour-overlay" role="dialog" aria-modal="true" aria-label="סיור מודרך">
      {rect && <div className="tour-spotlight" style={{ top: rect.top - 6, left: rect.left - 6, width: rect.width + 12, height: rect.height + 12 }} />}
      <div className="tour-box">
        <TourCharacter />
        <div className="tour-bubble">
          <b>{current.title}</b>
          <p>{current.text}</p>
          <div className="tour-dots">{TOUR_STEPS.map((_, i) => <i key={i} className={i === step ? 'on' : ''} />)}</div>
          <div className="tour-actions">
            <button className="btn ghost" onClick={end}>דלג</button>
            {step > 0 && <button className="btn ghost" onClick={() => setStep(step - 1)}>הקודם</button>}
            <button className="btn primary" onClick={() => last ? end() : setStep(step + 1)}>{last ? 'מתחילים ללמוד 🎓' : 'הבא ←'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gate({ go, loginAs, onFingerprint }) {
  const timer = useRef(null); const [pin, setPin] = useState(null); const [hold, setHold] = useState(0);
  const startHold = () => {
    const t0 = Date.now();
    timer.current = setInterval(() => { const p = Math.min(100, (Date.now() - t0) / 30); setHold(p); if (p >= 100) { clearInterval(timer.current); setPin(''); } }, 50);
  };
  const endHold = () => { clearInterval(timer.current); setHold(0); };
  const tryPin = async v => {
    if ((await sha256(v)) === ADMIN_HASH) loginAs({ email: 'admin', name: 'מנהל', admin: true, subscribed: true });
    else { setPin(null); alert('קוד שגוי'); }
  };
  return (
    <main className="main gate">
      <div className="gate-logo" dir="ltr">AMIRAM</div>
      <p className="gate-sub">הכנה למבחן אמיר״ם — מילים, מבחנים בתבנית מאל״ו ותוכנית לימוד אישית</p>
      <button className="btn primary big hold" onPointerDown={startHold} onPointerUp={endHold} onPointerLeave={endHold}
        onClick={() => { if (hold < 100) go('login'); }}>
        התחברות{hold > 0 && <span className="hold-bar" style={{ width: hold + '%' }} />}
      </button>
      <button className="btn orange big" onClick={() => go('signup')}>הרשמה</button>
      <button className="btn ghost big" onClick={() => loginAs({ email: 'guest', name: '', guest: true })}>כניסה כאורח</button>
      <p className="small">אורח: ההתקדמות לא נשמרת ונמחקת בסגירת האפליקציה.</p>
      {load('amiram_passkey', null) && <button className="btn ghost big" onClick={onFingerprint}>👆 התחברות מהירה בטביעת אצבע</button>}
      {pin !== null && (
        <div className="modal"><div className="modal-box">
          <button className="x" onClick={() => setPin(null)}>✕</button>
          <h2>כניסת מנהל</h2>
          <div className="pin-dots">{'•'.repeat(pin.length) || 'הזן קוד'}</div>
          <div className="pin-pad">
            {[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((d, i) => (
              <button key={i} disabled={d === ''} onClick={() => {
                if (d === '⌫') setPin(pin.slice(0, -1));
                else { const v = pin + d; setPin(v); if (v.length >= 8) tryPin(v); }
              }}>{d}</button>
            ))}
          </div>
          <button className="btn primary" onClick={() => tryPin(pin)}>כניסה</button>
        </div></div>
      )}
    </main>
  );
}

function PasswordField({ label, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <label>{label}
      <span className="pw-wrap">
        <input type={show ? 'text' : 'password'} required value={value} onChange={onChange} dir="ltr" autoComplete={autoComplete} />
        <button type="button" className="eye" aria-label={show ? 'הסתר סיסמה' : 'הצג סיסמה'} title={show ? 'הסתר סיסמה' : 'הצג סיסמה'}
          onClick={() => setShow(!show)}>{show ? '🙈' : '👁️'}</button>
      </span>
    </label>
  );
}

function Login({ go, loginAs, onFingerprint }) {
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    const users = load('amiram_users', []);
    const u = users.find(x => x.email === email.trim().toLowerCase());
    if (!u || u.pw !== await sha256(pw)) return setErr('מייל או סיסמה שגויים');
    loginAs({ email: u.email, name: u.name, subscribed: !!u.subscribed });
  };
  return (
    <main className="main"><button type="button" className="btn ghost" onClick={() => go('gate')}>→ חזרה למסך הראשי</button><h1>התחברות</h1>
      <form onSubmit={submit} className="form">
        <label>מייל<input type="email" required value={email} onChange={e => setEmail(e.target.value)} dir="ltr" /></label>
        <PasswordField label="סיסמה" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" />
        {err && <p className="err">{err}</p>}
        <button className="btn primary big">התחבר</button>
      </form>
      <button className="btn ghost big" onClick={onFingerprint}>👆 התחברות מהירה בטביעת אצבע</button>
      <p className="small">אין חשבון? <a href="#" onClick={e => { e.preventDefault(); go('signup'); }}>הירשם</a> • <a href="#" onClick={e => { e.preventDefault(); go('gate'); }}>חזרה</a></p>
    </main>
  );
}

function Signup({ go, loginAs }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', pw: '', pw2: '' }); const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    const users = load('amiram_users', []);
    if (users.some(x => x.email === email)) return setErr('המייל כבר רשום — התחבר');
    if (f.pw.length < 6) return setErr('סיסמה קצרה מדי (לפחות 6 תווים)');
    if (f.pw !== f.pw2) return setErr('הסיסמאות אינן תואמות — הקלד שוב את אותה סיסמה בשני השדות');
    const u = { name: f.name.trim(), email, phone: f.phone.trim(), pw: await sha256(f.pw), subscribed: false, created: Date.now() };
    save('amiram_users', [...users, u]);
    loginAs({ email, name: u.name, subscribed: false });
  };
  const set = k => e => setF({ ...f, [k]: e.target.value });
  return (
    <main className="main"><button type="button" className="btn ghost" onClick={() => go('gate')}>→ חזרה למסך הראשי</button><h1>הרשמה</h1>
      <form onSubmit={submit} className="form">
        <label>שם<input required value={f.name} onChange={set('name')} /></label>
        <label>מייל<input type="email" required value={f.email} onChange={set('email')} dir="ltr" /></label>
        <label>טלפון נייד<input type="tel" value={f.phone} onChange={set('phone')} dir="ltr" placeholder="05x-xxxxxxx" /></label>
        <PasswordField label="סיסמה" value={f.pw} onChange={set('pw')} autoComplete="new-password" />
        <PasswordField label="אימות סיסמה" value={f.pw2} onChange={set('pw2')} autoComplete="new-password" />
        {f.pw2 && f.pw !== f.pw2 && <p className="err">הסיסמאות אינן תואמות</p>}
        {f.pw2 && f.pw === f.pw2 && <p className="ok">הסיסמאות תואמות ✓</p>}
        {err && <p className="err">{err}</p>}
        <button className="btn primary big">הירשם והתחל</button>
      </form>
      <p className="small">שליחת קוד אימות במייל תחובר בהמשך עם ספק מייל; כרגע החשבון נוצר מיד במכשיר זה.</p>
      <p className="small">כבר רשום? <a href="#" onClick={e => { e.preventDefault(); go('login'); }}>התחבר</a></p>
    </main>
  );
}

async function passkeyRegister(user) {
  const cred = await navigator.credentials.create({ publicKey: {
    challenge: crypto.getRandomValues(new Uint8Array(32)),
    rp: { name: 'AMIRAM', id: location.hostname },
    user: { id: new TextEncoder().encode(user.email), name: user.email, displayName: user.name || user.email },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' },
    timeout: 60000,
  }});
  save('amiram_passkey', { id: b64u(cred.rawId), email: user.email, name: user.name, subscribed: !!user.subscribed });
}
function FingerprintSetup({ user, onClose, setMsg }) {
  return (
    <div className="modal"><div className="modal-box">
      <button className="x" onClick={onClose}>✕</button>
      <div className="fp-icon">👆</div><h2>הפעל התחברות בטביעת אצבע</h2>
      <p>שים אצבע על הקורא פעם אחת, ומהפעם הבאה ההתחברות תהיה מהירה בטביעת אצבע.</p>
      <button className="btn primary big" onClick={async () => {
        try { await passkeyRegister(user); setMsg('טביעת האצבע הופעלה ✅'); onClose(); }
        catch (e) { setMsg('לא הופעל: ' + (e.name || e.message)); onClose(); }
      }}>הפעל טביעת אצבע</button>
      <button className="btn ghost big" onClick={onClose}>לא עכשיו</button>
    </div></div>
  );
}
function FingerprintModal({ onClose, onDone, setMsg }) {
  const [err, setErr] = useState('');
  const attempt = async () => {
    const pk = load('amiram_passkey', null);
    if (!pk) return setErr('טביעת אצבע עוד לא הופעלה במכשיר זה. התחבר פעם אחת עם מייל וסיסמה והפעל אותה.');
    try {
      await navigator.credentials.get({ publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)),
        allowCredentials: [{ type: 'public-key', id: fromB64u(pk.id) }],
        userVerification: 'required', timeout: 60000, rpId: location.hostname,
      }});
      const users = load('amiram_users', []);
      const u = users.find(x => x.email === pk.email);
      onDone({ email: pk.email, name: pk.name, subscribed: u ? !!u.subscribed : !!pk.subscribed });
    } catch (e) { setErr('טביעת האצבע לא אושרה (' + (e.name || 'שגיאה') + '). נסה שוב או התחבר עם סיסמה.'); }
  };
  useEffect(() => { attempt(); /* eslint-disable-next-line */ }, []);
  return (
    <div className="modal"><div className="modal-box">
      <button className="x" onClick={onClose}>✕</button>
      <div className="fp-icon">👆</div><h2>התחברות מהירה</h2>
      <p>שים אצבע על קורא טביעת האצבע</p>
      {err && <p className="err">{err}</p>}
      <button className="btn primary big" onClick={attempt}>נסה שוב</button>
      <button className="btn ghost big" onClick={onClose}>התחברות רגילה עם סיסמה</button>
    </div></div>
  );
}

function Words({ progress, persist, back }) {
  const [mode, setMode] = useState('mixed'); const [idx, setIdx] = useState(0); const [picked, setPicked] = useState(null); const [seed, setSeed] = useState(0);
  const pool = useMemo(() => {
    let p = WORDS;
    if (mode === 'mistakes') p = WORDS.filter(w => progress.mistakes.includes(w.en));
    if (mode === 'new') p = WORDS.filter(w => !progress.known.includes(w.en));
    return shuffle(p.length ? p : WORDS);
    // eslint-disable-next-line
  }, [mode, seed]);
  const w = pool[idx % pool.length];
  const options = useMemo(() => shuffle([w, ...shuffle(WORDS.filter(x => x.en !== w.en)).slice(0, 3)]), [w]);
  const pick = o => {
    if (picked) return; setPicked(o.en);
    const known = new Set(progress.known), mistakes = new Set(progress.mistakes);
    if (o.en === w.en) { known.add(w.en); mistakes.delete(w.en); } else { mistakes.add(w.en); known.delete(w.en); }
    persist({ ...progress, known: [...known], mistakes: [...mistakes] });
  };
  return (
    <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>תרגול מילים</h1>
      <div className="tabs">{[['mixed', 'מעורב'], ['mistakes', `טעויות (${progress.mistakes.length})`], ['new', 'מילים חדשות']].map(([m, t]) =>
        <button key={m} className={mode === m ? 'tab on' : 'tab'} onClick={() => { setMode(m); setIdx(0); setPicked(null); setSeed(seed + 1); }}>{t}</button>)}</div>
      <div className="word-card">
        <div className="word-en" dir="ltr">{w.en} <button className="speak" onClick={() => { const u = new SpeechSynthesisUtterance(w.en); u.lang = 'en-US'; speechSynthesis.speak(u); }}>🔊</button></div>
        <div className="options">
          {options.map(o => <button key={o.en} disabled={!!picked}
            className={'opt' + (picked ? (o.en === w.en ? ' right' : picked === o.en ? ' wrong' : '') : '')}
            onClick={() => pick(o)}>{o.he}</button>)}
        </div>
        {picked && <><p className="example" dir="ltr">{w.ex}</p>
          <button className="btn primary big" onClick={() => { setPicked(null); setIdx(idx + 1); }}>המילה הבאה ←</button></>}
      </div>
      <p className="small">ידועות: {progress.known.length}/{WORDS.length} • לטיפול: {progress.mistakes.length}</p>
    </main>
  );
}

function Cards({ progress, persist, back }) {
  const [idx, setIdx] = useState(0); const [flip, setFlip] = useState(false);
  const pool = useMemo(() => shuffle(WORDS), []);
  const w = pool[idx % pool.length];
  const mark = known => {
    const k = new Set(progress.known), m = new Set(progress.mistakes);
    if (known) { k.add(w.en); m.delete(w.en); } else { m.add(w.en); }
    persist({ ...progress, known: [...k], mistakes: [...m] });
    setFlip(false); setIdx(idx + 1);
  };
  return (
    <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>כרטיסיות</h1>
      <div className="flash" onClick={() => setFlip(!flip)}>
        {!flip ? <div className="word-en" dir="ltr">{w.en}</div> : <><div className="flash-he">{w.he}</div><p className="example" dir="ltr">{w.ex}</p></>}
        <span className="small">לחץ להפיכה</span>
      </div>
      <div className="row"><button className="btn orange big" onClick={() => mark(false)}>עוד לא יודע</button>
      <button className="btn primary big" onClick={() => mark(true)}>ידעתי ✓</button></div>
    </main>
  );
}

function ExamList({ fullAccess, isAdmin, isSample, progress, go, start, startPlacement }) {
  const [listening, setListening] = useState(() => load('amiram_listening_choice', false));
  const choose = v => { setListening(v); save('amiram_listening_choice', v); };
  // Subscribers see the first 6 exams of each level; "עוד מבחנים" reveals 6 more.
  const [shown, setShown] = useState({ easy: 6, medium: 6, hard: 6 });
  return (
    <main className="main"><button className="btn ghost" onClick={() => go('home')}>→ חזרה</button><h1>מבחנים בתבנית מאל״ו</h1>
      <p className="small">{listening ? '8 פרקים • 23 שאלות ליבה + 9 שאלות שמיעה • 50 דקות' : '6 פרקים • 23 שאלות • 39 דקות'} • ציון 50–150 (מושפע מרמת הקושי, פטור מ־134). {isAdmin ? `מנהל: כל ${EXAMS.length} המבחנים פתוחים חופשי 👑` : fullAccess ? `מנוי: כל ${EXAMS.length} המבחנים פתוחים — לחץ ״עוד מבחנים״ בכל רמה.` : 'חינם: מבחן רמה + מבחן דוגמה בכל רמה (3 מבחנים). במנוי נפתחים כל המבחנים.'}</p>
      <div className="listen-choice" role="group" aria-label="בחירת שמיעה">
        <button type="button" className={'listen-opt' + (!listening ? ' on' : '')} aria-pressed={!listening} onClick={() => choose(false)}>
          <b>🔇 בלי שמיעה</b><span>המבחן הרגיל: 6 פרקים, 39 דקות</span>
        </button>
        <button type="button" className={'listen-opt' + (listening ? ' on' : '')} aria-pressed={listening} onClick={() => choose(true)}>
          <b>🎧 עם שמיעה</b><span>כמו בפיילוט: + הרצאה/שיחה (7 דק׳) והשלמת קטע שמע (4 דק׳)</span>
        </button>
      </div>
      {listening && <p className="small">🎧 שים אוזניות. פרקי השמיעה הם פרקי פיילוט כמו במאל״ו: תשובות נכונות יכולות להוסיף עד 2 נקודות לציון, ותשובה שגויה לא מורידה. אפשר להאזין לכל קטע כמה פעמים שרוצים, אבל זמן ההאזנה נכלל בזמן הפרק.</p>}
      <div className="exam-card highlight"><b>🎯 מבחן רמה</b><span>{progress.placement ? `הציון שלך: ${progress.placement.score} • אפשר לעשות שוב` : 'רשות בלבד — בדיקת רמה + תוכנית לימוד אישית'}</span>
        <button className="btn orange" onClick={() => startPlacement(listening)}>{progress.placement ? 'עשה שוב' : 'התחל'}</button>
        {progress.placement && <button className="btn ghost" onClick={() => go('plan')}>🗺️ תוכנית לימוד</button>}</div>
      {['easy', 'medium', 'hard'].map(level => {
        const all = EXAMS.filter(e => e.level === level);
        // Free users see only the one sample exam of each level (3 in total);
        // subscribers/admin reveal the rest gradually with "עוד מבחנים".
        const visible = fullAccess ? all.slice(0, shown[level]) : all.filter(isSample);
        const hiddenCount = all.length - visible.length;
        return (
        <section key={level}><h2>רמה {LEVELS[level]} <span className="small">({all.length} מבחנים)</span></h2>
          {visible.map(e => {
            const att = progress.attempts.filter(a => a.examId === e.id);
            return <div key={e.id} className="exam-card">
              <b>{e.title}</b>
              <span>{att.length ? `ניסיונות: ${att.length} • אחרון: ${att[att.length - 1].score} • שיא: ${Math.max(...att.map(a => a.score))}` : isSample(e) ? 'מבחן דוגמה חינם' : 'פתוח לך ✓'}</span>
              <button className="btn primary" onClick={() => start(e, listening)}>התחל מבחן{listening ? ' 🎧' : ''}</button>
            </div>;
          })}
          {fullAccess && hiddenCount > 0 && (
            <button className="btn ghost big more-exams" onClick={() => setShown(s => ({ ...s, [level]: s[level] + 6 }))}>
              ⬇ עוד מבחנים ברמה {LEVELS[level]} (נשארו {hiddenCount})
            </button>
          )}
          {fullAccess && hiddenCount === 0 && all.length > 6 && (
            <button className="btn ghost big more-exams" onClick={() => setShown(s => ({ ...s, [level]: 6 }))}>
              ⬆ הצג פחות
            </button>
          )}
          {!fullAccess && hiddenCount > 0 && (
            <div className="exam-card locked-teaser">
              <b>🔒 עוד {hiddenCount} מבחנים ברמה {LEVELS[level]}</b>
              <span>פתוחים למנויים</span>
              <button className="btn orange" onClick={() => go('pricing')}>פתח במנוי ⭐</button>
            </div>
          )}
        </section>
        );
      })}
    </main>
  );
}

function ExamRun({ exam, progress, persist, go }) {
  const sections = useMemo(() => orderedSections(exam), [exam]);
  const [phase, setPhase] = useState('intro'); // intro | run | done
  const [sec, setSec] = useState(0);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [left, setLeft] = useState(sections[0].minutes * 60);
  const [done, setDone] = useState(null);
  const [showIns, setShowIns] = useState(false);
  const [hideClock, setHideClock] = useState(false);
  const [hideQs, setHideQs] = useState(false);
  const [big, setBig] = useState(false);
  const [night, setNight] = useState(false);
  const [confirmNext, setConfirmNext] = useState(false);
  const stateRef = useRef({});
  stateRef.current = { sec, answers, phase };
  // Lets the app shell warn before the phone back button leaves a running exam.
  useEffect(() => {
    window.__examPhase = phase;
    return () => { window.__examPhase = null; };
  }, [phase]);
  const section = sections[sec];
  const q = section.questions[qi];
  const key = sec + '-' + qi;
  const answeredInSection = section.questions.filter((_, i) => answers[sec + '-' + i] !== undefined).length;
  const allAnswered = answeredInSection === section.questions.length;

  const finish = (finalAnswers) => {
    let correct = 0, listeningCorrect = 0, listeningTotal = 0; const byType = {};
    sections.forEach((s, si) => s.questions.forEach((qq, i) => {
      byType[s.type] = byType[s.type] || { ok: 0, total: 0 }; byType[s.type].total++;
      const ok = finalAnswers[si + '-' + i] === qq.answer;
      if (ok) byType[s.type].ok++;
      if (isListeningType(s.type)) { listeningTotal++; if (ok) listeningCorrect++; }
      else if (ok) correct++;
    }));
    // NITE experimental sections: correct answers can raise the score by
    // one or two points; an incorrect answer does not lower it.
    const listeningBonus = listeningTotal ? Math.round(2 * listeningCorrect / listeningTotal) : 0;
    const score = Math.min(150, scoreExam(exam.level, correct) + listeningBonus);
    const attempt = { examId: exam.id, level: exam.level, correct, score, byType, at: Date.now(),
      listening: !!exam.listening, listeningCorrect, listeningTotal, listeningBonus };
    const p = { ...progress, attempts: [...progress.attempts, attempt] };
    if (exam.placement) p.placement = attempt;
    persist(p); setDone(attempt); setPhase('done');
  };
  const advance = () => {
    try { speechSynthesis.cancel(); } catch {}
    setConfirmNext(false); setShowIns(false); setHideQs(false);
    if (sec < sections.length - 1) { setSec(sec + 1); setQi(0); setLeft(sections[sec + 1].minutes * 60); }
    else finish(stateRef.current.answers);
  };
  useEffect(() => {
    if (phase !== 'run') return;
    const t = setInterval(() => setLeft(l => {
      if (l <= 1) { clearInterval(t); setTimeout(advance, 0); return 0; }
      return l - 1;
    }), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line
  }, [phase, sec]);

  const speak = text => speakText(text);
  useEffect(() => () => { try { speechSynthesis.cancel(); } catch {} }, []);
  const totalQuestions = sections.reduce((n, s) => n + s.questions.length, 0);
  const totalMinutes = sections.reduce((n, s) => n + s.minutes, 0);
  const mmss = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  if (phase === 'intro') return (
    <main className="main nite">
      <button className="btn ghost" onClick={() => go('exams')}>→ חזרה למבחנים</button>
      <div className="nite-card" dir="ltr">
        <h1 className="nite-title">{exam.placement ? 'Level Test' : exam.title} — Instructions</h1>
        <p>This practice test follows the AMIRNET structure published by NITE: six scored sections, 23 questions, 39 minutes{exam.listening ? ', plus two experimental listening sections (9 questions, 11 minutes), as in the pilot' : ''}. The real test also adapts the difficulty of each section to your performance.</p>
        <table className="nite-table"><thead><tr><th>Section</th><th>Question type</th><th>Questions</th><th>Time</th></tr></thead>
          <tbody>{sections.map((s, i) => <tr key={i}><td>{i + 1}</td><td>{TYPE_EN[s.type]}</td><td>{s.questions.length}</td><td>{s.minutes} min</td></tr>)}</tbody></table>
        <ul className="nite-rules">
          <li>Time is allotted separately for each section. Unused time does not carry over.</li>
          <li>Within a section you may move freely between questions and change answers.</li>
          <li>You may move to the next section early only after answering every question in the current section.</li>
          <li>When time runs out, the next section begins automatically. You cannot return to a previous section.</li>
          <li>Instructions are in English, as in the real test, and reading them counts toward the section time.</li>
          <li>There is no penalty for guessing — answer every question.</li>
          {exam.listening && <li>Listening sections: put your headphones on and click ▶ to start each recording. You may listen as many times as you wish, but listening time is included in the section time. The questions are written, not recorded.</li>}
          {exam.listening && <li>As in the real test, correct answers in the experimental listening sections can raise your score by up to two points; an incorrect answer will not lower it.</li>}
        </ul>
        <p dir="rtl" className="small">{exam.listening ? 'בחרת מבחן עם שמיעה 🎧 — שים אוזניות. שני פרקי השמיעה בסוף הם כמו בפיילוט של מאל״ו, ותשובות נכונות בהם יכולות להוסיף עד 2 נקודות. ' : 'במבחן האמיתי יש גם פרקים ניסיוניים. '}הקושי מתאים את עצמו בין פרקים במבחן האמיתי; כאן הרמה נבחרה מראש ({LEVELS[exam.level]}) והציון משוקלל לפיה. הציון 50–150, פטור מ־134. סך הכול {totalQuestions} שאלות ב־{totalMinutes} דקות.</p>
        <button className="btn primary big" onClick={() => { setPhase('run'); setLeft(sections[0].minutes * 60); }}>Start Test ▶ התחל מבחן</button>
      </div>
    </main>
  );

  if (phase === 'done' && done) return (
    <main className="main center">
      <p className="nite-over" dir="ltr">Test Over</p>
      <h1>{exam.placement ? 'תוצאת מבחן הרמה' : 'תוצאת המבחן'}</h1>
      <div className="score">{done.score}</div><p>{levelOf(done.score)} • {done.correct}/23 נכונות בליבה{done.listeningTotal ? ` • 🎧 שמיעה ${done.listeningCorrect}/${done.listeningTotal} (בונוס +${done.listeningBonus})` : ''} • רמה {LEVELS[exam.level]}</p>
      <p className="small">סולם 50–150: טרום־בסיסי א׳ 50–69 • טרום־בסיסי ב׳ 70–84 • בסיסי 85–99 • מתקדמים א׳ 100–119 • מתקדמים ב׳ 120–133 • פטור 134–150. מבחן מושלם (23/23) = 150 בכל רמה. בציון חלקי, אותה כמות תשובות נכונות שווה יותר במבחן קשה יותר, ואין קנס על ניחוש.{done.listeningTotal ? ' פרקי השמיעה הם פיילוט: תשובות נכונות הוסיפו עד 2 נקודות, ותשובה שגויה לא הורידה.' : ''}</p>
      {Object.entries(done.byType).map(([t, v]) => <div key={t} className="bar-row"><span>{TYPE_HE[t]}</span><div className="bar"><i style={{ width: (v.ok / v.total * 100) + '%' }} /></div><b>{v.ok}/{v.total}</b></div>)}
      <h2>סקירת תשובות</h2>
      {sections.map((s, si) => <section key={si}><h3>פרק {si + 1} — {TYPE_HE[s.type]}</h3>
        {s.questions.map((qq, i) => <div key={i} className="review" dir="ltr">
          <p>{answers[si + '-' + i] === qq.answer ? '✅' : '❌'} {qq.q}</p>
          <p className="small">Your answer: {answers[si + '-' + i] !== undefined ? qq.options[answers[si + '-' + i]] : '—'} • Correct: {qq.options[qq.answer]}</p>
          <p className="small" dir="rtl">{qq.explain}</p>
          {isListeningType(s.type) && s.clips?.[qq.clip] && <details className="transcript"><summary>Transcript — תמליל הקטע</summary>
            <p className="small"><b>{s.clips[qq.clip].c}</b></p>
            {s.clips[qq.clip].lines.map(([, text], li) => <p key={li} className="small">{text}</p>)}
          </details>}
        </div>)}
      </section>)}
      <button className="btn primary big" onClick={() => go(exam.placement ? 'plan' : 'exams')}>{exam.placement ? 'לתוכנית הלימוד שלי 🗺️' : 'לרשימת המבחנים'}</button>
    </main>
  );

  const filled = section.type === 'sc' && answers[key] !== undefined
    ? q.q.replace('___', q.options[answers[key]]) : q.q;

  return (
    <main className={'main nite' + (big ? ' nite-big' : '') + (night ? ' nite-night' : '')}>
      <div className="nite-ruler" dir="ltr" aria-label="Section progress">
        {sections.map((s, i) => <span key={i} className={'ruler-seg' + (i === sec ? ' now' : i < sec ? ' past' : '')}>{i + 1}</span>)}
        <span className="ruler-label">Section {sec + 1} of {sections.length} • {TYPE_EN[section.type]}</span>
      </div>
      <div className="nite-toolbar" dir="ltr">
        <div className="nite-qnums">
          {section.questions.map((_, i) => (
            <button key={i} onClick={() => setQi(i)}
              className={'qnum' + (i === qi ? ' current' : '') + (answers[sec + '-' + i] !== undefined ? ' answered' : '') + (flags[sec + '-' + i] ? ' flagged' : '')}
              aria-label={`Question ${i + 1}`}>{i + 1}{flags[sec + '-' + i] ? '📌' : ''}</button>
          ))}
          <button className={'pin-btn' + (flags[key] ? ' on' : '')} title="Flag question" onClick={() => setFlags({ ...flags, [key]: !flags[key] })}>📌</button>
        </div>
        <div className="nite-tools">
          <button onClick={() => setShowIns(!showIns)}>{showIns ? 'Hide Instructions' : 'Show Instructions'}</button>
          <button onClick={() => setBig(!big)} title="Enlarge text">A+</button>
          <button onClick={() => setNight(!night)} title="Night mode">🌙</button>
          <span className={'nite-clock' + (left < 60 ? ' low' : '')}>{hideClock ? '--:--' : mmss}</span>
          <button onClick={() => setHideClock(!hideClock)} title={hideClock ? 'Show clock' : 'Hide clock'}>{hideClock ? '👁️' : '🙈'}</button>
        </div>
      </div>
      {showIns && <div className="nite-instructions" dir="ltr"><b>{TYPE_EN[section.type]}</b><p>{INSTRUCTIONS[section.type]}</p><p className="small">The clock keeps running while you read the instructions.</p></div>}
      <div className="nite-progress"><i style={{ width: (answeredInSection / section.questions.length * 100) + '%' }} /></div>
      <p className="small" dir="rtl">פרק {sec + 1}/{sections.length} — {TYPE_HE[section.type]} • ענית על {answeredInSection}/{section.questions.length} • אי אפשר לחזור לפרק קודם, ובתוך הפרק אפשר לשנות תשובות.</p>

      <div className={'nite-body' + ((section.passage || section.clips) ? ' with-passage' : '')} dir="ltr">
        {section.clips && q && (
          <ListeningPanel key={sec + '-' + q.clip} clip={section.clips[q.clip]}
            clipIndex={q.clip} totalClips={section.clips.length}
            hideQs={hideQs} setHideQs={setHideQs} />
        )}
        {section.passage && (
          <article className="nite-passage">
            <div className="passage-head"><b>Reading Comprehension Text</b>
              <span><button className="listen-btn" onClick={() => speak(section.passage)} title="Listen to the text">▶ Listen</button>
              <button className="listen-btn" onClick={() => setHideQs(!hideQs)}>{hideQs ? 'Show Questions' : 'Hide Questions'}</button></span></div>
            {section.passage.split(/(?<=[.!?])\s+(?=[A-Z])/).reduce((acc, sent) => {
              const last = acc[acc.length - 1];
              if (!last || last.join(' ').length > 420) acc.push([sent]); else last.push(sent);
              return acc;
            }, []).map((para, i) => <p key={i}><span className="para-num">({i + 1})</span> {para.join(' ')}</p>)}
          </article>
        )}
        {!hideQs && (
          <section className="nite-question">
            <div className="q-head"><b>Question {qi + 1}</b>
              <button className="listen-btn" onClick={() => speak(filled + '. ' + q.options.join('. '))} title="Listen">▶</button></div>
            <p className="q-text">{filled}</p>
            <div className="nite-options" role="radiogroup">
              {q.options.map((o, oi) => (
                <label key={oi} className={'nite-opt' + (answers[key] === oi ? ' sel' : '')}>
                  <input type="radio" name={key} checked={answers[key] === oi}
                    onChange={() => setAnswers({ ...answers, [key]: oi })} />
                  <span className="opt-letter">({oi + 1})</span><span>{o}</span>
                </label>
              ))}
            </div>
            <div className="nite-nav">
              <button disabled={qi === 0} onClick={() => setQi(qi - 1)}>◀ Previous</button>
              <button disabled={qi === section.questions.length - 1} onClick={() => setQi(qi + 1)}>Next ▶</button>
            </div>
          </section>
        )}
      </div>

      {!allAnswered && <p className="warn" dir="rtl">כדי לעבור לפרק הבא לפני תום הזמן צריך לענות על כל השאלות בפרק (נותרו {section.questions.length - answeredInSection}). אם אינך יודע — נחש, אין קנס.</p>}
      <button className="btn primary big" disabled={!allAnswered} style={!allAnswered ? { opacity: .45 } : {}}
        onClick={() => setConfirmNext(true)} dir="ltr">
        {sec < sections.length - 1 ? 'Next Section ▶' : 'Finish Test'}
      </button>
      {confirmNext && (
        <div className="modal"><div className="modal-box" dir="ltr">
          <b>{sec < sections.length - 1 ? 'Move to the next section?' : 'Finish the test?'}</b>
          <p>You will not be able to return to this section. Unused time does not carry over.</p>
          <p dir="rtl" className="small">אי אפשר לחזור לפרק הזה, והזמן שנותר לא עובר הלאה.</p>
          <button className="btn primary big" onClick={advance}>{sec < sections.length - 1 ? 'Yes, Next Section' : 'Yes, Finish'}</button>
          <button className="btn ghost big" onClick={() => setConfirmNext(false)}>Cancel — stay here</button>
        </div></div>
      )}
    </main>
  );
}

// Listening panel modeled on the NITE pilot interface: context sentence and
// illustration on the left, a play button, and a progress bar under the
// illustration. The recording may be replayed without limit; the section
// clock keeps running. Audio is the browser's text-to-speech, with a
// different pitch per speaker; a tone marks the cut-off in continuation
// clips, as in the real test.
function ListeningPanel({ clip, clipIndex, totalClips, hideQs, setHideQs }) {
  const [state, setState] = useState('idle'); // idle | playing | paused | done
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef(null);
  const words = clip.lines.reduce((n, [, t]) => n + t.split(/\s+/).length, 0);
  const estSeconds = Math.max(8, Math.round(words / 2.35)); // ~140 wpm at rate .95
  const stopTimer = () => { clearInterval(timerRef.current); timerRef.current = null; };
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => setElapsed(e => Math.min(estSeconds, e + 0.25)), 250);
  };
  useEffect(() => {
    // Voices load asynchronously on Android; warm the list up before Play.
    try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); } catch {}
    return () => { stopTimer(); try { speechSynthesis.cancel(); } catch {} };
  }, []);
  const beep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.frequency.value = 880; gain.gain.value = 0.12;
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.4);
    } catch {}
  };
  const play = () => {
    try {
      speechSynthesis.cancel();
      const voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      const female = voices.find(v => /female|zira|samantha|google us english/i.test(v.name)) || voices[0];
      const male = voices.find(v => /male|david|daniel|alex/i.test(v.name) && v !== female) || voices.find(v => v !== female) || female;
      setElapsed(0); setState('playing'); startTimer();
      // Queue sentence-sized chunks: one 60-90s utterance gets cut off
      // mid-clip by phone TTS, short queued chunks play through.
      const chunks = clip.lines.flatMap(([speaker, text]) =>
        speechChunks(text).map(chunk => [speaker, chunk]));
      chunks.forEach(([speaker, text], i) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.95;
        u.voice = speaker ? male : female;
        u.pitch = speaker ? 0.85 : 1.1;
        if (i === chunks.length - 1) u.onend = () => {
          stopTimer(); setElapsed(estSeconds); setState('done');
          if (clip.continuation) beep();
        };
        speechSynthesis.speak(u);
      });
    } catch { setState('idle'); stopTimer(); }
  };
  const togglePause = () => {
    try {
      if (state === 'playing') { speechSynthesis.pause(); stopTimer(); setState('paused'); }
      else if (state === 'paused') { speechSynthesis.resume(); startTimer(); setState('playing'); }
    } catch {}
  };
  const pct = Math.min(100, elapsed / estSeconds * 100);
  return (
    <article className="nite-passage listen-panel">
      <div className="passage-head"><b>🎧 Recording {clipIndex + 1} of {totalClips}</b>
        <button className="listen-btn" onClick={() => setHideQs(!hideQs)}>{hideQs ? 'Show Questions' : 'Hide Questions'}</button></div>
      <p className="listen-context"><b>{clip.c}</b></p>
      <div className="listen-illustration" aria-hidden="true">{clip.icon || '🎧'}</div>
      <div className="listen-progress" aria-hidden="true"><i style={{ width: pct + '%' }} /></div>
      <p className="small listen-meta">About {estSeconds} seconds • {state === 'playing' ? 'Playing…' : state === 'paused' ? 'Paused' : state === 'done' ? 'Finished — you may listen again' : 'Put your headphones on, then click ▶'}</p>
      <div className="listen-controls">
        <button className="btn primary" onClick={play} aria-label="Play recording">{state === 'done' ? '↻ Listen again' : '▶ Play'}</button>
        {(state === 'playing' || state === 'paused') &&
          <button className="btn ghost" onClick={togglePause}>{state === 'playing' ? '⏸ Pause' : '▶ Resume'}</button>}
      </div>
      <p className="small" dir="rtl">אפשר להאזין כמה פעמים שרוצים, אבל זמן ההאזנה נכלל בזמן הפרק. השאלות כתובות, לא מוקלטות.</p>
    </article>
  );
}

function Plan({ progress, go, back, startPlacement }) {
  if (!progress.placement) return <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>תוכנית לימוד</h1>
    <p>עוד לא עשית מבחן רמה — הוא רשות בלבד, לא חובה. אם תעשה אותו, אבנה לך תוכנית לפי החולשות. בינתיים אפשר לתרגל מילים ומבחנים כרגיל.</p>
    <button className="btn orange big" onClick={() => startPlacement()}>🎯 עשה מבחן רמה</button>
    <button className="btn ghost big" onClick={back}>חזרה למסך הראשי</button></main>;
  const p = progress.placement;
  const rows = Object.entries(p.byType).map(([t, v]) => ({ t, pct: Math.round(v.ok / v.total * 100) })).sort((a, b) => a.pct - b.pct);
  const vocabPct = Math.round(progress.known.length / WORDS.length * 100);
  return (
    <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>תוכנית הלימוד שלי</h1>
      <p>ציון רמה: <b>{p.score}</b> ({levelOf(p.score)}) • יעד הבא: {p.score >= 134 ? 'פטור! 🎓' : Math.min(134, p.score + 14)}</p>
      <h2>מהחלש לחזק</h2>
      {rows.map(r => <div key={r.t} className="bar-row"><span>{TYPE_HE[r.t]}</span><div className="bar"><i style={{ width: r.pct + '%' }} /></div><b>{r.pct}%</b></div>)}
      <div className="bar-row"><span>אוצר מילים</span><div className="bar"><i style={{ width: vocabPct + '%' }} /></div><b>{progress.known.length}/{WORDS.length}</b></div>
      <ol className="steps">
        <li>למד מילים עד {Math.min(WORDS.length, Math.max(200, progress.known.length + 100))} ידועות <button className="btn small-btn" onClick={() => go('words')}>לתרגול</button></li>
        <li>חזק את {TYPE_HE[rows[0].t]} — הכי חלש אצלך ({rows[0].pct}%), יעד {Math.min(100, rows[0].pct + 25)}%</li>
        <li>עשה 3 מבחנים ברמה {LEVELS[p.level]} <button className="btn small-btn" onClick={() => go('exams')}>למבחנים</button></li>
        <li>חזור על הטעויות במילים ({progress.mistakes.length}) <button className="btn small-btn" onClick={() => go('cards')}>לכרטיסיות</button></li>
      </ol>
      <button className="btn ghost big" onClick={() => startPlacement()}>🎯 עשה מבחן רמה שוב</button>
    </main>
  );
}

function Pricing({ user, back, setMsg }) {
  const request = plan => {
    const reqs = load('amiram_sub_requests', []);
    save('amiram_sub_requests', [...reqs, { email: user.email, plan, at: Date.now() }]);
    setMsg('בקשת המנוי נשלחה למנהל. תשלום מקוון יחובר בהמשך (Grow/Paddle); בינתיים המנהל מפעיל ידנית.');
  };
  return (
    <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>מנוי AMIRAM ⭐</h1>
      <div className="price-grid">
        <div className="price-card"><h3>חינם</h3><b>₪0</b><ul><li>מבחן רמה</li><li>3 מבחני דוגמה</li><li>תרגול מילים</li></ul></div>
        <div className="price-card hot"><h3>חודשי</h3><b>₪49</b><ul><li>כל המבחנים בכל הרמות</li><li>תוכנית לימוד מלאה</li><li>חזרה על טעויות</li></ul>
          <button className="btn orange big" onClick={() => request('monthly')}>בקש מנוי חודשי</button></div>
        <div className="price-card"><h3>שנתי</h3><b>₪349</b><ul><li>הכול פתוח לשנה</li><li>הכי משתלם</li></ul>
          <button className="btn primary big" onClick={() => request('yearly')}>בקש מנוי שנתי</button></div>
      </div>
      <p className="small">התשלום המקוון עדיין לא מחובר — לא נאספים פרטי כרטיס. הבקשה מגיעה למנהל והוא מפעיל את המנוי.</p>
    </main>
  );
}

function Admin({ back, setMsg }) {
  const [users, setUsers] = useState(() => load('amiram_users', []));
  const reqs = load('amiram_sub_requests', []);
  const toggle = email => {
    const next = users.map(u => u.email === email ? { ...u, subscribed: !u.subscribed } : u);
    save('amiram_users', next); setUsers(next); setMsg('עודכן ✅');
  };
  return (
    <main className="main"><button className="btn ghost" onClick={back}>→ חזרה</button><h1>פאנל מנהל 🛠️</h1>
      <p className="small">הנתונים נשמרים במכשיר זה (localStorage) עד חיבור מסד נתונים. משתמשים: {users.length} • בקשות מנוי: {reqs.length}</p>
      {users.map(u => <div key={u.email} className="exam-card"><b>{u.name}</b><span dir="ltr">{u.email}</span>
        <button className="btn primary" onClick={() => toggle(u.email)}>{u.subscribed ? 'בטל מנוי' : 'הפעל מנוי'}</button></div>)}
      {reqs.map((r, i) => <div key={i} className="exam-card"><span>בקשת {r.plan === 'monthly' ? 'חודשי' : 'שנתי'}</span><span dir="ltr">{r.email}</span></div>)}
    </main>
  );
}
