import { BANK_EASY } from './bank-easy.js';
import { BANK_MEDIUM } from './bank-medium.js';
import { BANK_HARD } from './bank-hard.js';

const BASE_EXAMS = [
{id:"easy-1",level:"easy",title:"מבחן קל 1",sections:[
{type:"sc",minutes:4,questions:[
{q:"She was very ___ after the long walk, so she sat down to rest.",options:["tired","hungry for books","loud","careful"],answer:0,explain:"tired = עייפה, מתאים למנוחה אחרי הליכה."},
{q:"Please ___ the door when you leave the room.",options:["eat","close","read","sing"],answer:1,explain:"close the door = לסגור את הדלת."},
{q:"The baby is sleeping, so please speak ___.",options:["quickly","quietly","happily","brightly"],answer:1,explain:"quietly = בשקט, כדי לא להעיר את התינוק."},
{q:"My brother works in a hospital. He is a ___.",options:["teacher","farmer","doctor","driver"],answer:2,explain:"doctor = רופא, עובד בבית חולים."}]},
{type:"sc",minutes:4,questions:[
{q:"We need to buy milk, eggs and bread at the ___.",options:["library","supermarket","museum","park"],answer:1,explain:"supermarket = סופרמרקט, שם קונים מזון."},
{q:"It is raining today, so take an ___.",options:["umbrella","apple","chair","key"],answer:0,explain:"umbrella = מטרייה לגשם."},
{q:"The train was late, so we ___ for an hour at the station.",options:["waited","cooked","painted","slept well"],answer:0,explain:"waited = חיכינו בתחנה."},
{q:"He speaks English very ___, without mistakes.",options:["badly","well","slowly always","never"],answer:1,explain:"well = היטב, בלי טעויות."}]},
{type:"rc",minutes:15,passage:"Many people think that drinking water is simple, but doctors say that the amount of water we drink every day is very important for our health. Our bodies are made mostly of water, and we lose water when we breathe, sweat and go to the bathroom. If we do not drink enough, we may feel tired, get a headache, or find it hard to think clearly. For most adults, doctors suggest drinking about six to eight glasses of water a day. However, people who exercise or work outside in hot weather need even more. Fruits and vegetables also contain water, so eating them helps too. Tea and coffee give us liquid, but water is still the best choice because it has no sugar and no calories. A good way to remember to drink is to keep a bottle of water on your desk or in your bag. When you feel thirsty, your body is already telling you that it needs water, so it is better to drink regularly during the day and not wait until you are very thirsty.",questions:[
{q:"According to the passage, why is water important?",options:["It makes food taste better","Our bodies are made mostly of water","It helps us sleep longer","It is cheaper than tea"],answer:1,explain:"בקטע כתוב שגופנו מורכב ברובו ממים."},
{q:"What may happen if we do not drink enough water?",options:["We may feel tired","We will run faster","Our eyes will change color","We will not need food"],answer:0,explain:"מחסור במים עלול לגרום לעייפות וכאב ראש."},
{q:"How much water do doctors suggest for most adults?",options:["One glass a day","Two to three glasses","Six to eight glasses","Twenty glasses"],answer:2,explain:"ההמלצה היא שש עד שמונה כוסות ביום."},
{q:"Who needs more water than usual?",options:["People who read books","People who exercise in hot weather","People who sleep early","People who drink tea"],answer:1,explain:"מי שמתאמן או עובד בחוץ בחום צריך יותר."},
{q:"Why is water better than tea or coffee, according to the passage?",options:["It is hotter","It has no sugar and no calories","It is more expensive","It has a stronger taste"],answer:1,explain:"למים אין סוכר ואין קלוריות."}]},
{type:"sc",minutes:4,questions:[
{q:"The children played in the garden all ___.",options:["morning","table","shoe","idea"],answer:0,explain:"all morning = כל הבוקר."},
{q:"She put the letter in an ___ and sent it by mail.",options:["envelope","bottle","garden","window"],answer:0,explain:"envelope = מעטפה למכתב."},
{q:"This bag is too ___ for me to carry. It weighs twenty kilos.",options:["light","heavy","empty","soft"],answer:1,explain:"heavy = כבד, עשרים קילו."},
{q:"We watched a funny film and ___ a lot.",options:["cried","laughed","slept","waited"],answer:1,explain:"laughed = צחקנו בסרט מצחיק."}]},
{type:"restate",minutes:6,questions:[
{q:"Tom is taller than Dan.",options:["Dan is taller than Tom","Tom and Dan are the same height","Dan is shorter than Tom","Tom is the shortest"],answer:2,explain:"אם טום גבוה מדן, דן נמוך מטום."},
{q:"She bought the dress because it was cheap.",options:["The dress was expensive, so she bought it","She bought the dress due to its low price","She did not buy the dress","The dress was cheap but ugly"],answer:1,explain:"because it was cheap = בגלל המחיר הנמוך."},
{q:"I have never visited London.",options:["I visit London often","I visited London once","I have not visited London at any time","I will visit London tomorrow"],answer:2,explain:"never = מעולם לא."}]},
{type:"restate",minutes:6,questions:[
{q:"The meeting will start at nine o'clock.",options:["The meeting ended at nine","The meeting is planned to begin at nine","The meeting starts every day","Nobody will come at nine"],answer:1,explain:"will start = עתיד להתחיל."},
{q:"Only students can enter this room.",options:["Everyone can enter this room","Students cannot enter this room","No one except students may enter this room","Teachers must enter this room"],answer:2,explain:"only students = רק סטודנטים."},
{q:"He forgot to bring his keys.",options:["He remembered his keys","He did not bring his keys because he forgot them","He lost his house","He brought extra keys"],answer:1,explain:"forgot to bring = שכח להביא."}]}
]},
{id:"easy-2",level:"easy",title:"מבחן קל 2",sections:[
{type:"sc",minutes:4,questions:[
{q:"The sun rises in the ___ and sets in the west.",options:["north","east","south","middle"],answer:1,explain:"השמש זורחת במזרח, east."},
{q:"I need a ___ to write my name on the form.",options:["spoon","pen","plate","shoe"],answer:1,explain:"pen = עט לכתיבה."},
{q:"Winter in Jerusalem can be very ___, so wear a coat.",options:["hot","cold","dry always","loud"],answer:1,explain:"cold = קר בחורף."},
{q:"She ___ her homework before dinner every day.",options:["does","makes a cake","goes","is"],answer:0,explain:"does homework = עושה שיעורי בית."}]},
{type:"sc",minutes:4,questions:[
{q:"The library is a quiet place where students can ___.",options:["shout","study","cook","drive"],answer:1,explain:"study = ללמוד בספרייה."},
{q:"Please turn off the ___ when you leave; we want to save electricity.",options:["light","water bottle","book","music only"],answer:0,explain:"turn off the light = לכבות את האור."},
{q:"He was ___ to see his old friend after many years.",options:["sad","happy","angry","afraid of him"],answer:1,explain:"happy = שמח לראות חבר ותיק."},
{q:"The bus stops ___ the school, so children do not walk far.",options:["under","in front of","inside a box","behind the moon"],answer:1,explain:"in front of = מול בית הספר."}]},
{type:"rc",minutes:15,passage:"In many cities, more and more people are riding bicycles to work or to school. One reason is that bicycles do not need petrol, so they are cheap to use. Another reason is that riding a bicycle is good exercise and helps people stay healthy. In busy streets, a bicycle can sometimes move faster than a car because cars often wait in long lines of traffic. Cities are also building special paths for bicycles so that riders will be safer. However, riding in a city is not always easy. In winter, the weather may be cold and rainy, and riders need warm clothes and lights. Some people also worry about safety because cars and buses are much bigger than bicycles. For this reason, it is important for riders to wear a helmet and to follow the rules of the road. Drivers, too, must learn to share the road and look carefully before they turn. With good paths and careful drivers and riders, bicycles can be a clean and healthy way to travel in the city.",questions:[
{q:"Why are bicycles cheap to use?",options:["They are made of gold","They do not need petrol","They are very big","They need no rider"],answer:1,explain:"אופניים אינם צריכים דלק."},
{q:"How can a bicycle sometimes be faster than a car in the city?",options:["It can fly","Cars wait in traffic","It has a stronger engine","Roads are empty"],answer:1,explain:"מכוניות מחכות בפקקים."},
{q:"Why are cities building special bicycle paths?",options:["To make riders safer","To stop all cars","To sell more petrol","To make streets longer"],answer:0,explain:"שבילים מיוחדים לבטיחות הרוכבים."},
{q:"What problem is mentioned about winter riding?",options:["Too much sun","Cold and rainy weather","No bicycles in shops","Roads become shorter"],answer:1,explain:"בחורף קר וגשום."},
{q:"What should riders wear for safety?",options:["A suit","A helmet","Glasses only","A hat of paper"],answer:1,explain:"helmet = קסדה."}]},
{type:"sc",minutes:4,questions:[
{q:"We eat breakfast in the morning and ___ in the evening.",options:["dinner","lunch box","breakfast again","snack only"],answer:0,explain:"dinner = ארוחת ערב."},
{q:"The cat is ___ the table, hiding from the dog.",options:["under","between the sky","on top of the roof only","inside the book"],answer:0,explain:"under the table = מתחת לשולחן."},
{q:"She has long hair and blue ___.",options:["eyes","hands only","shoes","ears of wood"],answer:0,explain:"blue eyes = עיניים כחולות."},
{q:"If you do not know a word, look it up in a ___.",options:["dictionary","kitchen","garden","car"],answer:0,explain:"dictionary = מילון."}]},
{type:"restate",minutes:6,questions:[
{q:"The book was so interesting that I read it in one day.",options:["The book was boring","I read the book quickly because it interested me greatly","I did not read the book","The book took a year to read"],answer:1,explain:"so interesting that = כל כך מעניין עד ש..."},
{q:"You must not smoke in the hospital.",options:["Smoking is allowed in the hospital","Smoking is forbidden in the hospital","You should smoke outside only on Sundays","Doctors smoke in the hospital"],answer:1,explain:"must not = אסור."},
{q:"She arrived late because the bus was slow.",options:["The slow bus caused her late arrival","She drove the bus","She arrived early","The bus was fast"],answer:0,explain:"because = בגלל האוטובוס האיטי."}]},
{type:"restate",minutes:6,questions:[
{q:"This is the best film I have ever seen.",options:["I have seen many better films","No film I have seen is better than this one","I have never seen a film","This film is the worst"],answer:1,explain:"the best ever = הטוב ביותר שראיתי."},
{q:"He asked me to help him with the bags.",options:["He helped me with the bags","He requested my help with the bags","He refused to help","He bought new bags"],answer:1,explain:"asked me to help = ביקש ממני לעזור."},
{q:"The shop closes at eight, so hurry.",options:["The shop opens at eight","We have plenty of time","We should hurry because the shop will close at eight","The shop is already closed forever"],answer:2,explain:"so hurry = לכן מהר."}]}
]},
{id:"easy-3",level:"easy",title:"מבחן קל 3",sections:[
{type:"sc",minutes:4,questions:[
{q:"My father ___ to work by bus every morning.",options:["goes","go","going yesterday","gone now"],answer:0,explain:"goes to work = נוסע לעבודה, גוף שלישי."},
{q:"The soup needs a little more ___; it has almost no taste.",options:["salt","water only","color","noise"],answer:0,explain:"salt = מלח לטעם."},
{q:"Children should brush their ___ twice a day.",options:["hair only","teeth","shoes","hands with soap only"],answer:1,explain:"brush teeth = לצחצח שיניים."},
{q:"We were ___ when the teacher said there would be no test.",options:["disappointed and sad only","glad","angry at the test","tired of school"],answer:1,explain:"glad = שמחים שאין מבחן."}]},
{type:"sc",minutes:4,questions:[
{q:"He put his money in his ___ so he would not lose it.",options:["wallet","plate","garden","shoe box only"],answer:0,explain:"wallet = ארנק."},
{q:"The road is wet and ___, so drive carefully.",options:["slippery","dry","wide only","quiet"],answer:0,explain:"slippery = חלקלק."},
{q:"She is learning to ___ the piano at music school.",options:["play","eat","read only","draw"],answer:0,explain:"play the piano = לנגן בפסנתר."},
{q:"There are seven days in a ___.",options:["month","week","year","hour"],answer:1,explain:"week = שבוע, שבעה ימים."}]},
{type:"rc",minutes:15,passage:"Dogs have lived with people for thousands of years, and today they are one of the most popular pets in the world. People first kept dogs to help them hunt and to guard their homes. Later, dogs also helped farmers move sheep and cows from place to place. Today, many dogs are simply friends who live in the house with the family. Dogs need food, water, exercise and love every day. A dog that stays alone all day without a walk may become sad or behave badly. Taking a dog for a walk is also good for the owner, because it gives him exercise and fresh air. Some dogs are trained to do special jobs. They can help blind people cross the street, find people after an earthquake, or work with the police. Training a dog takes time and patience, but dogs learn quickly when people are kind and clear. For many families, a dog is not just an animal; it becomes a true member of the family who is always happy to see them come home.",questions:[
{q:"Why did people first keep dogs?",options:["To help hunt and guard homes","To teach them to read","To sell them in shops","To fly with them"],answer:0,explain:"לציד ולשמירה על הבית."},
{q:"What do dogs need every day?",options:["Only toys","Food, water, exercise and love","A car","New clothes"],answer:1,explain:"מזון, מים, פעילות ואהבה."},
{q:"What may happen to a dog left alone all day?",options:["It may become sad","It will learn English","It will grow wings","It will cook dinner"],answer:0,explain:"כלב לבד עלול להיות עצוב."},
{q:"How can trained dogs help blind people?",options:["By reading books aloud","By helping them cross the street","By driving cars","By cooking for them"],answer:1,explain:"עוזרים לחצות את הרחוב."},
{q:"What is needed to train a dog, according to the passage?",options:["Time and patience","A lot of money only","A big house only","No love at all"],answer:0,explain:"זמן וסבלנות."}]},
{type:"sc",minutes:4,questions:[
{q:"The museum is ___ on Mondays, so visit on another day.",options:["open always","closed","full of people","new"],answer:1,explain:"closed = סגור בימי שני."},
{q:"I will call you ___ I arrive home.",options:["when","but","or","because of"],answer:0,explain:"when I arrive = כשאגיע."},
{q:"This shirt is too small. I need a ___ size.",options:["smaller","larger","shorter only","thinner"],answer:1,explain:"larger = גדול יותר."},
{q:"She cut the paper with a pair of ___.",options:["scissors","glasses","shoes","gloves"],answer:0,explain:"scissors = מספריים."}]},
{type:"restate",minutes:6,questions:[
{q:"Unless you study, you will not pass the test.",options:["If you study, you will fail","If you do not study, you will not pass","Studying is not needed","You already passed"],answer:1,explain:"unless = אם לא."},
{q:"The room was empty.",options:["Many people were in the room","There was nobody in the room","The room was full of furniture only","The room was large"],answer:1,explain:"empty = ריק מאנשים בהקשר זה."},
{q:"He is too young to drive a car.",options:["He drives very well","He cannot drive because of his young age","He is old enough to drive","He does not like cars"],answer:1,explain:"too young to = צעיר מדי כדי."}]},
{type:"restate",minutes:6,questions:[
{q:"She speaks both Hebrew and English.",options:["She speaks only Hebrew","She speaks Hebrew as well as English","She speaks neither language","She is learning to speak"],answer:1,explain:"both...and = גם וגם."},
{q:"The letter was written by my sister.",options:["My sister wrote the letter","I wrote to my sister","The letter was never written","My sister read the letter"],answer:0,explain:"סביל: המכתב נכתב על ידי אחותי."},
{q:"We decided to stay home because of the rain.",options:["The rain made us decide to stay home","We went out in the rain","We decided to travel","The rain stopped"],answer:0,explain:"because of the rain = בגלל הגשם."}]}
]},
{id:"medium-1",level:"medium",title:"מבחן בינוני 1",sections:[
{type:"sc",minutes:4,questions:[
{q:"The committee decided to ___ the meeting until next week because several members were absent.",options:["postpone","cancel forever","attend","announce loudly"],answer:0,explain:"postpone = לדחות למועד אחר."},
{q:"Her explanation was so ___ that everyone understood the problem immediately.",options:["confusing","clear","lengthy and vague","unlikely"],answer:1,explain:"clear = ברורה, לכן כולם הבינו."},
{q:"Despite the high price, the new phone is in great ___ and shops cannot keep it in stock.",options:["supply","demand","doubt","repair"],answer:1,explain:"in great demand = בביקוש רב."},
{q:"He apologized for the delay, which was caused by circumstances beyond his ___.",options:["control","knowledge only","house","opinion"],answer:0,explain:"beyond his control = מעבר לשליטתו."}]},
{type:"sc",minutes:4,questions:[
{q:"The company plans to ___ its staff by hiring fifty new workers this year.",options:["reduce","expand","dismiss","ignore"],answer:1,explain:"expand its staff = להרחיב את הצוות."},
{q:"Regular exercise can ___ the risk of heart disease.",options:["increase sharply","reduce","ignore","describe"],answer:1,explain:"reduce the risk = להפחית סיכון."},
{q:"The witness gave a detailed ___ of what he had seen that night.",options:["account","excuse","promise","receipt"],answer:0,explain:"account = תיאור / עדות מפורטת."},
{q:"She was ___ to accept the job because it required moving to another city.",options:["eager","reluctant","certain","proud"],answer:1,explain:"reluctant = מהססת / לא רוצה."}]},
{type:"rc",minutes:15,passage:"Sleep is often treated as a luxury in modern life, yet research shows that it plays a central role in learning and memory. During sleep, the brain does not simply switch off. Instead, it sorts through the information gathered during the day, strengthening some connections and weakening others. Students who sleep well after studying usually remember more than those who stay up all night. Lack of sleep also affects mood, attention and the ability to make decisions. A tired driver, for example, reacts more slowly and is more likely to make mistakes. Despite these findings, many teenagers go to bed late because of homework, social media and early school hours. Some experts therefore argue that secondary schools should start later in the morning. Others say that families should set firmer limits on screens at night. Both sides agree, however, that sleep should not be sacrificed lightly. Just as the body needs food and exercise, the mind needs regular rest in order to function at its best the following day.",questions:[
{q:"What does the brain do during sleep, according to the passage?",options:["It switches off completely","It sorts information from the day","It stops learning forever","It produces dreams only"],answer:1,explain:"המוח ממיין מידע שנאסף ביום."},
{q:"Students who sleep well after studying usually ___.",options:["remember less","remember more","forget everything","study less"],answer:1,explain:"שינה טובה משפרת זיכרון."},
{q:"Lack of sleep can affect ___.",options:["only height","mood, attention and decisions","eye color","the weather"],answer:1,explain:"חוסר שינה משפיע על מצב רוח וקשב."},
{q:"Why do many teenagers go to bed late?",options:["Homework, social media and early school hours","They sleep in class","They have no beds","Experts tell them to"],answer:0,explain:"שיעורים, רשתות חברתיות ושעות מוקדמות."},
{q:"What do both sides agree on?",options:["Schools should close","Sleep should not be sacrificed lightly","Screens are harmless","Teenagers need no sleep"],answer:1,explain:"אין לוותר על שינה בקלות."}]},
{type:"sc",minutes:4,questions:[
{q:"The new law aims to protect consumers from ___ advertising.",options:["honest","misleading","colorful","expensive"],answer:1,explain:"misleading = מטעה."},
{q:"He has a ___ for remembering names, even after meeting someone only once.",options:["weakness","gift","fear","habit of forgetting"],answer:1,explain:"a gift for = כישרון ל..."},
{q:"The results of the experiment were ___; they surprised even the researchers.",options:["expected","unexpected","ordinary","repeated"],answer:1,explain:"unexpected = בלתי צפויות."},
{q:"Please ___ your seat belt before the plane takes off.",options:["fasten","remove","buy","clean"],answer:0,explain:"fasten seat belt = לחגור חגורת בטיחות."}]},
{type:"restate",minutes:6,questions:[
{q:"Hardly had he arrived when the phone rang.",options:["He arrived long after the phone rang","The phone rang almost immediately after he arrived","He never arrived","The phone did not ring"],answer:1,explain:"hardly...when = בקושי הגיע וכבר צלצל."},
{q:"The project was completed ahead of schedule.",options:["The project finished earlier than planned","The project was cancelled","The project took longer than planned","No schedule existed"],answer:0,explain:"ahead of schedule = לפני המועד המתוכנן."},
{q:"She is by far the most experienced member of the team.",options:["She has little experience","She is much more experienced than the others","All members are equally experienced","She joined the team yesterday"],answer:1,explain:"by far the most = בהרבה הכי מנוסה."}]},
{type:"restate",minutes:6,questions:[
{q:"Not only did he pass the exam, but he also received the highest grade.",options:["He failed the exam","He passed and, in addition, got the best grade","He received a low grade","He did not take the exam"],answer:1,explain:"not only...but also = לא רק...אלא גם."},
{q:"The museum is worth visiting.",options:["The museum is expensive to enter","It is worthwhile to visit the museum","Nobody visits the museum","The museum is closed"],answer:1,explain:"worth visiting = כדאי לבקר."},
{q:"He denied having taken the money.",options:["He admitted taking the money","He said he had not taken the money","He returned the money","He asked for money"],answer:1,explain:"denied = הכחיש שלקח."}]}
]},
{id:"medium-2",level:"medium",title:"מבחן בינוני 2",sections:[
{type:"sc",minutes:4,questions:[
{q:"The city invested heavily in public transport in order to reduce traffic ___.",options:["congestion","safety","speed limits only","signs"],answer:0,explain:"traffic congestion = עומס תנועה."},
{q:"His argument was ___ by strong evidence from several studies.",options:["weakened","supported","ignored completely","repeated"],answer:1,explain:"supported by evidence = נתמך בראיות."},
{q:"She speaks French fluently, ___ she lived in Paris for ten years.",options:["although","since","unless","despite"],answer:1,explain:"since = מאחר שגרה בפריז."},
{q:"The medicine should be taken twice a day, preferably ___ meals.",options:["between","under","against","without any"],answer:0,explain:"between meals = בין הארוחות."}]},
{type:"sc",minutes:4,questions:[
{q:"The author is known for her ___ descriptions of village life.",options:["vivid","dull","brief and empty","technical only"],answer:0,explain:"vivid = חיות ומלאות פרטים."},
{q:"We must take into ___ the cost of maintenance before buying the machine.",options:["account","place","charge of","part"],answer:0,explain:"take into account = להביא בחשבון."},
{q:"The child was ___ of the dark and refused to sleep alone.",options:["fond","afraid","proud","aware only"],answer:1,explain:"afraid of = מפחד מ..."},
{q:"Prices have risen ___ over the past year, making life harder for families.",options:["sharply","barely","rarely","gently only"],answer:0,explain:"risen sharply = עלו בחדות."}]},
{type:"rc",minutes:15,passage:"For centuries, maps were drawn by hand and often contained serious errors. Coastlines were guessed, mountains were placed in the wrong location, and some islands that did not exist appeared on maps for generations. The invention of accurate measuring instruments gradually changed this situation. Sailors learned to determine their position using the stars, and surveyors measured land with increasing precision. In the twentieth century, photographs taken from airplanes allowed mapmakers to see large areas at once. Today, satellites provide detailed images of almost every part of the earth, and digital maps can be updated within days when a new road is built. Yet modern maps are not perfect. They still involve choices: which details to show, which to leave out, and how to represent a round earth on a flat surface. Every map therefore tells a story about what its makers considered important. Understanding those choices helps us use maps wisely rather than treating them as exact copies of reality.",questions:[
{q:"What problem did old hand-drawn maps often have?",options:["They were too colorful","They contained serious errors","They were too small to read","They showed satellites"],answer:1,explain:"מפות ישנות הכילו טעויות חמורות."},
{q:"How did sailors learn to determine their position?",options:["By using the stars","By asking other ships only","By guessing coastlines","By using digital maps"],answer:0,explain:"בעזרת הכוכבים."},
{q:"What did airplane photographs allow mapmakers to do?",options:["See large areas at once","Draw by hand faster","Remove mountains","Stop surveying"],answer:0,explain:"לראות שטחים גדולים בבת אחת."},
{q:"Why can digital maps be updated quickly?",options:["Satellites provide detailed images","Roads never change","Paper is cheap","Sailors report changes"],answer:0,explain:"לוויינים מספקים תמונות מפורטות."},
{q:"According to the passage, every map ___.",options:["is an exact copy of reality","reflects choices about what is important","is drawn by hand","contains imaginary islands"],answer:1,explain:"כל מפה משקפת בחירות של יוצריה."}]},
{type:"sc",minutes:4,questions:[
{q:"He was forced to ___ his plans when the flight was cancelled.",options:["change","keep exactly","announce","enjoy"],answer:0,explain:"נאלץ לשנות תוכניות."},
{q:"The lecture was ___; many students struggled to stay awake.",options:["fascinating","tedious","brief","interactive"],answer:1,explain:"tedious = משעממת ומייגעת."},
{q:"Good communication is ___ for a successful team.",options:["essential","optional and harmful","rare","impossible"],answer:0,explain:"essential = חיונית."},
{q:"She ___ a deep breath before beginning her speech.",options:["took","made a noise","held a book","gave"],answer:0,explain:"took a deep breath = נשמה עמוק."}]},
{type:"restate",minutes:6,questions:[
{q:"The more you practice, the better you become.",options:["Practice makes you worse","Increased practice leads to improvement","You should not practice","Practice has no effect"],answer:1,explain:"the more...the better = ככל שמתרגלים משתפרים."},
{q:"He is likely to win the competition.",options:["He will certainly lose","He will probably win","He has already won","He refuses to compete"],answer:1,explain:"likely = סביר שינצח."},
{q:"Despite his wealth, he lives a simple life.",options:["Because he is rich, he lives simply","Although he is wealthy, his life is simple","He is poor and simple","Wealth made his life complex"],answer:1,explain:"despite = למרות עושרו."}]},
{type:"restate",minutes:6,questions:[
{q:"The instructions were too complicated for the children to follow.",options:["The children followed the instructions easily","The children could not follow the instructions because they were so complicated","The instructions were simple","The children wrote the instructions"],answer:1,explain:"too complicated to follow = מסובכות מדי."},
{q:"She had her car repaired yesterday.",options:["She repaired the car herself","Someone repaired her car for her yesterday","She bought a new car","Her car was not repaired"],answer:1,explain:"had her car repaired = תיקנו לה את הרכב."},
{q:"I would rather stay home than go out tonight.",options:["I prefer staying home tonight","I must go out tonight","I dislike staying home","Going out is my preference"],answer:0,explain:"would rather = מעדיף."}]}
]},
{id:"medium-3",level:"medium",title:"מבחן בינוני 3",sections:[
{type:"sc",minutes:4,questions:[
{q:"The new treatment proved ___ in reducing patients' pain.",options:["effective","useless","harmful only","expensive and unknown"],answer:0,explain:"effective = יעיל בהפחתת כאב."},
{q:"She was praised for her ___ in dealing with a difficult customer.",options:["impatience","patience","anger","silence only"],answer:1,explain:"patience = סבלנות."},
{q:"The road was closed ___ an accident near the bridge.",options:["due to","in spite of","instead of","apart from"],answer:0,explain:"due to = בגלל תאונה."},
{q:"He tends to ___ his keys, so he keeps a spare pair at the office.",options:["lose","find always","sell","label"],answer:0,explain:"tends to lose = נוטה לאבד."}]},
{type:"sc",minutes:4,questions:[
{q:"The museum's collection includes ___ coins from the Roman period.",options:["ancient","modern plastic","ordinary new","foreign only"],answer:0,explain:"ancient = עתיקים מהתקופה הרומית."},
{q:"We need to find a ___ to the problem before the deadline.",options:["solution","question only","delay","complaint"],answer:0,explain:"solution = פתרון."},
{q:"Her voice was barely ___ above the noise of the crowd.",options:["audible","visible","readable","touchable"],answer:0,explain:"audible = נשמעת."},
{q:"The manager ___ that all employees attend the safety course.",options:["insisted","denied","forgot","hoped only"],answer:0,explain:"insisted that = התעקש ש..."},
]},
{type:"rc",minutes:15,passage:"Bees are small insects, but their role in nature and farming is enormous. As bees move from flower to flower collecting nectar, they carry pollen that allows many plants to produce seeds and fruit. Without this pollination, crops such as apples, almonds and cucumbers would yield far less. In recent decades, however, bee populations have declined in many regions. Scientists point to several causes, including diseases, loss of wild flowers, and certain pesticides that harm bees even in small amounts. Farmers and gardeners can help by planting flowers that bloom at different times of the year, providing bees with food over a long season. Reducing pesticide use and leaving some wild areas untouched also make a difference. Protecting bees is therefore not only a matter of caring for nature; it is also a practical step toward securing our own food supply. A world with fewer bees would be a world with fewer choices on our plates and higher prices in our shops.",questions:[
{q:"How do bees help plants produce fruit?",options:["By eating the seeds","By carrying pollen between flowers","By watering the soil","By building nests in trees"],answer:1,explain:"דבורים מעבירות אבקה בין פרחים."},
{q:"What would happen without pollination to crops like apples?",options:["They would yield far less","They would grow faster","They would need no water","They would change color"],answer:0,explain:"היבול היה קטן בהרבה."},
{q:"Which is NOT mentioned as a cause of bee decline?",options:["Diseases","Loss of wild flowers","Certain pesticides","Too many gardens"],answer:3,explain:"גינות רבות אינן סיבה; השאר כן."},
{q:"How can gardeners help bees?",options:["Plant flowers blooming at different times","Use more pesticides","Remove all wild areas","Keep bees indoors"],answer:0,explain:"פרחים בעונות שונות מספקים מזון."},
{q:"Protecting bees is also important because ___.",options:["it secures our food supply","bees make honey only","it lowers the temperature","farmers dislike fruit"],answer:0,explain:"הגנה על דבורים מבטיחה מזון."}]},
{type:"sc",minutes:4,questions:[
{q:"The company suffered heavy ___ during the economic crisis.",options:["losses","profits only","praise","growth"],answer:0,explain:"heavy losses = הפסדים כבדים."},
{q:"She answered the question ___ , without hesitation.",options:["confidently","nervously only","silently","rarely"],answer:0,explain:"confidently = בביטחון."},
{q:"The two brothers look alike, but their personalities are quite ___.",options:["identical","different","similar in every way","unknown"],answer:1,explain:"different personalities = אישיויות שונות."},
{q:"Please ___ me to call the doctor tomorrow morning.",options:["remind","forget","allow only","prevent"],answer:0,explain:"remind me = הזכר לי."}]},
{type:"restate",minutes:6,questions:[
{q:"He succeeded in passing the difficult exam.",options:["He failed the exam","He managed to pass the exam","The exam was easy","He did not take the exam"],answer:1,explain:"succeeded in = הצליח לעבור."},
{q:"The film, which was made in 1960, is still popular today.",options:["The film was made recently","Although made in 1960, the film remains popular","Nobody watches the film","The film was made today"],answer:1,explain:"סרט מ־1960 ועדיין פופולרי."},
{q:"She was accused of stealing the documents.",options:["She admitted stealing","People claimed she had stolen the documents","She returned the documents","She wrote the documents"],answer:1,explain:"accused of = הואשמה בגניבה."}]},
{type:"restate",minutes:6,questions:[
{q:"No sooner had the rain stopped than the children went outside.",options:["The children went out during the rain","As soon as the rain stopped, the children went out","The rain never stopped","The children stayed inside"],answer:1,explain:"no sooner...than = מיד כשפסק הגשם."},
{q:"It is high time we left.",options:["We should leave now; we are already late","We left early","There is plenty of time","We will never leave"],answer:0,explain:"high time = הגיע הזמן, כבר מאוחר."},
{q:"The report is to be submitted by Friday.",options:["The report was submitted last Friday","The report must be submitted no later than Friday","Friday is a holiday","Nobody will submit the report"],answer:1,explain:"is to be submitted by = יש להגיש עד יום שישי."}]}
]},
{id:"hard-1",level:"hard",title:"מבחן קשה 1",sections:[
{type:"sc",minutes:4,questions:[
{q:"The minister's remarks were deliberately ___, leaving journalists unsure what policy would actually be adopted.",options:["ambiguous","forthright","concise and precise","unanimous"],answer:0,explain:"ambiguous = דו־משמעיות במכוון."},
{q:"Far from being ___, the discovery merely confirmed what scientists had long suspected.",options:["revolutionary","predictable","trivial","controversial only"],answer:0,explain:"far from revolutionary = רחוק מלהיות מהפכני."},
{q:"The novel's protagonist is torn between loyalty to his family and his ___ to tell the truth.",options:["reluctance","obligation","inability only","tendency to lie"],answer:1,explain:"obligation = חובה לומר אמת."},
{q:"Scarce resources must be allocated ___ if the project is to succeed.",options:["haphazardly","judiciously","reluctantly only","secretly"],answer:1,explain:"judiciously = בתבונה ובשיקול דעת."}]},
{type:"sc",minutes:4,questions:[
{q:"His criticism, though harsh, was not entirely ___; several of his points were valid.",options:["unfounded","accurate in all respects","welcome","original"],answer:0,explain:"not entirely unfounded = לא לגמרי חסרת בסיס."},
{q:"The ancient manuscript had deteriorated to such an extent that much of the text was ___.",options:["illegible","immaculate","preserved perfectly","translated"],answer:0,explain:"illegible = לא קריא."},
{q:"She has an ___ ability to remain calm under pressure.",options:["ordinary","uncanny","limited","occasional only"],answer:1,explain:"uncanny ability = יכולת יוצאת דופן."},
{q:"The committee's decision was met with widespread ___, particularly from those directly affected.",options:["approval","dismay","indifference only","curiosity"],answer:1,explain:"dismay = אכזבה וזעזוע."}]},
{type:"rc",minutes:15,passage:"The idea that language shapes thought has fascinated philosophers and linguists for more than a century. According to a strong version of this claim, speakers of different languages literally perceive the world in different ways because their grammars force them to attend to different features of reality. A language that requires speakers to specify whether an event was witnessed directly, for example, might make its speakers more attentive to sources of information. Critics reply that such claims are easily exaggerated: people can usually express in one language what they can express in another, even if it takes more words. Recent experimental work suggests a middle position. Language does not imprison thought, but habitual patterns of speaking can influence memory, categorization and even spatial reasoning in measurable ways. Bilingual speakers sometimes shift their judgments depending on the language in which a task is presented. The debate therefore continues, not over whether language matters at all, but over how deeply and in which domains its influence extends.",questions:[
{q:"According to the strong version of the claim, language ___.",options:["has no effect on thought","makes speakers perceive the world differently","is identical in all cultures","prevents communication"],answer:1,explain:"הגרסה החזקה: שפה מעצבת תפיסה."},
{q:"The example of witnessed events suggests speakers may become more attentive to ___.",options:["colors","sources of information","grammar rules only","pronunciation"],answer:1,explain:"מקורות המידע."},
{q:"Critics argue that ___.",options:["translation is impossible","ideas can usually be expressed in another language","grammar never matters","bilinguals cannot think"],answer:1,explain:"אפשר להביע רעיון בשפה אחרת, גם ביותר מילים."},
{q:"Recent research supports which position?",options:["Language completely imprisons thought","Language has no influence at all","Language influences thought in measurable but limited ways","Only bilinguals are affected"],answer:2,explain:"עמדת ביניים: השפעה מדידה אך מוגבלת."},
{q:"The current debate is mainly about ___.",options:["whether language exists","how deep and where language influence extends","which language is best","how to teach grammar"],answer:1,explain:"הוויכוח על עומק ההשפעה ותחומיה."}]},
{type:"sc",minutes:4,questions:[
{q:"The company's profits have ___ despite a decline in sales, thanks to drastic cost cutting.",options:["plummeted","soared","stagnated only","vanished"],answer:1,explain:"soared = זינקו למרות ירידת מכירות."},
{q:"He is ___ opposed to any compromise on the issue.",options:["vehemently","mildly and secretly","occasionally","reluctantly only"],answer:0,explain:"vehemently opposed = מתנגד בתוקף."},
{q:"The evidence presented was largely ___, based on second-hand reports rather than direct observation.",options:["conclusive","circumstantial","overwhelming","irrefutable"],answer:1,explain:"circumstantial = נסיבתית, לא ישירה."},
{q:"Her argument rests on the ___ assumption that economic growth automatically reduces inequality.",options:["questionable","proven beyond doubt","modest only","recent"],answer:0,explain:"questionable assumption = הנחה מפוקפקת."}]},
{type:"restate",minutes:6,questions:[
{q:"Were it not for his intervention, the negotiations would have collapsed.",options:["His intervention caused the collapse","Without his intervention, the negotiations would have failed","He refused to intervene","The negotiations succeeded without him"],answer:1,explain:"were it not for = אלמלא התערבותו."},
{q:"The findings, albeit preliminary, are encouraging.",options:["The findings are final and discouraging","Although preliminary, the findings give reason for hope","The findings were ignored","Preliminary findings are always false"],answer:1,explain:"albeit = אף על פי ש..."},
{q:"She takes pride in her work.",options:["She is ashamed of her work","She is proud of her work","She works quickly","She dislikes her job"],answer:1,explain:"takes pride in = גאה בעבודתה."}]},
{type:"restate",minutes:6,questions:[
{q:"Little did he know that his decision would change his life.",options:["He knew exactly what would happen","He had no idea his decision would change his life","His decision changed nothing","He made a small decision"],answer:1,explain:"little did he know = לא ידע כלל."},
{q:"The book is as interesting as it is informative.",options:["The book is neither interesting nor informative","The book is both interesting and informative to the same degree","The book is only informative","Interest matters more than information"],answer:1,explain:"as...as = מעניין במידה שהוא מלמד."},
{q:"He is not so much lazy as disorganized.",options:["He is very lazy","His problem is disorganization rather than laziness","He is organized and hardworking","Laziness and disorganization are identical"],answer:1,explain:"not so much X as Y = לא כל כך X כמו Y."}]}
]},
{id:"hard-2",level:"hard",title:"מבחן קשה 2",sections:[
{type:"sc",minutes:4,questions:[
{q:"The author's prose is characterized by a ___ elegance that belies the complexity of her ideas.",options:["deceptive","clumsy","verbose only","obscure"],answer:0,explain:"deceptive elegance = אלגנטיות מטעה, מסתירה מורכבות."},
{q:"Public trust in the institution has been ___ by a series of scandals.",options:["restored","eroded","strengthened","ignored"],answer:1,explain:"eroded = נשחק האמון."},
{q:"He gave a ___ account of the events, omitting any detail that might incriminate him.",options:["comprehensive","selective","impartial","tedious only"],answer:1,explain:"selective account = תיאור סלקטיבי."},
{q:"The treatment is effective, ___ it is administered early enough.",options:["provided that","unless only","despite","whereas"],answer:0,explain:"provided that = בתנאי שיינתן מוקדם."}]},
{type:"sc",minutes:4,questions:[
{q:"Her success can be attributed largely to her ___ determination in the face of repeated failure.",options:["wavering","unwavering","occasional","reluctant"],answer:1,explain:"unwavering = נחישות בלתי מתפשרת."},
{q:"The report paints a ___ picture of the economy, warning of rising unemployment.",options:["rosy","grim","neutral only","humorous"],answer:1,explain:"grim picture = תמונה קודרת."},
{q:"He was ___ from the competition for violating its rules.",options:["disqualified","commended","selected","exempted only"],answer:0,explain:"disqualified = נפסל מהתחרות."},
{q:"The two theories are not mutually ___; both may contain elements of truth.",options:["exclusive","supportive only","identical","relevant"],answer:0,explain:"mutually exclusive = סותרות זו את זו."}]},
{type:"rc",minutes:15,passage:"Urban trees are often planted for their beauty, but their practical benefits are far more extensive. A mature tree can cool the air around it by several degrees, reducing the energy needed for air conditioning in nearby buildings. Tree roots absorb rainwater, easing pressure on drainage systems during storms, while leaves filter dust and other pollutants from the air. Neighborhoods with abundant greenery also tend to report lower levels of stress and greater social cohesion, perhaps because shaded streets invite people to walk and meet outdoors. Yet maintaining urban forests is not straightforward. Trees must compete with pavements, pipes and buildings for space, and species poorly suited to local conditions may die within a few years. Planting a tree is therefore only the beginning; watering, pruning and protection during construction determine whether it will survive to maturity. Cities that treat trees as essential infrastructure, rather than decoration, are more likely to secure their long-term benefits.",questions:[
{q:"How can a mature tree reduce energy use?",options:["By producing electricity","By cooling nearby air","By blocking all sunlight forever","By replacing buildings"],answer:1,explain:"עץ בוגר מקרר את האוויר ומפחית מיזוג."},
{q:"Tree roots help during storms by ___.",options:["absorbing rainwater","blocking drains","attracting lightning","growing faster"],answer:0,explain:"שורשים סופגים מי גשם."},
{q:"Green neighborhoods tend to report ___.",options:["higher stress","lower stress and greater social cohesion","less walking","more pollution"],answer:1,explain:"פחות מתח ולכידות חברתית גבוהה."},
{q:"Why might a planted tree die within a few years?",options:["It is poorly suited to local conditions","It receives too much care","Streets are too shaded","People walk outdoors"],answer:0,explain:"מין שלא מתאים לתנאים המקומיים."},
{q:"The author argues cities should treat trees as ___.",options:["decoration","essential infrastructure","a temporary expense","private property only"],answer:1,explain:"תשתית חיונית, לא קישוט."}]},
{type:"sc",minutes:4,questions:[
{q:"The negotiations reached an ___ when neither side would concede further.",options:["agreement","impasse","breakthrough","compromise"],answer:1,explain:"impasse = מבוי סתום."},
{q:"His remarks were intended as a compliment, but she took ___ at them.",options:["pleasure only","offence","part","place"],answer:1,explain:"took offence = נעלבה."},
{q:"The data are ___ to draw firm conclusions; a larger sample is needed.",options:["sufficient","insufficient","irrelevant only","conclusive"],answer:1,explain:"insufficient = לא מספיקים למסקנות."},
{q:"She has a ___ memory for faces, recognizing people she met decades ago.",options:["photographic","failing","selective only","ordinary"],answer:0,explain:"photographic memory = זיכרון צילומי."}]},
{type:"restate",minutes:6,questions:[
{q:"Not until midnight did he return home.",options:["He returned before midnight","He returned home only at midnight","He never returned","Midnight was early for him"],answer:1,explain:"not until = רק בחצות חזר."},
{q:"The policy, however well-intentioned, proved counterproductive.",options:["The policy succeeded because of good intentions","Despite good intentions, the policy had the opposite effect","The policy had no intention","Counterproductive policies are intended"],answer:1,explain:"however well-intentioned = למרות הכוונות הטובות."},
{q:"He is thought to have left the country.",options:["He definitely stayed","People believe he left the country","He thought about leaving only","Nobody thinks about him"],answer:1,explain:"is thought to have left = סבורים שעזב."}]},
{type:"restate",minutes:6,questions:[
{q:"She would have helped if she had known.",options:["She knew and helped","She did not know, so she did not help","She will help tomorrow","Knowing would not matter"],answer:1,explain:"תנאי עבר לא מציאותי: לא ידעה, לא עזרה."},
{q:"The more elaborate the plan, the greater the risk of failure.",options:["Simple plans always fail","As plans become more elaborate, failure becomes more likely","Elaborate plans eliminate risk","Risk is unrelated to plans"],answer:1,explain:"ככל שהתוכנית מורכבת, הסיכון גדל."},
{q:"He denied the charge, insisting he was elsewhere at the time.",options:["He admitted the charge","He claimed he was not there and rejected the accusation","He was present and silent","Elsewhere is a place he owns"],answer:1,explain:"הכחיש וטען שהיה במקום אחר."}]}
]},
{id:"hard-3",level:"hard",title:"מבחן קשה 3",sections:[
{type:"sc",minutes:4,questions:[
{q:"The historian's account, though meticulously researched, is ___ by her evident sympathy for her subject.",options:["undermined","enhanced in objectivity","abbreviated only","translated"],answer:0,explain:"undermined = נפגעת בגלל אהדה גלויה."},
{q:"He spoke with such ___ that even his opponents were momentarily persuaded.",options:["hesitation","conviction","confusion","indifference"],answer:1,explain:"conviction = שכנוע וביטחון."},
{q:"The drug's side effects are generally mild, but in rare cases they can be ___.",options:["trivial","severe","beneficial only","unnoticed"],answer:1,explain:"severe = חמורות במקרים נדירים."},
{q:"A ___ of evidence suggests that the climate is changing faster than previously thought.",options:["scarcity","wealth","lack only","fragment"],answer:1,explain:"a wealth of evidence = שפע ראיות."}]},
{type:"sc",minutes:4,questions:[
{q:"The artist's later works are ___ by a simplicity absent from her early paintings.",options:["marred","characterized","concealed only","rejected"],answer:1,explain:"characterized by = מאופיינות בפשטות."},
{q:"He was ___ to criticism, often reacting defensively to even mild suggestions.",options:["indifferent","sensitive","immune only","grateful always"],answer:1,explain:"sensitive to criticism = רגיש לביקורת."},
{q:"The proposal was rejected on the ___ that it would cost too much.",options:["grounds","basis of praise","condition only","hope"],answer:0,explain:"on the grounds that = בנימוק ש..."},
{q:"Her voice ___ as she described the accident, betraying her distress.",options:["steadied","trembled","rose in laughter","fell silent only"],answer:1,explain:"trembled = רעדה ממצוקה."}]},
{type:"rc",minutes:15,passage:"Historians once relied primarily on written documents, but the material remains of the past can be equally revealing. A discarded bottle, a worn coin or the foundations of a demolished house may tell us how ordinary people lived in ways that official records do not. Such objects are especially valuable because they were not created to impress future generations; they reflect daily habits rather than deliberate self-presentation. Interpreting them, however, requires caution. An object found in a particular place may have been moved, reused or preserved by chance while similar items decayed. Archaeologists therefore record not only the object itself but also its context: the layer of soil in which it lay and the other items found beside it. Without that context, even a spectacular artifact can mislead. With it, humble remains can reconstruct diets, trade routes and technologies, giving voice to people who left no written testimony of their own.",questions:[
{q:"Why are material remains valuable to historians?",options:["They were made to impress the future","They reflect daily habits of ordinary people","They are always complete","They replace all documents"],answer:1,explain:"שרידים חומריים משקפים הרגלי יום־יום."},
{q:"Official records may fail to show ___.",options:["how ordinary people lived","dates of battles only","names of kings","anything at all"],answer:0,explain:"רשומות רשמיות לא תמיד מראות חיי אנשים פשוטים."},
{q:"Why must material evidence be interpreted cautiously?",options:["Objects may have been moved or preserved by chance","Objects always lie","Soil destroys everything","Archaeologists dislike objects"],answer:0,explain:"חפץ עלול לזוז או להשתמר במקרה."},
{q:"What does context include?",options:["Only the object's price","Soil layer and nearby items","The historian's opinion","Future plans"],answer:1,explain:"שכבת האדמה וחפצים סמוכים."},
{q:"Humble remains can help reconstruct ___.",options:["only royal palaces","diets, trade routes and technologies","future weather","written testimony"],answer:1,explain:"תזונה, מסחר וטכנולוגיות."}]},
{type:"sc",minutes:4,questions:[
{q:"The committee was ___ in its support for the reform, voting unanimously in favor.",options:["divided","united","hesitant only","silent"],answer:1,explain:"united, unanimously = מאוחדת פה אחד."},
{q:"His explanation was so ___ that it raised more questions than it answered.",options:["lucid","convoluted","brief only","convincing"],answer:1,explain:"convoluted = מפותל ומסובך."},
{q:"The company sought to ___ its reputation after the scandal.",options:["restore","ruin further","ignore only","sell"],answer:0,explain:"restore reputation = לשקם מוניטין."},
{q:"She is ___ in several languages, including Arabic and Russian.",options:["fluent","silent only","hesitant","literate in none"],answer:0,explain:"fluent in = שולטת בשפות."}]},
{type:"restate",minutes:6,questions:[
{q:"Try as he might, he could not open the door.",options:["He opened the door easily","Despite his efforts, he could not open the door","He did not try","The door was already open"],answer:1,explain:"try as he might = למרות כל מאמציו."},
{q:"The success of the venture depends on securing sufficient funding.",options:["Funding is irrelevant to success","The venture will succeed only if enough funding is obtained","The venture has already succeeded","Funding guarantees failure"],answer:1,explain:"depends on = תלוי בהשגת מימון."},
{q:"He was the last person I expected to see there.",options:["I fully expected to see him there","I did not expect to see him there at all","He arrived last","Everyone expected him"],answer:1,explain:"the last person I expected = הכי לא ציפיתי לראותו."}]},
{type:"restate",minutes:6,questions:[
{q:"No sooner had she spoken than she regretted her words.",options:["She regretted speaking immediately after doing so","She never spoke","Regret came long before speaking","Her words were planned"],answer:0,explain:"מיד אחרי שדיברה התחרטה."},
{q:"The theory has yet to be proven.",options:["The theory has been proven","The theory has not yet been proven","The theory is false","Proof is unnecessary"],answer:1,explain:"has yet to be = טרם הוכחה."},
{q:"He speaks English, let alone French.",options:["He speaks both languages fluently","He does not speak English, and certainly not French","French is his first language","He speaks French but not English"],answer:1,explain:"let alone = שלא לדבר על צרפתית."}]}
]}
];

