// Original listening material written for AMIRAM practice, modeled on the
// structure (not the content) of the NITE AMIRNET experimental listening
// sections: Lecture/Conversation + Questions (7 min: ~30s clip + 1 question,
// ~60s clip + 2 questions, ~90s clip + 2 questions) and Listening Text
// Continuation (4 min: four ~20s clips that stop mid-sentence).
// Scripts are read aloud with the browser's text-to-speech; speaker 0 and 1
// use different pitch/voice so conversations sound like two people.

const q = (text, options, answer, explain) => ({ q: text, options, answer, explain });

const DATA = {
  easy: {
    lecture: [
      [
        { c: 'Two students, Maya and Tom, are talking about the university library.', icon: '📚', lines: [
          [0, 'Tom, are you going to the library this afternoon? I need to return these books, but I also want to find a quiet place to study for our history test.'],
          [1, 'I was planning to go at four. The reading room on the second floor is usually quiet, but it fills up quickly before tests.'],
          [0, 'Then let us meet at the entrance at three thirty. If we arrive early, we can get a table near the window.'],
          [1, 'Good idea. And do not forget your student card. You need it to borrow books.'],
        ], qs: [q('Why does Maya want to arrive at the library early?', [
          'To meet the librarian', 'To get a good table', 'To return Tom\u2019s books', 'To take the history test'], 1,
          'היא רוצה להגיע מוקדם כדי לתפוס שולחן טוב ליד החלון.')] },
        { c: 'Listen to part of a talk about drinking enough water.', icon: '💧', lines: [
          [0, 'Many people wait until they feel thirsty before they drink, but by then the body has already lost more water than it should. Doctors say that even a small lack of water can make us feel tired and can make it harder to concentrate. That is why students are advised to keep a bottle of water on their desk while they study. Drinking a little at a time during the day is better than drinking a lot all at once. Fruit and vegetables also contain water, so they help as well. However, sweet drinks are not a good replacement, because they contain a lot of sugar. The simplest advice is this: drink regularly, and do not wait for a strong feeling of thirst.'],
        ], qs: [
          q('According to the talk, why should we not wait until we feel thirsty?', [
            'Thirst makes water taste bad', 'The body has already lost too much water', 'Doctors do not allow it', 'It is hard to find water later'], 1,
            'כשמרגישים צמא, הגוף כבר איבד יותר מדי מים.'),
          q('What does the speaker advise students to do?', [
            'Drink only sweet drinks', 'Drink a lot at one time', 'Keep a bottle of water on the desk', 'Eat only fruit'], 2,
            'מומלץ להחזיק בקבוק מים על השולחן ולשתות מעט בכל פעם.'),
        ] },
        { c: 'Listen to part of a lecture about bees.', icon: '🐝', lines: [
          [1, 'When people think of bees, they usually think of honey. But the most important work that bees do is not making honey. As bees fly from flower to flower collecting food, they carry a yellow powder called pollen from one plant to another. This process, called pollination, allows plants to produce seeds and fruit. In fact, about one third of the food that people eat depends on insects like bees. Apples, oranges, and many vegetables would become rare and expensive without them. In recent years, however, the number of bees has fallen in many countries. Scientists believe there are several reasons for this. Some chemicals used on farms can harm bees, and when wild flowers disappear, bees cannot find enough food. To help, some cities now plant flowers in parks and along roads, and farmers are asked to use fewer chemicals. Protecting bees, therefore, also means protecting our own food.'],
        ], qs: [
          q('What is the main idea of the lecture?', [
            'Honey is the most important food', 'Bees are important because they help plants produce food', 'Cities should not have parks', 'Farmers should stop growing vegetables'], 1,
            'הרעיון המרכזי: דבורים מאביקות צמחים, וכשליש מהמזון שלנו תלוי בכך.'),
          q('According to the lecture, why has the number of bees fallen?', [
            'Bees prefer cities', 'People eat too much honey', 'Farm chemicals and fewer wild flowers', 'There are too many parks'], 2,
            'כימיקלים בחקלאות והיעלמות פרחי בר פוגעים בדבורים.'),
        ] },
      ],
      [
        { c: 'A student is asking about a sports class.', icon: '🏃', lines: [
          [1, 'Excuse me, I would like to join the running class on Tuesday evenings. Is there still a place?'],
          [0, 'Yes, there are two places left. The class meets at the sports center at six, and you should bring running shoes and a bottle of water.'],
          [1, 'Do I need to pay today?'],
          [0, 'You can pay at the first meeting, but please write your name on this list now, so we save your place.'],
        ], qs: [q('What must the student do now to join the class?', [
          'Pay for the class', 'Buy running shoes', 'Write his name on a list', 'Run to the sports center'], 2,
          'עליו לכתוב את שמו ברשימה עכשיו כדי לשמור מקום; התשלום במפגש הראשון.')] },
        { c: 'Listen to part of a talk about sleep and memory.', icon: '😴', lines: [
          [0, 'Students often stay up late before a test, hoping that more hours of study will help them remember more. Research shows the opposite. During sleep, the brain organizes what we learned during the day and moves it into long-term memory. People who sleep well after studying usually remember more than people who study the same material but sleep very little. This does not mean that studying is not important. The best plan is to study during the day, review the material in the evening, and then go to bed at a normal time. A short rest after learning can also help. In short, sleep is not time lost from studying; it is part of studying.'],
        ], qs: [
          q('What does research show about sleep and memory?', [
            'Sleep helps the brain organize what we learned', 'Studying at night is always best', 'Memory works only during tests', 'Rest makes students forget'], 0,
            'בשינה המוח מארגן את מה שלמדנו ומעביר לזיכרון ארוך טווח.'),
          q('What is the best plan, according to the speaker?', [
            'Study all night before a test', 'Study, review in the evening, and sleep normally', 'Never review material', 'Sleep instead of studying'], 1,
            'ללמוד ביום, לחזור בערב ולישון בשעה רגילה.'),
        ] },
        { c: 'Two friends, Noa and Adam, are planning a trip to the desert.', icon: '🏜️', lines: [
          [0, 'Adam, if we drive to the desert on Friday, we should leave early in the morning. The road takes almost three hours, and I do not want to walk in the hottest part of the day.'],
          [1, 'I agree. We can leave at six, stop for breakfast on the way, and start walking at about ten. The path to the spring is not difficult, but we need good shoes.'],
          [0, 'I will bring two large bottles of water and sandwiches. Can you bring a hat and sun cream? Last time my face got burned.'],
          [1, 'Sure. I will also check the weather tonight. If there is a storm, walking near the river could be dangerous, so we may need to change the plan.'],
          [0, 'Good. And let us tell my sister where we are going. There is almost no phone signal in that area.'],
          [1, 'That is smart. We will call her when we return to the car, at about four in the afternoon.'],
        ], qs: [
          q('Why do Noa and Adam want to leave early?', [
            'To avoid walking in the hottest part of the day', 'To buy shoes in the desert', 'To meet Noa\u2019s sister', 'To drive for six hours'], 0,
            'הם רוצים לצאת מוקדם כדי לא ללכת בחום הכבד של אמצע היום.'),
          q('What will Adam check tonight?', [
            'The price of sandwiches', 'The weather', 'His phone signal', 'The road to the spring'], 1,
            'אדם יבדוק את מזג האוויר, כי סערה ליד הנהר עלולה להיות מסוכנת.'),
        ] },
      ],
    ],
    cont: [
      { c: 'Listen to part of a talk about trees in cities.', icon: '🌳', script: 'Trees do much more than make a street look nice. On a hot day, the shade of a tree can make the air under it several degrees cooler. Trees also clean the air and give birds a place to live. For all these reasons, many cities today are trying to plant more trees along their streets and in their parks, because a green city is also a —', options: ['hotter city', 'healthier city', 'noisier city', 'more expensive city'], answer: 1, explain: 'עצים מצלים ומנקים את האוויר, ולכן עיר ירוקה היא עיר בריאה יותר.' },
      { c: 'Listen to part of a talk about learning a language.', icon: '🗣️', script: 'Many people believe that children learn languages easily and adults cannot. This is not completely true. Adults often learn faster at the beginning, because they understand rules and can use books. The real secret, for both children and adults, is practice every day. Even fifteen minutes a day is better than three hours once a month, because the brain needs —', options: ['long holidays', 'regular repetition', 'expensive books', 'complete silence'], answer: 1, explain: 'המוח צריך חזרה קבועה, ולכן תרגול יומי קצר עדיף.' },
      { c: 'Listen to part of a talk about the moon.', icon: '🌙', script: 'The moon looks different every night, but the moon itself does not change. What changes is the part of the moon that is lit by the sun and that we can see from Earth. When the moon is between Earth and the sun, we see almost none of its lit side. Two weeks later, we see the whole lit side, and we call this a —', options: ['new moon', 'full moon', 'dark moon', 'small moon'], answer: 1, explain: 'כשכל הצד המואר נראה, זהו ירח מלא.' },
      { c: 'Listen to part of a talk about breakfast.', icon: '🍳', script: 'After a long night without food, the body needs energy for the morning. Studies show that children who eat breakfast can concentrate better at school and feel less tired. A good breakfast does not need to be large. Bread, an egg, and a piece of fruit are enough to give the body —', options: ['a good start', 'a long sleep', 'more homework', 'a strong thirst'], answer: 0, explain: 'ארוחת בוקר נותנת לגוף התחלה טובה ליום.' },
      { c: 'Listen to part of a talk about bicycles.', icon: '🚲', script: 'In many European cities, more people ride bicycles than drive cars. Bicycles are cheap, they do not pollute the air, and in busy streets they are often faster than cars. The main problem is safety, so these cities build special paths where bicycles can travel without —', options: ['wheels', 'danger from cars', 'any riders', 'traffic lights'], answer: 1, explain: 'שבילים מיוחדים מאפשרים לרכוב בלי סכנה ממכוניות.' },
      { c: 'Listen to part of a talk about reading to children.', icon: '📖', script: 'Parents who read stories to their children every evening give them a special gift. The children hear new words, learn how stories work, and enjoy time with their parents. Later, these children usually find it easier to learn to read by themselves, because they already love —', options: ['television', 'books', 'tests', 'silence'], answer: 1, explain: 'ילדים שמקריאים להם לומדים לאהוב ספרים.' },
      { c: 'Listen to part of a talk about ice.', icon: '🧊', script: 'Ice floats on water, and this simple fact is very important for life in cold lakes. In winter, ice forms a cover on the top of the lake. Under this cover, the water stays a little warmer, so fish and other animals can stay alive until —', options: ['the lake freezes completely', 'spring comes', 'the sun disappears', 'winter begins'], answer: 1, explain: 'מתחת לקרח הדגים שורדים עד בוא האביב.' },
      { c: 'Listen to part of a talk about music practice.', icon: '🎹', script: 'Good musicians are not born with magic fingers. They become good by practicing in the right way. Short practice every day, with full attention, is much better than long practice once a week. Teachers say that the most important thing is not how long you practice, but —', options: ['how loudly you play', 'how carefully you practice', 'how expensive your piano is', 'how fast you finish'], answer: 1, explain: 'החשוב הוא לתרגל בקפידה ובתשומת לב.' },
    ],
  },
  medium: {
    lecture: [
      [
        { c: 'A student and a librarian are talking about a research paper.', icon: '🔎', lines: [
          [0, 'I am writing a paper on how social media affects teenagers, but every website I find seems to say something different.'],
          [1, 'That is because many of those sites are selling an opinion, not reporting research. Start with articles from universities, and check who paid for each study.'],
          [0, 'So a study paid for by a social media company might be less trustworthy?'],
          [1, 'Not always, but you should mention the funding in your paper and compare it with independent research.'],
        ], qs: [q('What advice does the librarian give the student?', [
          'Use only social media websites', 'Check the source and funding of each study', 'Avoid writing about teenagers', 'Copy opinions from websites'], 1,
          'הספרנית מייעצת לבדוק את מקור המחקר ומי מימן אותו.')] },
        { c: 'Listen to part of a lecture on urban heat.', icon: '🌡️', lines: [
          [0, 'Cities are usually warmer than the countryside around them, a phenomenon known as the urban heat island. Dark roads and roofs absorb heat during the day and release it slowly at night, while tall buildings block the wind that might cool the streets. Air conditioners make the problem worse: they cool the inside of buildings by pushing hot air outside. Researchers have found that simple changes can help. Light-colored roofs reflect sunlight instead of absorbing it, and trees provide shade while also cooling the air as water evaporates from their leaves. Some cities now require new buildings to include green roofs covered with plants. The goal is not only comfort. During heat waves, cooler neighborhoods can literally save lives, especially among elderly residents who live alone.'],
        ], qs: [
          q('What is the main purpose of the lecture?', [
            'To explain why cities are warmer and how they can be cooled', 'To sell air conditioners', 'To describe life in the countryside', 'To compare tall buildings'], 0,
            'ההרצאה מסבירה את אי החום העירוני ודרכים לקרר ערים.'),
          q('According to the lecture, how do air conditioners affect the problem?', [
            'They cool the streets', 'They block the wind', 'They push hot air outside', 'They reflect sunlight'], 2,
            'מזגנים דוחפים אוויר חם החוצה ומחמירים את החום ברחוב.'),
        ] },
        { c: 'Listen to part of a lecture on the history of maps.', icon: '🗺️', lines: [
          [1, 'For most of human history, a map was a rare and valuable object. Sailors guarded their charts carefully, because a good map could mean the difference between reaching a port safely and being lost at sea. Early maps were often works of art, decorated with sea monsters and drawings of kings, but they were not always accurate. Coastlines were guessed, and whole continents were drawn in the wrong place. The invention of printing changed this. Maps could now be copied exactly, so an improvement made by one mapmaker could spread to hundreds of others. Later, satellites gave us photographs of the entire Earth, and today a phone can show our position within a few meters. Yet historians warn that every map still makes choices. What is placed in the center, which borders are drawn, and which places are left out all reflect the views of the people who made the map. A map, in other words, is never just a picture of the world; it is also an argument about it.'],
        ], qs: [
          q('According to the lecture, what changed with the invention of printing?', [
            'Maps became works of art', 'Maps could be copied exactly and improvements could spread', 'Sailors stopped using maps', 'Continents moved to the right place'], 1,
            'הדפוס אפשר להעתיק מפות בדיוק ולהפיץ שיפורים.'),
          q('What warning do historians give about maps?', [
            'Maps are always accurate', 'Phones cannot show position', 'Every map reflects choices and views of its makers', 'Old maps had no decorations'], 2,
            'כל מפה משקפת בחירות והשקפות של יוצריה.'),
        ] },
      ],
      [
        { c: 'Two colleagues are discussing a presentation.', icon: '💼', lines: [
          [1, 'Our presentation is twenty minutes long, but the manager said we have only ten. What should we cut?'],
          [0, 'The history of the company. Everyone already knows it, and it does not help them decide about the new product.'],
          [1, 'But the first slides are my favorite part.'],
          [0, 'Keep one slide as an introduction, and spend the rest of the time on costs and expected sales. That is what the manager cares about.'],
        ], qs: [q('What do the colleagues decide to cut most?', [
          'The costs', 'The expected sales', 'The history of the company', 'The introduction slide'], 2,
          'הם יחסכו בעיקר בהיסטוריית החברה, שכבר מוכרת לכולם.')] },
        { c: 'Listen to part of a talk about handwriting.', icon: '✍️', lines: [
          [0, 'As keyboards replace pens, some schools have stopped teaching handwriting altogether. But research suggests that writing by hand does something typing does not. When students take notes by hand, they cannot write every word, so they must listen, choose the main ideas, and put them in their own words. This mental work helps them understand and remember. Students who type, on the other hand, often copy the lecture almost word for word, and later remember less of it. Handwriting may also help young children learn letters, because forming each letter by hand connects its shape with its sound. Nobody suggests giving up computers, but the pen may still have a place in the classroom.'],
        ], qs: [
          q('Why does handwriting help students remember, according to the talk?', [
            'It is faster than typing', 'Students must choose main ideas and use their own words', 'Pens are cheaper than computers', 'Lectures become shorter'], 1,
            'כתיבה ביד מחייבת לבחור רעיונות עיקריים ולנסח במילים שלהם.'),
          q('What is the speaker\u2019s conclusion?', [
            'Schools should give up computers', 'Handwriting has no value', 'The pen may still have a place in the classroom', 'Children should not learn letters'], 2,
            'המסקנה: לעט עדיין יש מקום בכיתה, לצד מחשבים.'),
        ] },
        { c: 'Listen to part of a lecture on antibiotics.', icon: '💊', lines: [
          [1, 'When penicillin became widely available in the 1940s, it transformed medicine. Infections that had often killed patients could suddenly be cured in days. But doctors soon noticed a problem. Some bacteria survived the medicine, and their descendants were harder to kill. This is called antibiotic resistance, and it grows whenever antibiotics are used unnecessarily. For example, antibiotics do not work against viruses, so taking them for a common cold does not help the patient, but it does give bacteria a chance to become resistant. The same happens when patients stop taking the medicine as soon as they feel better, leaving the strongest bacteria alive. Today, some infections can no longer be treated with the usual drugs. Scientists are searching for new antibiotics, but developing one takes years and is expensive. Meanwhile, the most effective weapon is careful use: antibiotics only when they are truly needed, and exactly as the doctor directs.'],
        ], qs: [
          q('What is antibiotic resistance?', [
            'Patients refusing medicine', 'Bacteria becoming harder to kill after surviving medicine', 'Doctors prescribing too little', 'Viruses attacking antibiotics'], 1,
            'חיידקים ששורדים את התרופה הופכים קשים יותר להריגה.'),
          q('Why is taking antibiotics for a cold harmful, according to the lecture?', [
            'Colds become stronger viruses', 'It does not help, and lets bacteria become resistant', 'It is too expensive', 'Doctors cannot detect it'], 1,
            'אנטיביוטיקה לא עוזרת נגד וירוסים, אבל נותנת לחיידקים הזדמנות לפתח עמידות.'),
        ] },
      ],
    ],
    cont: [
      { c: 'Listen to part of a lecture on memory.', icon: '🧠', script: 'We often imagine memory as a video recording of the past, but psychologists say this picture is misleading. Each time we remember an event, we rebuild it from pieces, and the rebuilding can change it. New information, or even the questions we are asked, can quietly become part of the memory. This is why two honest witnesses to the same accident may later describe it in quite different ways, each of them completely —', options: ['silent', 'certain they are right', 'unable to speak', 'afraid of the police'], answer: 1, explain: 'כל עד בטוח שהוא צודק, למרות שהזיכרון נבנה מחדש.' },
      { c: 'Listen to part of a lecture on ocean tides.', icon: '🌊', script: 'Twice a day, the sea rises and falls along most coasts. The main cause is the gravity of the moon, which pulls the water toward it. The sun also has an effect, but a smaller one, because it is so much farther away. When the sun, moon, and Earth are in a line, their pulls add together, producing especially high tides known as —', options: ['spring tides', 'winter tides', 'silent tides', 'river tides'], answer: 0, explain: 'כשהשמש והירח בשורה, נוצרים גאות גבוהה במיוחד — spring tides.' },
      { c: 'Listen to part of a lecture on photography.', icon: '📷', script: 'Before photography, a portrait was a luxury that only the rich could afford, because it required a skilled painter and many hours of work. The camera changed this within a generation. Suddenly, ordinary families could preserve the faces of their children and grandparents. Photography did not kill painting, as many feared; instead, it freed painters from the duty of copying reality exactly, and allowed them to explore —', options: ['cheaper paint', 'new styles and ideas', 'larger studios', 'faster portraits'], answer: 1, explain: 'הצילום שחרר ציירים לחקור סגנונות ורעיונות חדשים.' },
      { c: 'Listen to part of a lecture on exercise.', icon: '🏋️', script: 'For years, doctors advised patients with heart problems to rest as much as possible. Today the advice is almost the opposite. Regular, moderate exercise strengthens the heart, lowers blood pressure, and reduces the risk of a second heart attack. The key word, however, is moderate: patients are told to begin slowly and to increase the effort gradually, always under —', options: ['no supervision at all', 'medical supervision', 'the supervision of athletes', 'complete rest'], answer: 1, explain: 'חולים צריכים להתאמן בהדרגה ותחת פיקוח רפואי.' },
      { c: 'Listen to part of a lecture on bridges.', icon: '🌉', script: 'A bridge must carry not only the weight of cars and people, but also its own enormous weight. Engineers therefore look for shapes that spread the load as evenly as possible. The arch is one of the oldest solutions: it pushes the weight outward and downward into the ground at both ends. This is why Roman arches, built two thousand years ago, are still standing in many places, a tribute to —', options: ['Roman wealth', 'the strength of the arch shape', 'modern engineering', 'the weight of cars'], answer: 1, explain: 'הקשת מפזרת את העומס, ולכן קשתות רומיות עדיין עומדות.' },
      { c: 'Listen to part of a lecture on sleep in animals.', icon: '🦉', script: 'Some animals have found surprising ways to sleep safely. Dolphins, for example, rest only half of their brain at a time, so that they can keep swimming and breathing. Certain birds do something similar during long flights. These examples show that sleep is so essential that evolution has preserved it even in animals that can never completely —', options: ['eat', 'stop moving', 'see', 'breathe'], answer: 1, explain: 'דולפינים וציפורים לא יכולים לעצור לגמרי, ובכל זאת ישנים.' },
      { c: 'Listen to part of a lecture on dictionaries.', icon: '📕', script: 'The first English dictionaries were small lists of difficult words, meant to help readers understand books. It was Samuel Johnson, in the eighteenth century, who set out to record the whole language, giving examples from great writers for almost every word. His dictionary took nine years to complete and contained over forty thousand words, an achievement that earned him lasting —', options: ['wealth', 'fame', 'criticism only', 'a university chair'], answer: 1, explain: 'המילון של ג׳ונסון הקנה לו פרסום מתמשך.' },
      { c: 'Listen to part of a lecture on volcanoes.', icon: '🌋', script: 'Volcanic eruptions are destructive, but they also create. Over millions of years, lava flowing into the sea has built entire islands, including Hawaii and Iceland. Volcanic ash, once it breaks down, produces some of the richest soil on Earth, which is why farmers often settle dangerously close to volcanoes, accepting the risk in exchange for —', options: ['beautiful views', 'fertile land', 'cheap houses', 'hot water'], answer: 1, explain: 'אפר וולקני יוצר אדמה פורייה, ולכן חקלאים מתיישבים ליד הרי געש.' },
    ],
  },
  hard: {
    lecture: [
      [
        { c: 'Two researchers are discussing a surprising result.', icon: '🧪', lines: [
          [0, 'Our survey found that people who commute by train report lower stress than drivers, even though the train journey is longer.'],
          [1, 'That seems counterintuitive. Perhaps the relevant variable is not duration but predictability. Train passengers can read or rest, whereas drivers must remain alert in traffic they cannot control.'],
          [0, 'Exactly. When we statistically controlled for perceived control, the difference between the groups nearly disappeared.'],
          [1, 'So it is the loss of control, rather than the journey itself, that generates the stress.'],
        ], qs: [q('What best explains the survey result, according to the researchers?', [
          'Train journeys are shorter', 'Drivers lack control and must stay alert', 'Train passengers earn more money', 'Reading causes stress'], 1,
          'ההסבר הוא חוסר שליטה וערנות מתמדת בפקקים, לא משך הנסיעה.')] },
        { c: 'Listen to part of a lecture on the economics of attention.', icon: '📱', lines: [
          [0, 'Many digital services appear to be free, yet the companies behind them are among the most valuable in the world. The explanation is that the user is not the customer but the product. What these companies sell is attention: the ability to place a message before a particular person at a particular moment. This business model creates a subtle distortion. Content that provokes strong emotion, whether delight or outrage, holds attention longer than content that merely informs. Algorithms therefore tend to promote the provocative over the accurate, not because anyone designed them to spread falsehood, but because engagement is what is measured and rewarded. Critics argue that this is a market failure, since the costs, such as a more polarized public conversation, are borne by society rather than by the companies. Defenders reply that users reveal their true preferences by what they click. The debate, at bottom, is about whether attention should be treated as an ordinary commodity.'],
        ], qs: [
          q('What is the main idea of the lecture?', [
            'Digital services are truly free', 'Selling attention distorts what content gets promoted', 'Algorithms were designed to spread falsehood', 'Users never click emotional content'], 1,
            'מכירת תשומת לב מעוותת את התוכן שמקודם — מעורר רגש על פני מדויק.'),
          q('According to critics, why is this a market failure?', [
            'Companies earn too little', 'Users pay too much', 'Society bears costs that companies do not', 'Attention cannot be measured'], 2,
            'העלויות, כמו שיח ציבורי מקוטב, נופלות על החברה ולא על החברות.'),
        ] },
        { c: 'Listen to part of a lecture on the decline of the Aral Sea.', icon: '🏜️', lines: [
          [1, 'In the 1960s, the Aral Sea, in Central Asia, was the fourth-largest lake in the world. Today, much of it is a salt desert, littered with the rusting hulls of fishing boats. The cause was not drought but policy. Soviet planners diverted the two rivers that fed the sea in order to irrigate cotton fields, calculating that the cotton was worth more than the fish. What they failed to calculate were the consequences. As the water retreated, the exposed lake bed released salt and pesticide dust into the wind, damaging crops and lungs hundreds of kilometers away. The local climate became harsher, with hotter summers and colder winters. Fishing towns lost both their livelihood and their reason to exist. In recent decades, Kazakhstan has built a dam that has partially restored the northern part of the sea, and fish have returned there. The southern part, however, is considered beyond recovery. The Aral Sea is now taught in universities as a warning: a resource managed for a single purpose, with its wider effects ignored, can produce a catastrophe that no one intended and few can reverse.'],
        ], qs: [
          q('What caused the decline of the Aral Sea, according to the lecture?', [
            'A long drought', 'Rivers were diverted to irrigate cotton', 'Fishing boats damaged the lake', 'Kazakhstan built a dam'], 1,
            'הנהרות הוסטו להשקיית כותנה, והים התייבש.'),
          q('What lesson does the lecturer draw from the Aral Sea?', [
            'Cotton is worth more than fish', 'Managing a resource for one purpose while ignoring wider effects can cause catastrophe', 'Dams always restore lakes', 'Salt deserts are good for crops'], 1,
            'ניהול משאב למטרה אחת תוך התעלמות מההשלכות עלול לגרום לאסון.'),
        ] },
      ],
      [
        { c: 'A professor and a student are discussing an essay.', icon: '🎓', lines: [
          [1, 'Professor, you wrote that my argument is circular. I thought I had supported it with three examples.'],
          [0, 'Your examples all assume the very thing you are trying to prove. You argue that the policy failed because it was badly designed, and your evidence is that it produced bad results.'],
          [1, 'So I need evidence about the design itself, independent of the results.'],
          [0, 'Precisely. Show me the flaw in the design, and then the results become meaningful evidence.'],
        ], qs: [q('Why is the student\u2019s argument circular?', [
          'It has no examples', 'The evidence assumes what the argument tries to prove', 'It is too short', 'The professor dislikes the policy'], 1,
          'הראיות מניחות מראש את מה שהטיעון מנסה להוכיח.')] },
        { c: 'Listen to part of a lecture on linguistic relativity.', icon: '🌐', lines: [
          [0, 'Does the language we speak shape the way we think? The strong version of this claim, that language determines thought, has largely been abandoned. Speakers of languages without a future tense can still plan for tomorrow. But a weaker version has found support. Languages differ in what they force speakers to notice. A language that requires marking whether an event was witnessed directly makes its speakers attentive to sources of information. Languages that describe location by compass directions rather than left and right produce speakers with an exceptional sense of orientation. The conclusion is modest but real: language does not imprison thought, yet by making certain distinctions obligatory, it trains habits of attention that persist even when we are not speaking.'],
        ], qs: [
          q('What is the lecturer\u2019s position on language and thought?', [
            'Language completely determines thought', 'Language has no effect at all', 'Language trains habits of attention without imprisoning thought', 'Only future tense matters'], 2,
            'השפה לא כובלת את המחשבה, אבל מאמנת הרגלי תשומת לב.'),
          q('What example supports the weaker claim?', [
            'Speakers without a future tense cannot plan', 'Compass-direction languages produce speakers with strong orientation', 'All languages mark witnessed events', 'Left and right are universal'], 1,
            'שפות שמשתמשות בכיווני מצפן יוצרות דוברים עם חוש התמצאות יוצא דופן.'),
        ] },
        { c: 'Listen to part of a lecture on the history of timekeeping.', icon: '⏰', lines: [
          [1, 'For most of history, time was local. Each town set its clocks by the sun, so noon in one city might be twelve minutes later than noon in the next. This caused little difficulty when travel was slow, but the railway made it intolerable. A timetable printed in London time was meaningless to a passenger whose town kept its own time, and accidents were blamed on confusion between clocks. In the 1880s, railway companies imposed a single standard time across Britain, and other countries followed, eventually dividing the world into time zones. The change was resisted. Some towns kept two clocks, one for local time and one for the railway, regarding the new time as an artificial invention imposed by distant authorities. They were, in a sense, right. Standard time is a convention, a social agreement to ignore the sun for the sake of coordination. That we now experience it as natural shows how thoroughly a practical solution can reshape our sense of reality itself.'],
        ], qs: [
          q('Why did standard time become necessary, according to the lecture?', [
            'Towns wanted identical clocks', 'Railway timetables were meaningless with local times', 'The sun changed its position', 'Accidents were caused by fast travel'], 1,
            'לוחות זמנים של רכבות היו חסרי משמעות כשכל עיר שמרה זמן מקומי.'),
          q('What does the lecturer conclude about standard time?', [
            'It is a natural fact', 'It is a social convention that now feels natural', 'It was welcomed everywhere', 'It follows the sun exactly'], 1,
            'זמן תקני הוא מוסכמה חברתית שכיום נתפסת כטבעית.'),
        ] },
      ],
    ],
    cont: [
      { c: 'Listen to part of a lecture on inflation.', icon: '📈', script: 'Inflation is often described as prices rising, but economists insist this is only the symptom. The deeper phenomenon is that money itself loses value, so each unit buys less than before. This distinction matters because it explains why inflation can harm savers even when their income rises: if prices rise faster than the interest on their savings, the real value of what they have set aside is quietly —', options: ['growing', 'shrinking', 'doubling', 'becoming tax-free'], answer: 1, explain: 'כשהמחירים עולים מהר מהריבית, ערך החיסכון מתכווץ.' },
      { c: 'Listen to part of a lecture on coral reefs.', icon: '🪸', script: 'Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. This extraordinary concentration of life depends on a partnership: the coral provides shelter, while algae living inside its tissues provide food through photosynthesis. When ocean water grows too warm, the coral expels the algae and turns white, a process called bleaching, which can kill the reef if the heat —', options: ['disappears quickly', 'persists', 'is measured', 'attracts fish'], answer: 1, explain: 'אם החום נמשך, ההלבנה עלולה להרוג את השונית.' },
      { c: 'Listen to part of a lecture on translation.', icon: '🔤', script: 'Every translator faces a dilemma that no dictionary can resolve. A literal rendering may preserve the words of the original while losing its humor, its rhythm, or its cultural echoes. A freer rendering may capture the effect but depart from what the author actually wrote. Great translators therefore describe their work not as copying but as a series of judgments, each one a small act of —', options: ['forgetting', 'interpretation', 'printing', 'memorization'], answer: 1, explain: 'תרגום הוא סדרה של שיפוטים — מעשי פרשנות.' },
      { c: 'Listen to part of a lecture on earthquakes.', icon: '🌍', script: 'Unlike storms, earthquakes cannot yet be predicted in any useful sense. Scientists know where they are likely, because faults are mapped, and roughly how often large ones occur. But the exact day remains beyond reach. What can be predicted is the shaking itself, once it begins: sensors near the epicenter can send a warning seconds before the strongest waves arrive, enough time to stop trains and —', options: ['prevent the earthquake', 'shut down dangerous systems', 'move entire cities', 'change the fault'], answer: 1, explain: 'אזהרה של שניות מספיקה לעצור רכבות ולכבות מערכות מסוכנות.' },
      { c: 'Listen to part of a lecture on anonymity online.', icon: '🎭', script: 'Anonymity online is defended as a shield for dissidents and attacked as a license for cruelty, and both descriptions are accurate. The same mask that protects a whistleblower also protects the harasser. Policy therefore cannot simply abolish or preserve anonymity; it must ask which contexts require identity and which require protection, a distinction that technology alone cannot —', options: ['measure', 'make for us', 'sell', 'forget'], answer: 1, explain: 'הטכנולוגיה לבדה לא יכולה להכריע מתי צריך זהות ומתי הגנה.' },
      { c: 'Listen to part of a lecture on soil.', icon: '🌱', script: 'A handful of healthy soil contains more living organisms than there are people on Earth. Bacteria, fungi, and tiny animals break down dead matter and release the nutrients plants need. When soil is treated merely as a support for roots and fed with chemicals, this living community declines, and with it the soil\u2019s ability to hold water and resist —', options: ['sunlight', 'erosion', 'harvest', 'seeds'], answer: 1, explain: 'אדמה חיה מחזיקה מים ועומדת בפני סחיפה.' },
      { c: 'Listen to part of a lecture on jury trials.', icon: '⚖️', script: 'The jury is often praised as the conscience of the community, yet its verdicts can be swayed by factors that have nothing to do with evidence, such as the confidence of a witness or the attractiveness of a defendant. Legal systems accept this imperfection because the alternative, judgment by officials alone, concentrates power in a way that history has shown to be —', options: ['efficient', 'dangerous', 'inexpensive', 'popular'], answer: 1, explain: 'ריכוז כוח שיפוטי בידי פקידים בלבד הוכח כמסוכן.' },
      { c: 'Listen to part of a lecture on ice cores.', icon: '🧊', script: 'Deep in Greenland and Antarctica, the ice is a library. Each year\u2019s snowfall compresses into a layer, trapping tiny bubbles of ancient air. By drilling down and analyzing these bubbles, scientists can measure the atmosphere of a hundred thousand years ago directly, rather than guessing. The record shows that today\u2019s carbon dioxide levels exceed anything in that entire span, and that the rise has been —', options: ['gradual', 'remarkably rapid', 'impossible to measure', 'caused by volcanoes alone'], answer: 1, explain: 'רמות הפחמן הדו־חמצני כיום חסרות תקדים והעלייה מהירה מאוד.' },
    ],
  },
};

// Build the two experimental listening sections for a level. `variant`
// rotates the material so different exams use different clips.
export function listeningSections(level, variant = 0) {
  const data = DATA[level] || DATA.medium;
  const clips = data.lecture[variant % data.lecture.length];
  const lecture = {
    type: 'listen', minutes: 7, clips,
    questions: clips.flatMap((clip, ci) => clip.qs.map(item => ({ ...item, clip: ci }))),
  };
  const contItems = Array.from({ length: 4 }, (_, i) => data.cont[(variant * 4 + i) % data.cont.length]);
  const continuation = {
    type: 'listenCont', minutes: 4,
    clips: contItems.map(item => ({
      c: item.c, icon: item.icon,
      lines: [[0, item.script]],
      continuation: true,
    })),
    questions: contItems.map((item, ci) => ({
      q: 'Choose the word or words which continue the recording most appropriately.',
      options: item.options, answer: item.answer, explain: item.explain, clip: ci,
    })),
  };
  return [lecture, continuation];
}