// --- Generated exams -------------------------------------------------------
// Each level has a large original question bank (bank-*.js). Exams 4..20 of
// every level are assembled deterministically (seeded shuffle) from the bank,
// so exam "easy-7" is always the same exam — attempts/scores stay meaningful —
// while every exam is a different combination with no repeats inside it.
const BANKS = { easy: BANK_EASY, medium: BANK_MEDIUM, hard: BANK_HARD };
const LEVEL_HE = { easy: 'קל', medium: 'בינוני', hard: 'קשה' };
export const EXAMS_PER_LEVEL = 20;

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pickSeeded(pool, count, rand) {
  const idx = pool.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.slice(0, count).map(i => pool[i]);
}
function generatedExam(level, n) {
  const bank = BANKS[level];
  const seedBase = { easy: 1103515245, medium: 22695477, hard: 1566083941 }[level];
  const rand = mulberry32(seedBase + n * 2654435761);
  const sc = pickSeeded(bank.sc, 12, rand);
  const restate = pickSeeded(bank.restate, 6, rand);
  const rc = bank.rc[(n - 4) % bank.rc.length];
  return {
    id: `${level}-${n}`, level, title: `מבחן ${LEVEL_HE[level]} ${n}`,
    sections: [
      { type: 'sc', minutes: 4, questions: sc.slice(0, 4) },
      { type: 'sc', minutes: 4, questions: sc.slice(4, 8) },
      { type: 'rc', minutes: 15, passage: rc.passage, questions: rc.questions },
      { type: 'sc', minutes: 4, questions: sc.slice(8, 12) },
      { type: 'restate', minutes: 6, questions: restate.slice(0, 3) },
      { type: 'restate', minutes: 6, questions: restate.slice(3, 6) },
    ],
  };
}
const GENERATED_EXAMS = ['easy', 'medium', 'hard'].flatMap(level => {
  const baseCount = BASE_EXAMS.filter(e => e.level === level).length;
  return Array.from({ length: EXAMS_PER_LEVEL - baseCount }, (_, i) => generatedExam(level, baseCount + i + 1));
});

export const EXAMS = [...BASE_EXAMS, ...GENERATED_EXAMS]
  .sort((a, b) => a.level.localeCompare(b.level) || parseInt(a.id.split('-')[1]) - parseInt(b.id.split('-')[1]));
