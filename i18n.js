// i18n.js — Hebrew version of the Game Hub.
// The site is written in English; when Hebrew is on, this file swaps the text on the page
// (including text that appears later, like toasts and leaderboards) and turns the page right-to-left.
// To fix or add a translation, edit the lists below.

const KEY = "gh_lang";
// Pages under /he/ are the Hebrew copies made for search engines (see _tools/hebrew.mjs)
const ON_HE = typeof location !== "undefined" && /^\/he(\/|$)/.test(location.pathname);
const HE_LINK = /^\/(about|[A-Z][A-Za-z0-9]*\/[a-z0-9]+)?$/;
export function getLang() {
    if (ON_HE) return "he";
    try {
        const saved = localStorage.getItem(KEY);
        if (saved === "he" || saved === "en") return saved;
    } catch (e) {}
    return (navigator.language || "").toLowerCase().startsWith("he") ? "he" : "en";
}
export function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    if (ON_HE && l === "en") { location.href = (location.pathname.replace(/^\/he(\/index\.html)?/, "") || "/") + location.search + location.hash; return; }
    location.reload();
}

// ---------- Game names ----------
const NAMES = {
    "Noametry": "נועמטרי", "Space Shooter": "יורה החלל", "2048": "2048", "Brick Smash": "מנפץ הלבנים", "Memory Match": "משחק הזיכרון",
    "Subway Runner": "רץ הרכבת", "Dino Run": "ריצת הדינו", "Flappy Chicken": "התרנגולת המעופפת", "Sky Hopper": "קופץ השמיים", "Snake": "נחש", "Maze Muncher": "זולל המבוך",
    "Block Drop": "נפילת הבלוקים", "Pixel Jumper": "קופץ הפיקסלים", "Bubble Blaster": "מפוצץ הבועות", "Chess": "שחמט",
    "Paddle Battle": "קרב המחבטים", "Four in a Row": "ארבע בשורה", "Tic-Tac-Toe": "איקס עיגול", "Mine Finder": "מוצא המוקשים", "Mole Mash": "הכה את החפרפרת",
    "Color Echo": "הד הצבעים", "Stack Tower": "מגדל הבלוקים", "Space Rocks": "סלעי החלל", "Math Blitz": "בליץ חשבון", "Typing Rain": "גשם של מילים",
    "Motor Racing": "מרוץ אופנועים", "Soccer": "כדורגל",
    "Penalty Shootout": "דו־קרב פנדלים", "Keepy Uppy": "ג'אגלינג", "Mini Golf": "מיני גולף", "Bowling": "באולינג", "Tennis": "טניס",
    "Air Hockey": "הוקי אוויר", "Hoop Shot": "קליעה לסל", "Gem Swap": "החלפת יהלומים", "Sky Climber": "מטפס השמיים", "Fruit Slash": "חיתוך פירות",
    "Header Hero": "מלך הנגיחות", "5-a-Side": "כדורגל 5 על 5", "5-a-Side Football": "כדורגל 5 על 5", "Noam Football": "הכדורגל של נועם", "Noam Pool": "הביליארד של נועם", "Bubble Pop": "פיצוץ בועות", "Block Fit": "בלוק פיט", "Fruit Merge": "מיזוג פירות", "Snake Arena": "זירת הנחשים", "Road Hopper": "קפצן הכביש", "Hill Rider": "רוכב הגבעות", /*ngn:dominochain*/"Domino Chain": "שרשרת דומינו", /*ngn:shapeshifter*/"Shape Shifter": "משנה הצורה", /*ngn:weatherwizard*/"Weather Wizard": "קוסם מזג האוויר", /*ngn:inkbridge*/"Ink Bridge": "גשר דיו", /*ngn:mirrortwins*/"Mirror Twins": "תאומי המראה", /*ngn:orbitbuilder*/"Orbit Builder": "בונה המסלולים", /*ngn:timeloop*/"Time Loop": "לולאת זמן", /*ngn:echobat*/"Echo Bat": "עטלף הד", /*ngn:dropmerge*/"Drop Merge": "הפל ומזג", /*ngn:colorlines*/"Color Lines": "קווי צבע", /*ngn:sumopush*/"Sumo Push": "דחיפת סומו", /*ngn:timberchop*/"Timber Chop": "חוטב העצים", /*ngn:codebreaker*/"Code Breaker": "פורץ הקודים", /*ngn:fruitcatcher*/"Fruit Catcher": "תופס הפירות", /*ngn:carsoccer*/"Car Soccer": "כדורגל מכוניות", /*ngn:ultimatetictactoe*/"Ultimate Tic-Tac-Toe": "איקס עיגול אולטימטיבי", /*ngn:goldminer*/"Gold Miner": "כורה הזהב", /*ngn:watersort*/"Water Sort": "מיון מים", /*ngn:dodge*/"Dodge!": "התחמקות!", /*ngn:slimevolley*/"Slime Volley": "כדורעף סליים", /*ngn:ninemensmorris*/"Nine Men's Morris": "טחנה", /*ngn:spotthedifference*/"Spot the Difference": "מצאו את ההבדלים", /*ngn:turbokart*/"Turbo Kart": "טורבו קארט", /*ngn:jigsaw*/"Jigsaw": "פאזל", /*ngn:castlesmash*/"Castle Smash": "ניפוץ טירות", /*ngn:bombmaze*/"Bomb Maze": "מבוך הפצצות", /*ngn:boxpusher*/"Box Pusher": "דוחף הארגזים", /*ngn:ludo*/"Ludo": "לודו", /*ngn:pinball*/"Pinball": "פינבול", /*ngn:neonslope*/"Neon Slope": "מדרון ניאון", /*ngn:parkingpro*/"Parking Pro": "חנייה מקצועית", /*ngn:blackhole*/"Black Hole": "חור שחור", /*ngn:sandbox*/"Sand Box": "ארגז חול", /*ngn:targetrush*/"Target Rush": "מטרות מהירות", /*ngn:beatmaker*/"Beat Maker": "יוצר הביטים", /*ngn:colorhop*/"Color Hop": "קפיצת צבעים", /*ngn:zombiesurvival*/"Zombie Survival": "הישרדות זומבים", /*ngn:burgerchef*/"Burger Chef": "שף המבורגרים", /*ngn:crazyeights*/"Crazy Eights": "שמיניות משוגעות", /*ngn:paintterritory*/"Paint Territory": "צביעת שטח", /*ngn:celleater*/"Cell Eater": "אוכל התאים", /*ngn:fireworks*/"Fireworks": "זיקוקים", /*ngn:dicefive*/"Dice Five": "חמש קוביות", /*ngn:skislope*/"Ski Slope": "מדרון סקי", /*ngn:balloonpop*/"Balloon Pop": "פיצוץ בלונים", /*ngn:snakesladders*/"Snakes & Ladders": "סולמות ונחשים", /*ngn:archery*/"Archery": "קשתות", /*ngn:jetpackdash*/"Jetpack Dash": "דהירת ג'טפאק", /*ngn:brickballs*/"Brick Balls": "כדורים ולבנים", /*ngn:memorygrid*/"Memory Grid": "רשת הזיכרון", /*ngn:higherlower*/"Higher or Lower": "גבוה או נמוך", /*ngn:reactiontest*/"Reaction Test": "מבחן תגובה", /*ngn:colortrick*/"Color Trick": "טריק הצבעים", /*ngn:plinko*/"Plinko": "פלינקו", /*ngn:darts*/"Darts": "חצים", /*ngn:moonlander*/"Moon Lander": "נחיתה על הירח", /*ngn:lightbikes*/"Light Bikes": "אופנועי אור", /*ngn:alieninvaders*/"Alien Invaders": "פולשים מהחלל", /*ngn:citydefender*/"City Defender": "מגן העיר", /*ngn:stickbridge*/"Stick Bridge": "גשר המקל", /*ngn:pianotiles*/"Piano Tiles": "אריחי פסנתר", /*ngn:knifethrow*/"Knife Throw": "זריקת סכינים", /*ngn:helixdrop*/"Helix Drop": "נפילת ספירלה", /*ngn:tilematch*/"Tile Match": "התאמת אריחים", /*ngn:picturecross*/"Picture Cross": "תמונה נסתרת", /*ngn:trafficjam*/"Traffic Jam": "פקק תנועה", /*ngn:pipeconnect*/"Pipe Connect": "חיבור צינורות", /*ngn:wordscramble*/"Word Scramble": "ערבוב מילים", /*ngn:hangman*/"Balloon Hangman": "תלוי בבלונים", /*ngn:slidepuzzle*/"Slide Puzzle": "פאזל הזזה", /*ngn:hanoi*/"Tower of Hanoi": "מגדלי האנוי", /*ngn:mancala*/"Mancala": "מנקלה", /*ngn:lightsout*/"Lights Out": "כיבוי אורות", /*ngn:fiveinarow*/"Five in a Row": "חמש ברצף", /*ngn:dotsboxes*/"Dots and Boxes": "נקודות וריבועים", /*ngn:reversi*/"Reversi": "רברסי", /*ngn:ballsort*/"Ball Sort": "מיון כדורים", "Checkers": "דמקה", "Sudoku": "סודוקו", "Solitaire": "סוליטר", "Sea Battle": "קרב ימי",
    "Castle Defense": "הגנת הטירה", "Word Guess": "נחשו את המילה", "Word Search": "תפזורת", "Flag Quiz": "חידון דגלים", "Rhythm Tap": "קצב",
    "Idle Bakery": "המאפייה", "Pixel Paint": "ציור פיקסלים", "Tank Battle": "קרב טנקים", "Fishing Frenzy": "טירוף דיג", "Maze Escape": "בריחה מהמבוך"
};
const gn = (n) => NAMES[n] || n;
const UNITS = { points: "נקודות", pipes: "צינורות", goals: "גולים", blocks: "קומות", rounds: "סיבובים", "wins in a row": "ניצחונות ברצף", cupcakes: "קאפקייקס" };

// ---------- Whole sentences (matched on an element's full text, so word order can change) ----------
const BLOCKS = {
    "My Hub Pet": "חיית <span>המחמד שלי</span>",
    "Level Maker": "יוצר <span>השלבים</span>",
    "Player Levels": "שלבי <span>שחקנים</span>",
    "Game Studio": "סטודיו <span>משחקים</span>",
    "Made by Players": "נוצר ע״י <span>שחקנים</span>",
    "Arcade World": "עולם <span>הארקייד</span>",
    "When your pet becomes a Teen, it evolves depending on the games you've played most.": "כשחיית המחמד הופכת לנער, היא מתפתחת לפי המשחקים שאתם משחקים הכי הרבה.",
    "Every game you finish feeds your pet and gives it 10 XP. Your first game hatches the egg.": "<b>כל משחק שאתם מסיימים מאכיל את חיית המחמד</b> ונותן לה 10 XP. המשחק הראשון שלכם בוקע את הביצה.",
    "It grows from Baby to Kid, Teen, Grown-up and finally Legend.": "היא גדלה מתינוק לילד, נער, בוגר ובסוף אגדה.",
    "As a Teen it evolves: play sports for Sporty, puzzles and brain games for Brainy, arcade games for Zappy, or word and creative games for Artsy.": "כנער היא מתפתחת: שחקו ספורט ל<b>ספורטאי</b>, פאזלים ומשחקי חשיבה ל<b>גאון</b>, משחקי ארקייד ל<b>זאפי</b>, או משחקי מילים ויצירה ל<b>אמן</b>.",
    "Pat it and give it a treat (once an hour) to keep it happy. It gets a bit hungry while you're away, but it never gets sick or goes away.": "לטפו אותה ותנו לה חטיף (פעם בשעה) כדי שתהיה שמחה. היא נהיית קצת רעבה כשאתם לא כאן, אבל היא אף פעם לא חולה ולא הולכת.",
    "Unlock accessories by earning achievements or by growing your pet.": "פתחו אביזרים על ידי השגת הישגים או גידול חיית המחמד.",
    "Log in and your pet is saved to your account, so it follows you to other devices.": "התחברו וחיית המחמד נשמרת בחשבון, כך שהיא איתכם גם במכשירים אחרים.",
    "How to make a level: pick a tool and click on the grid. Spikes kill, blocks can be landed on (but crash into their sides), and yellow jump pads give a super jump. Press ▶ Test to play it (Space, click or tap to jump, hold to keep jumping). When you beat your own level, the 🚀 Publish button unlocks so other players can find it on the Player levels page. You can also send a 🔗 Share link to a friend without publishing. Your level saves by itself in this browser.": "<b>איך יוצרים שלב:</b> בחרו כלי ולחצו על הלוח. קוצים הורגים, על קוביות אפשר לנחות (אבל מתרסקים בצד שלהן), ומשטחי קפיצה צהובים נותנים קפיצת־על. לחצו <b>▶ בדיקה</b> כדי לשחק (רווח, קליק או נגיעה לקפיצה, להחזיק כדי להמשיך לקפוץ). כשתעברו את השלב שלכם, כפתור <b>🚀 פרסום</b> נפתח, ושחקנים אחרים יוכלו למצוא אותו ב<a href=\"/levels\" style=\"color:var(--accent-2)\">שלבי שחקנים</a>. אפשר גם לשלוח <b>🔗 קישור</b> לחבר בלי לפרסם. השלב נשמר לבד בדפדפן.",
    "Pick a game to start from. Then change the code and watch your game change. Look for the comments that say TRY for ideas.": "בחרו משחק להתחיל ממנו. אחר כך שנו את הקוד ותראו את המשחק משתנה. חפשו הערות שכתוב בהן <b>TRY</b> לרעיונות.",
    "Your game will appear in the Made by Players arcade with your name, after Noam checks it. That usually takes a day or two.": "המשחק שלכם יופיע בארקייד <a href=\"/made\" style=\"color:var(--accent-2)\">נוצר ע״י שחקנים</a> עם השם שלכם, אחרי שנועם יבדוק אותו. זה לוקח בדרך כלל יום־יומיים.",
    "Please don't put your real name, address, school or photos in your game. Games with rude words or that copy someone else's game won't be approved.": "בבקשה אל תכניסו למשחק את השם האמיתי, כתובת, בית ספר או תמונות. משחקים עם מילים לא יפות או שמעתיקים משחק של מישהו אחר לא יאושרו.",
    "Every game here was made in the free Game Studio by a player, many of them kids learning to code. Play them, like the ones you enjoy, and press Remix to make your own version.": "כל משחק כאן נוצר בסטודיו המשחקים החינמי על ידי שחקן, הרבה מהם ילדים שלומדים לתכנת. שחקו, תנו לייק למשחקים שאהבתם, ולחצו רמיקס כדי ליצור גרסה משלכם.",
    "🎮 If the keyboard doesn't work, click on the game first. Made by a player in the Game Studio and checked by Noam before it was added. Something wrong with this game? Tell Noam.": "🎮 אם המקלדת לא עובדת, לחצו קודם על המשחק. נוצר על ידי שחקן בסטודיו המשחקים ונבדק על ידי נועם לפני שנוסף. משהו לא בסדר במשחק? <a href=\"mailto:noam@noamtoder.com\" style=\"color:var(--accent-2)\">ספרו לנועם</a>.",
    "Walk around with the arrow keys or WASD, or tap where you want to go. Walk up to a machine and press E, Space or the Play button to play it. There are 5 hidden coins somewhere in the arcade. Find them all to open the secret room!": "הסתובבו עם החצים או WASD, או געו במקום שאליו תרצו ללכת. גשו למכונה ולחצו <b>E</b>, <b>רווח</b> או על כפתור המשחק כדי לשחק. יש <b>5 מטבעות מוחבאים</b> איפשהו בארקייד. מצאו את כולם כדי לפתוח את החדר הסודי!",
    // homepage
    "🎮 16 games · no downloads · free account saves your scores": "🎮 16 משחקים · בלי הורדות · חשבון חינמי שומר את השיאים שלך",
    "Welcome to Noam's Game Hub!": "ברוכים הבאים<br>למשחקים של נועם!",
    "Noam's Game Hub is a free collection of browser games that Noam built himself using HTML, CSS and JavaScript. Every game runs right in your browser on a computer, tablet or phone. There's nothing to download or install, and no app store needed.":
        "המשחקים של נועם הם אוסף חינמי של משחקי דפדפן שנועם בנה בעצמו עם HTML,‏ CSS ו־JavaScript. כל משחק רץ ישר בדפדפן, במחשב, בטאבלט או בטלפון. אין מה להוריד ואין מה להתקין.",
    "The hub started as a coding project and keeps growing. New games are added and old ones are improved all the time. Some games are quick arcade challenges like Dino Run and Space Shooter, and others make you think, like 2048, Memory Match and Chess.":
        'האתר התחיל כפרויקט תכנות והוא כל הזמן גדל. מוסיפים משחקים חדשים ומשפרים את הישנים. יש משחקי ארקייד מהירים כמו <a href="/DinoGame/dinogame">ריצת הדינו</a> ו<a href="/SpaceShooter/spaceshooter">יורה החלל</a>, ויש משחקים שגורמים לחשוב, כמו <a href="/Game2048/2048">2048</a>, <a href="/Memory/memory">משחק הזיכרון</a> ו<a href="/Chess/chess">שחמט</a>.',
    "Make a free account and your best score in every game is saved to your profile, so you can see how much you've improved.":
        'פתחו חשבון חינמי, והשיא שלכם בכל משחק יישמר ב<a href="/profile">פרופיל</a> כדי שתוכלו לראות כמה השתפרתם.',
    "For ₪10, once, you get no ads and a few extra games. See what's included.":
        'ב־10 ₪, פעם אחת, אין פרסומות ויש עוד משחקים. <a href="/premium">מה מקבלים?</a>',
    "How do I report a bug or suggest a game?": "איך מדווחים על באג או מציעים משחק?",
    "Email noam@noamtoder.com. Ideas for new games are always welcome!": 'שלחו מייל ל־<a href="mailto:noam@noamtoder.com">noam@noamtoder.com</a>. רעיונות למשחקים חדשים תמיד מתקבלים בשמחה!',
    "Made with ❤️ by Noam · About me · NoamChat · NoamBrowser · More websites · Articles · Leaderboards · Premium · Terms · Privacy · Contact":
        'נבנה באהבה ❤️ על ידי נועם · <a href="/about">עליי</a> · <a href="/chat/">NoamChat</a> · <a href="/noambrowser">NoamBrowser</a> · <a href="/Websites/">עוד אתרים</a> · <a href="/articles/">כתבות</a> · <a href="/leaderboard">טבלאות שיאים</a> · <a href="/premium">פרימיום</a> · <a href="/terms">תנאי שימוש</a> · <a href="/privacy">פרטיות</a> · <a href="mailto:noam@noamtoder.com">צור קשר</a>',
    "Made with ❤️ by Noam · Back to the Game Hub · Terms · Privacy":
        'נבנה באהבה ❤️ על ידי נועם · <a href="/">חזרה למשחקים</a> · <a href="/terms">תנאי שימוש</a> · <a href="/privacy">פרטיות</a>',
    // premium page
    "🚫 No ads anywhere on the Game Hub": "🚫 <b>בלי פרסומות</b> בכל האתר",
    "🚀 Early access: play brand-new games a week before everyone else": "🚀 <b>גישה מוקדמת</b>: משחקים חדשים שבוע לפני כולם",
    "🎨 Skins: pick your own colours in Space Shooter, Subway Runner, Dino Run and Brick Smash": "🎨 <b>סקינים</b>: בוחרים צבעים ביורה החלל, ברץ הרכבת, בריצת הדינו ובמנפץ הלבנים",
    "🖼️ Avatar frames: gold, neon, fire or rainbow around your picture": "🖼️ <b>מסגרות לתמונה</b>: זהב, ניאון, אש או קשת",
    '👑 A gold name ★ on the leaderboards and a "Premium since" badge': '👑 <b style="color:var(--gold)">שם בזהב ★</b> בטבלאות השיאים ותג "פרימיום מאז"',
    "Pay Noam ₪10 in cash. You'll get a Premium code like ABCD-1234.": "משלמים לנועם <b>10 ₪ במזומן</b> ומקבלים קוד פרימיום כמו <b>ABCD-1234</b>.",
    "🎁 Buying for someone else? A code works as a gift: give it to them and they type it in on their own account. Parents can pay for their kids the same way.":
        "🎁 <b>קונים בשביל מישהו אחר?</b> קוד הוא גם מתנה: נותנים אותו, והוא מקליד אותו בחשבון שלו. הורים יכולים לשלם בשביל הילדים באותה דרך.",
    "No code yet? Press Request Premium and Noam will switch it on after you pay.": "עדיין אין לכם קוד? לחצו על <b>בקשת פרימיום</b> ונועם יפעיל אחרי התשלום.",
    "★ Premium removes all ads and unlocks every ★ game.": "<strong>★ פרימיום</strong> מוריד את כל הפרסומות ופותח כל משחק ★.",
    // leaderboard
    "Log in and play to get on the board. Names are checked to keep the hub friendly. Gold names are Premium players.":
        'התחברו ושחקו כדי להיכנס לטבלה. השמות נבדקים כדי לשמור על אתר נעים. <span style="color:var(--gold)">שמות בזהב</span> הם שחקני פרימיום.',
    // profile
    "Frames and skins are part of Premium. Get Premium · ₪10": 'מסגרות וסקינים הם חלק מפרימיום. <a href="/premium">לקבלת פרימיום · 10 ₪</a>',
    // login
    "By continuing you agree to the Terms and Privacy Policy.": 'בהמשך אתם מסכימים ל<a href="/terms">תנאי השימוש</a> ול<a href="/privacy">מדיניות הפרטיות</a>.',
    // games
    "Best: 0 · Power-ups: ◆ double shot · ♥ extra life · ◎ shield": 'שיא: <b id="best">0</b> · שדרוגים: <span style="color:#2ee6c9">◆ ירייה כפולה</span> · <span style="color:#ff4d8d">♥ חיים נוספים</span> · <span style="color:#ffc94d">◎ מגן</span>',
    "Best: 0 · Gold bricks take two hits · catch the ★ for a wider paddle": 'שיא: <b id="best">0</b> · לבנים מזהב צריכות שתי פגיעות · תפסו את ה־★ למחבט רחב',
    "⬅ ➡ ⬆ ⬇ / WASD to fly · Space to fire On phones: drag to fly, it fires by itself. Boss every 5th wave!": "⬅ ➡ ⬆ ⬇ / WASD כדי לטוס · רווח כדי לירות<br>בטלפון: גוררים כדי לטוס, והיריות אוטומטיות.<br>בוס בכל גל חמישי!",
    "Move with the mouse, ⬅ ➡ or your finger. Click / Space to launch. Smash every brick!": "זזים עם העכבר, ⬅ ➡ או האצבע.<br>לחיצה / רווח כדי לשגר. נפצו את כל הלבנים!",
    "Space / ⬆ jump · ⬇ duck Tap to jump on phones": "רווח / ⬆ קפיצה · ⬇ התכופפות<br>בטלפון: נגיעה כדי לקפוץ",
    "⬅ ➡ switch lanes · ⬆ / Space jump Jump the barriers, dodge the trains, grab coins!": "⬅ ➡ החלפת מסלול · ⬆ / רווח קפיצה<br>קפצו מעל המחסומים, התחמקו מהרכבות ואספו מטבעות!",
    "★ Featured · Original": "★ מומלץ · מקורי"
};

// ---------- Single pieces of text ----------
const TEXT = {
    // create & explore pages
    "🕹️ Arcade World": "🕹️ עולם הארקייד",
    "🐣 My Hub pet": "🐣 חיית המחמד שלי",
    "🛠️ Level Maker": "🛠️ יוצר השלבים",
    "🧑‍💻 Game Studio": "🧑‍💻 סטודיו משחקים",
    "🎁 Made by players": "🎁 נוצר ע״י שחקנים",
    "🎧 Music & sounds": "🎧 מוזיקה וצלילים",
    "🍅 Focus timer": "🍅 טיימר ריכוז",
    "⭐ Bookmarks": "⭐ סימניות",
    "✨ Create & explore": "✨ ליצור ולגלות",
    "Arcade World": "עולם הארקייד",
    "Walk around the arcade with your pet and find the secret room": "טיילו בארקייד עם חיית המחמד ומצאו את החדר הסודי",
    "My Hub pet": "חיית המחמד שלי",
    "Hatch a pet that grows every time you play": "בקעו חיה שגדלה בכל פעם שאתם משחקים",
    "Level Maker": "יוצר השלבים",
    "Build your own Noametry levels and share them": "בנו שלבי Noametry משלכם ושתפו אותם",
    "Game Studio": "סטודיו משחקים",
    "Code your own game and publish it": "תכנתו משחק משלכם ופרסמו אותו",
    "Made by players": "נוצר ע״י שחקנים",
    "Play games and levels other players made": "שחקו במשחקים ושלבים ששחקנים אחרים יצרו",
    "Profile →": "לפרופיל ←",
    "🤚 Pat": "🤚 ליטוף",
    "📤 Share": "📤 שיתוף",
    "🍪 Food": "🍪 אוכל",
    "❤️ Love": "❤️ אהבה",
    "🎩 Accessories": "🎩 אביזרים",
    "✨ What will it become?": "✨ למה היא תתפתח?",
    "🐾 How it works": "🐾 איך זה עובד",
    "Made by Noam ·": "נבנה על ידי נועם ·",
    "About": "אודות",
    "← Player levels": "→ שלבי שחקנים",
    "Noametry →": "Noametry ←",
    "🔺 Spike": "🔺 קוץ",
    "⬛ Block": "⬛ קובייה",
    "🟡 Jump pad": "🟡 קפיצה",
    "🧽 Eraser": "🧽 מחק",
    "🗑 Clear": "🗑 ניקוי",
    "💡 Example": "💡 דוגמה",
    "▶ Test": "▶ בדיקה",
    "🚀 Publish": "🚀 פרסום",
    "🔗 Share link": "🔗 קישור לשיתוף",
    "Click or drag on the grid to place things. Scroll with the slider, the mouse wheel or ← →.": "לחצו או גררו על הלוח כדי להניח חלקים. גללו עם הסרגל, גלגלת העכבר או ← →.",
    "Name your level": "תנו שם לשלב",
    "✏️ Make one →": "✏️ צרו שלב ←",
    "🛠️ Levels made by players": "🛠️ שלבים ששחקנים יצרו",
    "Noametry levels built with the Level Maker. Beat them, like your favourites, then make your own.": "שלבי Noametry שנבנו ביוצר השלבים. עברו אותם, תנו לייק לאהובים, ואז צרו משלכם.",
    "✏️ Make a level": "✏️ צרו שלב",
    "🆕 Newest": "🆕 הכי חדשים",
    "🔥 Most played": "🔥 הכי משוחקים",
    "❤️ Most liked": "❤️ הכי אהובים",
    "👤 My levels": "👤 השלבים שלי",
    "← Made by players": "→ נוצר ע״י שחקנים",
    "Guide →": "מדריך ←",
    "➕ New": "➕ חדש",
    "Auto-run": "הרצה אוטומטית",
    "💾 Download": "💾 הורדה",
    "▶ Run": "▶ הרצה",
    "🎮 Start a new game": "🎮 התחילו משחק חדש",
    "Move the basket and catch falling stars.": "הזיזו את הסל ותפסו כוכבים נופלים.",
    "Click the cookie and buy upgrades.": "לחצו על העוגייה וקנו שדרוגים.",
    "Fly a rocket and dodge the meteors.": "הטיסו טיל והתחמקו ממטאורים.",
    "Jump over logs. Press Space or tap.": "קפצו מעל בולי עץ. רווח או נגיעה.",
    "Write your own quiz questions.": "כתבו שאלות חידון משלכם.",
    "Start from nothing.": "מתחילים מאפס.",
    "🚀 Publish to Made by Players": "🚀 פרסום ב׳נוצר ע״י שחקנים׳",
    "Game name": "שם המשחק",
    "How to play (one or two sentences)": "איך משחקים (משפט או שניים)",
    "Cover picture": "תמונת כריכה",
    "🚀 Send for review": "🚀 שליחה לבדיקה",
    "My published games": "המשחקים שפרסמתי",
    "Cancel": "ביטול",
    "🧑‍💻 Studio →": "🧑‍💻 לסטודיו ←",
    "🧑‍💻 Games made by players": "🧑‍💻 משחקים ששחקנים יצרו",
    "✏️ Make a game": "✏️ צרו משחק",
    "❤️ Like": "❤️ לייק",
    "🔀 Remix": "🔀 רמיקס",
    "← All games": "→ כל המשחקים",
    "Tell Noam": "ספרו לנועם",
    "Made by Noam and players ·": "נבנה על ידי נועם והשחקנים ·",
    "🐾 My pet →": "🐾 חיית המחמד ←",
    "🕹️ Welcome to the Arcade!": "🕹️ ברוכים הבאים לארקייד!",
    "▶ Start exploring": "▶ יוצאים לסיור",
    "Arrow keys / WASD to walk · E or Space to play · or tap anywhere to walk there": "חצים / WASD כדי ללכת · E או רווח כדי לשחק · או נגיעה במקום כלשהו כדי ללכת לשם",
    "▶ Play": "▶ שחקו",
    "🏠 Lobby": "🏠 לובי",
    "Noam's": "המשחקים", "Game Hub": "של נועם", "Noam's Game Hub": "המשחקים של נועם", "Home": "בית", "Games": "משחקים", "🏆 Leaderboards": "🏆 טבלאות שיאים",
    "Leaderboards": "טבלאות שיאים", "Articles": "כתבות", "Websites": "אתרים", "My Bio": "עליי", "📲 Install app": "📲 התקנת האפליקציה", "More ▾": "עוד ▾", "📚 Articles": "📚 כתבות", "🌐 Websites": "🌐 אתרים", "👋 About": "👋 עליי", "★ Premium": "★ פרימיום",
    "Premium": "פרימיום", "Log in": "התחברות", "Log out": "התנתקות", "👤 My profile": "👤 הפרופיל שלי", "🛠️ Admin dashboard": "🛠️ ניהול",
    "137 free games I built myself: arcade, puzzles, board games, sports and more. They run right in your browser on a phone, tablet or computer. Pick one and press play!": "137 משחקים חינמיים שבניתי בעצמי: ארקייד, פאזלים, משחקי לוח, ספורט ועוד. הם עובדים ישר בדפדפן בטלפון, בטאבלט או במחשב. בחרו משחק ולחצו שחק!",
    "★ Featured · Original": "★ מומלץ · מקורי",
    "▶ Browse games": "▶ לכל המשחקים", "🎲 Surprise me": "🎲 תפתיעו אותי", "Drive over the hills, do flips, upgrade your car.": "נסעו על הגבעות, עשו סלטות ושדרגו את המכונית.", "Hop across roads, rivers and train tracks.": "קפצו מעל כבישים, נהרות ומסילות רכבת.", "Grow your snake and outsmart 15 rivals.": "גדלו את הנחש ותערימו על 15 יריבים.", "Drop fruit, merge them, make a watermelon!": "הפילו פירות, מזגו אותם והגיעו לאבטיח!", "Drag blocks, clear rows and columns.": "גררו בלוקים ונקו שורות ועמודות.", "Aim, bounce and pop 3 or more bubbles.": "כוונו, הקפיצו ופוצצו 3 בועות או יותר.", "8-ball pool vs the computer or a friend.": "ביליארד שמונה נגד המחשב או חבר.", "11-a-side matches, a knockout cup and penalties.": "משחקי 11 על 11, גביע נוקאאוט ופנדלים.", "About me": "עליי", "More websites": "עוד אתרים", "Terms": "תנאי שימוש", "Contact": "צור קשר", "Made with ❤️ by Noam ·": "נבנה באהבה ❤️ על ידי נועם ·", "🔥 New games": "🔥 משחקים חדשים", "NEW": "חדש", "Try Noametry": "לנסות את נועמטרי", "DAILY CHALLENGE": "האתגר היומי", "▶ Play": "▶ לשחק", "🕹️ Continue playing": "🕹️ להמשיך לשחק",
    "❤️ Your favorites": "❤️ המועדפים שלך", "A fun and challenging puzzle game where you solve geometric puzzles to progress through levels.": "משחק מאתגר וכיפי שבו פותרים חידות גאומטריות כדי לעבור שלבים.",
    "▶ Play Noametry": "▶ לשחק בנועמטרי", "All Games": "כל המשחקים", "All": "הכול", "Arcade": "ארקייד", "Puzzle": "חשיבה", "Runner": "ריצה", "Platformer": "פלטפורמה",
    "Sports": "ספורט", "❤️ Favorites": "❤️ מועדפים", "Original": "מקורי", "New": "חדש", "runner": "ריצה", "board": "לוח", "2p": "2 שחקנים", "relaxing": "רגוע", "music": "מוזיקה", "physics": "פיזיקה", "shooter": "יריות", "arcade": "ארקייד", "puzzle": "חשיבה", "platformer": "פלטפורמה", "sports": "ספורט", "🧠 Brain": "🧠 מוח", "brain": "מוח", "strategy": "אסטרטגיה", "word": "מילים", "creative": "יצירה",
    "🚀 Early access": "🚀 גישה מוקדמת",
    "Jump and dodge your way through geometric levels.": "קופצים ומתחמקים בשלבים גאומטריים.", "Blast alien waves, grab power-ups, beat the boss.": "יורים בגלי חייזרים, אוספים שדרוגים ומביסים את הבוס.",
    "Slide and merge the tiles to reach 2048.": "מחליקים ומחברים אריחים עד 2048.", "Smash every brick — level after level.": "מנפצים כל לבנה, שלב אחרי שלב.",
    "Flip cards and find every pair.": "הופכים קלפים ומוצאים כל זוג.", "Switch lanes, jump barriers, dodge the trains.": "מחליפים מסלולים, קופצים מעל מחסומים ומתחמקים מרכבות.",
    "Jump the cacti and duck under the birds.": "קופצים מעל קקטוסים ומתכופפים מתחת לציפורים.", "Tap to flap and fly through the gaps.": "נוגעים כדי לנפנף ועפים בין הרווחים.", "Tap to flap and help the chicken fly through the gaps.": "נוגעים כדי לנפנף ועוזרים לתרנגולת לעוף דרך הרווחים.",
    "The classic — eat and grow longer.": "הקלאסיקה: אוכלים וגדלים.", "Eat all the dots and avoid the ghosts.": "אוכלים את כל הנקודות ובורחים מהרוחות.",
    "Arrange falling blocks to clear lines.": "מסדרים בלוקים נופלים ומעלימים שורות.", "Run, jump and stomp across new levels.": "רצים, קופצים ומועכים אויבים בשלבים חדשים.",
    "Blow bubbles to trap the monsters.": "מנפחים בועות ולוכדים מפלצות.", "Play chess against the computer or a friend.": "משחקים שחמט נגד המחשב או נגד חבר.",
    "Race and dodge the traffic.": "דוהרים ומתחמקים מהתנועה.", "Score more goals than the computer in 90 seconds.": "מבקיעים יותר גולים מהמחשב ב־90 שניות.",
    "Bounce the ball past the computer. First to 7 wins.": "מקפיצים את הכדור אל מעבר למחשב. הראשון ל־7 מנצח.", "Drop discs and line up four before the computer.": "מפילים דיסקיות ומסדרים ארבע בשורה לפני המחשב.",
    "X and O against the computer or a friend.": "איקס ועיגול נגד המחשב או נגד חבר.", "Use the numbers to find every hidden mine.": "משתמשים במספרים כדי למצוא כל מוקש מוסתר.",
    "Bop the moles, skip the bombs, beat the clock.": "מכים בחפרפרות, נזהרים מהפצצות ומנצחים את השעון.", "Remember the colour pattern and play it back.": "זוכרים את סדר הצבעים ומנגנים אותו בחזרה.",
    "Drop the blocks and build the tallest tower.": "מפילים בלוקים ובונים את המגדל הגבוה ביותר.", "Fly, shoot and break the space rocks apart.": "טסים, יורים ומנפצים את סלעי החלל.",
    "Solve as many sums as you can in 60 seconds.": "פותרים כמה שיותר תרגילים ב־60 שניות.", "Type the falling words before they land.": "מקלידים את המילים הנופלות לפני שהן נוחתות.",
    "Shoot penalties, then dive to save them.": "בועטים פנדלים, ואז קופצים להציל אותם.", "Keep the football in the air as long as you can.": "שומרים על הכדור באוויר כמה שיותר זמן.",
    "Nine holes of putting, walls, water and sand.": "תשעה גומות עם קירות, מים וחול.", "Swipe to bowl, add spin and go for a strike.": "מחליקים כדי לגלגל, מוסיפים סיבוב והולכים על סטרייק.",
    "Rally against the computer and win the match.": "חילופי מכות נגד המחשב, ומנצחים במשחק.", "Smash the puck into the computer's goal.": "מטיחים את הדיסקית לשער של המחשב.",
    "Shoot as many baskets as you can in 60 seconds.": "קולעים כמה שיותר סלים ב־60 שניות.", "Swap gems to match three and set off chains.": "מחליפים יהלומים, מסדרים שלושה ויוצרים תגובות שרשרת.",
    "Bounce up from cloud to cloud into space.": "קופצים מענן לענן עד החלל.", "Swipe to slice the fruit. Never the bombs!": "מחליקים כדי לחתוך פירות. אף פעם לא פצצות!",
    "Head the crosses into the goal past the keeper.": "נוגחים את ההגבהות לשער ועוברים את השוער.", "A full football match: pass, dribble and shoot.": "משחק כדורגל מלא: מסירות, כדרורים ובעיטות.",
    "Jump and capture to beat the computer.": "קופצים ואוכלים כדי לנצח את המחשב.", "Fill the grid so every row, column and box has 1 to 9.": "ממלאים את הלוח כך שבכל שורה, עמודה וריבוע יהיו 1 עד 9.",
    "The classic card game. Build each suit from A to K.": "משחק הקלפים הקלאסי. בונים כל צורה מ־A עד K.", "Find and sink the computer's hidden fleet.": "מוצאים ומטביעים את הצי המוסתר של המחשב.",
    "Build towers and stop 20 waves of invaders.": "בונים מגדלים ועוצרים 20 גלים של פולשים.", "Find the secret 5-letter word in 6 tries.": "מוצאים את המילה הסודית בת 5 האותיות ב־6 ניסיונות.",
    "Find every hidden word in the letter grid.": "מוצאים כל מילה מוסתרת בלוח האותיות.", "Countries, flags and capitals of the world.": "מדינות, דגלים ובירות העולם.",
    "Hit the falling notes right on the beat.": "פוגעים בתווים הנופלים בדיוק בקצב.", "Bake cupcakes, hire helpers, grow your bakery.": "אופים קאפקייקס, מגייסים עוזרים ומגדילים את המאפייה.",
    "Draw pixel art and save your picture.": "מציירים ציורי פיקסלים ושומרים את הציור.", "Defend your base from waves of enemy tanks.": "מגינים על הבסיס מגלים של טנקי אויב.",
    "Cast your line and catch the rarest fish.": "זורקים חכה ותופסים את הדגים הכי נדירים.", "Find the exit of a brand new maze every time.": "מוצאים את היציאה ממבוך חדש בכל פעם.",
    "🔤 Word": "🔤 מילים", "🏰 Strategy": "🏰 אסטרטגיה", "🎨 Creative": "🎨 יצירה", "🎲 Board & Cards": "🎲 לוח וקלפים", "👥 2 Players": "👥 2 שחקנים",
    "No games match your search 😕": "לא נמצאו משחקים 😕", "About Noam's Game Hub": "על המשחקים של נועם", "💾 Save your scores": "💾 שומרים שיאים",
    "👨‍👩‍👧 Made for kids": "👨‍👩‍👧 מתאים לילדים", "Every game is safe for all ages, with no violence and nothing to buy inside the games. Ads are set to child-safe mode.": "כל המשחקים מתאימים לכל הגילים, בלי אלימות ובלי שום דבר לקנות בתוך המשחקים. הפרסומות מוגדרות למצב בטוח לילדים.",
    "Questions": "שאלות", "Is it really free?": "זה באמת בחינם?", "Yes. Almost every game is free to play without an account. Premium is optional.": "כן. כמעט כל המשחקים חינמיים גם בלי חשבון. פרימיום הוא רשות.",
    "Do the games work on phones?": "המשחקים עובדים בטלפון?", "Yes, most games have touch controls: tap, swipe or use the on-screen buttons.": "כן, ברוב המשחקים יש שליטה במגע: נגיעה, החלקה או כפתורים על המסך.",
    "Open menu": "פתיחת תפריט", "Featured game": "משחק מומלץ", "Search games…": "חיפוש משחקים…", "Search games": "חיפוש משחקים", "Filter by category": "סינון לפי סוג",
    "Favorite": "מועדף", "Add to favorites": "הוספה למועדפים", "Remove from favorites": "הסרה מהמועדפים", "About the Game Hub": "על האתר",
    // login
    "Welcome back": "טוב לראות אותך", "Log in to save your progress": "התחברו כדי לשמור את ההתקדמות", "Create account": "יצירת חשבון", "Join the Game Hub — it's free": "הצטרפו, זה בחינם",
    "Sign up": "הרשמה", "Display name": "שם תצוגה", "Email": "אימייל", "Password": "סיסמה", "Forgot password?": "שכחת סיסמה?", "or": "או", "Continue with Google": "המשך עם Google",
    "← Back to games": "→ חזרה למשחקים", "At least 6 characters": "לפחות 6 תווים",
    "Wrong email or password.": "אימייל או סיסמה שגויים.", "That email address doesn't look right.": "כתובת האימייל לא נראית תקינה.",
    "There's already an account with that email — try logging in.": "כבר יש חשבון עם האימייל הזה. נסו להתחבר.", "Password must be at least 6 characters.": "הסיסמה צריכה לפחות 6 תווים.",
    "Too many attempts. Wait a minute and try again.": "יותר מדי ניסיונות. חכו דקה ונסו שוב.", "Google sign-in was closed before finishing.": "החלון של Google נסגר לפני הסיום.",
    "Enter your email and password.": "הקלידו אימייל וסיסמה.", "Please choose a friendlier name.": "בחרו בבקשה שם נחמד יותר.",
    // profile
    "🎮 Games": "🎮 משחקים", "🛠️ Admin": "🛠️ ניהול", "Loading your profile…": "טוען את הפרופיל…", "Save": "שמירה", "Cancel": "ביטול", "Free plan": "חשבון חינמי",
    "LEVEL": "רמה", "📅 Today's challenge:": "📅 האתגר של היום:", "Finish it today for +40 XP.": "סיימו היום וקבלו 40+ XP.", "★ Get Premium · ₪10": "★ לקבלת פרימיום · 10 ₪",
    "Get Premium · ₪10": "לקבלת פרימיום · 10 ₪", "Games played": "משחקים ששיחקת", "Total plays": "סך הכול משחקים", "Most played": "הכי הרבה", "🏅 Achievements": "🏅 הישגים",
    "🎨 Style": "🎨 סטייל", "Avatar frame": "מסגרת לתמונה", "None": "בלי", "Gold": "זהב", "Neon": "ניאון", "Fire": "אש", "Rainbow": "קשת", "Game skins": "סקינים למשחקים",
    "No favorites yet. Tap the ❤️ on any game on the homepage.": "עדיין אין מועדפים. לחצו על ❤️ ליד משחק בעמוד הבית.", "My games": "המשחקים שלי",
    "Not played yet": "עוד לא שיחקת", "★ Premium only": "★ לפרימיום בלבד", "Change display name": "שינוי שם", "❤️ Favorites ": "❤️ מועדפים",
    "✅ Done! Come back tomorrow for a new one.": "✅ סיימת! מחר יש אתגר חדש.", "Name updated": "השם עודכן", "Frame saved": "המסגרת נשמרה", "★ This game needs Premium": "★ המשחק הזה דורש פרימיום",
    "First game": "משחק ראשון", "Play any game": "שחקו במשחק כלשהו", "Explorer": "חוקר", "Play 5 different games": "שחקו ב־5 משחקים שונים", "Adventurer": "הרפתקן",
    "Play 10 different games": "שחקו ב־10 משחקים שונים", "Tried them all": "ניסיתי הכול", "Play every game on the hub": "שחקו בכל המשחקים באתר", "Keen player": "שחקן נלהב",
    "Play 50 games in total": "שחקו 50 משחקים בסך הכול", "Unstoppable": "בלתי ניתן לעצירה", "Play 250 games in total": "שחקו 250 משחקים בסך הכול", "Getting good": "משתפר",
    "Reach a daily-challenge score in 3 games": "הגיעו לניקוד של אתגר יומי ב־3 משחקים", "Pro": "מקצוען", "Reach an expert score in any game": "הגיעו לניקוד של מומחה במשחק כלשהו",
    "Legend": "אגדה", "Reach expert scores in 5 games": "הגיעו לניקוד של מומחה ב־5 משחקים", "Space ace": "אלוף החלל", "Score 5,000 in Space Shooter": "5,000 נקודות ביורה החלל",
    "Brick breaker": "שובר לבנים", "Score 1,000 in Brick Smash": "1,000 נקודות במנפץ הלבנים", "Number cruncher": "מלך המספרים", "Score 10,000 in 2048": "10,000 נקודות ב־2048",
    "Sharp memory": "זיכרון חד", "Score 700 in Memory Match": "700 נקודות במשחק הזיכרון", "Daily player": "שחקן יומי", "Finish a daily challenge": "סיימו אתגר יומי",
    "On a roll": "ברצף", "Finish daily challenges 3 days in a row": "סיימו אתגר יומי 3 ימים ברצף", "Week warrior": "לוחם השבוע", "Finish daily challenges 7 days in a row": "סיימו אתגר יומי 7 ימים ברצף",
    "Supporter": "תומך", "Get Premium": "קבלו פרימיום",
    // new achievements
    "Globetrotter": "מטייל עולמי", "Play 25 different games": "שחקו ב־25 משחקים שונים", "Hub legend": "אגדת האתר", "Play 1,000 games in total": "שחקו 1,000 משחקים בסך הכול",
    "Sports fan": "אוהד ספורט", "Play 8 sports games": "שחקו ב־8 משחקי ספורט", "Puzzle lover": "חובב פאזלים", "Play 8 puzzle games": "שחקו ב־8 משחקי פאזל",
    "Word nerd": "חובב מילים", "Play every word game": "שחקו בכל משחקי המילים", "Artist": "אמן", "Make a picture in Pixel Paint": "ציירו תמונה בצייר הפיקסלים",
    "Level 5": "רמה 5", "Reach level 5": "הגיעו לרמה 5", "Level 10": "רמה 10", "Reach level 10": "הגיעו לרמה 10", "Level 20": "רמה 20", "Reach level 20": "הגיעו לרמה 20",
    "All-rounder": "שחקן רב־גוני", "Reach a daily-challenge score in 10 games": "הגיעו לניקוד של אתגר יומי ב־10 משחקים", "Superstar": "סופרסטאר",
    "Reach a daily-challenge score in 25 games": "הגיעו לניקוד של אתגר יומי ב־25 משחקים", "Grand master": "רב־אמן", "Reach expert scores in 15 games": "הגיעו לניקוד של מומחה ב־15 משחקים",
    "Regular": "קבוע", "Finish 10 daily challenges": "סיימו 10 אתגרים יומיים", "Month master": "אלוף החודש", "Finish daily challenges 30 days in a row": "סיימו אתגר יומי 30 ימים ברצף",
    "New look": "לוק חדש", "Pick an avatar on your profile": "בחרו אווטאר בפרופיל", "Collector": "אספן", "Add 5 games to your favorites": "הוסיפו 5 משחקים למועדפים",
    "Critic": "מבקר", "Rate a game": "דרגו משחק", "Top critic": "מבקר בכיר", "Rate 10 games": "דרגו 10 משחקים", "Say hello": "תגידו שלום", "Write a comment on a game": "כתבו תגובה על משחק",
    "Online!": "אונליין!", "Play an online game with a friend": "שחקו משחק אונליין עם חבר", "First online win": "ניצחון אונליין ראשון", "Win an online game": "נצחו במשחק אונליין",
    "Online champion": "אלוף האונליין", "Win 10 online games": "נצחו ב־10 משחקי אונליין", "Always online": "תמיד אונליין", "Play 25 online games": "שחקו 25 משחקי אונליין",
    "Reach an expert score in any game to earn its master badge.": "הגיעו לניקוד של מומחה במשחק כלשהו כדי לקבל את תג האלוף שלו.", "Show all game masters": "הצגת כל תגי האלופים",
    // profile + player pages
    "👁️ View my public page": "👁️ העמוד הציבורי שלי", "Keep my profile private": "הפרופיל שלי פרטי", "Pick an avatar": "בחירת אווטאר", "Avatar saved": "האווטאר נשמר",
    "Your profile is private now": "הפרופיל שלך פרטי עכשיו", "Your profile is public now": "הפרופיל שלך ציבורי עכשיו", "Photo": "תמונה",
    "Loading player…": "טוען שחקן…", "We couldn't find that player.": "לא מצאנו את השחקן הזה.", "This player keeps their profile private.": "השחקן הזה שומר את הפרופיל שלו פרטי.",
    "Achievements": "הישגים", "Online wins": "ניצחונות אונליין", "🎮 Favourite games": "🎮 משחקים אהובים", "No achievements yet.": "עדיין אין הישגים.", "No games played yet.": "עדיין לא שיחק.",
    "👤 My profile": "👤 הפרופיל שלי", "(you)": "(את/ה)", "LEVEL": "רמה",
    // homepage
    "📚 Guides & articles": "📚 מדריכים וכתבות", "All articles →": "לכל הכתבות ←", "Sort: Featured": "מיון: מומלצים", "⭐ Top rated": "⭐ הכי מדורגים", "🔥 Most popular": "🔥 הכי פופולריים", "🆕 Newest": "🆕 הכי חדשים", "🔤 A to Z": "🔤 לפי א״ב", "Sort games": "מיון משחקים", "Clear": "ניקוי",
    // premium
    "← Games": "→ משחקים", "👤 Profile": "👤 פרופיל", "Go Premium": "עוברים לפרימיום", "One payment. Yours forever.": "תשלום אחד. שלך לתמיד.", "lifetime": "לכל החיים",
    "Pay once · no subscription": "משלמים פעם אחת · בלי מנוי", "🎟️ Have a Premium code?": "🎟️ יש לכם קוד פרימיום?", "Type it in to switch on Premium straight away.": "הקלידו אותו ופרימיום יופעל מיד.",
    "Redeem": "הפעלה", "★ You already have Premium. Thanks for supporting the hub!": "★ כבר יש לך פרימיום. תודה על התמיכה!", "⏳ Request sent! Pay Noam ₪10 and he'll switch it on.": "⏳ הבקשה נשלחה! שלמו לנועם 10 ₪ והוא יפעיל.",
    "★ Request Premium": "★ בקשת פרימיום", "Log in to get Premium": "התחברו כדי לקבל פרימיום", "How it works": "איך זה עובד", "Log in (or make a free account) and type the code in the box above.": "מתחברים (או פותחים חשבון חינמי) ומקלידים את הקוד בתיבה למעלה.",
    "That's it: Premium is on, for life.": "וזהו: פרימיום מופעל, לכל החיים.", "Premium code": "קוד פרימיום", "Checking…": "בודק…", "🎉 Premium is on! Enjoy the games.": "🎉 פרימיום הופעל! תהנו מהמשחקים.",
    "That code doesn't work. Check it, or it may have been used already.": "הקוד לא עובד. בדקו אותו, אולי כבר השתמשו בו.", "Codes look like ABCD-1234.": "קודים נראים כך: ABCD-1234.",
    "You already have Premium!": "כבר יש לך פרימיום!", "Log in first.": "קודם צריך להתחבר.",
    // leaderboard
    "Leader": "טבלאות", "boards": "שיאים", "🏆 Top players": "🏆 השחקנים הכי טובים", "The best scores on Noam's Game Hub. Weekly boards reset every Monday.": "השיאים הכי גבוהים באתר. הטבלה השבועית מתאפסת בכל יום שני.",
    "This week": "השבוע", "All time": "בכל הזמנים", "Loading…": "טוען…", "▶ Play": "▶ לשחק",
    // bio / websites / 404
    "👋 About me": "👋 עליי", "Hi, I'm Noam!": "היי, אני נועם!", "Hi guys, I made this website for you all to have fun and enjoy these games.": "היי לכולם, בניתי את האתר הזה כדי שתיהנו מהמשחקים.",
    "Play the games": "לשחק במשחקים", "Arcade classics, puzzles and more": "קלאסיקות ארקייד, חידות ועוד", "See my websites": "האתרים שלי", "Other projects I've built": "פרויקטים נוספים שבניתי",
    "Back to the Game Hub": "חזרה למשחקים", "My Websites": "האתרים שלי", "Other projects I've built. Click one to open it.": "פרויקטים נוספים שבניתי. לחצו כדי לפתוח.",
    "Robotics · FLL": "רובוטיקה · FLL", "The website I made with my robotics team, Wings of Eagles, for FLL 2026 \"Unearthed\".": "האתר שבניתי עם קבוצת הרובוטיקה שלי, Wings of Eagles, לתחרות FLL 2026 \"Unearthed\".",
    "Open Archpal ↗": "לפתוח את Archpal ↗", "Learning · Talmud": "לימוד · גמרא", "Gemara Translator": "מתרגם הגמרא",
    "Analyze, explain and translate any passage of the Talmud, with English and Hebrew explanations, context, structure and keyword breakdowns.": "ניתוח, הסבר ותרגום של כל קטע בגמרא, עם הסברים באנגלית ובעברית, הקשר, מבנה ופירוק מילות מפתח.",
    "Open Gemara Translator →": "← לפתוח את מתרגם הגמרא", "Page not found": "הדף לא נמצא", "This page doesn't exist or has been moved.": "הדף הזה לא קיים או שהועבר.", "Go home": "לעמוד הבית",
    // games
    "Score": "ניקוד", "Best": "שיא", "Lives": "חיים", "Wave": "גל", "Level": "שלב", "Moves": "מהלכים", "Seconds": "שניות", "Easy": "קל", "Normal": "רגיל", "Hard": "קשה",
    "▶ Launch": "▶ להמריא", "Ship destroyed": "החללית הושמדה", "↻ Fly again": "↻ לטוס שוב", "No moves!": "אין מהלכים!", "↻ New game": "↻ משחק חדש", "↶ Undo": "↶ ביטול", "New game": "משחק חדש",
    "Keep playing": "להמשיך לשחק", "2048! 🎉": "2048! 🎉", "Arrow keys or swipe to slide the tiles. Merge equal numbers to reach 2048!": "חצים או החלקה כדי להזיז את האריחים. חברו מספרים שווים כדי להגיע ל־2048!",
    "All matched! 🎉": "כל הזוגות נמצאו! 🎉", "↻ Play again": "↻ לשחק שוב", "Flip two cards at a time. Fewer moves and less time = more points.": "הופכים שני קלפים בכל פעם. פחות מהלכים ופחות זמן = יותר נקודות.",
    "Game Over": "המשחק נגמר", "▶ Start": "▶ להתחיל", "↻ Again": "↻ שוב", "The desert speeds up the longer you survive": "המדבר מאיץ ככל ששורדים יותר", "▶ Run": "▶ לרוץ", "Busted!": "נתפסת!",
    "↻ Run again": "↻ לרוץ שוב", "Swipe on the game to move on phones": "בטלפון: מחליקים על המשחק כדי לזוז", "Click or press Space to launch": "לחצו או הקישו רווח כדי לשגר",
    "Score:": "ניקוד:", "High Score:": "שיא:", "Start Game": "התחלה", "Pause": "השהיה", "Resume": "המשך", "Restart": "מחדש", "Start": "התחלה", "Use Arrow Keys to control the snake": "החצים מזיזים את הנחש",
    "Back to games": "חזרה למשחקים", "★ Get Premium · ₪10 ": "★ לקבלת פרימיום · 10 ₪",
    "Your account is on the free plan. Premium unlocks every ★ game and removes all ads.": "החשבון שלך חינמי. פרימיום פותח כל משחק ★ ומוריד את כל הפרסומות.",
    "Premium is ₪10, once, for life. Already have it? Log in.": "פרימיום עולה 10 ₪, פעם אחת, לכל החיים. כבר יש לכם? התחברו.",
    // game info sections
    "How to play": "איך משחקים", "Tips": "טיפים", "More games": "עוד משחקים", "All games →": "← כל המשחקים", "🏆 Top 5 this week": "🏆 5 המובילים השבוע",
    "See the full leaderboard →": "← לטבלת השיאים המלאה", "No scores yet this week. Be the first!": "עדיין אין שיאים השבוע. היו הראשונים!", "📅 Today's daily challenge": "📅 האתגר היומי של היום",
    "✅ You finished today's challenge. Come back tomorrow for a new one!": "✅ סיימת את האתגר של היום. מחר יש אתגר חדש!", "Advertisement": "פרסומת", "★ Remove ads · ₪10 for life": "★ להסרת פרסומות · 10 ₪ לכל החיים",
    "📅 Daily challenge complete! +40 XP": "📅 האתגר היומי הושלם! 40+ XP",
    "Unlock every Premium game": "פותח את כל משחקי הפרימיום",
    // older games
    "Snake Game": "נחש", "Lines": "שורות", "Next": "הבא", "Controls:": "שליטה:", "← → Move": "← → תזוזה", "↓ Drop": "↓ הפלה", "Space Rotate ↻": "רווח סיבוב ↻",
    "Z Rotate ↺": "Z סיבוב ↺", "Lives:": "חיים:", "Level:": "שלב:", "Use Arrow Keys to move the muncher": "החצים מזיזים את הזולל", "Game Over!": "המשחק נגמר!",
    "Final Score:": "ניקוד סופי:", "Play Again": "לשחק שוב", "Click or Press Space to start": "לחצו או הקישו רווח כדי להתחיל", "Current Turn:": "תור:", "White": "לבן",
    "Black": "שחור", "Status:": "מצב:", "Game In Progress": "המשחק בעיצומו", "New Game": "משחק חדש", "Undo Last Move": "ביטול המהלך האחרון", "Move History": "היסטוריית מהלכים",
    "Check!": "שח!", "Stalemate! Draw!": "פט! תיקו!", "Motorcycle Racing": "מרוץ אופנועים", "Speed:": "מהירות:", "Arrow Keys to Steer": "החצים להיגוי", "Space to Accelerate": "רווח להאצה",
    "⚽ Soccer Game": "⚽ כדורגל", "Arrow Keys to Move | Space to Kick": "החצים לתזוזה | רווח לבעיטה", "🫧 Bubble Blaster": "🫧 מפוצץ הבועות",
    "Arrow Keys to Move & Jump | A to Shoot Bubbles": "החצים לתזוזה וקפיצה | A לירי בועות", "Noametry Dash": "נועמטרי", "Click or press SPACE to jump": "לחצו או הקישו רווח כדי לקפוץ",
    "JUMPER": "קופץ", "COINS": "מטבעות", "LIVES": "חיים", "WORLD": "עולם", "GAME OVER": "המשחק נגמר", "COURSE CLEAR!": "עברתם את השלב!", "PAUSED": "מושהה",
    "Use Arrow Keys to control the snake ": "החצים מזיזים את הנחש",
    // page titles split in two colours
    "Leaderboards": "טבלאות שיאים", "Game Hub Premium": "פרימיום", "Game Hub Articles": "כתבות", "Privacy Policy": "מדיניות פרטיות", "Terms & Conditions": "תנאי שימוש",
    "Privacy →": "← פרטיות", "Terms →": "← תנאי שימוש", "All articles": "כל הכתבות",
    // articles index
    "📚 Articles": "📚 כתבות", "Tips for our games, how games work, and how to start making your own.": "טיפים למשחקים, איך משחקים עובדים ואיך מתחילים לבנות משחק משלכם."
};

// ---------- Game info sections (about / controls / tips) ----------

// ---- Mac app page (/app) ----
Object.assign(BLOCKS, {
 "Game Hub for Mac": "המשחקים של נועם <span>למק</span>",
 "Noam's Game Hub for Mac": "המשחקים של נועם – אפליקציה למק",
 "All the games in their own app, with a Dock icon. No browser tabs, no searching for the website. Open it and play.": "כל המשחקים באפליקציה משלהם, עם אייקון ב־Dock. בלי לשוניות בדפדפן ובלי לחפש את האתר. פותחים ומשחקים.",
 "What you get": "מה מקבלים",
 "Download": "הורדה",
 "How to install": "איך מתקינים",
 "No download? Use Safari": "בלי הורדה? דרך Safari",
 "Questions": "שאלות",
 "Not sure which one? Click the Apple menu → About This Mac. If it says Chip: Apple M…, get the first one. If it says Processor: Intel, get the second one.": "לא בטוחים איזה? לחצו על <b>תפריט Apple ← אודות המק הזה</b> (About This Mac). אם כתוב <b>Chip: Apple M…</b>, הורידו את הראשון. אם כתוב <b>Processor: Intel</b>, הורידו את השני.",
 "Open the file you downloaded.": "פתחו את הקובץ שהורדתם.",
 "Drag Noam's Game Hub onto the Applications folder.": "גררו את <b>Noam's Game Hub</b> לתיקייה <b>Applications</b> (יישומים).",
 "Open Terminal (press Command-Space and type Terminal).": "פתחו את Terminal (לחצו Command-רווח והקלידו <b>Terminal</b>).",
 "Paste xattr -cr \"/Applications/Noam's Game Hub.app\" and press Enter.": "הדביקו <code>xattr -cr \"/Applications/Noam's Game Hub.app\"</code> ולחצו Enter.",
 "Open the Game Hub from Applications or Launchpad. You only do this once.": "פתחו את האפליקציה מ־Applications או מ־Launchpad. עושים את זה רק פעם אחת.",
 "Open the app. When the Mac says it can't check it, click Done.": "פתחו את האפליקציה. כשהמק אומר שהוא לא יכול לבדוק אותה, לחצו <b>סיום</b> (Done).",
 "Go to System Settings → Privacy & Security, scroll down and click Open Anyway.": "היכנסו ל<b>הגדרות המערכת ← פרטיות ואבטחה</b>, גללו למטה ולחצו <b>פתח בכל זאת</b> (Open Anyway).",
 "The Mac shows this warning for any app that hasn't paid Apple for a signing certificate. It doesn't mean something is wrong.": "המק מציג את האזהרה הזאת לכל אפליקציה שלא שילמה לאפל על תעודת חתימה. זה לא אומר שמשהו לא בסדר.",
 "On macOS Sonoma or newer, open noamtoder.com in Safari, then click File → Add to Dock. You get a Game Hub icon in your Dock with no download at all.": "ב־macOS Sonoma ומעלה, פתחו את <a class=\"inl\" href=\"/\">noamtoder.com</a> ב־Safari ולחצו <b>קובץ ← הוסף ל־Dock</b> (File → Add to Dock). מקבלים אייקון של המשחקים ב־Dock בלי להוריד כלום.",
 "Is the app free?": "האפליקציה בחינם?",
 "Yes. The app is free, and so are the games. Premium works in the app the same as on the website.": "כן. האפליקציה בחינם, וגם המשחקים. פרימיום עובד באפליקציה בדיוק כמו באתר.",
 "Do I need the internet?": "צריך אינטרנט?",
 "Yes. The app loads the games from noamtoder.com, so new games show up right away.": "כן. האפליקציה טוענת את המשחקים מ־noamtoder.com, ולכן משחקים חדשים מופיעים מיד.",
 "Is there a Windows or iPhone app?": "יש אפליקציה לווינדוס או לאייפון?",
 "Not yet. On an iPhone or iPad, open the site in Safari, tap Share, then Add to Home Screen.": "עדיין לא. באייפון או באייפד, פתחו את האתר ב־Safari, לחצו על שיתוף ואז <b>הוסף למסך הבית</b>.",
 "Who makes it?": "מי עשה את זה?",
 "Noam, who makes all the games on Noam's Game Hub. Questions or ideas: noam@noamtoder.com.": "נועם, שעושה את כל המשחקים ב<a class=\"inl\" href=\"/\">המשחקים של נועם</a>. שאלות או רעיונות: <a class=\"inl\" href=\"mailto:noam@noamtoder.com\">noam@noamtoder.com</a>."
});
Object.assign(TEXT, {
 "🍎 Mac app": "🍎 אפליקציה למק",
 "Mac app": "אפליקציה למק",
 "Download": "הורדה",
 "Is the app free?": "האפליקציה בחינם?",
 "Do I need the internet?": "צריך אינטרנט?",
 "Is there a Windows or iPhone app?": "יש אפליקציה לווינדוס או לאייפון?",
 "Who makes it?": "מי עשה את זה?",
 "← Game Hub": "→ המשחקים",
 "✅ You're already using the Mac app. Updates show up by themselves.": "✅ אתם כבר באפליקציה למק. עדכונים מגיעים לבד.",
 "⬇ Download for Mac": "⬇ הורדה למק",
 "Free · Apple chip (M1, M2, M3, M4…)": "בחינם · שבב Apple ‏(M1, M2, M3, M4…)",
 "Free · Intel Mac": "בחינם · מק עם Intel",
 "Older Intel Mac? Get this one →": "מק ישן עם Intel? הורידו את זה ←",
 "Mac with Apple chip? Get this one →": "מק עם שבב Apple? הורידו את זה ←",
 "Always the newest version": "תמיד הגרסה הכי חדשה",
 "🎮 Every game": "🎮 כל המשחקים",
 "All the games, Arcade World, the Level Maker, the Game Studio and your Hub pet, the same as on the website.": "כל המשחקים, עולם הארקייד, יוצר השלבים, סטודיו המשחקים וחיית המחמד שלכם, בדיוק כמו באתר.",
 "🚀 Opens in one click": "🚀 נפתח בלחיצה אחת",
 "The Game Hub sits in your Dock and Launchpad like any other app.": "המשחקים יושבים ב־Dock וב־Launchpad כמו כל אפליקציה אחרת.",
 "🏆 Your account": "🏆 החשבון שלכם",
 "Sign in once and stay signed in. Your scores, trophies and pet are the same everywhere.": "מתחברים פעם אחת ונשארים מחוברים. הניקוד, הגביעים וחיית המחמד זהים בכל מקום.",
 "🖥️ Full screen": "🖥️ מסך מלא",
 "Press Control-Command-F to play full screen with nothing in the way.": "לחצו Control-Command-F כדי לשחק במסך מלא בלי שום הפרעה.",
 "✨ Always up to date": "✨ תמיד מעודכן",
 "New games show up in the app the moment they're on the website.": "משחקים חדשים מופיעים באפליקציה ברגע שהם עולים לאתר.",
 "🪶 No extras": "🪶 בלי תוספות",
 "No tracking added by the app. Links to other websites open in your normal browser.": "האפליקציה לא מוסיפה שום מעקב. קישורים לאתרים אחרים נפתחים בדפדפן הרגיל.",
 "🍎 Mac with Apple chip (M1, M2, M3, M4…)": "🍎 מק עם שבב Apple ‏(M1, M2, M3, M4…)",
 "🍎 Mac with Intel chip": "🍎 מק עם שבב Intel",
 "1. Put it in Applications": "1. העבירו ל־Applications",
 "2. Open it the first time": "2. פתיחה בפעם הראשונה",
 "Or without Terminal": "או בלי Terminal",
 "Privacy": "פרטיות"
});
// ---- ng names ----
/*ng:dominochain*/Object.assign(TEXT, {"Domino Chain": "שרשרת דומינו", "Place dominoes over steps and gaps, then topple them all to ring the bell!": "הניחו דומינו מעל מדרגות ובורות, ואז הפילו את כולם כדי לצלצל בפעמון!"});
/*ng:shapeshifter*/Object.assign(TEXT, {"Shape Shifter": "משנה הצורה", "Change your shape and row to fit through the holes in the walls!": "שנו צורה ושורה כדי לעבור דרך החורים בקירות!"});
/*ng:weatherwizard*/Object.assign(TEXT, {"Weather Wizard": "קוסם מזג האוויר", "Control the weather! Rain, sunshine and wind to grow a garden and stop the storms.": "שלטו במזג האוויר! גשם, שמש ורוח כדי לגדל גינה ולעצור סערות."});
/*ng:inkbridge*/Object.assign(TEXT, {"Ink Bridge": "גשר דיו", "Draw ramps and bridges with your pen to roll the ball into the cup.": "ציירו רמפות וגשרים בעט כדי לגלגל את הכדור לגביע."});
/*ng:mirrortwins*/Object.assign(TEXT, {"Mirror Twins": "תאומי המראה", "Move two twins at once: one copies you, the other moves in a mirror!": "הזיזו שני תאומים ביחד: אחד מעתיק אתכם, השני זז כמו במראה!"});
/*ng:orbitbuilder*/Object.assign(TEXT, {"Orbit Builder": "בונה המסלולים", "Throw moons into orbit around a planet and build your own solar system.": "זרקו ירחים למסלול סביב כוכב לכת ובנו מערכת שמש משלכם."});
/*ng:timeloop*/Object.assign(TEXT, {"Time Loop": "לולאת זמן", "Every 8 seconds time rewinds, and your past selves replay as ghosts!": "כל 8 שניות הזמן חוזר אחורה, וה'אתם' מהעבר חוזרים כרוחות!"});
/*ng:echobat*/Object.assign(TEXT, {"Echo Bat": "עטלף הד", "Fly a blind bat through a pitch-black cave. Use sonar to see the walls!": "הטיסו עטלף עיוור דרך מערה חשוכה. השתמשו בסונאר כדי לראות את הקירות!"});
/*ng:dropmerge*/Object.assign(TEXT, {"Drop Merge": "הפל ומזג", "Drop number blocks. Matching numbers merge and double. Chain them!": "הפילו קוביות מספרים. מספרים זהים מתמזגים ומוכפלים. שרשרו אותם!"});
/*ng:colorlines*/Object.assign(TEXT, {"Color Lines": "קווי צבע", "Move balls to make lines of five. Three new balls arrive every turn!": "הזיזו כדורים כדי ליצור שורות של חמישה. שלושה כדורים חדשים בכל תור!"});
/*ng:sumopush*/Object.assign(TEXT, {"Sumo Push": "דחיפת סומו", "Shove your rival out of the ring. Best of five wins!": "דחפו את היריב מחוץ לזירה. הטוב מחמישה מנצח!"});
/*ng:timberchop*/Object.assign(TEXT, {"Timber Chop": "חוטב העצים", "Chop the tree as fast as you can, but dodge the falling branches!": "חטבו את העץ הכי מהר שאפשר, אבל התחמקו מהענפים!"});
/*ng:codebreaker*/Object.assign(TEXT, {"Code Breaker": "פורץ הקודים", "Crack the secret colour code using clever clues. A classic logic puzzle.": "פצחו את קוד הצבעים הסודי בעזרת רמזים. פאזל היגיון קלאסי."});
/*ng:fruitcatcher*/Object.assign(TEXT, {"Fruit Catcher": "תופס הפירות", "Catch the falling fruit in your basket. Dodge the bombs and old boots!": "תפסו את הפירות הנופלים בסל. התחמקו מפצצות ומנעליים ישנות!"});
/*ng:carsoccer*/Object.assign(TEXT, {"Car Soccer": "כדורגל מכוניות", "Drive, boost and bump a giant ball into the goal. 2-minute matches!": "נהגו, האיצו ודחפו כדור ענק לשער. משחקים של 2 דקות!"});
/*ng:ultimatetictactoe*/Object.assign(TEXT, {"Ultimate Tic-Tac-Toe": "איקס עיגול אולטימטיבי", "Tic-tac-toe made of nine tic-tac-toes. Every move sends your rival somewhere!": "איקס עיגול שעשוי מתשעה איקס עיגול. כל מהלך שולח את היריב למקום אחר!"});
/*ng:goldminer*/Object.assign(TEXT, {"Gold Miner": "כורה הזהב", "Swing the claw, grab gold and gems, and hit each level's money target.": "הניפו את הטופר, תפסו זהב ויהלומים, והגיעו ליעד הכסף בכל שלב."});
/*ng:watersort*/Object.assign(TEXT, {"Water Sort": "מיון מים", "Pour coloured water between tubes until every tube is one colour.": "מזגו מים צבעוניים בין מבחנות עד שבכל מבחנה צבע אחד."});
/*ng:dodge*/Object.assign(TEXT, {"Dodge!": "התחמקות!", "Dodge balls, lasers and homing stars. How long can you survive?": "התחמקו מכדורים, לייזרים וכוכבים רודפים. כמה זמן תשרדו?"});
/*ng:slimevolley*/Object.assign(TEXT, {"Slime Volley": "כדורעף סליים", "Bounce the ball over the net with your slime. First to 7 wins!": "הקפיצו את הכדור מעל הרשת עם הסליים שלכם. הראשון ל-7 מנצח!"});
/*ng:ninemensmorris*/Object.assign(TEXT, {"Nine Men's Morris": "טחנה", "An ancient strategy game: line up three to capture your rival's pieces.": "משחק אסטרטגיה עתיק: יישרו שלושה כדי לתפוס כלים של היריב."});
/*ng:spotthedifference*/Object.assign(TEXT, {"Spot the Difference": "מצאו את ההבדלים", "Two pictures, five differences. Can you find them all in time?": "שתי תמונות, חמישה הבדלים. תמצאו את כולם בזמן?"});
/*ng:turbokart*/Object.assign(TEXT, {"Turbo Kart": "טורבו קארט", "Race three computer karts for 3 laps. Hit the boost arrows!": "התחרו בשלוש מכוניות מחשב במשך 3 הקפות. עלו על חצי הטורבו!"});
/*ng:jigsaw*/Object.assign(TEXT, {"Jigsaw": "פאזל", "Drag real jigsaw pieces into place. A new painted picture every time!": "גררו חלקי פאזל אמיתיים למקומם. תמונה מצוירת חדשה בכל פעם!"});
/*ng:castlesmash*/Object.assign(TEXT, {"Castle Smash": "ניפוץ טירות", "Fling stones with a slingshot and topple the goblins' castles.": "העיפו אבנים עם קלע והפילו את הטירות של הגובלינים."});
/*ng:bombmaze*/Object.assign(TEXT, {"Bomb Maze": "מבוך הפצצות", "Drop bombs, blast through crates and knock out every robot.": "הטילו פצצות, פוצצו ארגזים והעיפו את כל הרובוטים."});
/*ng:boxpusher*/Object.assign(TEXT, {"Box Pusher": "דוחף הארגזים", "Push every crate onto a gold target. Think before you push!": "דחפו כל ארגז לעיגול זהב. חשבו לפני שאתם דוחפים!"});
/*ng:ludo*/Object.assign(TEXT, {"Ludo": "לודו", "Race your four tokens around the board and home. Capture your rivals!": "הובילו את ארבעת הכלים מסביב ללוח והביתה. תפסו את היריבים!"});
/*ng:pinball*/Object.assign(TEXT, {"Pinball": "פינבול", "Flip, bump and light up the table. Keep the ball alive!": "הפעילו את הפליפרים, פגעו במגנים והדליקו את הלוח. שמרו על הכדור!"});
/*ng:neonslope*/Object.assign(TEXT, {"Neon Slope": "מדרון ניאון", "Roll down an endless glowing track. Dodge the blocks and jump the gaps!": "התגלגלו במסלול זוהר אינסופי. התחמקו מקוביות וקפצו מעל בורות!"});
/*ng:parkingpro*/Object.assign(TEXT, {"Parking Pro": "חנייה מקצועית", "Steer carefully and park in the glowing spot without a scratch.": "נווטו בזהירות וחנו במקום הזוהר בלי שריטה."});
/*ng:blackhole*/Object.assign(TEXT, {"Black Hole": "חור שחור", "Be a hole in the ground. Swallow flowers, cars, houses… the whole city!": "היו חור באדמה. בלעו פרחים, מכוניות, בתים… את כל העיר!"});
/*ng:sandbox*/Object.assign(TEXT, {"Sand Box": "ארגז חול", "Pour sand, water, lava and fire and watch them mix and react.": "שפכו חול, מים, לבה ואש וצפו איך הם מתערבבים ומגיבים."});
/*ng:targetrush*/Object.assign(TEXT, {"Target Rush": "מטרות מהירות", "Click the targets before they vanish. How sharp is your aim?": "לחצו על המטרות לפני שהן נעלמות. כמה הכיוון שלכם חד?"});
/*ng:beatmaker*/Object.assign(TEXT, {"Beat Maker": "יוצר הביטים", "Make your own beats with drums, bass and melody. Share them with a link!": "צרו ביטים משלכם עם תופים, בס ומנגינה. שתפו אותם בקישור!"});
/*ng:colorhop*/Object.assign(TEXT, {"Color Hop": "קפיצת צבעים", "Hop through the spinning shapes, but only through your own colour!": "קפצו דרך הצורות המסתובבות, אבל רק דרך הצבע שלכם!"});
/*ng:zombiesurvival*/Object.assign(TEXT, {"Zombie Survival": "הישרדות זומבים", "Hold off wave after wave of cartoon zombies. How long can you last?": "עצרו גל אחרי גל של זומבים מצוירים. כמה זמן תחזיקו?"});
/*ng:burgerchef*/Object.assign(TEXT, {"Burger Chef": "שף המבורגרים", "Stack each burger exactly the way the customer ordered it. Fast!": "בנו כל המבורגר בדיוק כמו שהלקוח הזמין. מהר!"});
/*ng:crazyeights*/Object.assign(TEXT, {"Crazy Eights": "שמיניות משוגעות", "Match the suit or number, play wild 8s and empty your hand first.": "התאימו צורה או מספר, שחקו 8 ג'וקר וסיימו את הקלפים ראשונים."});
/*ng:paintterritory*/Object.assign(TEXT, {"Paint Territory": "צביעת שטח", "Draw loops to claim land. Cut other players' trails, but protect your own!": "ציירו לולאות כדי לכבוש שטח. חתכו שובלים של אחרים, אבל שמרו על שלכם!"});
/*ng:celleater*/Object.assign(TEXT, {"Cell Eater": "אוכל התאים", "Eat dots and smaller cells to grow. Run from the big ones!": "אכלו נקודות ותאים קטנים כדי לגדול. ברחו מהגדולים!"});
/*ng:fireworks*/Object.assign(TEXT, {"Fireworks": "זיקוקים", "A relaxing fireworks toy. Tap the sky to light it up!": "צעצוע זיקוקים מרגיע. הקישו על השמיים כדי להאיר אותם!"});
/*ng:dicefive*/Object.assign(TEXT, {"Dice Five": "חמש קוביות", "Roll five dice, keep the best and fill every box on the score card.": "הטילו חמש קוביות, שמרו את הטובות ומלאו כל תא בכרטיס."});
/*ng:skislope*/Object.assign(TEXT, {"Ski Slope": "מדרון סקי", "Ski down the mountain through the flags. Watch out for the yeti!": "גלשו במורד ההר בין הדגלים. זהירות מהיטי!"});
/*ng:balloonpop*/Object.assign(TEXT, {"Balloon Pop": "פיצוץ בלונים", "Pop as many balloons as you can in 60 seconds. Don't pop the bombs!": "פוצצו כמה שיותר בלונים ב-60 שניות. אל תפוצצו את הפצצות!"});
/*ng:snakesladders*/Object.assign(TEXT, {"Snakes & Ladders": "סולמות ונחשים", "Roll the die, climb the ladders, dodge the snakes. First to 100 wins!": "הטילו קובייה, טפסו בסולמות והתחמקו מנחשים. הראשון ל-100 מנצח!"});
/*ng:archery*/Object.assign(TEXT, {"Archery": "קשתות", "Pull back your bow, mind the wind and hit the bullseye.": "מתחו את הקשת, שימו לב לרוח ופגעו במרכז."});
/*ng:jetpackdash*/Object.assign(TEXT, {"Jetpack Dash": "דהירת ג'טפאק", "Hold to fly with your jetpack. Dodge zappers and missiles!": "החזיקו כדי לעוף עם הג'טפאק. התחמקו ממזפים ומטילים!"});
/*ng:brickballs*/Object.assign(TEXT, {"Brick Balls": "כדורים ולבנים", "Aim, shoot a stream of balls, and break the numbered bricks.": "כוונו, ירו זרם של כדורים ושברו את הלבנים הממוספרות."});
/*ng:memorygrid*/Object.assign(TEXT, {"Memory Grid": "רשת הזיכרון", "Some squares light up. Remember them and tap them all!": "כמה ריבועים נדלקים. זכרו אותם והקישו על כולם!"});
/*ng:higherlower*/Object.assign(TEXT, {"Higher or Lower": "גבוה או נמוך", "Will the next card be higher or lower? Build a winning streak!": "האם הקלף הבא יהיה גבוה או נמוך? בנו רצף ניצחונות!"});
/*ng:reactiontest*/Object.assign(TEXT, {"Reaction Test": "מבחן תגובה", "How fast are you? Tap the moment the screen turns green.": "כמה אתם מהירים? הקישו ברגע שהמסך נהיה ירוק."});
/*ng:colortrick*/Object.assign(TEXT, {"Color Trick": "טריק הצבעים", "Does the word match the colour? Your brain will try to trick you!": "האם המילה מתאימה לצבע? המוח שלכם ינסה לעבוד עליכם!"});
/*ng:plinko*/Object.assign(TEXT, {"Plinko": "פלינקו", "Drop balls through the pegs and hope for the 100 slot.": "הפילו כדורים דרך היתדות וקוו לתא ה-100."});
/*ng:darts*/Object.assign(TEXT, {"Darts": "חצים", "Play 301: count down to zero and finish on a double.": "שחקו 301: ספרו לאחור לאפס וסיימו על דאבל."});
/*ng:moonlander*/Object.assign(TEXT, {"Moon Lander": "נחיתה על הירח", "Fire your engine carefully and land softly on the Moon.": "הפעילו את המנוע בזהירות ונחתו בעדינות על הירח."});
/*ng:lightbikes*/Object.assign(TEXT, {"Light Bikes": "אופנועי אור", "Ride a glowing bike and trap the others with your trail.": "רכבו על אופנוע זוהר ולכדו את האחרים עם השובל שלכם."});
/*ng:alieninvaders*/Object.assign(TEXT, {"Alien Invaders": "פולשים מהחלל", "Blast the marching alien army before it lands.": "פוצצו את צבא החייזרים הצועד לפני שהוא נוחת."});
/*ng:citydefender*/Object.assign(TEXT, {"City Defender": "מגן העיר", "Tap the sky to stop falling rockets and save your cities.": "הקישו על השמיים כדי לעצור טילים נופלים ולהציל את הערים."});
/*ng:stickbridge*/Object.assign(TEXT, {"Stick Bridge": "גשר המקל", "Grow a stick just long enough to cross the gap.": "הגדילו מקל בדיוק באורך הנכון כדי לחצות את הפער."});
/*ng:pianotiles*/Object.assign(TEXT, {"Piano Tiles": "אריחי פסנתר", "Tap the black tiles to play a song. Never tap white!": "הקישו על האריחים השחורים כדי לנגן שיר. אף פעם לא על לבן!"});
/*ng:knifethrow*/Object.assign(TEXT, {"Knife Throw": "זריקת סכינים", "Stick every knife in the spinning log.": "נעצו כל סכין בבול העץ המסתובב."});
/*ng:helixdrop*/Object.assign(TEXT, {"Helix Drop": "נפילת ספירלה", "Spin the tower and drop the ball through the gaps.": "סובבו את המגדל והפילו את הכדור דרך הפתחים."});
/*ng:tilematch*/Object.assign(TEXT, {"Tile Match": "התאמת אריחים", "Tap tiles into the tray. Three of a kind disappear!": "הקישו על אריחים למגש. שלושה זהים נעלמים!"});
/*ng:picturecross*/Object.assign(TEXT, {"Picture Cross": "תמונה נסתרת", "Use the number clues to paint a hidden picture.": "השתמשו ברמזי המספרים כדי לצבוע תמונה נסתרת."});
/*ng:trafficjam*/Object.assign(TEXT, {"Traffic Jam": "פקק תנועה", "Slide the cars out of the way to free the red car.": "הזיזו את המכוניות כדי לשחרר את המכונית האדומה."});
/*ng:pipeconnect*/Object.assign(TEXT, {"Pipe Connect": "חיבור צינורות", "Turn the pipes so water reaches every tile.": "סובבו את הצינורות כך שהמים יגיעו לכל משבצת."});
/*ng:wordscramble*/Object.assign(TEXT, {"Word Scramble": "ערבוב מילים", "Unscramble as many words as you can in 90 seconds.": "סדרו כמה שיותר מילים מבולבלות ב־90 שניות."});
/*ng:hangman*/Object.assign(TEXT, {"Balloon Hangman": "תלוי בבלונים", "Guess the word before all the balloons pop.": "נחשו את המילה לפני שכל הבלונים מתפוצצים."});
/*ng:slidepuzzle*/Object.assign(TEXT, {"Slide Puzzle": "פאזל הזזה", "Slide the numbered tiles back into order.": "הזיזו את האריחים הממוספרים בחזרה למקום."});
/*ng:hanoi*/Object.assign(TEXT, {"Tower of Hanoi": "מגדלי האנוי", "Move the tower one disc at a time.": "העבירו את המגדל דיסקית אחת בכל פעם."});
/*ng:mancala*/Object.assign(TEXT, {"Mancala": "מנקלה", "Sow stones, capture, and fill your store.": "פזרו אבנים, לכדו ומלאו את המחסן שלכם."});
/*ng:lightsout*/Object.assign(TEXT, {"Lights Out": "כיבוי אורות", "Tap a light to flip it and its neighbors. Turn them all off!": "הקישו על אור כדי להחליף אותו ואת שכניו. כבו את כולם!"});
/*ng:fiveinarow*/Object.assign(TEXT, {"Five in a Row": "חמש ברצף", "Line up five stones before the computer does.": "סדרו חמש אבנים בשורה לפני המחשב."});
/*ng:dotsboxes*/Object.assign(TEXT, {"Dots and Boxes": "נקודות וריבועים", "Draw lines, close boxes and outsmart the computer.": "ציירו קווים, סגרו ריבועים ותערימו על המחשב."});
/*ng:reversi*/Object.assign(TEXT, {"Reversi": "רברסי", "Flip your opponent's discs and own the board.": "הפכו את הדסקיות של היריב ושלטו בלוח."});
/*ng:ballsort*/Object.assign(TEXT, {"Ball Sort": "מיון כדורים", "Sort the colored balls into matching tubes.": "מיינו את הכדורים הצבעוניים למבחנות תואמות."});
const INFO = {
    "Noametry is the original game of the hub. Your square slides along a never-ending track full of spikes and blocks, and one well-timed jump is the difference between a new record and starting over. The track speeds up as your score climbs, so every run feels a little more intense than the last.":
        "נועמטרי הוא המשחק המקורי של האתר. הריבוע שלכם מחליק על מסלול אינסופי מלא קוצים ובלוקים, וקפיצה אחת בזמן הנכון היא ההבדל בין שיא חדש להתחלה מחדש. המסלול מאיץ ככל שהניקוד עולה, כך שכל ריצה מרגישה קצת יותר מותחת מהקודמת.",
    "Defend the galaxy against waves of pixel aliens. Each wave brings more enemies, and some of them break formation and dive straight at your ship. Every fifth wave a giant mothership appears with a health bar and a spread of laser fire. Shoot it down for a big bonus.":
        "הגנו על הגלקסיה מפני גלים של חייזרי פיקסלים. כל גל מביא יותר אויבים, וחלקם יוצאים מהשורה וצוללים ישר אל החללית שלכם. בכל גל חמישי מופיעה חללית אם ענקית עם פס חיים ומטר לייזרים. הפילו אותה ותקבלו בונוס גדול.",
    "2048 is a sliding number puzzle. Every move pushes all the tiles in one direction, and two tiles with the same number join into one with double the value. A new tile appears after every move. Reach the 2048 tile to win, then keep going for a higher score.":
        "2048 הוא חידת מספרים מחליקה. כל מהלך דוחף את כל האריחים לכיוון אחד, ושני אריחים עם אותו מספר מתחברים לאריח אחד עם ערך כפול. אחרי כל מהלך מופיע אריח חדש. הגיעו לאריח 2048 כדי לנצח, ואז המשיכו לניקוד גבוה יותר.",
    "Bounce the ball off your paddle and break every brick on the screen. Where the ball hits the paddle decides its angle, so you can aim. Gold bricks need two hits, and a falling star makes your paddle extra wide for a while. Clear the wall to move to a harder level with a faster ball.":
        "הקפיצו את הכדור עם המחבט ושברו כל לבנה על המסך. המקום שבו הכדור פוגע במחבט קובע את הזווית, כך שאפשר לכוון. לבנים מזהב צריכות שתי פגיעות, וכוכב נופל מרחיב את המחבט לזמן מה. נקו את הקיר כדי לעבור לשלב קשה יותר עם כדור מהיר יותר.",
    "A classic memory card game. All the cards start face down, and you flip two at a time. If they match, they stay open; if not, they flip back and you have to remember where they were. Choose Easy, Normal or Hard. Your score is higher when you use fewer moves and less time.":
        "משחק זיכרון קלאסי. כל הקלפים מתחילים הפוכים, והופכים שניים בכל פעם. אם הם זהים הם נשארים פתוחים, ואם לא הם מתהפכים בחזרה וצריך לזכור איפה הם היו. בחרו קל, רגיל או קשה. ככל שמשתמשים בפחות מהלכים ופחות זמן, הניקוד גבוה יותר.",
    "Run down a three-lane railway as fast as you can. Trains come straight at you, so switch lanes to get out of the way, and jump over the red and white barriers. Grab coins for extra points. The longer you survive, the faster the trains come.":
        "רוצו לאורך מסילה עם שלושה מסלולים הכי מהר שאפשר. רכבות מגיעות ישר אליכם, אז החליפו מסלול כדי לזוז מהדרך, וקפצו מעל המחסומים האדומים־לבנים. אספו מטבעות לנקודות נוספות. ככל ששורדים יותר, הרכבות מגיעות מהר יותר.",
    "A little dinosaur runs across the desert at night and day. Jump over cacti and duck under flying birds. The desert speeds up the longer you survive, and the sky switches between day and night as your score grows.":
        "דינוזאור קטן רץ במדבר ביום ובלילה. קפצו מעל קקטוסים והתכופפו מתחת לציפורים מעופפות. המדבר מאיץ ככל ששורדים יותר, והשמיים מתחלפים בין יום ללילה ככל שהניקוד עולה.",
    "Help a brave little chicken fly through a sky full of pipes. Chickens aren't great at flying, so every flap counts. Each tap gives it a small hop upward, and gravity pulls it back down. Fly through the gap between each pair of pipes to score a point. It's simple to learn and very hard to master.":
        "עזרו לתרנגולת קטנה ואמיצה לעוף בשמיים מלאי צינורות. תרנגולות לא ממש יודעות לעוף, אז כל נפנוף חשוב. כל נגיעה מקפיצה אותה קצת למעלה, וכוח המשיכה מושך אותה בחזרה למטה. עופו דרך הרווח בין כל זוג צינורות כדי לקבל נקודה. קל ללמוד וקשה מאוד לשלוט.",
    "Steer a growing snake around the board and eat the food. Every bite makes the snake longer and adds to your score. Crash into a wall or into your own tail and the game is over.":
        "הזיזו נחש שגדל על הלוח ואכלו את האוכל. כל ביס מאריך את הנחש ומוסיף נקודות. אם נתקלים בקיר או בזנב של עצמכם, המשחק נגמר.",
    "Race through the maze eating every dot while colourful ghosts chase you. Eat all the dots to win the level. If a ghost catches you, you lose a life. You have three lives to clear the board.":
        "רוצו במבוך ואכלו כל נקודה בזמן שרוחות צבעוניות רודפות אחריכם. אכלו את כל הנקודות כדי לנצח בשלב. אם רוח תופסת אתכם, אתם מאבדים חיים. יש לכם שלושה חיים לנקות את הלוח.",
    "Shapes made of four blocks fall from the top of the board. Move and rotate them so they fit together. A full horizontal line disappears and gives you points, and clearing more lines at once gives bigger bonuses. The pieces fall faster at every level.":
        "צורות של ארבעה בלוקים נופלות מלמעלה. הזיזו וסובבו אותן כך שיתאימו זו לזו. שורה מלאה נעלמת ונותנת נקודות, וניקוי כמה שורות בבת אחת נותן בונוס גדול יותר. בכל שלב החלקים נופלים מהר יותר.",
    "A colourful 3D platform adventure. Run and jump across the level, stomp on enemies, collect coins and reach the flag at the end to clear the course. You have three lives, so be careful near the gaps.":
        "הרפתקת פלטפורמה צבעונית בתלת־ממד. רוצו וקפצו לאורך השלב, קפצו על אויבים, אספו מטבעות והגיעו לדגל בסוף. יש לכם שלושה חיים, אז היזהרו ליד הבורות.",
    "Trap the monsters inside bubbles, then pop them for points. Jump between platforms, blow bubbles at the enemies and clear every monster to move to the next level. Watch out: touching a monster costs you a life.":
        "לכדו את המפלצות בתוך בועות ואז פוצצו אותן בשביל נקודות. קפצו בין פלטפורמות, נשפו בועות על האויבים ונקו את כל המפלצות כדי לעבור לשלב הבא. היזהרו: נגיעה במפלצת עולה בחיים.",
    "A full game of chess for two players on the same screen. Click a piece to see every move it can make, then click a square to move it. Castling, en passant and pawn promotion are all included, and you can undo a move if someone slips.":
        "משחק שחמט מלא לשני שחקנים על אותו מסך. לחצו על כלי כדי לראות לאן הוא יכול לזוז, ואז לחצו על משבצת כדי להזיז אותו. יש הצרחה, הכאה דרך הילוכו והכתרת רגלי, ואפשר לבטל מהלך אם מישהו טעה.",
    "Ride a motorbike down a busy road. Speed up, weave between cars and see how far you can get before you crash. The faster you go, the more points you earn, but there's less time to react.":
        "רכבו על אופנוע בכביש עמוס. האיצו, עברו בין המכוניות ובדקו כמה רחוק תגיעו לפני שתתנגשו. ככל שנוסעים מהר יותר מקבלים יותר נקודות, אבל יש פחות זמן להגיב.",
    "A fast one-on-one football match against the computer. Run into the ball to kick it toward the goal on the right, and stop the computer from scoring in yours. Whoever has more goals when the 90 seconds run out wins.":
        "משחק כדורגל מהיר אחד על אחד נגד המחשב. רוצו אל הכדור כדי לבעוט אותו לשער מימין, ותמנעו מהמחשב להבקיע בשער שלכם. מי שיש לו יותר גולים כשנגמרות 90 השניות מנצח.",
    // controls
    "Space / click / tap": "רווח / לחיצה / נגיעה", "Jump": "קפיצה", "Arrow keys / WASD": "חצים / WASD", "Fly": "טיסה", "Space": "רווח", "Fire": "ירייה", "Phone": "טלפון",
    "Drag to fly, it fires by itself": "גוררים כדי לטוס, היריות אוטומטיות", "Slide the tiles": "הזזת האריחים", "Swipe": "החלקה", "Undo": "ביטול", "Take back your last move": "מבטל את המהלך האחרון",
    "Mouse / finger": "עכבר / אצבע", "Move the paddle": "הזזת המחבט", "Arrow keys": "חצים", "Click / Space": "לחיצה / רווח", "Launch the ball": "שיגור הכדור", "Click / tap": "לחיצה / נגיעה",
    "Flip a card": "הפיכת קלף", "Left / right arrows": "חץ ימינה / שמאלה", "Change lane": "החלפת מסלול", "Up / Space": "למעלה / רווח", "Swipe left, right or up": "החלקה שמאלה, ימינה או למעלה",
    "Space / Up": "רווח / למעלה", "Down": "למטה", "Duck": "התכופפות", "Tap to jump": "נגיעה לקפיצה", "Flap": "נפנוף", "Change direction": "שינוי כיוון", "Take a break": "הפסקה",
    "Move through the maze": "תזוזה במבוך", "Left / right": "ימינה / שמאלה", "Move": "תזוזה", "Up / Space / Z": "למעלה / רווח / Z", "Rotate": "סיבוב", "Drop faster": "הפלה מהירה",
    "Arrow keys / joystick": "חצים / ג'ויסטיק", "Up / A button": "למעלה / כפתור A", "Move and jump": "תזוזה וקפיצה", "A": "A", "Blow a bubble": "ניפוח בועה", "Click": "לחיצה",
    "Select a piece, then click where to move": "בוחרים כלי ואז לוחצים לאן להזיז", "Take back the last move": "מבטל את המהלך האחרון", "Steer": "היגוי", "Accelerate": "האצה", "Move your player": "הזזת השחקן",
    // tips
    "Jump a moment before you reach a spike, not when you are on top of it.": "קפצו רגע לפני הקוץ, לא כשאתם כבר עליו.", "Watch the shape coming next instead of your own square.": "הסתכלו על הצורה הבאה ולא על הריבוע שלכם.",
    "Short practice runs help you learn the rhythm of each level.": "ריצות אימון קצרות עוזרות ללמוד את הקצב של כל שלב.", "Keep moving: standing still makes you an easy target for diving aliens.": "תמשיכו לזוז: מי שעומד במקום הוא מטרה קלה לחייזרים הצוללים.",
    "Gold aliens take two hits, so finish them before they reach you.": "חייזרים מזהב צריכים שתי פגיעות, אז סיימו אותם לפני שהם מגיעים אליכם.", "Save the shield power-up for boss waves if you can.": "אם אפשר, שמרו את המגן לגלי הבוס.",
    "Pick a corner and keep your biggest tile there.": "בחרו פינה ושמרו בה את האריח הכי גדול.", "Avoid the direction that pulls your big tile out of its corner.": "הימנעו מהכיוון שמוציא את האריח הגדול מהפינה.",
    "Build a chain of numbers that get smaller as they move away from the corner.": "בנו שרשרת מספרים שקטנים ככל שמתרחקים מהפינה.", "Hit the ball with the edge of the paddle to send it sideways.": "פגעו בכדור עם קצה המחבט כדי לשלוח אותו הצידה.",
    "Break a hole through to the top and let the ball bounce around up there.": "פרצו חור עד למעלה ותנו לכדור לקפוץ שם.", "Catch the star power-up: a wider paddle makes the fast levels much easier.": "תפסו את הכוכב: מחבט רחב הופך את השלבים המהירים להרבה יותר קלים.",
    "Flip cards in order, row by row, so they are easier to remember.": "הפכו קלפים לפי הסדר, שורה אחרי שורה, כדי שיהיה קל לזכור.", "Say the picture out loud in your head when you see it.": "תגידו בראש את שם התמונה כשאתם רואים אותה.",
    "On Hard, focus on one corner of the board at a time.": "ברמה קשה, התמקדו בפינה אחת של הלוח בכל פעם.", "Look at the far end of the track, not at your runner.": "הסתכלו לסוף המסלול, לא על הרץ שלכם.",
    "Barriers can be jumped, trains cannot. Change lanes for those.": "מעל מחסומים אפשר לקפוץ, מעל רכבות לא. בשביל רכבות מחליפים מסלול.", "A line of coins is often the safest path.": "שורת מטבעות היא הרבה פעמים הדרך הכי בטוחה.",
    "Birds can fly low, middle or high. Duck only for the low and middle ones.": "ציפורים עפות נמוך, באמצע או גבוה. התכופפו רק לנמוכות ולאמצעיות.", "Holding Down while in the air makes you land faster.": "לחיצה על למטה באוויר מנחיתה מהר יותר.",
    "Groups of three cactuses need an early jump.": "קבוצה של שלושה קקטוסים צריכה קפיצה מוקדמת.", "Tap gently and often instead of big jumps.": "נגעו בעדינות ולעיתים קרובות במקום קפיצות גדולות.",
    "Aim for the middle of each gap, not the edges.": "כוונו לאמצע של כל רווח, לא לקצוות.", "Stay calm after a high score. Rushing is what usually ends a run.": "תישארו רגועים אחרי ניקוד גבוה. בדרך כלל הלחץ הוא מה שגומר את הריצה.",
    "Move along the edges of the board to keep the middle free.": "זוזו לאורך קצות הלוח כדי שהאמצע יישאר פנוי.", "Plan your path a few moves ahead once the snake gets long.": "כשהנחש ארוך, תכננו את הדרך כמה מהלכים קדימה.",
    "Never turn back toward your own tail.": "אף פעם אל תסתובבו לכיוון הזנב שלכם.", "Clear one area of the maze at a time.": "נקו אזור אחד במבוך בכל פעם.",
    "Watch where the ghosts are before turning into a long corridor.": "בדקו איפה הרוחות לפני שנכנסים למסדרון ארוך.", "Leave a few dots near an escape route for the end.": "השאירו כמה נקודות ליד דרך מילוט לסוף.",
    "Keep the board flat, with no tall towers.": "שמרו על לוח שטוח, בלי מגדלים גבוהים.", "Leave one column open for the long straight piece.": "השאירו טור אחד פתוח בשביל החלק הישר הארוך.",
    "Check the next piece box to plan ahead.": "הסתכלו על החלק הבא כדי לתכנן מראש.", "Jump on enemies from above to defeat them.": "קפצו על אויבים מלמעלה כדי להביס אותם.",
    "Coins are often placed above safe jumps.": "מטבעות נמצאים הרבה פעמים מעל קפיצות בטוחות.", "Take your time near gaps. Falling costs a life.": "אל תמהרו ליד בורות. נפילה עולה בחיים.",
    "Shoot bubbles from a platform above the monsters.": "ירו בועות מפלטפורמה מעל המפלצות.", "Pop trapped monsters quickly before they escape.": "פוצצו מפלצות לכודות מהר לפני שהן בורחות.",
    "Keep moving so monsters can't corner you.": "תמשיכו לזוז כדי שהמפלצות לא ילכדו אתכם בפינה.", "Control the centre of the board early.": "השתלטו על מרכז הלוח מוקדם.",
    "Move each piece once before moving one piece twice.": "הזיזו כל כלי פעם אחת לפני שמזיזים כלי פעמיים.", "Castle early to keep your king safe.": "הצריחו מוקדם כדי לשמור על המלך.",
    "Speed up on empty stretches and slow down in traffic.": "האיצו בקטעים ריקים והאטו בפקקים.", "Stay near the middle of the road so you can dodge either way.": "הישארו קרוב לאמצע הכביש כדי שתוכלו להתחמק לשני הצדדים.",
    "Watch the cars two lanes ahead, not just the next one.": "הסתכלו על המכוניות שני נתיבים קדימה, לא רק על הבאה.", "Approach the ball from behind to kick it toward the goal.": "הגיעו לכדור מאחור כדי לבעוט אותו לכיוון השער.",
    "Fall back to defend after you shoot.": "אחרי בעיטה חזרו להגנה.", "Shots near the corners of the goal are hardest to stop.": "בעיטות לפינות השער הכי קשות לעצירה."
};
Object.assign(TEXT, INFO, NAMES);

// ---------- Text with numbers in it ----------
const PATTERNS = [
    [/^Score ([\d,]+) (points|pipes|goals|blocks|rounds|wins in a row|cupcakes) in (.+)$/, (m, n, u, g) => `השיגו ${n} ${UNITS[u]} ב${gn(g)}`],
    [/^(.+) master$/, (m, g) => `אלוף ${gn(g)}`],
    [/^(🎮 Playing|⭐ Skill|📅 Daily|💬 Social|🌐 Online|👑 Game masters) · (\d+) of (\d+)$/, (m, c, a, b) => `${{ "🎮 Playing": "🎮 משחק", "⭐ Skill": "⭐ מיומנות", "📅 Daily": "📅 יומי", "💬 Social": "💬 חברתי", "🌐 Online": "🌐 אונליין", "👑 Game masters": "👑 אלופי משחקים" }[c]} · ${a} מתוך ${b}`],
    [/^([\d,]+) XP$/, (m, n) => `${n} XP`],
    [/^(\d+) plays?$/, (m, n) => `${n} משחקים`],
    [/^score ([\d,]+) (points|pipes|goals) in (.+)$/, (m, n, u, g) => `השיגו ${n} ${UNITS[u]} ב${gn(g)}`],
    [/^Finish it today for \+40 XP and keep your streak going\.$/, () => "סיימו היום וקבלו 40+ XP, ותשמרו על הרצף."],
    [/^✅ Done for today! A new challenge comes tomorrow\.$/, () => "✅ סיימתם להיום! מחר יש אתגר חדש."],
    [/^Score ([\d,]+) (points|pipes|goals) in this game today to complete it and earn 40 XP\.$/, (m, n, u) => `השיגו היום ${n} ${UNITS[u]} במשחק הזה כדי להשלים את האתגר ולקבל 40 XP.`],
    [/^(\d+) games?$/, (m, n) => `${n} משחקים`],
    [/^(\d+) of (\d+)$/, (m, a, b) => `${a} מתוך ${b}`],
    [/^([\d,]+) \/ ([\d,]+) XP to level (\d+)$/, (m, a, b, l) => `${a} / ${b} XP לרמה ${l}`],
    [/^Lv (\d+)$/, (m, n) => `רמה ${n}`],
    [/^(\d+) min read$/, (m, n) => `${n} דקות קריאה`],
    [/^Member since (.+)$/, (m, d) => `חבר מאז ${d}`],
    [/^★ Premium since (.+)$/, (m, d) => `★ פרימיום מאז ${d}`],
    [/^(\d+) plays? · last (.+)$/, (m, n, d) => `${n} משחקים · לאחרונה ${d}`],
    [/^🏆 Best: ([\d,]+)$/, (m, n) => `🏆 שיא: ${n}`],
    [/^Best:$/, () => "שיא:"],
    [/^Score ([\d,]+)$/, (m, n) => `ניקוד ${n}`],
    [/^Score ([\d,]+) · ([\d,]+) coins$/, (m, n, c) => `ניקוד ${n} · ${c} מטבעות`],
    [/^Score ([\d,]+) · reached wave (\d+)$/, (m, n, w) => `ניקוד ${n} · הגעתם לגל ${w}`],
    [/^Score ([\d,]+) · reached level (\d+)$/, (m, n, w) => `ניקוד ${n} · הגעתם לשלב ${w}`],
    [/^Score ([\d,]+) · keep going if you like$/, (m, n) => `ניקוד ${n} · אפשר להמשיך`],
    [/^(\d+) moves · (\d+)s · score ([\d,]+)$/, (m, a, s, n) => `${a} מהלכים · ${s} שניות · ניקוד ${n}`],
    [/^🏆 New personal best: ([\d,]+)!(.*)$/, (m, n, rest) => `🏆 שיא אישי חדש: ${n}!${rest ? " " + tr(rest.trim()) : ""}`],
    [/^📊 You're #(\d+) on this week's leaderboard!$/, (m, r) => `📊 אתם במקום ${r} בטבלה השבועית!`],
    [/^(.+) is Premium$/, (m, g) => `${gn(g)} הוא משחק פרימיום`],
    [/^(.+) is in early access$/, (m, g) => `${gn(g)} בגישה מוקדמת`],
    [/^About (.+)$/, (m, g) => `על ${gn(g)}`],
    [/^▶ Play (.+)$/, (m, g) => `▶ לשחק ב${gn(g)}`],
    [/^(.+) · Noam's Game Hub$/, (m, t) => `${tr(t)} · המשחקים של נועם`],
    [/^(.+) skin saved$/, (m, g) => `הסקין ב${gn(g)} נשמר`],
    [/^(Classic|Gold|Pink|Violet|Ghost|Red|Green|Shadow|Blue|White) (Ship|Hoodie|Dino|Paddle)$/, (m, c, t) =>
        `${{ Ship: "חללית", Hoodie: "קפוצ'ון", Dino: "דינו", Paddle: "מחבט" }[t]} ${{ Classic: "קלאסי", Gold: "זהב", Pink: "ורוד", Violet: "סגול", Ghost: "רוח", Red: "אדום", Green: "ירוק", Shadow: "צל", Blue: "כחול", White: "לבן" }[c]}`],
    [/^Game Over! Final Score: ([\d,]+) \| Lines: (\d+) \| Level: (\d+)$/, (m, n, l, v) => `המשחק נגמר! ניקוד סופי: ${n} | שורות: ${l} | שלב: ${v}`],
    [/^Game Over! (?:Final )?Score: ([\d,]+)$/, (m, n) => `המשחק נגמר! ניקוד: ${n}`],
    [/^Game Over! New High Score: ([\d,]+)$/, (m, n) => `המשחק נגמר! שיא חדש: ${n}`],
    [/^You Won! Final Score: ([\d,]+)$/, (m, n) => `ניצחתם! ניקוד סופי: ${n}`],
    [/^🎉 YOU WIN! (\d+) - (\d+)$/, (m, a, b) => `🎉 ניצחתם! ${a} - ${b}`],
    [/^😢 YOU LOSE! (\d+) - (\d+)$/, (m, a, b) => `😢 הפסדתם! ${a} - ${b}`],
    [/^🤝 DRAW! (\d+) - (\d+)$/, (m, a, b) => `🤝 תיקו! ${a} - ${b}`],
    [/^Checkmate! (White|Black) wins!$/, (m, c) => `מט! ${c === "White" ? "הלבן" : "השחור"} ניצח!`],
    [/^Time: (\d+)s$/, (m, n) => `זמן: ${n} שניות`],
    [/^You: (\d+)$/, (m, n) => `אתם: ${n}`],
    [/^AI: (\d+)$/, (m, n) => `מחשב: ${n}`],
    [/^Speed: (\d+) km\/h$/, (m, n) => `מהירות: ${n} קמ"ש`],
    [/^No scores yet (this week)?\. Be the first!.*$/, () => "עדיין אין שיאים. היו הראשונים!"],
    [/^Your name needs at least 2 characters\.$/, () => "השם צריך לפחות 2 תווים."],
    [/^Please keep your name to 20 characters or less\.$/, () => "השם יכול להיות עד 20 תווים."],
    [/^Names can't have links or emails in them\.$/, () => "אסור קישורים או אימיילים בשם."],
    [/^⚠️ (.+) Change it to appear on the leaderboards\.$/, (m, p) => `⚠️ ${tr(p)} שנו אותו כדי להופיע בטבלאות השיאים.`],
    [/^Change your name on your profile to appear on the leaderboard$/, () => "שנו את השם בפרופיל כדי להופיע בטבלת השיאים"]
];

// Whole-element sentences that contain numbers
const BLOCK_PATTERNS = [
    [/^🎮 (\d+) games · no downloads · free account saves your scores$/, (m, n) => `🎮 <span id="gameCount">${n}</span> משחקים · בלי הורדות · חשבון חינמי שומר את השיאים שלך`],
    [/^Score ([\d,]+) (points|pipes|goals) in this game today to complete it and earn 40 XP\.( Log in to take part\.)?$/,
        (m, n, u, login) => `השיגו היום <b>${n} ${UNITS[u]}</b> במשחק הזה כדי להשלים את האתגר ולקבל 40 XP.${login ? ' <a href="/login" style="color:#2ee6c9">התחברו</a> כדי להשתתף.' : ""}`],
    [/^Best: ([\d,]+) · Power-ups: ◆ double shot · ♥ extra life · ◎ shield$/, (m, n) => `שיא: <b id="best">${n}</b> · שדרוגים: <span style="color:#2ee6c9">◆ ירייה כפולה</span> · <span style="color:#ff4d8d">♥ חיים נוספים</span> · <span style="color:#ffc94d">◎ מגן</span>`],
    [/^Best: ([\d,]+) · Gold bricks take two hits · catch the ★ for a wider paddle$/, (m, n) => `שיא: <b id="best">${n}</b> · לבנים מזהב צריכות שתי פגיעות · תפסו את ה־★ למחבט רחב`],
    [/^📅 Today's challenge: score ([\d,]+) (points|pipes|goals) in (.+?) (Finish it today for \+40 XP\.|✅ Done! Come back tomorrow for a new one\.)(.*)$/,
        (m, n, u, g, st, rest) => `<b>📅 האתגר של היום:</b> השיגו ${n} ${UNITS[u]} ב${gn(g)}<p>${st.startsWith("✅") ? "✅ סיימת! מחר יש אתגר חדש." : "סיימו היום וקבלו 40+ XP."}${(rest.match(/🔥 (\d+)-day streak/) || [])[1] ? ` · 🔥 רצף של ${rest.match(/🔥 (\d+)-day streak/)[1]} ימים` : ""}</p>`]
];

function keyOf(el) {
    // text of an element, treating <br> as a space
    let out = "";
    const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3) out += c.nodeValue; else if (c.nodeName === "BR") out += " "; else if (c.nodeType === 1) walk(c); } };
    walk(el);
    return norm(out);
}
const INLINE_ONLY = (el) => [...el.querySelectorAll("*")].every((c) => ["SPAN", "B", "STRONG", "EM", "I", "BR"].includes(c.nodeName) && !c.id);

function tr(s) {
    if (Object.prototype.hasOwnProperty.call(TEXT, s)) return TEXT[s];
    for (const [re, fn] of PATTERNS) { const m = s.match(re); if (m) return fn(...m); }
    return null;
}

// ---------- Engine ----------
const SKIP = "script,style,code,pre,canvas,textarea,input,select,.nm,#userName,#name,.name,.gh-lb td:nth-child(2),.mini-card span,[data-noi18n],.code,.gh-announce span";
const BLOCK_SEL = "h1,h2,h3,p,li,summary,.badge,.daily-card .dc-body b,.hint,.overlay p";
const norm = (s) => s.replace(/\s+/g, " ").trim();

function translateTree(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 9) return;
    const base = root.nodeType === 9 ? root.body : root;
    if (!base) return;
    // 1) whole sentences
    const blocks = [base, ...base.querySelectorAll(BLOCK_SEL + ",footer,.badge,.gift,.lockmsg,.upsell span:first-child,.daily > div,.gh-info section p")];
    for (const el of blocks) {
        if (el.closest && el.closest(SKIP)) continue;
        if (el.dataset && el.dataset.i18nDone) continue;
        const key = keyOf(el);
        if (!key || !/[A-Za-z]/.test(key)) continue;
        if (BLOCKS[key]) { el.innerHTML = BLOCKS[key]; el.dataset.i18nDone = "1"; continue; }
        let done = false;
        for (const [re, fn] of BLOCK_PATTERNS) { const m = key.match(re); if (m) { el.innerHTML = fn(...m); el.dataset.i18nDone = "1"; done = true; break; } }
        if (done) continue;
        // a title split into coloured pieces, e.g. <h1>Space <span>Shooter</span></h1>
        if (el.children.length && INLINE_ONLY(el)) {
            const out = tr(key);
            if (out != null) { el.textContent = out; el.dataset.i18nDone = "1"; }
        }
    }
    // 2) single text pieces
    const w = document.createTreeWalker(base, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n; while ((n = w.nextNode())) nodes.push(n);
    for (const t of nodes) {
        const p = t.parentElement;
        if (!p || p.closest(SKIP)) continue;
        const raw = t.nodeValue, key = norm(raw);
        if (!key || !/[A-Za-z]/.test(key)) continue;
        const out = tr(key);
        if (out != null) t.nodeValue = raw.replace(key, out);
    }
    // links on the Hebrew copies stay inside /he/
    if (ON_HE) base.querySelectorAll("a[href^='/']").forEach((a) => { const m = a.getAttribute("href").match(/^([^?#]*)(.*)$/); if (HE_LINK.test(m[1])) a.setAttribute("href", (m[1] === "/" ? "/he/" : "/he" + m[1]) + m[2]); });
    // 3) attributes
    base.querySelectorAll("[placeholder],[title],[aria-label]").forEach((el) => {
        if (el.closest("[data-noi18n]")) return;
        for (const a of ["placeholder", "title", "aria-label"]) {
            const v = el.getAttribute(a); if (!v) continue;
            const out = tr(norm(v)); if (out != null) el.setAttribute(a, out);
        }
    });
}

let observer;
export function startHebrew({ gamePage = false } = {}) {
    const html = document.documentElement;
    html.lang = "he"; html.classList.add("he");
    if (!gamePage) html.dir = "rtl";
    const st = document.createElement("style");
    st.textContent = `
      html.he body{font-family:'Rubik','Heebo',Inter,system-ui,sans-serif}
      html.he .gh-info,html.he .gh-lock,html.he .gh-toast,html.he .gh-ad,html.he .gh-announce,html.he .gbar,html.he .overlay,html.he .hint{direction:rtl!important}
      html.he .gh-info{text-align:right!important}
      html.he .gh-info td:first-child{text-align:right}
      html.he .touch,html.he .stage canvas,html.he .board,html.he .grid#grid .thumb{direction:ltr}
      html.he .tag{right:auto} html.he .tag.prem{right:auto;left:10px} html.he .tag:not(.prem){left:auto;right:10px}
      html.he .heart{right:auto;left:8px}
      html.he .gh-announce button{right:auto;left:10px}
      html.he .dropdown{right:auto;left:0}
      html.he .more-drop{left:auto;right:0}
      html.he .user-menu .dropdown a,html.he .user-menu .dropdown button{text-align:right!important}`;
    document.head.appendChild(st);
    const f = document.createElement("link");
    f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap";
    document.head.appendChild(f);
    const run = () => {
        translateTree(document);
        document.title = tr(norm(document.title)) || document.title;
        const legal = /^\/(terms|privacy|articles\/.*)$/.test(location.pathname);
        if (legal && !document.getElementById("heNote")) {
            const note = document.createElement("div");
            note.id = "heNote"; note.dir = "rtl";
            note.style.cssText = "max-width:760px;margin:20px auto 0;padding:12px 16px;border-radius:12px;background:#ffc94d22;color:#ffc94d;font:700 14px Rubik,system-ui,sans-serif;text-align:center";
            note.textContent = "העמוד הזה זמין כרגע באנגלית בלבד.";
            const article = document.querySelector("article");
            article ? article.before(note) : document.body.prepend(note);
        }
    };
    run();
    if (gamePage) {
        // extra Hebrew for the games, plus text the games draw on their canvas
        const memo = new Map();
        const canvasTr = (x) => {
            if (typeof x !== "string" || !/[A-Za-z]/.test(x)) return x;
            if (!memo.has(x)) { const o = tr(norm(x)); memo.set(x, o == null ? x : o); }
            return memo.get(x);
        };
        import("./i18n-games.js").then((m) => {
            Object.assign(TEXT, m.TEXT); PATTERNS.push(...m.PATTERNS); memo.clear();
            if (window.Kit) window.Kit.tr = canvasTr;
            observer && observer.disconnect();
            run();
            observer && observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        }).catch(() => {});
    }
    observer = new MutationObserver((muts) => {
        observer.disconnect();
        for (const m of muts) {
            if (m.type === "characterData") translateTree(m.target.parentElement);
            for (const node of m.addedNodes || []) {
                if (node.nodeType === 1) translateTree(node);
                else if (node.nodeType === 3 && node.parentElement) translateTree(node.parentElement);
            }
            if (m.type === "childList" && m.target.nodeType === 1 && !m.addedNodes.length) continue;
            if (m.type === "childList" && m.target.nodeType === 1) translateTree(m.target);
        }
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

// ---------- Language button ----------
export function addLangButton(lang) {
    const label = lang === "he" ? "🌐 EN" : "🌐 עב";
    const make = (tag = "button") => {
        const b = document.createElement(tag);
        b.textContent = label; b.className = "gh-lang"; b.dataset.noi18n = "1";
        b.onclick = (e) => { e.preventDefault(); setLang(lang === "he" ? "en" : "he"); };
        return b;
    };
    const st = document.createElement("style");
    st.textContent = `.gh-lang{border:1px solid #2a3060;background:#171b36;color:#eef0ff;border-radius:999px;padding:6px 12px;font:700 13px Inter,Rubik,system-ui,sans-serif;cursor:pointer}
      .gh-lang:hover{border-color:#7c5cff}
      .gh-lang.float{position:fixed;bottom:14px;left:14px;z-index:9000;box-shadow:0 8px 20px rgba(0,0,0,.4)}`;
    document.head.appendChild(st);
    const nav = document.getElementById("navLinks");
    if (nav) { const li = document.createElement("li"); li.appendChild(make()); nav.insertBefore(li, nav.querySelector("#account")); return; }
    const bar = document.querySelector(".gbar, .navbar .me, .nav-actions");
    if (bar) { bar.appendChild(make()); return; }
    const info = document.querySelector(".gh-info");
    if (info) { const sec = document.createElement("section"); sec.appendChild(make()); info.appendChild(sec); return; }
    const b = make(); b.classList.add("float"); document.body.appendChild(b);
}

/*ng:lasermirrors*/Object.assign(NAMES, {"Laser Mirrors": "מראות לייזר"}); Object.assign(TEXT, {"Laser Mirrors": "מראות לייזר", "Turn the mirrors to bounce the laser through every crystal.": "סובבו את המראות כדי שקרן הלייזר תעבור דרך כל הקריסטלים."});
/*ng:iceslide*/Object.assign(NAMES, {"Ice Slide": "החלקה על הקרח"}); Object.assign(TEXT, {"Ice Slide": "החלקה על הקרח", "Slide the penguin across the ice to the fishing hole. It only stops at rocks!": "החליקו את הפינגווין על הקרח עד לחור הדיג. הוא עוצר רק בסלעים!"});
/*ng:maketen*/Object.assign(NAMES, {"Make Ten": "תעשו עשר"}); Object.assign(TEXT, {"Make Ten": "תעשו עשר", "Drag a box around apples that add up to exactly 10. Clear as many as you can in two minutes!": "גררו מסגרת סביב תפוחים שסכומם בדיוק 10. נקו כמה שיותר בשתי דקות!"});
/*ng:gardengrow*/Object.assign(NAMES, {"Garden Grow": "הגינה שלי"}); Object.assign(TEXT, {"Garden Grow": "הגינה שלי", "Plant, water, harvest and sell. Grow the richest garden before the market closes!": "שתלו, השקו, קטפו ומכרו. גדלו את הגינה הכי עשירה לפני שהשוק נסגר!"});
/*ng:gravityflip*/Object.assign(NAMES, {"Gravity Flip": "הפוך את הכבידה"}); Object.assign(TEXT, {"Gravity Flip": "הפוך את הכבידה", "You can't jump, but you can flip gravity! Run on the floor and ceiling past spikes and gaps.": "אי אפשר לקפוץ, אבל אפשר להפוך את כוח המשיכה! רוצו על הרצפה והתקרה בין קוצים ובורות."});
/*ng:colorlinks*/Object.assign(NAMES, {"Color Links": "חיבור צבעים"}); Object.assign(TEXT, {"Color Links": "חיבור צבעים", "Join each pair of dots with a pipe of the same colour. Fill every square!": "חברו כל זוג נקודות בצינור באותו צבע. מלאו כל משבצת!"});
/*ng:sheepherder*/Object.assign(NAMES, {"Sheep Herder": "כלב רועים"}); Object.assign(TEXT, {"Sheep Herder": "כלב רועים", "You're the sheepdog! Steer the flock into the pen before time runs out.": "אתם כלב הרועים! הובילו את העדר למכלאה לפני שהזמן נגמר."});
/*ng:colorbynumber*/Object.assign(NAMES, {"Color by Number": "צביעה לפי מספרים"}); Object.assign(TEXT, {"Color by Number": "צביעה לפי מספרים", "Paint each square the colour of its number and watch a pixel picture appear.": "צבעו כל משבצת בצבע של המספר שלה ותראו תמונת פיקסלים מופיעה."});
/*ng:treasuredig*/Object.assign(NAMES, {"Treasure Dig": "חפירת אוצרות"}); Object.assign(TEXT, {"Treasure Dig": "חפירת אוצרות", "Every hole tells you how far the nearest treasure is. Find them all before you run out of digs!": "כל חור אומר כמה רחוק האוצר הכי קרוב. מצאו את כולם לפני שנגמרות החפירות!"});
/*ng:snowballduel*/Object.assign(NAMES, {"Snowball Duel": "קרב כדורי שלג"}); Object.assign(TEXT, {"Snowball Duel": "קרב כדורי שלג", "Throw snowballs over the hill at the other snowman. Watch the wind! Play the computer or a friend.": "זרקו כדורי שלג מעל הגבעה על השלגון השני. שימו לב לרוח! נגד המחשב או חבר."});
/*ng:walljump*/Object.assign(NAMES, {"Wall Jump": "קפיצת קירות"}); Object.assign(TEXT, {"Wall Jump": "קפיצת קירות", "Bounce from wall to wall and climb as high as you can. Mind the spikes and saws!": "קפצו מקיר לקיר וטפסו הכי גבוה שאפשר. היזהרו מקוצים ומסורים!"});
/*ng:fireflyforest*/Object.assign(NAMES, {"Firefly Forest": "יער הגחליליות"}); Object.assign(TEXT, {"Firefly Forest": "יער הגחליליות", "Tap the fireflies while they glow to fill your jar before the night ends!": "הקישו על הגחליליות כשהן זוהרות ומלאו את הצנצנת לפני שהלילה נגמר!"});
/*ng:notereader*/Object.assign(NAMES, {"Note Reader": "קוראים תווים"}); Object.assign(TEXT, {"Note Reader": "קוראים תווים", "Notes slide along the staff. Name each one on the piano before it reaches the clef!": "תווים מחליקים על החמשה. זהו כל תו על הפסנתר לפני שהוא מגיע למפתח!"});
/*ng:clockmaster*/Object.assign(NAMES, {"Clock Master": "אלופי השעון"}); Object.assign(TEXT, {"Clock Master": "אלופי השעון", "Read the clock and pick the right time, from o'clock up to any minute!": "קראו את השעון ובחרו את השעה הנכונה, משעות עגולות ועד כל דקה!"});
/*ng:hexgame*/Object.assign(NAMES, {"Hex": "הקס"}); Object.assign(TEXT, {"Hex": "הקס", "A clever board game of connections: join your two sides before the other player joins theirs.": "משחק לוח חכם של חיבורים: חברו את שני הצדדים שלכם לפני שהיריב מחבר את שלו."});
/*ng:colormixer*/Object.assign(NAMES, {"Color Mixer": "מערבבים צבעים"}); Object.assign(TEXT, {"Color Mixer": "מערבבים צבעים", "Mix drops of paint to match the target colour. Yellow and blue make green!": "ערבבו טיפות צבע כדי להגיע לצבע המטרה. צהוב וכחול עושים ירוק!"});
/*ng:fractionpizza*/Object.assign(NAMES, {"Fraction Pizza": "פיצת שברים"}); Object.assign(TEXT, {"Fraction Pizza": "פיצת שברים", "Customers order a fraction of a pizza. Top the right slices and serve before they leave!": "לקוחות מזמינים שבר מפיצה. שימו תוספת על המשולשים הנכונים והגישו לפני שהם הולכים!"});
/*ng:balancescale*/Object.assign(NAMES, {"Balance Scale": "מאזני הקסם"}); Object.assign(TEXT, {"Balance Scale": "מאזני הקסם", "Add weights to balance the scale, then work out how heavy the mystery boxes are!": "הוסיפו משקולות כדי לאזן את המאזניים, ואז גלו כמה שוקלות קופסאות המסתורין!"});
/*ng:pyramid*/Object.assign(NAMES, {"Pyramid Solitaire": "סוליטר פירמידה"}); Object.assign(TEXT, {"Pyramid Solitaire": "סוליטר פירמידה", "Remove pairs of cards that add up to 13 and clear the whole pyramid!": "הורידו זוגות קלפים שסכומם 13 ופנו את כל הפירמידה!"});
/*ng:frogpond*/Object.assign(NAMES, {"Frog Pond": "בריכת הצפרדע"}); Object.assign(TEXT, {"Frog Pond": "בריכת הצפרדע", "Hop across a never-ending river on drifting lily pads and logs. Time every jump!": "קפצו לאורך נהר שלא נגמר על עלי שושנת מים ובולי עץ צפים. תזמנו כל קפיצה!"});
/*ng:trainswitch*/Object.assign(NAMES, {"Train Switch": "מסוטי רכבות"}); Object.assign(TEXT, {"Train Switch": "מסוטי רכבות", "Flip the track switches to send every coloured train to its matching station!": "הפכו את המסוטים כדי לשלוח כל רכבת צבעונית לתחנה בצבע שלה!"});
/*ng:morsecode*/Object.assign(NAMES, {"Morse Code": "קוד מורס"}); Object.assign(TEXT, {"Morse Code": "קוד מורס", "Learn Morse code by sending it: tap for a dot, hold for a dash!": "למדו קוד מורס בזמן ששולחים אותו: הקשה לנקודה, החזקה לקו!"});
/*ng:sailrace*/Object.assign(NAMES, {"Sail Race": "מרוץ מפרשיות"}); Object.assign(TEXT, {"Sail Race": "מרוץ מפרשיות", "Sail round as many buoys as you can in 90 seconds. You can't sail straight into the wind, so zig-zag!": "הקיפו כמה שיותר מצופים ב־90 שניות. אי אפשר להפליג ישר מול הרוח, אז זגזגו!"});
/*ng:binarybits*/Object.assign(NAMES, {"Binary Bits": "ביטים בינאריים"}); Object.assign(TEXT, {"Binary Bits": "ביטים בינאריים", "Switch light bulbs on and off to build numbers in binary, the way computers count!": "הדליקו וכבו נורות כדי לבנות מספרים בבינארי, כמו שמחשבים סופרים!"});
/*ng:makechange*/Object.assign(NAMES, {"Make Change": "תנו עודף"}); Object.assign(TEXT, {"Make Change": "תנו עודף", "Run the shop: give every customer the right change with coins and notes!": "נהלו את החנות: תנו לכל לקוח את העודף הנכון במטבעות ובשטרות!"});
/*ng:symmetrypaint*/Object.assign(NAMES, {"Symmetry Paint": "ציור סימטרי"}); Object.assign(TEXT, {"Symmetry Paint": "ציור סימטרי", "Paint the missing half of each mirror picture, or draw magic patterns in kaleidoscope mode!": "צבעו את החצי החסר של כל תמונת מראה, או ציירו דוגמאות קסומות במצב קליידוסקופ!"});
/*ng:balloonride*/Object.assign(NAMES, {"Balloon Ride": "כדור פורח"}); Object.assign(TEXT, {"Balloon Ride": "כדור פורח", "Fly a hot-air balloon by finding the right winds, and land softly on each flag to deliver the post!": "הטיסו כדור פורח בעזרת הרוחות הנכונות, ונחתו בעדינות על כל דגל כדי למסור את הדואר!"});
/*ng:dominoes*/Object.assign(NAMES, {"Dominoes": "דומינו"}); Object.assign(TEXT, {"Dominoes": "דומינו", "The classic tile game: match the ends of the line, empty your hand first, and reach 50 points!": "משחק האבנים הקלאסי: התאימו לקצוות השורה, רוקנו את היד ראשונים והגיעו ל־50 נקודות!"});
/*ng:bigfish*/Object.assign(NAMES, {"Big Fish": "הדג הגדול"}); Object.assign(TEXT, {"Big Fish": "הדג הגדול", "Eat smaller fish to grow, and swim away from the bigger ones. Can you become the biggest fish in the sea?": "אכלו דגים קטנים כדי לגדול, וברחו מהגדולים. תצליחו להיות הדג הכי גדול בים?"});
/*ng:mathdoku*/Object.assign(NAMES, {"Mathdoku": "מתדוקו"}); Object.assign(TEXT, {"Mathdoku": "מתדוקו", "Like sudoku with maths: fill the grid and make every cage's sum, difference, product or quotient!": "כמו סודוקו עם חשבון: מלאו את הלוח והגיעו ליעד של כל כלוב בחיבור, חיסור, כפל או חילוק!"});
/*ng:crossroads*/Object.assign(NAMES, {"Crossroads": "צומת סואן"}); Object.assign(TEXT, {"Crossroads": "צומת סואן", "You control the traffic lights! Keep cars moving without crashes or angry drivers.": "אתם שולטים ברמזורים! תנו למכוניות לזרום בלי תאונות ובלי נהגים כועסים."});
/*ng:worldcapitals*/Object.assign(NAMES, {"World Capitals": "ערי בירה"}); Object.assign(TEXT, {"World Capitals": "ערי בירה", "Can you name the capital city? 15 countries from every continent, and some sneaky trick answers!": "אתם מכירים את ערי הבירה? 15 מדינות מכל היבשות, וגם כמה תשובות מכשילות!"});
/*ng:atombuilder*/Object.assign(NAMES, {"Atom Builder": "בונים אטומים"}); Object.assign(TEXT, {"Atom Builder": "בונים אטומים", "Add protons, neutrons and electrons to build real atoms and ions, from hydrogen to calcium!": "הוסיפו פרוטונים, נייטרונים ואלקטרונים ובנו אטומים ויונים אמיתיים, ממימן ועד סידן!"});
/*ng:towerdefense*/Object.assign(NAMES, {"Tower Defense": "הגנת המגדלים"}); Object.assign(TEXT, {"Tower Defense": "הגנת המגדלים", "Build arrow, cannon and frost towers beside the path and stop 15 waves of slimes from reaching your castle!": "בנו מגדלי חצים, תותחים וקרח ליד השביל ועצרו 15 גלים של רפשים לפני שהם מגיעים לטירה!"});
/*ng:moonphases*/Object.assign(NAMES, {"Moon Phases": "מופעי הירח"}); Object.assign(TEXT, {"Moon Phases": "מופעי הירח", "Why does the Moon change shape? Match each phase to its name and its place in orbit!": "למה הירח משנה צורה? התאימו כל מופע לשם שלו ולמקום שלו במסלול!"});
/*ng:compassquest*/Object.assign(NAMES, {"Compass Quest": "מסע המצפן"}); Object.assign(TEXT, {"Compass Quest": "מסע המצפן", "Follow the treasure map's compass directions to find the buried gold. Watch out when north isn't up!": "עקבו אחרי הוראות המצפן במפת האוצר ומצאו את הזהב הקבור. זהירות כשהצפון לא למעלה!"});
/*ng:beegarden*/Object.assign(NAMES, {"Bee Garden": "גן הדבורים"}); Object.assign(TEXT, {"Bee Garden": "גן הדבורים", "Buzz from flower to flower collecting nectar, bring it home to make honey, and dodge the wasps!": "זמזמו מפרח לפרח, אספו צוף, הביאו אותו לכוורת כדי להכין דבש, והתחמקו מהצרעות!"});
/*ng:helicave*/Object.assign(NAMES, {"Heli Cave": "מערת המסוק"}); Object.assign(TEXT, {"Heli Cave": "מערת המסוק", "Hold to climb, let go to drop. Fly your helicopter as far as you can through a twisting cave!": "החזיקו כדי לטפס, שחררו כדי לרדת. הטיסו את המסוק כמה שיותר רחוק במערה מתפתלת!"});
/*ng:numberline*/Object.assign(NAMES, {"Number Line": "ישר המספרים"}); Object.assign(TEXT, {"Number Line": "ישר המספרים", "Tap where each number belongs on the line: whole numbers, big numbers, fractions and negatives!": "הקישו איפה כל מספר נמצא על הישר: מספרים שלמים, גדולים, שברים ושליליים!"});
/*ng:romannumerals*/Object.assign(NAMES, {"Roman Numerals": "ספרות רומיות"}); Object.assign(TEXT, {"Roman Numerals": "ספרות רומיות", "Read and write numbers like an ancient Roman, from I to MMMCMXCIX!": "קראו וכתבו מספרים כמו רומאי עתיק, מ־I ועד MMMCMXCIX!"});
/*ng:tangram*/Object.assign(NAMES, {"Tangram": "טנגרם"}); Object.assign(TEXT, {"Tangram": "טנגרם", "Fit all seven tangram pieces into the shadow shape. Drag to move, tap to turn!": "הכניסו את כל שבעת חלקי הטנגרם לתוך צורת הצל. גררו כדי להזיז, הקישו כדי לסובב!"});
/*ng:untangle*/Object.assign(NAMES, {"Untangle": "להתיר את הקשר"}); Object.assign(TEXT, {"Untangle": "להתיר את הקשר", "Drag the dots until none of the lines cross. Six knots, each one more tangled than the last!": "גררו את הנקודות עד שאף קו לא חוצה קו אחר. שישה קשרים, כל אחד מסובך יותר מהקודם!"});
/*ng:ballmaze*/Object.assign(NAMES, {"Ball Maze": "מבוך הכדור"}); Object.assign(TEXT, {"Ball Maze": "מבוך הכדור", "Tilt the wooden board to roll the ball to the flag, and steer clear of the holes!": "הטו את לוח העץ כדי לגלגל את הכדור אל הדגל, והתרחקו מהחורים!"});
/*ng:patternfinder*/Object.assign(NAMES, {"Pattern Finder": "מוצאים דפוסים"}); Object.assign(TEXT, {"Pattern Finder": "מוצאים דפוסים", "Spot the rule and pick what comes next: shape patterns, number sequences, squares and even Fibonacci!": "גלו את החוק ובחרו מה בא אחר כך: דוגמאות של צורות, סדרות מספרים, ריבועים ואפילו פיבונאצ׳י!"});
/*ng:angleguess*/Object.assign(NAMES, {"Angle Guess": "מנחשים זוויות"}); Object.assign(TEXT, {"Angle Guess": "מנחשים זוויות", "How big is that angle? Estimate it in degrees, then see the protractor reveal!": "כמה גדולה הזווית הזו? העריכו במעלות, ואז ראו את המד־זווית חושף!"});
/*ng:pong*/Object.assign(NAMES, {"Pong": "פונג"}); Object.assign(TEXT, {"Pong": "פונג", "The classic paddle game! Beat the computer or a friend in a race to 7 points.": "משחק המחבטים הקלאסי! נצחו את המחשב או חבר במרוץ ל־7 נקודות."});
/*ng:timestables*/Object.assign(NAMES, {"Times Tables Race": "מרוץ לוח הכפל"}); Object.assign(TEXT, {"Times Tables Race": "מרוץ לוח הכפל", "Every right answer moves your race car forward. Beat three rival cars to the finish line!": "כל תשובה נכונה מקדמת את מכונית המרוץ שלכם. נצחו שלוש מכוניות יריבות עד קו הסיום!"});
/*ng:safecracker*/Object.assign(NAMES, {"Safe Cracker": "פורצי הכספות"}); Object.assign(TEXT, {"Safe Cracker": "פורצי הכספות", "Turn the dial slowly, watch the light and listen for the click to crack five safes!": "סובבו את החוגה לאט, הסתכלו על הנורה והקשיבו לקליק כדי לפתוח חמש כספות!"});
/*ng:aquarium*/Object.assign(NAMES, {"Aquarium": "אקווריום"}); Object.assign(TEXT, {"Aquarium": "אקווריום", "Feed your fish, collect the pearls they make and grow the most amazing tank. It keeps growing while you're away!": "האכילו את הדגים, אספו את הפנינים שהם מכינים וגדלו את האקווריום הכי מדהים. הוא ממשיך לגדול גם כשאתם לא כאן!"});
/*ng:spirograph*/Object.assign(NAMES, {"Spirograph": "ספירוגרף"}); Object.assign(TEXT, {"Spirograph": "ספירוגרף", "Roll a gear inside a ring to draw amazing looping patterns. Every setting makes a different design!": "גלגלו גלגל שיניים בתוך טבעת כדי לצייר דוגמאות לולאה מדהימות. כל הגדרה יוצרת עיצוב אחר!"});
/*ng:catapult*/Object.assign(NAMES, {"Catapult": "קטפולטה"}); Object.assign(TEXT, {"Catapult": "קטפולטה", "Pull back, aim and fling stones to knock the robots off their towers of wood and stone!": "משכו אחורה, כוונו והעיפו אבנים כדי להפיל את הרובוטים מהמגדלים שלהם!"});
/*ng:abacus*/Object.assign(NAMES, {"Abacus": "חשבונייה"}); Object.assign(TEXT, {"Abacus": "חשבונייה", "Slide the beads to show numbers and work out sums on a counting frame, the world's oldest calculator!": "הזיזו את החרוזים כדי להראות מספרים ולחשב סכומים על חשבונייה, המחשבון הכי עתיק בעולם!"});
/*ng:ropeswing*/Object.assign(NAMES, {"Rope Swing": "נדנדת החבל"}); Object.assign(TEXT, {"Rope Swing": "נדנדת החבל", "Hold to grab a hook, swing, and let go to fly! How far can you swing without falling?": "החזיקו כדי לתפוס וו, התנדנדו, ושחררו כדי לעוף! כמה רחוק תגיעו בלי ליפול?"});
/*ng:snowflake*/Object.assign(NAMES, {"Snowflake Maker": "יוצרים פתיתי שלג"}); Object.assign(TEXT, {"Snowflake Maker": "יוצרים פתיתי שלג", "Fold the paper, cut out shapes, and unfold a one-of-a-kind six-pointed paper snowflake.": "מקפלים את הנייר, גוזרים צורות, ופותחים פתית שלג בעל שש קצוות שאין עוד כמוהו."});
/*ng:pianoplay*/Object.assign(NAMES, {"Piano Play": "מנגנים בפסנתר"}); Object.assign(TEXT, {"Piano Play": "מנגנים בפסנתר", "A real piano in your browser! Follow the glowing keys to learn five famous tunes, or play freely.": "פסנתר אמיתי בדפדפן! עקבו אחרי הקלידים הזוהרים כדי ללמוד חמש מנגינות מפורסמות, או נגנו חופשי."});
/*ng:colorflood*/Object.assign(NAMES, {"Color Flood": "הצפת צבעים"}); Object.assign(TEXT, {"Color Flood": "הצפת צבעים", "Pick colours to flood the whole board from the corner before your moves run out.": "בחרו צבעים כדי להציף את כל הלוח מהפינה לפני שנגמרים המהלכים."});
/*ng:rocketbuilder*/Object.assign(NAMES, {"Rocket Builder": "בונים טיל"}); Object.assign(TEXT, {"Rocket Builder": "בונים טיל", "Launch, earn coins from your height, upgrade your rocket and try to reach space!": "שגרו, הרוויחו מטבעות מהגובה, שדרגו את הטיל ונסו להגיע לחלל!"});
/*ng:harbourpilot*/Object.assign(NAMES, {"Harbour Pilot": "טייס הנמל"}); Object.assign(TEXT, {"Harbour Pilot": "טייס הנמל", "Draw a path for every boat to the dock of its colour. Don't let them crash!": "ציירו מסלול לכל סירה אל הרציף בצבע שלה. אל תתנו להן להתנגש!"});
/*ng:icecreamstack*/Object.assign(NAMES, {"Ice Cream Stack": "מגדל גלידה"}); Object.assign(TEXT, {"Ice Cream Stack": "מגדל גלידה", "Catch the falling scoops in the right order to build each customer's ice cream!": "תפסו את הכדורים הנופלים בסדר הנכון ובנו לכל לקוח את הגלידה שלו!"});
/*ng:starconnect*/Object.assign(NAMES, {"Star Connect": "מחברים כוכבים"}); Object.assign(TEXT, {"Star Connect": "מחברים כוכבים", "Connect the stars to draw real constellations, from Orion to the Southern Cross.": "חברו את הכוכבים כדי לצייר קבוצות כוכבים אמיתיות, מאוריון ועד הצלב הדרומי."});
/*ng:firerescue*/Object.assign(NAMES, {"Fire Rescue": "חילוץ מהשריפה"}); Object.assign(TEXT, {"Fire Rescue": "חילוץ מהשריפה", "Move the firefighters' trampoline so everyone bounces safely to the ambulance!": "הזיזו את הטרמפולינה של הכבאים כדי שכולם יקפצו בשלום לאמבולנס!"});
/*ng:robotcode*/Object.assign(NAMES, {"Robot Code": "רובוט מתכנת"}); Object.assign(TEXT, {"Robot Code": "רובוט מתכנת", "Program the robot with arrow blocks and guide it to the battery. A first coding game!": "תכנתו את הרובוט עם בלוקים של חצים והובילו אותו לסוללה. משחק תכנות ראשון!"});
/*ng:planetorder*/Object.assign(NAMES, {"Planet Order": "סדר כוכבי הלכת"}); Object.assign(TEXT, {"Planet Order": "סדר כוכבי הלכת", "Sort the planets by distance, size, heat, weight and day length. How well do you know the Solar System?": "סדרו את כוכבי הלכת לפי מרחק, גודל, חום, משקל ואורך היום. כמה טוב אתם מכירים את מערכת השמש?"});
/*ng:skytraffic*/Object.assign(NAMES, {"Sky Traffic": "בקרת טיסה"}); Object.assign(TEXT, {"Sky Traffic": "בקרת טיסה", "Be the air traffic controller: draw paths to land every plane on the right runway!": "היו פקחי טיסה: ציירו נתיבים כדי להנחית כל מטוס במסלול הנכון!"});
/*ng:darkmaze*/Object.assign(NAMES, {"Dark Maze": "המבוך החשוך"}); Object.assign(TEXT, {"Dark Maze": "המבוך החשוך", "Explore a pitch-black maze with only a torch. Find the keys and the door before your light runs out!": "חקרו מבוך חשוך לגמרי עם פנס בלבד. מצאו את המפתחות ואת הדלת לפני שהאור נגמר!"});
/*ng:rpsai*/Object.assign(NAMES, {"Rock Paper Scissors AI": "אבן נייר ומספריים נגד מחשב"}); Object.assign(TEXT, {"Rock Paper Scissors AI": "אבן נייר ומספריים נגד מחשב", "Play rock, paper, scissors against an AI that learns your patterns. Can you stay unpredictable?": "שחקו אבן, נייר ומספריים נגד מחשב שלומד את הדפוסים שלכם. תצליחו להישאר בלתי צפויים?"});
/*ng:paperplane*/Object.assign(NAMES, {"Paper Plane": "מטוס נייר"}); Object.assign(TEXT, {"Paper Plane": "מטוס נייר", "Hold to climb, let go to dive. Glide through rings over the rooftops.": "החזיקו כדי לטפס, שחררו כדי לצלול. גלשו דרך טבעות מעל הגגות."});
/*ng:dragrace*/Object.assign(NAMES, {"Drag Race": "מרוץ תאוצה"}); Object.assign(TEXT, {"Drag Race": "מרוץ תאוצה", "Launch on green and shift gears at the perfect moment to win the 400-metre sprint!": "זנקו בירוק והעבירו הילוכים ברגע המושלם כדי לנצח בספרינט של 400 מטר!"});
/*ng:gofish*/Object.assign(NAMES, {"Go Fish": "לך לדוג"}); Object.assign(TEXT, {"Go Fish": "לך לדוג", "The classic card game: ask the computer for cards and collect sets of four. Go fish!": "משחק הקלפים הקלאסי: בקשו קלפים מהמחשב ואספו סטים של ארבעה. לך לדוג!"});
/*ng:ufobeam*/Object.assign(NAMES, {"UFO Beam": "קרן החייזרים"}); Object.assign(TEXT, {"UFO Beam": "קרן החייזרים", "Fly your flying saucer over the farm and beam up as many animals as you can in 60 seconds!": "הטיסו את הצלחת המעופפת מעל החווה ומשכו למעלה כמה שיותר חיות ב־60 שניות!"});
/*ng:recyclesort*/Object.assign(NAMES, {"Recycle Sort": "ממיינים למחזור"}); Object.assign(TEXT, {"Recycle Sort": "ממיינים למחזור", "Sort each item on the conveyor belt into the right recycling bin before it reaches the end!": "מיינו כל פריט על המסוע לפח המחזור הנכון לפני שהוא מגיע לסוף!"});
/*ng:lemonade*/Object.assign(NAMES, {"Lemonade Stand": "דוכן הלימונדה"}); Object.assign(TEXT, {"Lemonade Stand": "דוכן הלימונדה", "Run your own lemonade stand for 14 days. Read the weather, set your price, and make a profit!": "נהלו דוכן לימונדה משלכם במשך 14 ימים. קראו את מזג האוויר, קבעו מחיר והרוויחו!"});
/*ng:lavarise*/Object.assign(NAMES, {"Lava Rise": "לבה עולה"}); Object.assign(TEXT, {"Lava Rise": "לבה עולה", "Jump from ledge to ledge up a volcano shaft while the lava rises below you!": "קפצו ממדף למדף במעלה הר געש בזמן שהלבה עולה מתחתיכם!"});
/*ng:papertoss*/Object.assign(NAMES, {"Paper Toss": "זריקת נייר"}); Object.assign(TEXT, {"Paper Toss": "זריקת נייר", "Flick a paper ball into the bin. Easy? Not when the office fan is blowing!": "זרקו כדור נייר לפח. קל? לא כשהמאוורר במשרד פועל!"});
/*ng:clawmachine*/Object.assign(NAMES, {"Claw Machine": "מכונת המנוף"}); Object.assign(TEXT, {"Claw Machine": "מכונת המנוף", "Steer the claw, drop it, and carry a prize to the chute. Rare gems are worth the most, but they're slippery!": "הזיזו את המנוף, הורידו אותו והביאו פרס לפתח. אבני חן נדירות שוות הכי הרבה, אבל הן חלקלקות!"});
/*ng:cupshuffle*/Object.assign(NAMES, {"Cup Shuffle": "ערבוב הכוסות"}); Object.assign(TEXT, {"Cup Shuffle": "ערבוב הכוסות", "Keep your eye on the ball! Follow it as the cups shuffle faster and faster, then pick the right cup.": "שימו עין על הכדור! עקבו אחריו בזמן שהכוסות מתערבבות מהר יותר ויותר, ובחרו את הכוס הנכונה."});
/*ng:ringtoss*/Object.assign(NAMES, {"Ring Toss": "זריקת טבעות"}); Object.assign(TEXT, {"Ring Toss": "זריקת טבעות", "A fairground favourite: time two taps to land your rings on the pegs. Can you hit the moving gold peg?": "להיט של הלונה פארק: תזמנו שתי הקשות כדי להנחית טבעות על היתדות. תצליחו לפגוע ביתד הזהב הזזה?"});
/*ng:skeeball*/Object.assign(NAMES, {"Skee-Ball": "סקי בול"}); Object.assign(TEXT, {"Skee-Ball": "סקי בול", "Roll the ball up the lane, jump the ramp and drop it into the rings. Hit the corner holes for 100!": "גלגלו את הכדור במעלה המסלול, קפצו מהרמפה והפילו אותו לטבעות. פגיעה בחורי הפינה שווה 100!"});
/*ng:pancakeflip*/Object.assign(NAMES, {"Pancake Flip": "הופכים פנקייקים"}); Object.assign(TEXT, {"Pancake Flip": "הופכים פנקייקים", "Cook pancakes on up to three pans at once. Flip each side when it's perfectly golden, and don't let any burn!": "בשלו פנקייקים על עד שלוש מחבתות בבת אחת. הפכו כל צד כשהוא זהוב מושלם, ואל תתנו לאף אחד להישרף!"});
/*ng:juggle*/Object.assign(NAMES, {"Juggle": "ג'אגלינג"}); Object.assign(TEXT, {"Juggle": "ג'אגלינג", "Tap the falling balls to throw them back up. Every 8 throws another ball joins in. How many can you keep in the air?": "הקישו על הכדורים הנופלים כדי לזרוק אותם שוב למעלה. כל 8 זריקות מצטרף כדור. כמה תצליחו להחזיק באוויר?"});
/*ng:tightrope*/Object.assign(NAMES, {"Tightrope": "הליכה על חבל"}); Object.assign(TEXT, {"Tightrope": "הליכה על חבל", "Walk a high wire between skyscrapers. Lean left and right to stay balanced against the wobble and the wind!": "הלכו על חבל גבוה בין גורדי שחקים. הטו שמאלה וימינה כדי לשמור על איזון מול הנדנוד והרוח!"});
/*ng:flyswat*/Object.assign(NAMES, {"Fly Swat": "מכת זבובים"}); Object.assign(TEXT, {"Fly Swat": "מכת זבובים", "Flies are after the picnic! Swat as many as you can in 45 seconds, but don't squash the ladybirds.": "זבובים מתנפלים על הפיקניק! הכו כמה שיותר תוך 45 שניות, אבל אל תמעכו את פרות משה רבנו."});
/*ng:homerun*/Object.assign(NAMES, {"Home Run Derby": "דרבי ההום ראן"}); Object.assign(TEXT, {"Home Run Derby": "דרבי ההום ראן", "Step up to the plate and time your swing to blast pitches over the fence. Fastballs, change-ups and curveballs!": "עלו לחבוט ותזמנו את ההנפה כדי לשלוח כדורים מעבר לגדר. כדורים מהירים, איטיים ומסתובבים!"});
/*ng:cricket*/Object.assign(NAMES, {"Cricket": "קריקט"}); Object.assign(TEXT, {"Cricket": "קריקט", "Bat for three overs: time your shot and tap where to hit it. Find the gaps for fours and clear the rope for sixes!": "חבטו במשך שלושה אוברים: תזמנו את החבטה והקישו לאן לשלוח את הכדור. מצאו רווחים לארבע ועברו את החבל לשש!"});
/*ng:curling*/Object.assign(NAMES, {"Curling": "קרלינג"}); Object.assign(TEXT, {"Curling": "קרלינג", "Slide stones down the ice towards the house, sweep to carry them further, and knock the CPU's stones out. Three ends!": "החליקו אבנים על הקרח לעבר הבית, טאטאו כדי שיגיעו רחוק יותר, והעיפו את האבנים של המחשב. שלושה סיבובים!"});
/*ng:javelin*/Object.assign(NAMES, {"Javelin": "הטלת כידון"}); Object.assign(TEXT, {"Javelin": "הטלת כידון", "Sprint down the runway, set the perfect angle and launch the javelin before the line. Can you throw 80 metres?": "רוצו במסלול, קבעו את הזווית המושלמת והטילו את הכידון לפני הקו. תצליחו לזרוק 80 מטר?"});
/*ng:hurdles*/Object.assign(NAMES, {"Hurdles": "ריצת משוכות"}); Object.assign(TEXT, {"Hurdles": "ריצת משוכות", "Tap RUN as fast as you can and time your JUMP over ten hurdles. Can you beat three rivals to the line?": "הקישו 'ריצה' הכי מהר שאפשר ותזמנו 'קפיצה' מעל עשר משוכות. תצליחו לנצח שלושה יריבים?"});
/*ng:badminton*/Object.assign(NAMES, {"Badminton": "בדמינטון"}); Object.assign(TEXT, {"Badminton": "בדמינטון", "Rally against the CPU in a game to 11. Get under the shuttle, aim your shots, and smash when it's high!": "שחקו ראלי מול המחשב במשחק עד 11. היכנסו מתחת לכדור הנוצה, כוונו את המכות ונחתו סמאש כשהוא גבוה!"});
/*ng:rowing*/Object.assign(NAMES, {"Rowing": "חתירה"}); Object.assign(TEXT, {"Rowing": "חתירה", "Race three crews over 250 metres. Tap in rhythm as each stroke reaches the green zone to make your boat fly!": "התחרו מול שלושה צוותים על 250 מטר. הקישו בקצב כשכל חתירה מגיעה לאזור הירוק כדי שהסירה תטוס!"});
/*ng:tablefootball*/Object.assign(NAMES, {"Table Football": "כדורגל שולחן"}); Object.assign(TEXT, {"Table Football": "כדורגל שולחן", "Classic foosball against the CPU. Slide your red rods up and down and tap to kick. First to 5 goals!": "כדורגל שולחן קלאסי נגד המחשב. הזיזו את המוטות האדומים למעלה ולמטה והקישו כדי לבעוט. הראשון ל-5 שערים!"});
/*ng:longdrive*/Object.assign(NAMES, {"Long Drive": "חבטה ארוכה"}); Object.assign(TEXT, {"Long Drive": "חבטה ארוכה", "The classic three-tap golf swing. Max out the power, nail the accuracy line, and keep your longest drive in the grid!": "תנופת הגולף הקלאסית בשלוש הקשות. מקסימום כוח, פגיעה בקו הדיוק, ושמרו את החבטה הארוכה בתוך הרשת!"});
/*ng:skijump*/Object.assign(NAMES, {"Ski Jump": "קפיצה לגובה בסקי"}); Object.assign(TEXT, {"Ski Jump": "קפיצה לגובה בסקי", "Fly off a giant ramp! Time your take-off, lean into the air to glide further, and land a perfect telemark.": "עופו מרמפה ענקית! תזמנו את ההמראה, הטו את הגוף כדי לדאות רחוק יותר ונחתו בטלמרק מושלם."});
/*ng:pegsolitaire*/Object.assign(NAMES, {"Peg Solitaire": "סוליטר יתדות"}); Object.assign(TEXT, {"Peg Solitaire": "סוליטר יתדות", "The classic cross-shaped puzzle. Jump pegs over each other to remove them, and try to finish with one peg in the centre.": "החידה הקלאסית בצורת צלב. קפצו עם יתדות אחת מעל השנייה כדי להוריד אותן, ונסו לסיים עם יתד אחת במרכז."});
/*ng:lightup*/Object.assign(NAMES, {"Light Up": "להדליק את האור"}); Object.assign(TEXT, {"Light Up": "להדליק את האור", "Place light bulbs so every white square is lit, without any bulb shining on another. A classic Japanese logic puzzle!": "הציבו נורות כך שכל משבצת לבנה מוארת, בלי שנורה תאיר נורה אחרת. חידת היגיון יפנית קלאסית!"});
/*ng:bridges*/Object.assign(NAMES, {"Bridges": "גשרים"}); Object.assign(TEXT, {"Bridges": "גשרים", "Connect all the islands with bridges. Each island's number shows how many bridges it needs. No crossings allowed!": "חברו את כל האיים בגשרים. המספר על כל אי מראה כמה גשרים הוא צריך. אסור לגשרים להצטלב!"});
/*ng:futoshiki*/Object.assign(NAMES, {"Futoshiki": "פוטושיקי"}); Object.assign(TEXT, {"Futoshiki": "פוטושיקי", "A Japanese number puzzle with a twist: fill the grid like a mini Sudoku, but every greater-than and less-than sign must be true.": "חידת מספרים יפנית עם טוויסט: מלאו את הלוח כמו סודוקו קטן, אבל כל סימן גדול-מ וקטן-מ חייב להיות נכון."});
/*ng:skyscrapers*/Object.assign(NAMES, {"Skyscrapers": "גורדי שחקים"}); Object.assign(TEXT, {"Skyscrapers": "גורדי שחקים", "Build a city of skyscrapers! Each row and column has one building of every height, and the edge numbers tell you how many you can see.": "בנו עיר של גורדי שחקים! בכל שורה ועמודה יש בניין אחד מכל גובה, והמספרים בשוליים אומרים כמה בניינים רואים."});
/*ng:binarypuzzle*/Object.assign(NAMES, {"Binary Puzzle": "חידה בינארית"}); Object.assign(TEXT, {"Binary Puzzle": "חידה בינארית", "Fill the grid with suns and moons: never three in a row, the same number of each in every line, and no two lines the same.": "מלאו את הלוח בשמשות וירחים: אף פעם לא שלושה ברצף, אותה כמות מכל סוג בכל שורה, ואין שתי שורות זהות."});
/*ng:magicsquare*/Object.assign(NAMES, {"Magic Square": "ריבוע קסם"}); Object.assign(TEXT, {"Magic Square": "ריבוע קסם", "Arrange the numbers so every row, column and diagonal adds up to the same magic total. Starts with 3\u00d73, then 4\u00d74!": "סדרו את המספרים כך שכל שורה, עמודה ואלכסון מסתכמים באותו סכום קסום. מתחילים ב-3×3, אחר כך 4×4!"});
/*ng:numberpath*/Object.assign(NAMES, {"Number Path": "מסלול המספרים"}); Object.assign(TEXT, {"Number Path": "מסלול המספרים", "Draw one snake-like path from 1 through every square, hitting each yellow number at exactly the right step.": "ציירו מסלול אחד כמו נחש מ-1 דרך כל המשבצות, ועברו בכל מספר צהוב בדיוק בצעד הנכון."});
/*ng:tents*/Object.assign(NAMES, {"Tents": "אוהלים"}); Object.assign(TEXT, {"Tents": "אוהלים", "Pitch a tent next to every tree. Tents can't touch each other, and the numbers tell you how many go in each row and column.": "הקימו אוהל ליד כל עץ. אוהלים לא יכולים לגעת זה בזה, והמספרים אומרים כמה יש בכל שורה ועמודה."});
/*ng:netrotate*/Object.assign(NAMES, {"Net Rotate": "סובבו את הרשת"}); Object.assign(TEXT, {"Net Rotate": "סובבו את הרשת", "Turn the cable tiles to connect every computer to the power hub. Every cable end must plug into something!": "סובבו את אריחי הכבלים כדי לחבר כל מחשב למרכז הכוח. כל קצה כבל חייב להתחבר למשהו!"});
/*ng:pig*/Object.assign(NAMES, {"Pig": "חזיר"}); Object.assign(TEXT, {"Pig": "חזיר", "A simple dice game of nerve: roll as many times as you dare, but a 1 wipes out your turn. First to 100 wins!": "משחק קוביות פשוט של אומץ: הטילו כמה פעמים שתעזו, אבל 1 מוחק את כל התור. הראשון ל-100 מנצח!"});
/*ng:farkle*/Object.assign(NAMES, {"Farkle": "פרקל"}); Object.assign(TEXT, {"Farkle": "פרקל", "Roll six dice, set aside the scoring ones and push your luck. Roll nothing that scores and you Farkle! First to 3,000.": "הטילו שש קוביות, שימו בצד את אלה שמקבלות ניקוד ונסו את מזלכם. אם לא יוצא שום ניקוד, זה פרקל! הראשון ל-3,000."});
/*ng:shutthebox*/Object.assign(NAMES, {"Shut the Box": "סגרו את הקופסה"}); Object.assign(TEXT, {"Shut the Box": "סגרו את הקופסה", "Roll the dice and flip down tiles that add up to your roll. Can you shut all nine tiles?": "הטילו את הקוביות וסגרו אריחים שסכומם שווה להטלה. תצליחו לסגור את כל תשעת האריחים?"});
/*ng:nim*/Object.assign(NAMES, {"Nim": "נים"}); Object.assign(TEXT, {"Nim": "נים", "An ancient game of matches: take as many as you like from one row. Whoever takes the last match wins. Can you crack the secret?": "משחק גפרורים עתיק: קחו כמה שתרצו משורה אחת. מי שלוקח את הגפרור האחרון מנצח. תצליחו לפצח את הסוד?"});
/*ng:war*/Object.assign(NAMES, {"War": "מלחמה"}); Object.assign(TEXT, {"War": "מלחמה", "The classic card game of luck. Flip a card each, the higher one wins both, and a tie means WAR!": "משחק הקלפים הקלאסי של מזל. כל אחד הופך קלף, הגבוה זוכה בשניהם, ותיקו פירושו מלחמה!"});
/*ng:snap*/Object.assign(NAMES, {"Snap": "סנאפ"}); Object.assign(TEXT, {"Snap": "סנאפ", "Watch the cards flip onto the pile and hit SNAP the moment two in a row match. Faster than the CPU wins the pile!": "צפו בקלפים שנופלים על הערימה ולחצו סנאפ ברגע ששני קלפים ברצף זהים. מי שמהיר מהמחשב זוכה בערימה!"});
/*ng:oldmaid*/Object.assign(NAMES, {"Old Maid": "המכשפה הזקנה"}); Object.assign(TEXT, {"Old Maid": "המכשפה הזקנה", "Draw cards from your neighbour, throw away pairs, and whatever you do, don't get stuck with the lonely queen!": "שלפו קלפים מהשכן, זרקו זוגות, ומה שלא תעשו, אל תישארו עם המלכה הבודדה!"});
/*ng:golfsolitaire*/Object.assign(NAMES, {"Golf Solitaire": "סוליטר גולף"}); Object.assign(TEXT, {"Golf Solitaire": "סוליטר גולף", "Clear seven columns of cards by playing them one higher or one lower than the pile. Three holes, lowest score wins!": "נקו שבע עמודות קלפים על ידי הנחת קלף אחד מעל או מתחת לקלף שבערימה. שלוש גומות, הניקוד הנמוך מנצח!"});
/*ng:freecell*/Object.assign(NAMES, {"FreeCell": "פריסל"}); Object.assign(TEXT, {"FreeCell": "פריסל", "The solitaire where every card is face up and almost every deal can be won. Use the four free cells to build each suit from ace to king.": "הסוליטר שבו כל הקלפים גלויים וכמעט כל חלוקה ניתנת לניצחון. השתמשו בארבעת התאים הפנויים כדי לבנות כל צורה מאס עד מלך."});
/*ng:spidersolitaire*/Object.assign(NAMES, {"Spider Solitaire": "סוליטר עכביש"}); Object.assign(TEXT, {"Spider Solitaire": "סוליטר עכביש", "Build eight runs from king down to ace across ten columns. Start with one suit, then take on two!": "בנו שמונה רצפים ממלך עד אס בעשר עמודות. מתחילים בצורה אחת, ואחר כך מתמודדים עם שתיים!"});
/*ng:primehunter*/Object.assign(NAMES, {"Prime Hunter": "צייד הראשוניים"}); Object.assign(TEXT, {"Prime Hunter": "צייד הראשוניים", "Tap the prime numbers as fast as you can, and avoid the numbers that can be divided up. 60 seconds!": "הקישו על המספרים הראשוניים הכי מהר שאפשר, והימנעו ממספרים שאפשר לחלק. 60 שניות!"});
/*ng:elements*/Object.assign(NAMES, {"Element Quiz": "חידון היסודות"}); Object.assign(TEXT, {"Element Quiz": "חידון היסודות", "Learn the chemical elements! Match names to symbols, from hydrogen (H) to gold (Au). 15 quick questions.": "למדו את היסודות הכימיים! התאימו שמות לסמלים, ממימן (H) ועד זהב (Au). 15 שאלות מהירות."});
/*ng:continents*/Object.assign(NAMES, {"Continents": "יבשות"}); Object.assign(TEXT, {"Continents": "יבשות", "Which continent? Countries, famous landmarks and animals from all seven continents. 20 questions!": "באיזו יבשת? מדינות, אתרים מפורסמים ובעלי חיים מכל שבע היבשות. 20 שאלות!"});
/*ng:foodchain*/Object.assign(NAMES, {"Food Chain": "שרשרת המזון"}); Object.assign(TEXT, {"Food Chain": "שרשרת המזון", "Who eats whom? Put plants and animals in order to build food chains from the meadow, the savanna and the ocean.": "מי אוכל את מי? סדרו צמחים ובעלי חיים כדי לבנות שרשראות מזון מהאחו, מהסוואנה ומהאוקיינוס."});
/*ng:coordinates*/Object.assign(NAMES, {"Coordinates": "קואורדינטות"}); Object.assign(TEXT, {"Coordinates": "קואורדינטות", "Find the point! Learn (x, y) coordinates on a grid: across first, then up. Later rounds use negative numbers too.": "מצאו את הנקודה! למדו קואורדינטות (x, y) על רשת: קודם לרוחב, אחר כך למעלה. בסיבובים מאוחרים יש גם מספרים שליליים."});
/*ng:waterjugs*/Object.assign(NAMES, {"Water Jugs": "כדי המים"}); Object.assign(TEXT, {"Water Jugs": "כדי המים", "The classic measuring puzzle: with a 3-litre jug and a 5-litre jug, how do you measure exactly 4 litres? Eight puzzles!": "חידת המדידה הקלאסית: עם כד של 3 ליטר וכד של 5 ליטר, איך מודדים בדיוק 4 ליטר? שמונה חידות!"});
/*ng:alephbet*/Object.assign(NAMES, {"Aleph-Bet": "אלף-בית"}); Object.assign(TEXT, {"Aleph-Bet": "אלף-בית", "Learn the Hebrew alphabet! Letter names, alphabet order and the five final letters, in 20 quick questions.": "למדו את האלף-בית העברי! שמות האותיות, סדר האותיות וחמש האותיות הסופיות, ב-20 שאלות מהירות."});
/*ng:skeleton*/Object.assign(NAMES, {"Skeleton": "השלד"}); Object.assign(TEXT, {"Skeleton": "השלד", "Name the bones of the human body, from your skull to your toes, and learn an amazing fact about each one.": "זהו את עצמות גוף האדם, מהגולגולת ועד אצבעות הרגליים, ולמדו עובדה מדהימה על כל אחת."});
/*ng:timezones*/Object.assign(NAMES, {"Time Zones": "אזורי זמן"}); Object.assign(TEXT, {"Time Zones": "אזורי זמן", "When it's 9:00 in London, what time is it in Tokyo? Travel the world's time zones and work out the clocks.": "כשהשעה 9:00 בלונדון, מה השעה בטוקיו? טיילו בין אזורי הזמן של העולם וחשבו את השעונים."});
/*ng:rounding*/Object.assign(NAMES, {"Rounding Rocket": "טיל העיגול"}); Object.assign(TEXT, {"Rounding Rocket": "טיל העיגול", "Land the rocket on the nearest landing pad! Practise rounding to the nearest 10, 100, 1,000 and whole number.": "הנחיתו את הטיל על משטח הנחיתה הקרוב! תרגלו עיגול לעשרת, למאה, לאלף ולמספר השלם הקרובים."});
/*ng:gameoflife*/Object.assign(NAMES, {"Game of Life": "משחק החיים"}); Object.assign(TEXT, {"Game of Life": "משחק החיים", "Draw living cells, press play and watch them grow, move and die by four simple rules. Try the glider gun!": "ציירו תאים חיים, לחצו על הפעלה וצפו בהם גדלים, נעים ומתים לפי ארבעה כללים פשוטים. נסו את תותח הרחפנים!"});
/*ng:kaleidoscope*/Object.assign(NAMES, {"Kaleidoscope": "קליידוסקופ"}); Object.assign(TEXT, {"Kaleidoscope": "קליידוסקופ", "Draw with your finger and watch every line repeat around the circle in glowing, rainbow symmetry.": "ציירו באצבע וצפו בכל קו חוזר סביב העיגול בסימטריה זוהרת בצבעי הקשת."});
/*ng:pizzamaker*/Object.assign(NAMES, {"Pizza Maker": "מכינים פיצה"}); Object.assign(TEXT, {"Pizza Maker": "מכינים פיצה", "Run a pizzeria! Read each customer's order, add exactly the right sauce, cheese and toppings, then bake and serve.": "נהלו פיצרייה! קראו את ההזמנה של כל לקוח, הוסיפו בדיוק את הרוטב, הגבינה והתוספות הנכונים, ואז אפו והגישו."});
/*ng:zengarden*/Object.assign(NAMES, {"Zen Garden": "גן זן"}); Object.assign(TEXT, {"Zen Garden": "גן זן", "Rake calm patterns in the sand and place stones, moss and lanterns. A peaceful, relaxing sandbox.": "גרפו דפוסים רגועים בחול והניחו אבנים, טחב ופנסים. ארגז חול שליו ומרגיע."});
/*ng:xylophone*/Object.assign(NAMES, {"Xylophone": "קסילופון"}); Object.assign(TEXT, {"Xylophone": "קסילופון", "Listen to a little tune and play it back on the xylophone. Later tunes are sound only: can you play them by ear?": "הקשיבו למנגינה קצרה ונגנו אותה בחזרה על הקסילופון. מנגינות מאוחרות יותר הן רק צליל: תצליחו לנגן אותן לפי השמיעה?"});
/*ng:antcolony*/Object.assign(NAMES, {"Ant Colony": "מושבת נמלים"}); Object.assign(TEXT, {"Ant Colony": "מושבת נמלים", "Watch a colony of ants find food by laying scent trails. Drop sweets, build walls, and see how they find the shortest path.": "צפו במושבת נמלים שמוצאת מזון בעזרת שבילי ריח. פזרו ממתקים, בנו קירות וראו איך הן מוצאות את הדרך הקצרה ביותר."});
/*ng:ecosystem*/Object.assign(NAMES, {"Ecosystem": "מערכת אקולוגית"}); Object.assign(TEXT, {"Ecosystem": "מערכת אקולוגית", "Grass, rabbits and foxes: keep nature in balance so both animals survive as long as possible. Watch the populations rise and fall!": "עשב, ארנבים ושועלים: שמרו על איזון בטבע כדי ששני בעלי החיים ישרדו כמה שיותר זמן. צפו באוכלוסיות עולות ויורדות!"});
/*ng:cakedecorator*/Object.assign(NAMES, {"Cake Decorator": "מעצבים עוגות"}); Object.assign(TEXT, {"Cake Decorator": "מעצבים עוגות", "Bake the cake of every customer's dreams: the right number of layers, the right icing, candles and exactly the right decorations.": "אפו את עוגת החלומות של כל לקוח: מספר הקומות הנכון, הציפוי הנכון, נרות ובדיוק הקישוטים הנכונים."});
/*ng:bubblewrap*/Object.assign(NAMES, {"Bubble Wrap": "פצפצים"}); Object.assign(TEXT, {"Bubble Wrap": "פצפצים", "The most satisfying game ever: pop bubble wrap! Drag across the sheet to pop rows at once and find the golden bubbles.": "המשחק הכי מספק שיש: פצפוץ פצפצים! גררו על הגיליון כדי לפוצץ שורות שלמות ומצאו את בועות הזהב."});
/*ng:marblerun*/Object.assign(NAMES, {"Marble Run": "מסלול גולות"}); Object.assign(TEXT, {"Marble Run": "מסלול גולות", "Draw ramps to guide falling marbles from the chute into the cup. Ink is limited, so plan every line!": "ציירו רמפות שיובילו גולות נופלות מהמגלשה לכוס. הדיו מוגבל, אז תכננו כל קו!"});
/*ng:spacedock*/Object.assign(NAMES, {"Space Dock": "עגינה בחלל"}); Object.assign(TEXT, {"Space Dock": "עגינה בחלל", "Use your thrusters to dock gently with the space station. There's no friction in space: every push keeps you moving!": "השתמשו במנועי ההיגוי כדי לעגון בעדינות בתחנת החלל. בחלל אין חיכוך: כל דחיפה ממשיכה להזיז אתכם!"});
/*ng:snowplow*/Object.assign(NAMES, {"Snow Plow": "מפלסת שלג"}); Object.assign(TEXT, {"Snow Plow": "מפלסת שלג", "Clear the snowy road with your plow! Scoop up as much snow as you can, dodge parked cars and snowmen, and don't slide on the ice.": "פנו את הכביש המושלג עם המפלסת! אספו כמה שיותר שלג, התחמקו ממכוניות חונות ומאנשי שלג, ואל תחליקו על הקרח."});
/*ng:shieldspin*/Object.assign(NAMES, {"Shield Spin": "מגן מסתובב"}); Object.assign(TEXT, {"Shield Spin": "מגן מסתובב", "Meteors are heading for your planet from every direction! Spin the energy shield around to block them.": "מטאורים מתקרבים לכוכב הלכת שלכם מכל כיוון! סובבו את מגן האנרגיה כדי לחסום אותם."});
/*ng:minecart*/Object.assign(NAMES, {"Mine Cart": "קרונית המכרה"}); Object.assign(TEXT, {"Mine Cart": "קרונית המכרה", "Race a mine cart through the tunnels! Jump the gaps, hop up to the high rails and grab every gold nugget.": "דהרו בקרונית מכרה במנהרות! קפצו מעל פערים, עלו למסילות הגבוהות ואספו כל גוש זהב."});
/*ng:lawnmower*/Object.assign(NAMES, {"Lawn Mower": "מכסחת הדשא"}); Object.assign(TEXT, {"Lawn Mower": "מכסחת הדשא", "Mow every patch of grass before time runs out. Steer around the flowerbeds, the pond and the playful dog!": "כסחו כל חלקת דשא לפני שהזמן נגמר. עקפו את ערוגות הפרחים, הבריכה והכלב השובב!"});
/*ng:kiteflyer*/Object.assign(NAMES, {"Kite Flyer": "מעיפים עפיפון"}); Object.assign(TEXT, {"Kite Flyer": "מעיפים עפיפון", "Hold to pull the string and lift your kite, let go to let it drift. Ride the gusts, dodge the birds and catch the stars!": "החזיקו כדי למשוך את החוט ולהרים את העפיפון, שחררו כדי שיגלוש. רכבו על משבי הרוח, התחמקו מציפורים ותפסו כוכבים!"});
/*ng:gravityslingshot*/Object.assign(NAMES, {"Gravity Slingshot": "קלע הכבידה"}); Object.assign(TEXT, {"Gravity Slingshot": "קלע הכבידה", "Launch a space probe and let the planets' gravity curve its path to the target station. Eight missions!": "שגרו גשושית חלל ותנו לכבידה של כוכבי הלכת לעקם את המסלול שלה אל תחנת היעד. שמונה משימות!"});
/*ng:bubblediver*/Object.assign(NAMES, {"Bubble Diver": "צוללן הבועות"}); Object.assign(TEXT, {"Bubble Diver": "צוללן הבועות", "Dive for pearls, shells and gems, but watch your air! Swim back to the surface to breathe and bank your treasure.": "צללו בשביל פנינים, צדפים ואבני חן, אבל שימו לב לאוויר! שחו חזרה לפני המים כדי לנשום ולשמור את האוצר."});
/*ng:skydiver*/Object.assign(NAMES, {"Sky Diver": "צנחן"}); Object.assign(TEXT, {"Sky Diver": "צנחן", "Jump from the plane, steer through rings in free fall, open your parachute in time and land right on the target!": "קפצו מהמטוס, נווטו דרך טבעות בנפילה חופשית, פתחו מצנח בזמן ונחתו בדיוק על המטרה!"});
/*ng:asteroidminer*/Object.assign(NAMES, {"Asteroid Miner": "כורה אסטרואידים"}); Object.assign(TEXT, {"Asteroid Miner": "כורה אסטרואידים", "Blast drifting asteroids with your laser and scoop up the precious crystals inside. Dodge the rocks: you have 90 seconds!": "פוצצו אסטרואידים נסחפים בלייזר ואספו את הגבישים היקרים שבתוכם. התחמקו מהסלעים: יש לכם 90 שניות!"});
/*ng:orderchaos*/Object.assign(NAMES, {"Order and Chaos": "סדר וכאוס"}); Object.assign(TEXT, {"Order and Chaos": "סדר וכאוס", "You are Order: get five X's or five O's in a row. The CPU is Chaos and will fill the board to stop you! Best of three.": "אתם הסדר: צרו חמישה X או חמישה O ברצף. המחשב הוא הכאוס וימלא את הלוח כדי לעצור אתכם! הטוב משלושה."});
/*ng:pentago*/Object.assign(NAMES, {"Pentago": "פנטגו"}); Object.assign(TEXT, {"Pentago": "פנטגו", "Place a marble, then twist one quarter of the board. Make five in a row to win, but every twist changes the whole board!": "הניחו גולה, ואז סובבו רבע מהלוח. צרו חמש ברצף כדי לנצח, אבל כל סיבוב משנה את כל הלוח!"});
/*ng:dodgem*/Object.assign(NAMES, {"Dodgem": "דודג'ם"}); Object.assign(TEXT, {"Dodgem": "דודג'ם", "Race your three blue cars off the right side of the board before the CPU's red cars escape off the top. No reversing allowed!": "הוציאו את שלוש המכוניות הכחולות שלכם מצד ימין של הלוח לפני שהמכוניות האדומות של המחשב בורחות מלמעלה. אסור לנסוע אחורה!"});
/*ng:foxgeese*/Object.assign(NAMES, {"Fox and Geese": "השועל והאווזים"}); Object.assign(TEXT, {"Fox and Geese": "השועל והאווזים", "You command 13 geese. Work together to trap the hungry fox in a corner before it jumps over and eats five of you!": "אתם מפקדים על 13 אווזים. עבדו יחד כדי ללכוד את השועל הרעב לפני שהוא קופץ מעליכם ואוכל חמישה!"});
/*ng:backgammon*/Object.assign(NAMES, {"Backgammon": "שש-בש"}); Object.assign(TEXT, {"Backgammon": "שש-בש", "Roll the dice and race your 15 checkers home. Hit the CPU's lonely checkers, build safe points, and bear off first!": "הטילו את הקוביות והובילו את 15 האסימונים שלכם הביתה. פגעו באסימונים הבודדים של המחשב, בנו נקודות בטוחות והוציאו הכול ראשונים!"});
/*ng:chinesecheckers*/Object.assign(NAMES, {"Chinese Checkers": "דמקה סינית"}); Object.assign(TEXT, {"Chinese Checkers": "דמקה סינית", "Race your 10 blue marbles across the star-shaped board into the opposite point. Chain hops together to fly across the board in one move!": "הובילו את 10 הגולות הכחולות שלכם לאורך לוח הכוכב אל הקצה שממול. שרשרו קפיצות כדי לעוף לאורך הלוח במהלך אחד!"});
/*ng:minigo*/Object.assign(NAMES, {"Mini Go": "גו קטן"}); Object.assign(TEXT, {"Mini Go": "גו קטן", "Learn the ancient game of Go on a small 9\u00d79 board. Surround territory, capture stones, and beat the computer!": "למדו את משחק הגו העתיק על לוח קטן של 9×9. הקיפו שטחים, שבו אבנים ונצחו את המחשב!"});
/*ng:wallrace*/Object.assign(NAMES, {"Wall Race": "מירוץ הקירות"}); Object.assign(TEXT, {"Wall Race": "מירוץ הקירות", "Race your pawn to the far side of the board, and use your 10 walls to send the CPU on a long detour. But you can never trap it completely!": "הובילו את החייל שלכם לצד השני של הלוח, והשתמשו ב-10 הקירות שלכם כדי לשלוח את המחשב לעקיפה ארוכה. אבל אסור לחסום אותו לגמרי!"});
/*ng:teeko*/Object.assign(NAMES, {"Teeko": "טיקו"}); Object.assign(TEXT, {"Teeko": "טיקו", "Place four pieces, then slide them around. Make four in a row or a 2\u00d72 square to win. Simple rules, deep strategy!": "הניחו ארבעה כלים ואז הזיזו אותם. צרו ארבעה ברצף או ריבוע 2×2 כדי לנצח. חוקים פשוטים, אסטרטגיה עמוקה!"});
/*ng:harehounds*/Object.assign(NAMES, {"Hare and Hounds": "ארנבת וכלבי ציד"}); Object.assign(TEXT, {"Hare and Hounds": "ארנבת וכלבי ציד", "You control three hounds hunting a clever hare. Trap it so it can't move, but your hounds can never step backwards!": "אתם שולטים בשלושה כלבי ציד שרודפים אחרי ארנבת חכמה. לכדו אותה כך שלא תוכל לזוז, אבל הכלבים שלכם לעולם לא צועדים אחורה!"});
/*ng:wordladder*/Object.assign(NAMES, {"Word Ladder": "סולם מילים"}); Object.assign(TEXT, {"Word Ladder": "סולם מילים", "Turn one word into another by changing one letter at a time. COLD, CORD, WORD, WARD, WARM! Every step must be a real English word.": "הפכו מילה אחת לאחרת על ידי החלפת אות אחת בכל פעם. כל צעד חייב להיות מילה אמיתית באנגלית. נהדר לתרגול אנגלית!"});
/*ng:wordgrid*/Object.assign(NAMES, {"Word Grid": "רשת מילים"}); Object.assign(TEXT, {"Word Grid": "רשת מילים", "Drag through touching letters to find as many English words as you can in two minutes. Long words score big!": "גררו על אותיות צמודות כדי למצוא כמה שיותר מילים באנגלית בשתי דקות. מילים ארוכות שוות הרבה נקודות!"});
/*ng:letterhive*/Object.assign(NAMES, {"Letter Hive": "כוורת האותיות"}); Object.assign(TEXT, {"Letter Hive": "כוורת האותיות", "Make English words from seven letters in a honeycomb. Every word must use the golden middle letter. Can you find the word that uses all seven?": "הרכיבו מילים באנגלית משבע אותיות בכוורת. כל מילה חייבת להשתמש באות הזהובה שבאמצע. תמצאו את המילה שמשתמשת בכל השבע?"});
/*ng:typingracer*/Object.assign(NAMES, {"Typing Racer": "מרוץ הקלדה"}); Object.assign(TEXT, {"Typing Racer": "מרוץ הקלדה", "Type the sentence as fast as you can to drive your car to the finish line. Beat three CPU racers and measure your words per minute!": "הקלידו את המשפט מהר ככל האפשר כדי להסיע את המכונית לקו הסיום. נצחו שלושה מתחרים ממוחשבים ומדדו כמה מילים בדקה אתם מקלידים!"});
/*ng:rhymetime*/Object.assign(NAMES, {"Rhyme Time": "זמן חרוזים"}); Object.assign(TEXT, {"Rhyme Time": "זמן חרוזים", "A word pops up: tap the one that rhymes with it! How many rhymes can you find in 60 seconds? Great English practice for kids.": "מילה מופיעה: הקישו על המילה שמתחרזת איתה! כמה חרוזים תמצאו ב-60 שניות? תרגול אנגלית מצוין לילדים."});
/*ng:oddoneout*/Object.assign(NAMES, {"Odd One Out": "יוצא דופן"}); Object.assign(TEXT, {"Odd One Out": "יוצא דופן", "Three English words belong together, and one doesn't. Spot the odd one out as fast as you can! Twelve quick questions.": "שלוש מילים באנגלית שייכות לאותה קבוצה, ואחת לא. מצאו את היוצא דופן מהר ככל האפשר! שתים עשרה שאלות קצרות."});
/*ng:missingvowels*/Object.assign(NAMES, {"Missing Vowels": "תנועות חסרות"}); Object.assign(TEXT, {"Missing Vowels": "תנועות חסרות", "All the vowels have vanished and the spaces are in the wrong places! Use the clue to work out the hidden English word: PPL \u2192 APPLE.": "כל התנועות נעלמו והרווחים במקומות הלא נכונים! השתמשו ברמז כדי לגלות את המילה באנגלית: PPL → APPLE."});
/*ng:compoundwords*/Object.assign(NAMES, {"Compound Words": "מילים מורכבות"}); Object.assign(TEXT, {"Compound Words": "מילים מורכבות", "Join two small English words to make a bigger one: SUN + FLOWER = SUNFLOWER! Clear three boards before the clock runs out.": "חברו שתי מילים קטנות באנגלית למילה גדולה: SUN + FLOWER = SUNFLOWER! נקו שלושה לוחות לפני שהזמן נגמר."});
/*ng:abcorder*/Object.assign(NAMES, {"ABC Order": "סדר אלפביתי"}); Object.assign(TEXT, {"ABC Order": "סדר אלפביתי", "Tap the English words in alphabetical order from A to Z. It gets harder when the words start with the same letters!": "הקישו על המילים באנגלית לפי סדר האלף-בית מ-A עד Z. זה נהיה קשה יותר כשהמילים מתחילות באותן אותיות!"});
/*ng:wordchain*/Object.assign(NAMES, {"Word Chain": "שרשרת מילים"}); Object.assign(TEXT, {"Word Chain": "שרשרת מילים", "Take turns with the computer: each English word must start with the last letter of the one before. APPLE \u2192 EGG \u2192 GIRAFFE\u2026 How long can you keep the chain going?": "משחקים בתורות עם המחשב: כל מילה באנגלית חייבת להתחיל באות האחרונה של המילה הקודמת. APPLE → EGG → GIRAFFE… כמה זמן תחזיקו את השרשרת?"});
/*ng:shuffleboard*/Object.assign(NAMES, {"Shuffleboard": "שאפלבורד"}); Object.assign(TEXT, {"Shuffleboard": "שאפלבורד", "Slide your pucks down the long table into the 1, 2 and 3 zones, and knock the CPU's pucks off the end. Three ends to win!": "החליקו את הדיסקיות שלכם לאורך השולחן אל אזורי 1, 2 ו-3, והעיפו את הדיסקיות של המחשב מהקצה. שלושה סיבובים לניצחון!"});
/*ng:bottleflip*/Object.assign(NAMES, {"Bottle Flip": "היפוך בקבוק"}); Object.assign(TEXT, {"Bottle Flip": "היפוך בקבוק", "Hold to charge, let go to flip the water bottle onto the next table, then tap to stop the spin so it lands standing up!": "החזיקו לטעינה, עזבו כדי להעיף את בקבוק המים לשולחן הבא, ואז הקישו כדי לעצור את הסיבוב כך שינחת עומד!"});
/*ng:bugblaster*/Object.assign(NAMES, {"Bug Blaster": "מפוצץ החרקים"}); Object.assign(TEXT, {"Bug Blaster": "מפוצץ החרקים", "A long caterpillar winds down through the mushroom garden. Blast every segment before it reaches you, and watch out for the jumping spider!": "זחל ארוך מתפתל למטה דרך גן הפטריות. פוצצו כל חלק שלו לפני שהוא מגיע אליכם, ושימו לב לעכביש הקופץ!"});
/*ng:orbitpong*/Object.assign(NAMES, {"Orbit Pong": "פונג מעגלי"}); Object.assign(TEXT, {"Orbit Pong": "פונג מעגלי", "Pong in a circle! Slide your glowing paddle around the ring and keep the ball inside. It gets faster with every bounce.": "פונג בתוך מעגל! החליקו את המחבט הזוהר סביב הטבעת ושמרו על הכדור בפנים. הוא נהיה מהיר יותר עם כל הקפצה."});
/*ng:cubedash*/Object.assign(NAMES, {"Cube Dash": "קוביה דוהרת"}); Object.assign(TEXT, {"Cube Dash": "קוביה דוהרת", "Your little cube races forward on its own. Tap to jump over spikes, across gaps and onto blocks. One touch of a spike and it's over!": "הקוביה הקטנה שלכם דוהרת קדימה לבד. הקישו כדי לקפוץ מעל קוצים, מעל בורות ואל קוביות. נגיעה אחת בקוץ וזה נגמר!"});
/*ng:wavesurfer*/Object.assign(NAMES, {"Wave Surfer": "גולש הגלים"}); Object.assign(TEXT, {"Wave Surfer": "גולש הגלים", "Hold to dive down the waves and let go to soar off the tops. Land smoothly on the downslopes to go faster and surf as far as you can before sunset!": "החזיקו כדי לצלול במורד הגלים ועזבו כדי לעוף מהפסגות. נחתו בצורה חלקה על המדרונות כדי להאיץ, וגלשו כמה שיותר רחוק לפני השקיעה!"});
/*ng:tugofwar*/Object.assign(NAMES, {"Tug of War": "משיכת חבל"}); Object.assign(TEXT, {"Tug of War": "משיכת חבל", "Tap when the marker hits the green zone for a mighty pull! Drag the Kittens, the Robots and the Bears over the line to become champions.": "הקישו כשהסמן בתוך האזור הירוק בשביל משיכה אדירה! משכו את החתלתולים, הרובוטים והדובים מעבר לקו והיו האלופים."});
/*ng:orbithop*/Object.assign(NAMES, {"Orbit Hop": "קפיצת מסלולים"}); Object.assign(TEXT, {"Orbit Hop": "קפיצת מסלולים", "Your rocket circles a planet. Tap at just the right moment to fly off in a straight line and get caught in the next planet's orbit. How far into space can you go?": "הטיל שלכם מקיף כוכב לכת. הקישו ברגע המדויק כדי לעוף בקו ישר ולהיתפס במסלול של כוכב הלכת הבא. כמה רחוק לחלל תגיעו?"});
/*ng:glider*/Object.assign(NAMES, {"Glider": "דאון"}); Object.assign(TEXT, {"Glider": "דאון", "No engine, just wings! Ride the rising warm air to climb, trade height for speed, and glide as far as you can over the hills.": "בלי מנוע, רק כנפיים! רכבו על האוויר החם העולה כדי לטפס, המירו גובה במהירות ודאו כמה שיותר רחוק מעל הגבעות."});
/*ng:highstriker*/Object.assign(NAMES, {"High Striker": "מבחן הכוח"}); Object.assign(TEXT, {"High Striker": "מבחן הכוח", "The fairground strength test! Stop the power meter at the top, hit the target dead centre, and send the puck flying up to ring the bell. DING!": "מבחן הכוח של הלונה פארק! עצרו את מד הכוח בשיא, פגעו במטרה בדיוק באמצע ושלחו את הדסקית לעוף ולצלצל בפעמון. דינג!"});
/*ng:eightqueens*/Object.assign(NAMES, {"Eight Queens": "שמונה המלכות"}); Object.assign(TEXT, {"Eight Queens": "שמונה המלכות", "Place the queens so that none of them can attack another. Start on a small 4\u00d74 board and work up to the famous eight queens puzzle!": "הניחו מלכות כך שאף אחת לא תוכל לתקוף אחרת. התחילו בלוח קטן של 4×4 והתקדמו עד חידת שמונה המלכות המפורסמת!"});
/*ng:knightstour*/Object.assign(NAMES, {"Knight's Tour": "מסע הפרש"}); Object.assign(TEXT, {"Knight's Tour": "מסע הפרש", "Jump the chess knight around the board so it lands on every square exactly once. Can you complete the tour on a full 8\u00d78 chessboard?": "הקפיצו את הפרש סביב הלוח כך שינחת על כל משבצת בדיוק פעם אחת. תצליחו להשלים את המסע על לוח שחמט מלא של 8×8?"});
/*ng:rivercrossing*/Object.assign(NAMES, {"River Crossing": "חציית הנהר"}); Object.assign(TEXT, {"River Crossing": "חציית הנהר", "Get everyone across the river in a tiny boat without breaking the rules: the wolf, the goat and the cabbage, the knights and the dragons, and a heavy family!": "העבירו את כולם לצד השני של הנהר בסירה קטנה בלי לשבור את הכללים: הזאב, העז והכרוב, האבירים והדרקונים, ומשפחה כבדה!"});
/*ng:torchbridge*/Object.assign(NAMES, {"Torch Bridge": "הגשר והלפיד"}); Object.assign(TEXT, {"Torch Bridge": "הגשר והלפיד", "It's night, the bridge is wobbly and the torch is running out! Get the whole family across in time. Only two can cross at once, and someone has to bring the torch back.": "לילה, הגשר רעוע והלפיד עומד לכבות! העבירו את כל המשפחה בזמן. רק שניים יכולים לחצות בכל פעם, ומישהו צריך להחזיר את הלפיד."});
/*ng:leapfrog*/Object.assign(NAMES, {"Leapfrog": "קפיצת צפרדעים"}); Object.assign(TEXT, {"Leapfrog": "קפיצת צפרדעים", "Swap the green frogs and the brown toads! They can only hop forward, onto the empty lily pad or over one neighbour. A classic puzzle that gets trickier with every pond.": "החליפו בין הצפרדעים הירוקות לקרפדות החומות! הן יכולות לקפוץ רק קדימה, אל עלה הנופר הריק או מעל שכן אחד. חידה קלאסית שנהיית מאתגרת יותר בכל בריכה."});
/*ng:matchstickmath*/Object.assign(NAMES, {"Matchstick Math": "חשבון גפרורים"}); Object.assign(TEXT, {"Matchstick Math": "חשבון גפרורים", "The sum made of matchsticks is wrong! Move just ONE matchstick to make it true. A classic brain teaser with hundreds of puzzles.": "התרגיל העשוי מגפרורים שגוי! הזיזו רק גפרור אחד כדי שיהיה נכון. חידת חשיבה קלאסית עם מאות חידות."});
/*ng:fakecoin*/Object.assign(NAMES, {"Fake Coin": "המטבע המזויף"}); Object.assign(TEXT, {"Fake Coin": "המטבע המזויף", "One coin is a fake that weighs a little different. Use the balance scale to find it in as few weighings as possible, up to the famous 12-coin puzzle!": "אחד המטבעות מזויף ושוקל קצת אחרת. השתמשו במאזניים כדי למצוא אותו במספר שקילות קטן ככל האפשר, עד חידת 12 המטבעות המפורסמת!"});
/*ng:kakurasu*/Object.assign(NAMES, {"Kakurasu": "קאקוראסו"}); Object.assign(TEXT, {"Kakurasu": "קאקוראסו", "Shade squares so every row and column adds up to its clue. Each shaded square is worth its column number across and its row number down. A clever Japanese number-logic puzzle!": "צבעו משבצות כך שכל שורה ועמודה יסתכמו ברמז שלהן. כל משבצת צבועה שווה את מספר העמודה שלה בשורה ואת מספר השורה שלה בעמודה. חידת היגיון יפנית חכמה עם מספרים!"});
/*ng:hitori*/Object.assign(NAMES, {"Hitori": "היטורי"}); Object.assign(TEXT, {"Hitori": "היטורי", "Shade squares so no number appears twice in any row or column. Shaded squares can't touch each other, and all the white squares must stay connected. A classic Japanese logic puzzle!": "צבעו משבצות כך שאף מספר לא יופיע פעמיים באותה שורה או עמודה. משבצות צבועות לא יכולות לגעת זו בזו, וכל המשבצות הלבנות חייבות להישאר מחוברות. חידת היגיון יפנית קלאסית!"});
/*ng:starbattle*/Object.assign(NAMES, {"Star Battle": "קרב כוכבים"}); Object.assign(TEXT, {"Star Battle": "קרב כוכבים", "Place one star in every row, every column and every coloured region, and make sure no two stars touch, not even at the corners. A beautiful logic puzzle!": "הציבו כוכב אחד בכל שורה, בכל עמודה ובכל אזור צבעוני, וודאו ששני כוכבים לא נוגעים זה בזה, אפילו לא בפינות. חידת היגיון יפהפייה!"});
/*ng:shikaku*/Object.assign(NAMES, {"Shikaku": "שיקאקו"}); Object.assign(TEXT, {"Shikaku": "שיקאקו", "Split the grid into rectangles. Every rectangle holds exactly one number, and that number is how many squares the rectangle covers.": "חלקו את הרשת למלבנים. בכל מלבן יש בדיוק מספר אחד, והמספר הוא כמה משבצות המלבן מכסה."});
/*ng:suguru*/Object.assign(NAMES, {"Suguru": "סוגורו"}); Object.assign(TEXT, {"Suguru": "סוגורו", "Fill every region of N squares with the numbers 1 to N. The same number can never touch itself, not even diagonally.": "מלאו כל אזור של N משבצות במספרים 1 עד N. אותו מספר לעולם לא יכול לגעת בעצמו, אפילו לא באלכסון."});
/*ng:kropki*/Object.assign(NAMES, {"Kropki": "קרופקי"}); Object.assign(TEXT, {"Kropki": "קרופקי", "Fill the grid so every row and column has each number once. White dots join numbers that are one apart; black dots join a number and its double.": "מלאו את הרשת כך שבכל שורה ועמודה כל מספר מופיע פעם אחת. נקודות לבנות מחברות מספרים עוקבים; נקודות שחורות מחברות מספר עם הכפול שלו."});
/*ng:nurikabe*/Object.assign(NAMES, {"Nurikabe": "נוריקאבה"}); Object.assign(TEXT, {"Nurikabe": "נוריקאבה", "Paint the sea around the islands. Each number is an island of exactly that many squares, the sea must flow as one piece, and no 2\u00d72 pools allowed.": "צבעו את הים סביב האיים. כל מספר הוא אי של בדיוק כמה משבצות, הים חייב להיות חלק אחד מחובר, ואסור בריכות של 2×2."});
/*ng:kakuro*/Object.assign(NAMES, {"Kakuro": "קאקורו"}); Object.assign(TEXT, {"Kakuro": "קאקורו", "A crossword made of numbers! Fill every white run with digits 1 to 9 that add up to its clue, without repeating a digit in the same run.": "תשבץ של מספרים! מלאו כל רצף לבן בספרות 1 עד 9 שמסתכמות ברמז שלו, בלי לחזור על ספרה באותו רצף."});
/*ng:fillomino*/Object.assign(NAMES, {"Fillomino": "פילומינו"}); Object.assign(TEXT, {"Fillomino": "פילומינו", "Fill every square with a number so each group of touching equal numbers is exactly that big: a 3 lives in a group of three, a 5 in a group of five.": "מלאו כל משבצת במספר כך שכל קבוצה של מספרים שווים נוגעים תהיה בדיוק בגודל הזה: 3 חי בקבוצה של שלוש, 5 בקבוצה של חמש."});
/*ng:ships*/Object.assign(NAMES, {"Ship Spotter": "מאתרי ספינות"}); Object.assign(TEXT, {"Ship Spotter": "מאתרי ספינות", "A solo sea-battle logic puzzle. Use the row and column numbers to find every hidden ship. Ships never touch each other, not even at the corners.": "חידת היגיון של קרב ימי לשחקן אחד. השתמשו במספרי השורות והעמודות כדי למצוא כל ספינה נסתרת. ספינות לעולם לא נוגעות זו בזו, אפילו לא בפינות."});
/*ng:mosaic*/Object.assign(NAMES, {"Mosaic": "פסיפס"}); Object.assign(TEXT, {"Mosaic": "פסיפס", "Each number says how many squares are shaded in the 3\u00d73 block around it, itself included. Shade the right squares to reveal a hidden pattern.": "כל מספר אומר כמה משבצות צבועות בריבוע 3×3 סביבו, כולל הוא עצמו. צבעו את המשבצות הנכונות כדי לגלות דוגמה נסתרת."});
/*ng:thermo*/Object.assign(NAMES, {"Thermometers": "מדחומים"}); Object.assign(TEXT, {"Thermometers": "מדחומים", "Fill the thermometers from the bulb upward so every row and column has exactly the number of filled squares shown at its edge.": "מלאו את המדחומים מהנורה כלפי מעלה כך שבכל שורה ועמודה יהיה בדיוק מספר המשבצות המלאות שמופיע בקצה."});
/*ng:norinori*/Object.assign(NAMES, {"Norinori": "נורינורי"}); Object.assign(TEXT, {"Norinori": "נורינורי", "Shade exactly two squares in every region so that all the shaded squares pair up into dominoes. A tidy logic puzzle with three grids.": "צבעו בדיוק שתי משבצות בכל אזור כך שכל המשבצות הצבועות יתחברו לזוגות של דומינו. חידת היגיון מסודרת עם שלוש רשתות."});
/*ng:pentadrop*/Object.assign(NAMES, {"Penta Drop": "פנטה דרופ"}); Object.assign(TEXT, {"Penta Drop": "פנטה דרופ", "Falling-block puzzle with a twist: every piece is made of five squares. Twelve weird shapes, a wider board, and the same goal: fill rows to clear them.": "משחק בלוקים נופלים עם טוויסט: כל חלק בנוי מחמש משבצות. שתים עשרה צורות מוזרות, לוח רחב יותר, ואותה מטרה: מלאו שורות כדי לנקות אותן."});
/*ng:jewelfall*/Object.assign(NAMES, {"Jewel Fall": "מפל אבני חן"}); Object.assign(TEXT, {"Jewel Fall": "מפל אבני חן", "Columns of three jewels fall into the well. Shuffle their order and line up three or more of a kind across, down or diagonally to make them vanish.": "עמודות של שלוש אבני חן נופלות לבאר. ערבבו את הסדר שלהן וסדרו שלוש או יותר מאותו סוג לרוחב, לאורך או באלכסון כדי שייעלמו."});
/*ng:blobdrop*/Object.assign(NAMES, {"Blob Drop": "טיפות ג׳לי"}); Object.assign(TEXT, {"Blob Drop": "טיפות ג׳לי", "Pairs of jelly blobs fall into the jar. Join four or more of the same colour to pop them, and stack them cleverly for huge chain reactions.": "זוגות של טיפות ג׳לי נופלים לצנצנת. חברו ארבע או יותר מאותו צבע כדי לפוצץ אותן, וערמו בחוכמה לתגובות שרשרת ענקיות."});
/*ng:pilldrop*/Object.assign(NAMES, {"Pill Drop": "כדורים נופלים"}); Object.assign(TEXT, {"Pill Drop": "כדורים נופלים", "Germs are growing in the bottle! Drop two-colour capsules and line up four of the same colour to wipe them out. Clear every germ to move up a level.": "חיידקים גדלים בבקבוק! הפילו כמוסות דו-צבעיות וסדרו ארבע מאותו צבע כדי לחסל אותם. נקו את כל החיידקים כדי לעלות שלב."});
/*ng:drilldown*/Object.assign(NAMES, {"Drill Down": "קדיחה למטה"}); Object.assign(TEXT, {"Drill Down": "קדיחה למטה", "Drill as deep as you can through coloured blocks. Every drill breaks a whole group of one colour. Collect air capsules, and don't get squashed by falling blocks!": "קדחו הכי עמוק שאפשר דרך בלוקים צבעוניים. כל קדיחה שוברת קבוצה שלמה בצבע אחד. אספו קפסולות אוויר, ואל תימעכו מבלוקים נופלים!"});
/*ng:sanddrop*/Object.assign(NAMES, {"Sand Drop": "חול נופל"}); Object.assign(TEXT, {"Sand Drop": "חול נופל", "Blocks fall and crumble into coloured sand that pours and piles up. Make one colour stretch from wall to wall and the whole band washes away!": "בלוקים נופלים ומתפוררים לחול צבעוני שנשפך ונערם. גרמו לצבע אחד להימתח מקיר לקיר וכל הפס נשטף!"});
/*ng:marbleshooter*/Object.assign(NAMES, {"Marble Shooter": "יורה הגולות"}); Object.assign(TEXT, {"Marble Shooter": "יורה הגולות", "A chain of marbles rolls along a spiral toward the hole. Shoot marbles into the chain to make groups of three or more and stop it before it gets there!": "שרשרת גולות מתגלגלת בספירלה לכיוון החור. ירו גולות לתוך השרשרת כדי ליצור קבוצות של שלוש או יותר ועצרו אותה לפני שהיא מגיעה!"});
/*ng:raincatcher*/Object.assign(NAMES, {"Rain Catcher": "תופסי גשם"}); Object.assign(TEXT, {"Rain Catcher": "תופסי גשם", "Catch raindrops in your watering can, then pour them on five thirsty plants to help them bloom. Keep every plant alive and dodge the hailstones!": "תפסו טיפות גשם במזלף, ואז שפכו אותן על חמישה צמחים צמאים כדי שיפרחו. שמרו על כל הצמחים בחיים והתחמקו מאבני הברד!"});
/*ng:tunneldigger*/Object.assign(NAMES, {"Tunnel Digger": "חופר המנהרות"}); Object.assign(TEXT, {"Tunnel Digger": "חופר המנהרות", "Dig through underground caves, collect the gems and race to the exit before time runs out. Careful: rocks fall the moment you dig away what holds them up!": "חפרו דרך מערות תת-קרקעיות, אספו את אבני החן ומהרו ליציאה לפני שהזמן נגמר. זהירות: סלעים נופלים ברגע שחופרים את מה שמחזיק אותם!"});
/*ng:twinlanes*/Object.assign(NAMES, {"Twin Lanes": "שני נתיבים"}); Object.assign(TEXT, {"Twin Lanes": "שני נתיבים", "Drive two cars at the same time! Each car switches between its own two lanes. Collect every circle, avoid every square, and keep both halves of your brain busy.": "נהגו בשתי מכוניות בבת אחת! כל מכונית עוברת בין שני הנתיבים שלה. אספו כל עיגול, התחמקו מכל ריבוע, ותנו לשני חצאי המוח לעבוד."});
/*ng:pogojump*/Object.assign(NAMES, {"Pogo Jump": "קפיצת פוגו"}); Object.assign(TEXT, {"Pogo Jump": "קפיצת פוגו", "Bounce up an endless sky of platforms on your pogo stick. Steer left and right, hit the springs for a mega-bounce, and watch out for platforms that crumble!": "קפצו למעלה בשמיים אינסופיים של פלטפורמות על מקל הפוגו. נווטו ימינה ושמאלה, פגעו בקפיצים לקפיצת-על, וזהירות מפלטפורמות שמתפוררות!"});
/*ng:bouncerings*/Object.assign(NAMES, {"Bounce Rings": "טבעות קפיצה"}); Object.assign(TEXT, {"Bounce Rings": "טבעות קפיצה", "A glowing ball bounces down an endless neon track. Slide it left and right to land on every tile and fly through the golden rings. Miss a tile and you fall!": "כדור זוהר קופץ במסלול ניאון אינסופי. החליקו אותו ימינה ושמאלה כדי לנחות על כל משטח ולעוף דרך הטבעות הזהובות. פספסתם משטח ונפלתם!"});
/*ng:colorgate*/Object.assign(NAMES, {"Color Gate": "שער הצבעים"}); Object.assign(TEXT, {"Color Gate": "שער הצבעים", "Tap to hop upward through spinning gates. Each gate has four colours, and your ball can only pass through the one that matches it. Timing is everything!": "הקישו כדי לקפוץ למעלה דרך שערים מסתובבים. לכל שער ארבעה צבעים, והכדור יכול לעבור רק דרך הצבע שתואם לו. התזמון הוא הכול!"});
/*ng:spinshooter*/Object.assign(NAMES, {"Spin Shooter": "יורה מסתובב"}); Object.assign(TEXT, {"Spin Shooter": "יורה מסתובב", "Your cannon spins round and round by itself. Tap to fire at exactly the right moment and blast the shapes closing in from every side before they hit your core.": "התותח שלכם מסתובב סביב עצמו לבד. הקישו כדי לירות בדיוק ברגע הנכון ופוצצו את הצורות שמתקרבות מכל הכיוונים לפני שהן פוגעות בליבה."});
/*ng:duckpond*/Object.assign(NAMES, {"Duck Pond": "בריכת הברווזים"}); Object.assign(TEXT, {"Duck Pond": "בריכת הברווזים", "Step up to the fairground shooting gallery! Pop the ducks and targets gliding along three water lanes before the clock runs out, but don't hit the owls.": "גשו לדוכן הקליעה ביריד! פוצצו את הברווזים והמטרות ששטים בשלושה נתיבי מים לפני שהשעון נגמר, אבל אל תפגעו בינשופים."});
/*ng:tabletennis*/Object.assign(NAMES, {"Table Tennis": "טניס שולחן"}); Object.assign(TEXT, {"Table Tennis": "טניס שולחן", "Play ping-pong against the computer! Slide your bat to meet the ball, and use the edge of the bat to angle your shots past your opponent. First to 7 wins.": "שחקו פינג-פונג נגד המחשב! הזיזו את המחבט לפגוש את הכדור, והשתמשו בקצה המחבט כדי לכוון את המכות מעבר ליריב. הראשון ל-7 מנצח."});
/*ng:goalkeeper*/Object.assign(NAMES, {"Goal Keeper": "שוער"}); Object.assign(TEXT, {"Goal Keeper": "שוער", "You're in goal! Shot after shot flies in from the penalty spot, curling and dipping. Drag your gloves into the ball's path to make the save. Three goals and it's over.": "אתם בשער! בעיטה אחרי בעיטה עפה מנקודת הפנדל, מתעקלת וצוללת. גררו את הכפפות למסלול הכדור כדי להציל. שלושה גולים ונגמר."});
/*ng:paperboat*/Object.assign(NAMES, {"Paper Boat": "סירת נייר"}); Object.assign(TEXT, {"Paper Boat": "סירת נייר", "Steer a little paper boat down a winding stream. Dodge rocks and floating logs, ride the fast-water arrows, and collect stars on the way.": "נווטו סירת נייר קטנה במורד נחל מתפתל. התחמקו מסלעים ומבולי עץ צפים, רכבו על חיצי המים המהירים, ואספו כוכבים בדרך."});
/*ng:hookclimber*/Object.assign(NAMES, {"Hook Climber": "מטפס החבל"}); Object.assign(TEXT, {"Hook Climber": "מטפס החבל", "Swing your way up into the sky! Hold to hook the nearest peg, swing on the rope, and let go at the right moment to fly to the next one.": "התנדנדו בדרך למעלה לשמיים! החזיקו כדי לתפוס את היתד הקרובה, התנדנדו על החבל, ושחררו ברגע הנכון כדי לעוף לבאה."});
/*ng:snowballroll*/Object.assign(NAMES, {"Snowball Roll": "כדור שלג מתגלגל"}); Object.assign(TEXT, {"Snowball Roll": "כדור שלג מתגלגל", "Roll a snowball down the mountain and watch it grow. Smash flags, bushes, snowmen and even cabins once you're big enough, but bump into something bigger and you'll shrink!": "גלגלו כדור שלג במורד ההר ותראו אותו גדל. נפצו דגלים, שיחים, אנשי שלג ואפילו בקתות כשתהיו גדולים מספיק, אבל התנגשות במשהו גדול יותר תכווץ אתכם!"});
/*ng:spellit*/Object.assign(NAMES, {"Spell It": "איות באנגלית"}); Object.assign(TEXT, {"Spell It": "איות באנגלית", "Hear an English word, see its picture, and pick the correct spelling from four choices. A friendly spelling practice game for young readers.": "שומעים מילה באנגלית, רואים את התמונה, ובוחרים את האיות הנכון מתוך ארבע אפשרויות. משחק תרגול איות ידידותי לקוראים צעירים."});
/*ng:numberbonds*/Object.assign(NAMES, {"Number Bonds": "קשרי מספרים"}); Object.assign(TEXT, {"Number Bonds": "קשרי מספרים", "Two parts make a whole! Find the missing part of each number bond, from bonds to 5 all the way to bonds to 20.": "שני חלקים יוצרים שלם! מצאו את החלק החסר בכל קשר מספרים, מקשרים של 5 ועד קשרים של 20."});
/*ng:evenorodd*/Object.assign(NAMES, {"Even or Odd": "זוגי או אי-זוגי"}); Object.assign(TEXT, {"Even or Odd": "זוגי או אי-זוגי", "Can the things be shared into pairs with none left over? Decide whether each number is even or odd, first with pictures and then with bigger numbers.": "אפשר לחלק את הדברים לזוגות בלי שיישאר אחד? החליטו אם כל מספר זוגי או אי-זוגי, קודם עם תמונות ואז עם מספרים גדולים יותר."});
/*ng:greaterless*/Object.assign(NAMES, {"Greater or Less": "גדול או קטן"}); Object.assign(TEXT, {"Greater or Less": "גדול או קטן", "Which is bigger? Compare two groups of pictures or two numbers and pick the right sign: less than, equal to, or greater than.": "מה גדול יותר? השוו שתי קבוצות של תמונות או שני מספרים ובחרו את הסימן הנכון: קטן מ-, שווה ל-, או גדול מ-."});
/*ng:skipcount*/Object.assign(NAMES, {"Skip Counting": "ספירה בקפיצות"}); Object.assign(TEXT, {"Skip Counting": "ספירה בקפיצות", "Count by 2s, 5s, 10s and more! Find the missing number in each counting pattern, going forwards and later backwards.": "ספרו בקפיצות של 2, 5, 10 ועוד! מצאו את המספר החסר בכל דפוס ספירה, קדימה ובהמשך גם אחורה."});
/*ng:shapesorter*/Object.assign(NAMES, {"Shape Sorter": "שמות הצורות"}); Object.assign(TEXT, {"Shape Sorter": "שמות הצורות", "Circle, hexagon, rhombus or trapezoid? Name the shape you see. Starts with the basics and adds trickier shapes as you go.": "עיגול, משושה, מעוין או טרפז? תנו שם לצורה שאתם רואים. מתחיל מהבסיס ומוסיף צורות מסובכות יותר בהמשך."});
/*ng:countit*/Object.assign(NAMES, {"Count It": "סופרים"}); Object.assign(TEXT, {"Count It": "סופרים", "How many apples? How many stars? Count the pictures and tap the right number, from 1 up to 20. Later rounds hide some extra things to trick you!": "כמה תפוחים? כמה כוכבים? ספרו את התמונות והקישו על המספר הנכון, מ-1 ועד 20. בסבבים המאוחרים מסתתרים דברים נוספים כדי לבלבל!"});
/*ng:daysmonths*/Object.assign(NAMES, {"Days & Months": "ימים וחודשים"}); Object.assign(TEXT, {"Days & Months": "ימים וחודשים", "Which day comes after Tuesday? Which month is the 9th? How many days are in April? Practise the days of the week and months of the year.": "איזה יום בא אחרי יום שלישי? איזה חודש הוא התשיעי? כמה ימים יש באפריל? תרגלו את ימי השבוע ואת חודשי השנה."});
/*ng:habitatmatch*/Object.assign(NAMES, {"Habitat Match": "איפה הם גרים?"}); Object.assign(TEXT, {"Habitat Match": "איפה הם גרים?", "Where does a penguin live? What about a camel or a sloth? Match each animal to its home: ocean, desert, polar ice, rainforest, savanna, forest, farm or pond.": "איפה גר פינגווין? ומה עם גמל או עצלן? התאימו כל חיה לבית שלה: אוקיינוס, מדבר, קרח הקוטב, יער גשם, סוואנה, יער, חווה או בריכה."});
/*ng:factfamilies*/Object.assign(NAMES, {"Fact Families": "משפחות עובדות"}); Object.assign(TEXT, {"Fact Families": "משפחות עובדות", "Three numbers, four facts! See how addition and subtraction (and later multiplication and division) belong to the same family, and find the missing number.": "שלושה מספרים, ארבע עובדות! ראו איך חיבור וחיסור (ובהמשך כפל וחילוק) שייכים לאותה משפחה, ומצאו את המספר החסר."});
/*ng:breakthrough*/Object.assign(NAMES, {"Breakthrough": "פריצה"}); Object.assign(TEXT, {"Breakthrough": "פריצה", "Two armies of pawns, one goal: get a single pawn to the other side. A fast, sharp strategy game against the computer on a 6\u00d76 board.": "שני צבאות של רגלים, מטרה אחת: להביא רגלי אחד לצד השני. משחק אסטרטגיה מהיר וחד נגד המחשב על לוח 6×6."});
/*ng:clobber*/Object.assign(NAMES, {"Clobber": "קלובר"}); Object.assign(TEXT, {"Clobber": "קלובר", "A full board of stones, and every move is a capture. Clobber an enemy stone next to yours, and try to be the one who makes the last move.": "לוח מלא באבנים, וכל מהלך הוא אכילה. רסקו אבן של היריב שנמצאת ליד שלכם, ונסו להיות אלה שעושים את המהלך האחרון."});
/*ng:hexapawn*/Object.assign(NAMES, {"Hexapawn": "הקסה-פון"}); Object.assign(TEXT, {"Hexapawn": "הקסה-פון", "A tiny 3\u00d73 pawn battle against a computer that learns. Every time you beat it, it remembers the move that lost and never makes it again.": "קרב רגלים זעיר על לוח 3×3 נגד מחשב שלומד. בכל פעם שאתם מנצחים אותו, הוא זוכר את המהלך שהפסיד ולא עושה אותו שוב."});
/*ng:konane*/Object.assign(NAMES, {"Konane": "קונאנה"}); Object.assign(TEXT, {"Konane": "קונאנה", "Hawaiian checkers! The board starts packed with stones, and every move is a jump that removes an enemy stone. Be the last player who can still jump.": "דמקה הוואית! הלוח מתחיל מלא באבנים, וכל מהלך הוא קפיצה שמסירה אבן של היריב. היו השחקנים האחרונים שעדיין יכולים לקפוץ."});
/*ng:amazons*/Object.assign(NAMES, {"Amazons": "אמזונות"}); Object.assign(TEXT, {"Amazons": "אמזונות", "Move a queen, then shoot a burning arrow that blocks a square forever. Fence in territory and trap the enemy queens until they can't move.": "הזיזו מלכה, ואז ירו חץ בוער שחוסם משבצת לתמיד. גדרו שטח ולכדו את מלכות היריב עד שהן לא יכולות לזוז."});
/*ng:linesofaction*/Object.assign(NAMES, {"Lines of Action": "קווי פעולה"}); Object.assign(TEXT, {"Lines of Action": "קווי פעולה", "A clever connection game: each piece moves exactly as far as the number of pieces on its line. Join all your pieces into one group before the computer does.": "משחק חיבור מתוחכם: כל כלי זז בדיוק כמספר הכלים שעל הקו שלו. חברו את כל הכלים שלכם לקבוצה אחת לפני שהמחשב עושה את זה."});
/*ng:tablut*/Object.assign(NAMES, {"Tablut": "טאבלוט"}); Object.assign(TEXT, {"Tablut": "טאבלוט", "The king must escape! Play the Viking-age board game where a small band of defenders tries to get their king to the edge while the attackers close in.": "המלך חייב לברוח! שחקו במשחק הלוח מתקופת הוויקינגים שבו קבוצה קטנה של מגינים מנסה להביא את המלך שלה לקצה בזמן שהתוקפים מתקרבים."});
/*ng:mutorere*/Object.assign(NAMES, {"Mu Torere": "מו טורֶרֶה"}); Object.assign(TEXT, {"Mu Torere": "מו טורֶרֶה", "A traditional M\u0101ori game played on an eight-pointed star. Only one spot is ever empty, so every move is a puzzle. Block the computer so it can't move!": "משחק מאורי מסורתי שמשוחק על כוכב בעל שמונה קצוות. תמיד יש רק נקודה ריקה אחת, אז כל מהלך הוא חידה. חסמו את המחשב כך שלא יוכל לזוז!"});
/*ng:achi*/Object.assign(NAMES, {"Achi": "אצ׳י"}); Object.assign(TEXT, {"Achi": "אצ׳י", "Tic-tac-toe with a twist from Ghana: place four pieces each, then slide them along the lines. Make three in a row to win.": "איקס-עיגול עם טוויסט מגאנה: מניחים ארבעה כלים כל אחד, ואז מחליקים אותם לאורך הקווים. צרו שלושה בשורה כדי לנצח."});
/*ng:quarto*/Object.assign(NAMES, {"Quarto": "קווארטו"}); Object.assign(TEXT, {"Quarto": "קווארטו", "The game where your opponent chooses your piece! Line up four pieces that share a feature (tall, dark, square or hollow), and never hand over a winning piece.": "המשחק שבו היריב בוחר את הכלי שלכם! סדרו ארבעה כלים עם תכונה משותפת (גבוה, כהה, מרובע או חלול), ולעולם אל תמסרו כלי מנצח."});
/*ng:yukon*/Object.assign(NAMES, {"Yukon Solitaire": "סוליטר יוקון"}); Object.assign(TEXT, {"Yukon Solitaire": "סוליטר יוקון", "A cousin of Klondike with no stock pile, where you can move any face-up card along with everything on top of it. More planning, less luck.": "בן דוד של קלונדייק בלי חפיסה, שבו אפשר להזיז כל קלף גלוי יחד עם כל מה שמעליו. יותר תכנון, פחות מזל."});
/*ng:scorpion*/Object.assign(NAMES, {"Scorpion Solitaire": "סוליטר עקרב"}); Object.assign(TEXT, {"Scorpion Solitaire": "סוליטר עקרב", "Build complete suits from king to ace inside the columns. Like Spider, but you can grab any face-up card and drag everything on top of it along.": "בנו צורות שלמות ממלך לאס בתוך העמודות. כמו עכביש, אבל אפשר לתפוס כל קלף גלוי ולגרור איתו את כל מה שמעליו."});
/*ng:fortythieves*/Object.assign(NAMES, {"Forty Thieves": "ארבעים גנבים"}); Object.assign(TEXT, {"Forty Thieves": "ארבעים גנבים", "A famously tough two-deck solitaire. Build down in suit, one card at a time, and get all 104 cards home with only one pass through the stock.": "סוליטר של שתי חפיסות שידוע בקושי שלו. בונים כלפי מטה באותה צורה, קלף אחד בכל פעם, ומעבירים את כל 104 הקלפים הביתה עם מעבר אחד בלבד על החפיסה."});
/*ng:bakersdozen*/Object.assign(NAMES, {"Baker's Dozen": "תריסר האופה"}); Object.assign(TEXT, {"Baker's Dozen": "תריסר האופה", "Thirteen columns, every card face up, kings tucked at the bottom. A calm, skilful patience where almost every deal can be won with careful planning.": "שלוש עשרה עמודות, כל הקלפים גלויים, והמלכים בתחתית. משחק סבלנות רגוע ומיומן שבו כמעט כל חלוקה ניתנת לניצחון בתכנון זהיר."});
/*ng:beleagueredcastle*/Object.assign(NAMES, {"Beleaguered Castle": "המבצר הנצור"}); Object.assign(TEXT, {"Beleaguered Castle": "המבצר הנצור", "The aces wait in the castle in the middle while eight rows of cards lay siege. Build down in any suit and bring every suit home.": "האסים מחכים במבצר שבאמצע בזמן ששמונה שורות קלפים צרות עליו. בנו כלפי מטה בכל צורה והביאו כל צורה הביתה."});
/*ng:accordion*/Object.assign(NAMES, {"Accordion Solitaire": "אקורדיון"}); Object.assign(TEXT, {"Accordion Solitaire": "אקורדיון", "Fold a long row of 52 cards into as few piles as possible. A pile can jump onto its neighbour, or three places to the left, when their top cards share a suit or a rank.": "קפלו שורה ארוכה של 52 קלפים לכמה שפחות ערימות. ערימה יכולה לקפוץ על השכנה שלה, או שלושה מקומות שמאלה, כשלקלפים העליונים יש אותה צורה או אותה דרגה."});
/*ng:montecarlo*/Object.assign(NAMES, {"Monte Carlo Solitaire": "מונטה קרלו"}); Object.assign(TEXT, {"Monte Carlo Solitaire": "מונטה קרלו", "Pair up matching cards that touch, even corner to corner, then close the gaps and deal more. Can you clear the whole deck?": "צרפו קלפים תואמים שנוגעים זה בזה, אפילו פינה בפינה, ואז סגרו את הרווחים וחלקו עוד. תצליחו לנקות את כל החפיסה?"});
/*ng:canfield*/Object.assign(NAMES, {"Canfield": "קנפילד"}); Object.assign(TEXT, {"Canfield": "קנפילד", "A classic patience with a twist: the foundations start at a random rank. Empty the 13-card reserve and build every suit around the clock.": "משחק סבלנות קלאסי עם טוויסט: היסודות מתחילים בדרגה אקראית. רוקנו את השמורה של 13 קלפים ובנו כל צורה מסביב לשעון."});
/*ng:clockpatience*/Object.assign(NAMES, {"Clock Patience": "סבלנות השעון"}); Object.assign(TEXT, {"Clock Patience": "סבלנות השעון", "Thirteen piles laid out like a clock face. Turn each card and slide it under its hour. Will you finish every hour before the fourth king turns up?": "שלוש עשרה ערימות מסודרות כמו פני שעון. הפכו כל קלף והחליקו אותו מתחת לשעה שלו. תספיקו להשלים כל שעה לפני שהמלך הרביעי מופיע?"});
/*ng:tripeaks*/Object.assign(NAMES, {"TriPeaks Solitaire": "שלוש פסגות"}); Object.assign(TEXT, {"TriPeaks Solitaire": "שלוש פסגות", "Clear three mountain peaks of cards by playing any uncovered card that's one higher or one lower than the open card. The longer your streak, the bigger your score.": "נקו שלוש פסגות הרים של קלפים: שחקו כל קלף חשוף שגבוה או נמוך באחד מהקלף הפתוח. ככל שהרצף ארוך יותר, הניקוד גדול יותר."});
/*ng:hearts*/Object.assign(NAMES, {"Hearts": "לבבות"}); Object.assign(TEXT, {"Hearts": "לבבות", "The classic trick-taking card game against three computer players. Pass three cards, follow suit, and avoid every heart and the dreaded queen of spades.": "משחק הלקיחות הקלאסי נגד שלושה שחקני מחשב. מעבירים שלושה קלפים, משחקים באותה צורה, ונמנעים מכל לב וממלכת העלה המפחידה."});
/*ng:knockoutwhist*/Object.assign(NAMES, {"Knock Out Whist": "ויסט הדחה"}); Object.assign(TEXT, {"Knock Out Whist": "ויסט הדחה", "A simple, exciting trick-taking game against three computer players. Win at least one trick every round or you're out! Hands get smaller each round.": "משחק לקיחות פשוט ומרגש נגד שלושה שחקני מחשב. קחו לפחות לקיחה אחת בכל סבב או שאתם בחוץ! הידיים קטנות בכל סבב."});
/*ng:sevens*/Object.assign(NAMES, {"Sevens": "שביעיות"}); Object.assign(TEXT, {"Sevens": "שביעיות", "Build all four suits outward from the sevens. Play a card next to one already on the table or pass, and be the first to empty your hand.": "בנו את כל ארבע הצורות החוצה מהשביעיות. שחקו קלף ליד קלף שכבר על השולחן או ותרו, והיו הראשונים שמרוקנים את היד."});
/*ng:beggar*/Object.assign(NAMES, {"Beggar My Neighbour": "קבצן השכן"}); Object.assign(TEXT, {"Beggar My Neighbour": "קבצן השכן", "A classic card battle of nerves. Turn cards onto the pile; when a jack, queen, king or ace appears, the other player has to pay up. Win every card to win the game.": "קרב קלפים קלאסי של עצבים. הופכים קלפים לערימה; כשמופיע נסיך, מלכה, מלך או אס, השחקן השני צריך לשלם. זכו בכל הקלפים כדי לנצח."});
/*ng:cheat*/Object.assign(NAMES, {"Cheat": "שקרן"}); Object.assign(TEXT, {"Cheat": "שקרן", "The bluffing card game! Play cards face down and say they're the next rank. Tell the truth or bluff, and shout 'Cheat!' when you think someone's lying.": "משחק הבלוף! שחקו קלפים הפוכים ותגידו שהם הדרגה הבאה. אמרו אמת או בלפו, וצעקו 'שקרן!' כשאתם חושבים שמישהו משקר."});
/*ng:shipcaptaincrew*/Object.assign(NAMES, {"Ship, Captain & Crew": "ספינה, קפטן וצוות"}); Object.assign(TEXT, {"Ship, Captain & Crew": "ספינה, קפטן וצוות", "A quick dice game for everyone. Roll five dice up to three times to find a 6 (ship), a 5 (captain) and a 4 (crew); the last two dice are your cargo.": "משחק קוביות מהיר לכולם. גלגלו חמש קוביות עד שלוש פעמים כדי למצוא 6 (ספינה), 5 (קפטן) ו-4 (צוות); שתי הקוביות האחרונות הן המטען."});
/*ng:liarsdice*/Object.assign(NAMES, {"Liar's Dice": "קוביות השקרן"}); Object.assign(TEXT, {"Liar's Dice": "קוביות השקרן", "Everyone hides their dice under a cup. Bid on how many of a number are on the whole table, raise the bid, or call 'Liar!' Lose all your dice and you're out.": "כולם מסתירים את הקוביות מתחת לכוס. הכריזו כמה פעמים מופיע מספר על כל השולחן, העלו את ההכרזה, או קראו 'שקרן!' מי שמאבד את כל הקוביות יוצא."});
/*ng:kingscorner*/Object.assign(NAMES, {"Kings Corner": "פינת המלכים"}); Object.assign(TEXT, {"Kings Corner": "פינת המלכים", "A friendly card game for two. Build down in alternating colours on the piles around the deck, put kings in the corners, and be first to empty your hand.": "משחק קלפים ידידותי לשניים. בנו כלפי מטה בצבעים מתחלפים על הערימות סביב החפיסה, שימו מלכים בפינות, והיו הראשונים שמרוקנים את היד."});
/*ng:speed*/Object.assign(NAMES, {"Speed": "מהירות"}); Object.assign(TEXT, {"Speed": "מהירות", "The card game with no turns! Race the computer to play cards one higher or lower than either centre pile. Be first to get rid of every card.": "משחק הקלפים בלי תורות! התחרו במחשב בהנחת קלפים שגבוהים או נמוכים באחד מאחת מערימות המרכז. היו הראשונים שנפטרים מכל הקלפים."});
/*ng:ginrummy*/Object.assign(NAMES, {"Gin Rummy": "ג׳ין רמי"}); Object.assign(TEXT, {"Gin Rummy": "ג׳ין רמי", "The classic two-player card game. Draw and discard to build sets and runs, then knock when your leftover cards are worth 10 or less, or go Gin with none.": "משחק הקלפים הקלאסי לשניים. שלפו והשליכו כדי לבנות סדרות ורצפים, ואז דפקו כשהקלפים העודפים שווים 10 או פחות, או עשו ג׳ין בלי עודף בכלל."});
/*ng:highjump*/Object.assign(NAMES, {"High Jump": "קפיצה לגובה"}); Object.assign(TEXT, {"High Jump": "קפיצה לגובה", "Sprint, take off in the green zone, and arch your back over the bar at the very top of your jump. Every clear raises the bar by 5 cm. Three misses and you're out.": "רוצו, המריאו באזור הירוק, וקמרו את הגב מעל המוט בדיוק בשיא הקפיצה. כל מעבר מעלה את המוט ב-5 ס״מ. שלוש החטאות ואתם בחוץ."});
/*ng:polevault*/Object.assign(NAMES, {"Pole Vault": "קפיצה במוט"}); Object.assign(TEXT, {"Pole Vault": "קפיצה במוט", "Sprint with the pole, plant it at the box, and push off at the very top to fly over the bar. Every clear raises the bar by 10 cm. How high can you go?": "רוצו עם המוט, נעצו אותו בתיבה, ודחפו בדיוק בשיא כדי לעוף מעל הרף. כל מעבר מעלה את הרף ב-10 ס״מ. לאיזה גובה תגיעו?"});
/*ng:shotput*/Object.assign(NAMES, {"Shot Put": "הדיפת כדור ברזל"}); Object.assign(TEXT, {"Shot Put": "הדיפת כדור ברזל", "Two taps, one big throw. Stop the swinging power meter at the top, then stop the angle meter near 40\u00b0 to launch the heavy shot as far as you can.": "שתי הקשות, הדיפה אחת גדולה. עצרו את מד הכוח בשיא, ואז עצרו את מד הזווית קרוב ל-40° כדי להדוף את הכדור הכבד הכי רחוק שאפשר."});
/*ng:discus*/Object.assign(NAMES, {"Discus": "זריקת דיסקוס"}); Object.assign(TEXT, {"Discus": "זריקת דיסקוס", "Spin, spin, release! Tap in rhythm as the discus swings past the arrow to build speed, then let go at the right moment so it sails into the sector.": "סיבוב, סיבוב, שחרור! הקישו בקצב כשהדיסקוס חולף ליד החץ כדי לצבור מהירות, ואז שחררו ברגע הנכון כדי שיעוף לתוך הגזרה."});
/*ng:hammerthrow*/Object.assign(NAMES, {"Hammer Throw": "זריקת פטיש"}); Object.assign(TEXT, {"Hammer Throw": "זריקת פטיש", "Swing a heavy ball on a steel wire round and round, tapping in rhythm to build speed, then let go so it flies into the sector. Four spins, one huge throw.": "סובבו כדור כבד על חוט פלדה שוב ושוב, הקישו בקצב כדי לצבור מהירות, ואז שחררו כדי שיעוף לתוך הגזרה. ארבעה סיבובים, זריקה ענקית אחת."});
/*ng:swimrace*/Object.assign(NAMES, {"Swim Race": "מרוץ שחייה"}); Object.assign(TEXT, {"Swim Race": "מרוץ שחייה", "Race 100 m freestyle against three rivals. Tap left and right strokes in a steady rhythm, breathe when your air runs low, and nail the turn at the wall.": "שחו 100 מטר חופשי נגד שלושה יריבים. הקישו חתירות שמאל וימין בקצב קבוע, נשמו כשהאוויר נגמר, ובצעו סיבוב מושלם בקיר."});
/*ng:cyclesprint*/Object.assign(NAMES, {"Cycle Sprint": "ספרינט אופניים"}); Object.assign(TEXT, {"Cycle Sprint": "ספרינט אופניים", "A track-cycling duel over three laps. Pedal by tapping left and right, save energy in your rival's slipstream, and launch your sprint at just the right moment.": "דו-קרב רכיבה במסלול על פני שלוש הקפות. דוושו בהקשות שמאל וימין, חסכו אנרגיה בזרם האוויר של היריב, ופתחו בספרינט בדיוק ברגע הנכון."});
/*ng:diving*/Object.assign(NAMES, {"Diving": "קפיצות למים"}); Object.assign(TEXT, {"Diving": "קפיצות למים", "Leap off the 10-metre platform, tuck to spin, and open up at exactly the right moment to slice into the water with no splash. Five dives, three judges.": "קפצו מהמגדל בגובה 10 מטרים, התכדררו כדי להסתובב, והיפתחו בדיוק ברגע הנכון כדי לחדור למים בלי התזה. חמש קפיצות, שלושה שופטים."});
/*ng:longjump*/Object.assign(NAMES, {"Long Jump": "קפיצה לרוחק"}); Object.assign(TEXT, {"Long Jump": "קפיצה לרוחק", "Sprint down the runway by tapping left and right as fast as you can, hold JUMP at the board to set your angle, and fly into the sand pit. Three attempts!": "רוצו במסלול בהקשה מהירה ימינה ושמאלה, החזיקו קפיצה ליד הקרש כדי לקבוע זווית, ועופו לבור החול. שלושה ניסיונות!"});
/*ng:triplejump*/Object.assign(NAMES, {"Triple Jump": "קפיצה משולשת"}); Object.assign(TEXT, {"Triple Jump": "קפיצה משולשת", "Hop, step and jump! Sprint down the runway, take off at the board, and tap JUMP again at just the right moment each time you land to keep your speed.": "ניתור, צעד וקפיצה! רוצו במסלול, המריאו מהקרש, והקישו קפיצה שוב בדיוק ברגע הנכון בכל נחיתה כדי לשמור על המהירות."});
/*ng:make24*/Object.assign(NAMES, {"Make 24": "להגיע ל-24"}); Object.assign(TEXT, {"Make 24": "להגיע ל-24", "Four numbers, four signs, one target. Combine all four numbers with + \u2212 \u00d7 \u00f7 to make exactly 24. Every puzzle has at least one answer!": "ארבעה מספרים, ארבעה סימנים, מטרה אחת. חברו את כל ארבעת המספרים עם + − × ÷ כדי להגיע בדיוק ל-24. לכל חידה יש לפחות פתרון אחד!"});
/*ng:equationbalance*/Object.assign(NAMES, {"Equation Balance": "משוואה מאוזנת"}); Object.assign(TEXT, {"Equation Balance": "משוואה מאוזנת", "Find the value of x that keeps the scales balanced. Starts with x + 5 = 12 and builds up to equations with x on both sides.": "מצאו את הערך של x ששומר על המאזניים מאוזנים. מתחיל ב-x + 5 = 12 ומתקדם למשוואות עם x בשני הצדדים."});
/*ng:areaperimeter*/Object.assign(NAMES, {"Area & Perimeter": "שטח והיקף"}); Object.assign(TEXT, {"Area & Perimeter": "שטח והיקף", "Count the squares inside a shape for its area, and the edges around it for its perimeter. Rectangles first, then L-shapes.": "ספרו את הריבועים בתוך הצורה כדי למצוא את השטח, ואת הצלעות מסביב כדי למצוא את ההיקף. קודם מלבנים, אחר כך צורות L."});
/*ng:fractioncompare*/Object.assign(NAMES, {"Fraction Compare": "השוואת שברים"}); Object.assign(TEXT, {"Fraction Compare": "השוואת שברים", "Which fraction is bigger, 3/5 or 2/3? Compare pairs of fractions using bars that show their size, then pick <, = or >.": "איזה שבר גדול יותר, 3/5 או 2/3? השוו זוגות של שברים בעזרת פסים שמראים את הגודל שלהם, ואז בחרו <, = או >."});
/*ng:decimaldarts*/Object.assign(NAMES, {"Decimal Darts": "חצים עשרוניים"}); Object.assign(TEXT, {"Decimal Darts": "חצים עשרוניים", "A dart lands on a number line. Read exactly where it hit: tenths first, then hundredths between whole numbers.": "חץ נוחת על ציר מספרים. קראו בדיוק איפה הוא פגע: קודם עשיריות, אחר כך מאיות בין מספרים שלמים."});
/*ng:percentpop*/Object.assign(NAMES, {"Percent Pop": "אחוזים מתפוצצים"}); Object.assign(TEXT, {"Percent Pop": "אחוזים מתפוצצים", "What is 25% of 80? Learn the percentages that turn into easy fractions: 50% is a half, 25% a quarter, 10% a tenth, and build up from there.": "כמה זה 25% מ-80? למדו את האחוזים שהופכים לשברים קלים: 50% זה חצי, 25% רבע, 10% עשירית, ומשם ממשיכים."});
/*ng:factortree*/Object.assign(NAMES, {"Factor Tree": "עץ גורמים"}); Object.assign(TEXT, {"Factor Tree": "עץ גורמים", "Break numbers into their prime building blocks. Fill in the missing branch of a factor tree, then pick the full prime factorisation.": "פרקו מספרים לאבני הבניין הראשוניות שלהם. השלימו את הענף החסר בעץ הגורמים, ואז בחרו את הפירוק המלא לגורמים ראשוניים."});
/*ng:placevalue*/Object.assign(NAMES, {"Place Value": "ערך המקום"}); Object.assign(TEXT, {"Place Value": "ערך המקום", "In 4,732 the 7 isn't worth seven: it's worth seven hundred! Find what each highlighted digit is really worth and which place it's in.": "במספר 4,732 ה-7 לא שווה שבע: הוא שווה שבע מאות! מצאו כמה כל ספרה מודגשת שווה באמת ובאיזה מקום היא."});
/*ng:synonymsnap*/Object.assign(NAMES, {"Synonym Snap": "מילים נרדפות"}); Object.assign(TEXT, {"Synonym Snap": "מילים נרדפות", "Big or large? Quick or fast? Pick the English word that means the same as the one shown. Forty pairs of synonyms to learn.": "גדול או ענק? מהיר או זריז? בחרו את המילה באנגלית שפירושה זהה למילה שמוצגת. ארבעים זוגות של מילים נרדפות ללמוד."});
/*ng:opposites*/Object.assign(NAMES, {"Opposites": "הפכים"}); Object.assign(TEXT, {"Opposites": "הפכים", "Hot and cold, up and down, early and late. Pick the English word that means the opposite of the one shown. Forty pairs of antonyms to learn.": "חם וקר, למעלה ולמטה, מוקדם ומאוחר. בחרו את המילה באנגלית שהיא ההפך של המילה שמוצגת. ארבעים זוגות של הפכים ללמוד."});
/*ng:timeline*/Object.assign(NAMES, {"Timeline": "ציר הזמן"}); Object.assign(TEXT, {"Timeline": "ציר הזמן", "Which came first: the printing press or Columbus? The Titanic or the first flight? Put famous moments from 4,500 years of history in order.": "מה קרה קודם: מכונת הדפוס או קולומבוס? הטיטאניק או הטיסה הראשונה? סדרו רגעים מפורסמים מ-4,500 שנות היסטוריה."});
/*ng:israelmap*/Object.assign(NAMES, {"Israel Map": "מפת ישראל"}); Object.assign(TEXT, {"Israel Map": "מפת ישראל", "Find Israeli cities on a map of the coast, the Kinneret, the Dead Sea and the Red Sea. From Kiryat Shmona to Eilat!": "מצאו ערים בישראל על מפה של חוף הים, הכנרת, ים המלח וים סוף. מקריית שמונה ועד אילת!"});
/*ng:landmarks*/Object.assign(NAMES, {"Landmarks": "אתרים מפורסמים"}); Object.assign(TEXT, {"Landmarks": "אתרים מפורסמים", "The Eiffel Tower, Machu Picchu, Petra, the Taj Mahal\u2026 Which country is each world-famous landmark in? Thirty landmarks from six continents.": "מגדל אייפל, מאצ׳ו פיצ׳ו, פטרה, הטאג׳ מהאל… באיזו מדינה נמצא כל אתר מפורסם? שלושים אתרים משש יבשות."});
/*ng:currencies*/Object.assign(NAMES, {"Currencies": "מטבעות העולם"}); Object.assign(TEXT, {"Currencies": "מטבעות העולם", "Shekels, yen, rupees and rand: which money is used in which country? Learn the currencies of 26 countries around the world.": "שקלים, ין, רופי וראנד: באיזה כסף משתמשים בכל מדינה? למדו את המטבעות של 26 מדינות ברחבי העולם."});
/*ng:languages*/Object.assign(NAMES, {"Languages": "שפות העולם"}); Object.assign(TEXT, {"Languages": "שפות העולם", "Which language do people mainly speak in Brazil? In Iran? In Ethiopia? Match 28 countries to their main language.": "באיזו שפה מדברים בעיקר בברזיל? באיראן? באתיופיה? התאימו 28 מדינות לשפה העיקרית שלהן."});
/*ng:rivers*/Object.assign(NAMES, {"Rivers": "נהרות העולם"}); Object.assign(TEXT, {"Rivers": "נהרות העולם", "The Seine, the Thames, the Nile, the Danube\u2026 Which river flows through each famous city? Twenty cities and their rivers.": "הסן, התמזה, הנילוס, הדנובה… איזה נהר זורם דרך כל עיר מפורסמת? עשרים ערים והנהרות שלהן."});
/*ng:inventions*/Object.assign(NAMES, {"Inventions": "המצאות גדולות"}); Object.assign(TEXT, {"Inventions": "המצאות גדולות", "Who invented the telephone? Who discovered penicillin? Who created the World Wide Web? Match twenty inventions and discoveries to the people behind them.": "מי המציא את הטלפון? מי גילה את הפניצילין? מי יצר את הרשת העולמית? התאימו עשרים המצאות ותגליות לאנשים שמאחוריהן."});
/*ng:mountains*/Object.assign(NAMES, {"Mountains": "הרים גבוהים"}); Object.assign(TEXT, {"Mountains": "הרים גבוהים", "Everest, Kilimanjaro, the Andes, Vesuvius and Mount Meron: test what you know about the world's highest peaks, great ranges and famous volcanoes.": "האוורסט, הקילימנג׳רו, האנדים, הוזוב והר מירון: בדקו מה אתם יודעים על הפסגות הגבוהות בעולם, רכסי ההרים הגדולים והרי הגעש המפורסמים."});
/*ng:animalfacts*/Object.assign(NAMES, {"Animal Facts": "עובדות על חיות"}); Object.assign(TEXT, {"Animal Facts": "עובדות על חיות", "Which mammal lays eggs? How many hearts does an octopus have? What colour is a polar bear's skin? Twenty amazing animal facts to test yourself on.": "איזה יונק מטיל ביצים? כמה לבבות יש לתמנון? באיזה צבע העור של דוב קוטב? עשרים עובדות מדהימות על חיות לבדוק את עצמכם."});
/*ng:spacefacts*/Object.assign(NAMES, {"Space Facts": "עובדות על החלל"}); Object.assign(TEXT, {"Space Facts": "עובדות על החלל", "Which is the hottest planet? Who was the first person in space? Where is the biggest volcano in the solar system? Twenty out-of-this-world facts.": "מהו כוכב הלכת החם ביותר? מי היה האדם הראשון בחלל? איפה נמצא הר הגעש הגדול במערכת השמש? עשרים עובדות מחוץ לעולם הזה."});
/*ng:slitherlink*/Object.assign(NAMES, {"Slitherlink": "סליתרלינק"}); Object.assign(TEXT, {"Slitherlink": "סליתרלינק", "Draw a single closed loop along the grid lines. Each number tells you how many of the four edges around it belong to the loop.": "ציירו לולאה סגורה אחת לאורך קווי הרשת. כל מספר אומר כמה מארבע הצלעות סביבו שייכות ללולאה."});
/*ng:sumerase*/Object.assign(NAMES, {"Sum Erase": "מחיקת סכומים"}); Object.assign(TEXT, {"Sum Erase": "מחיקת סכומים", "Cross out numbers so that every row and every column adds up to the target shown at its end.": "מחקו מספרים כך שכל שורה וכל עמודה יסתכמו ליעד שמופיע בסופה."});
/*ng:kurodoko*/Object.assign(NAMES, {"Kurodoko": "קורודוקו"}); Object.assign(TEXT, {"Kurodoko": "קורודוקו", "Shade squares so that every number sees exactly that many white squares in a straight line. Shaded squares can't touch, and white must stay connected.": "הצלילו משבצות כך שכל מספר רואה בדיוק כמה משבצות לבנות בקו ישר. משבצות מוצללות לא נוגעות, והלבן חייב להישאר מחובר."});
/*ng:killersudoku*/Object.assign(NAMES, {"Killer Sudoku": "סודוקו קילר"}); Object.assign(TEXT, {"Killer Sudoku": "סודוקו קילר", "Sudoku with cages: the digits in each dashed cage add up to its small number, with no repeats. Three grids, from 4\u00d74 up to a full 9\u00d79.": "סודוקו עם כלובים: הספרות בכל כלוב מקווקו מסתכמות למספר הקטן שלו, בלי חזרות. שלושה לוחות, מ-4×4 ועד 9×9 מלא."});
/*ng:lits*/Object.assign(NAMES, {"LITS": "LITS"}); Object.assign(TEXT, {"LITS": "LITS", "Shade a four-square shape in every region so all the shaded squares connect, with no 2\u00d72 blocks and no matching shapes touching across a border.": "הצלילו צורה של ארבע משבצות בכל אזור כך שכל המשבצות המוצללות מתחברות, בלי ריבועי 2×2 ובלי צורות זהות שנוגעות מעבר לגבול."});
/*ng:dominosa*/Object.assign(NAMES, {"Dominosa": "דומינוסה"}); Object.assign(TEXT, {"Dominosa": "דומינוסה", "A full set of dominoes is hidden in the grid of numbers. Find where each domino lies: every pair of numbers is used exactly once.": "סט מלא של אבני דומינו מוסתר בלוח המספרים. מצאו איפה כל אבן שוכבת: כל זוג מספרים משמש בדיוק פעם אחת."});
/*ng:yinyang*/Object.assign(NAMES, {"Yin-Yang": "יין-יאנג"}); Object.assign(TEXT, {"Yin-Yang": "יין-יאנג", "Fill every circle black or white so that each colour forms one connected group, with no 2\u00d72 block of a single colour.": "מלאו כל עיגול בשחור או בלבן כך שכל צבע יוצר קבוצה מחוברת אחת, בלי ריבוע 2×2 בצבע אחד."});
/*ng:magnets*/Object.assign(NAMES, {"Magnets": "מגנטים"}); Object.assign(TEXT, {"Magnets": "מגנטים", "Some dominoes are magnets with a + end and a \u2212 end; the rest are blank. Like poles can't sit side by side, and the numbers count the + and \u2212 in every row and column.": "חלק מאבני הדומינו הם מגנטים עם קצה + וקצה −; השאר ריקות. קטבים זהים לא יכולים לשבת זה ליד זה, והמספרים סופרים את ה-+ וה-− בכל שורה ועמודה."});
/*ng:tapa*/Object.assign(NAMES, {"Tapa": "טאפה"}); Object.assign(TEXT, {"Tapa": "טאפה", "Shade squares to build one connected wall with no 2\u00d72 blocks. Each clue lists the lengths of the shaded runs in the eight squares around it.": "הצלילו משבצות כדי לבנות חומה אחת מחוברת בלי ריבועי 2×2. כל רמז מפרט את אורכי הרצפים המוצללים בשמונה המשבצות שסביבו."});
/*ng:masyu*/Object.assign(NAMES, {"Masyu": "מסיו"}); Object.assign(TEXT, {"Masyu": "מסיו", "Draw one loop through the squares that passes every pearl: turn on the black pearls, go straight through the white ones.": "ציירו לולאה אחת דרך המשבצות שעוברת בכל הפנינים: פונים בפנינים השחורות, ממשיכים ישר בלבנות."});
/*ng:retroracer*/Object.assign(NAMES, {"Retro Racer": "מרוץ רטרו"}); Object.assign(TEXT, {"Retro Racer": "מרוץ רטרו", "An old-school 3D road racer. Weave through sunset curves and hills, overtake traffic, and reach each checkpoint before the clock hits zero.": "מרוץ כביש תלת-ממדי בסגנון ישן. התפתלו בין עיקולים וגבעות בשקיעה, עקפו מכוניות, והגיעו לכל נקודת ביקורת לפני שהשעון מגיע לאפס."});
/*ng:slotcars*/Object.assign(NAMES, {"Slot Cars": "מכוניות מסילה"}); Object.assign(TEXT, {"Slot Cars": "מכוניות מסילה", "Hold to speed up, let go to slow down. Take the bends too fast and your car flies off the track! Beat the computer over five laps.": "החזיקו כדי להאיץ, שחררו כדי להאט. עברו עיקול מהר מדי והמכונית עפה מהמסלול! נצחו את המחשב בחמש הקפות."});
/*ng:vectorrace*/Object.assign(NAMES, {"Vector Race": "מרוץ וקטורים"}); Object.assign(TEXT, {"Vector Race": "מרוץ וקטורים", "The classic pencil-and-paper race on squared paper. Keep your speed from last turn and change it by just one square. Brake too late and you crash!": "מרוץ הנייר והעיפרון הקלאסי על דף משבצות. שומרים על המהירות מהתור הקודם ומשנים אותה במשבצת אחת בלבד. בולמים מאוחר מדי ומתרסקים!"});
/*ng:pitstop*/Object.assign(NAMES, {"Pit Stop": "עצירת פיט"}); Object.assign(TEXT, {"Pit Stop": "עצירת פיט", "Be the whole pit crew: change four tyres, fill the tank to the green line and send the car back out. Five stops, timed to the hundredth of a second.": "היו כל צוות הפיט: החליפו ארבעה צמיגים, מלאו את המיכל עד הקו הירוק ושלחו את המכונית חזרה למסלול. חמש עצירות, מדודות למאית שנייה."});
/*ng:traindriver*/Object.assign(NAMES, {"Train Driver": "נהג רכבת"}); Object.assign(TEXT, {"Train Driver": "נהג רכבת", "Power and brake a passenger train between five stations. Stop with the front exactly on the red STOP mark, keep to the speed limits, and arrive on time.": "האיצו ובלמו רכבת נוסעים בין חמש תחנות. עצרו כשהחזית בדיוק על סימן העצירה האדום, שמרו על הגבלות המהירות, והגיעו בזמן."});
/*ng:rallydrift*/Object.assign(NAMES, {"Rally Drift": "החלקת ראלי"}); Object.assign(TEXT, {"Rally Drift": "החלקת ראלי", "Throw a rally car sideways round a dirt track. Long, fast drifts score big points, and a quick three-lap time adds a bonus.": "זרקו מכונית ראלי הצידה סביב מסלול עפר. החלקות ארוכות ומהירות שוות הרבה נקודות, וזמן מהיר לשלוש הקפות מוסיף בונוס."});
/*ng:speedboat*/Object.assign(NAMES, {"Speed Boat": "סירת מרוץ"}); Object.assign(TEXT, {"Speed Boat": "סירת מרוץ", "Race a speed boat down a winding river and steer between every pair of red and green buoys. Missed gates and rocks cost you time.": "הובילו סירת מרוץ במורד נהר מתפתל ונווטו בין כל זוג מצופים אדום וירוק. שערים שפוספסו וסלעים עולים לכם זמן."});
/*ng:tractorpull*/Object.assign(NAMES, {"Tractor Pull": "משיכת טרקטור"}); Object.assign(TEXT, {"Tractor Pull": "משיכת טרקטור", "Drag a heavy sled as far as you can. The further it goes, the harder it pulls back, so keep the revs in the green, shift at the right moments and don't blow the engine.": "גררו מזחלת כבדה כמה שיותר רחוק. ככל שהיא מתקדמת היא מושכת אחורה חזק יותר, אז שמרו על הסיבובים בירוק, החליפו הילוך ברגעים הנכונים ואל תפוצצו את המנוע."});
/*ng:deliveryrush*/Object.assign(NAMES, {"Delivery Rush": "משלוח מהיר"}); Object.assign(TEXT, {"Delivery Rush": "משלוח מהיר", "Ride a scooter through the city, pick up food orders and deliver each to the matching house before it goes cold. Watch out for traffic!": "רכבו על קטנוע ברחבי העיר, אספו הזמנות אוכל ומסרו כל אחת לבית המתאים לפני שהיא מתקררת. היזהרו מהתנועה!"});
/*ng:bobsled*/Object.assign(NAMES, {"Bobsled": "מזחלת בוב"}); Object.assign(TEXT, {"Bobsled": "מזחלת בוב", "Sprint to push the sled, jump in at the red line, then race down an icy chute. Lean into every bend to keep off the walls.": "רוצו לדחוף את המזחלת, קפצו פנימה בקו האדום, ואז דהרו במורד תעלת קרח. הישענו לתוך כל עיקול כדי להתרחק מהקירות."});
/*ng:airrace*/Object.assign(NAMES, {"Air Race": "מרוץ אוויר"}); Object.assign(TEXT, {"Air Race": "מרוץ אוויר", "Fly a stunt plane through a course of 25 golden rings in the sky. Each ring gives a burst of speed; every one you miss adds two seconds.": "הטיסו מטוס פעלולים דרך מסלול של 25 טבעות זהב בשמיים. כל טבעת נותנת דחיפת מהירות; כל אחת שמפספסים מוסיפה שתי שניות."});
/*ng:pitchear*/Object.assign(NAMES, {"Pitch Ear": "אוזן מוזיקלית"}); Object.assign(TEXT, {"Pitch Ear": "אוזן מוזיקלית", "Two notes play one after the other. Is the second one higher, lower or the same? The gaps get smaller as you go. Turn your sound on!": "שני צלילים מתנגנים בזה אחר זה. האם השני גבוה יותר, נמוך יותר או זהה? המרווחים קטנים ככל שמתקדמים. הפעילו את הצליל!"});
/*ng:chordquiz*/Object.assign(NAMES, {"Chord Quiz": "חידון אקורדים"}); Object.assign(TEXT, {"Chord Quiz": "חידון אקורדים", "Hear a chord: is it major (bright and happy) or minor (darker and sad)? Later, tense diminished chords join in. Turn your sound on!": "שמעו אקורד: האם הוא מז׳ור (בהיר ושמח) או מינור (כהה ועצוב)? בהמשך מצטרפים גם אקורדים מוקטנים ומתוחים. הפעילו את הצליל!"});
/*ng:instruments*/Object.assign(NAMES, {"Instruments": "כלי נגינה"}); Object.assign(TEXT, {"Instruments": "כלי נגינה", "Strings, brass, woodwind or percussion? Test what you know about musical instruments, from the violin and tuba to the shofar.": "מיתרים, נשיפה ממתכת, נשיפה מעץ או הקשה? בדקו מה אתם יודעים על כלי נגינה, מהכינור והטובה ועד השופר."});
/*ng:musicterms*/Object.assign(NAMES, {"Music Terms": "מונחי מוזיקה"}); Object.assign(TEXT, {"Music Terms": "מונחי מוזיקה", "Forte, piano, allegro, crescendo\u2026 What do the Italian words written in sheet music mean? Learn twenty of them.": "פורטה, פיאנו, אלגרו, קרשנדו… מה פירוש המילים האיטלקיות שכתובות בתווים? למדו עשרים מהן."});
/*ng:tempotap*/Object.assign(NAMES, {"Tempo Tap": "הקשת קצב"}); Object.assign(TEXT, {"Tempo Tap": "הקשת קצב", "Tap along with a beat, then keep going at exactly the same speed when the clicks stop. How steady is your inner clock?": "הקישו יחד עם הקצב, ואז המשיכו בדיוק באותה מהירות כשהקליקים נעצרים. כמה יציב השעון הפנימי שלכם?"});
/*ng:rhythmcopy*/Object.assign(NAMES, {"Rhythm Copy": "העתקת קצב"}); Object.assign(TEXT, {"Rhythm Copy": "העתקת קצב", "Listen to a short rhythm, then tap it back in time. Each round adds more notes and a faster tempo.": "הקשיבו לקצב קצר, ואז הקישו אותו בחזרה בזמן. כל סבב מוסיף עוד צלילים וקצב מהיר יותר."});
/*ng:tonematrix*/Object.assign(NAMES, {"Tone Matrix": "מטריצת צלילים"}); Object.assign(TEXT, {"Tone Matrix": "מטריצת צלילים", "A musical grid toy: switch on squares and a playhead loops across them, playing your melody. Every note fits, so it always sounds nice.": "צעצוע רשת מוזיקלי: הדליקו משבצות וסמן מתנגן עובר עליהן בלולאה ומנגן את המנגינה שלכם. כל צליל מתאים, אז זה תמיד נשמע יפה."});
/*ng:pitchslide*/Object.assign(NAMES, {"Pitch Slide": "החלקת צלילים"}); Object.assign(TEXT, {"Pitch Slide": "החלקת צלילים", "Play a theremin-style instrument by sliding your finger up and down. Follow the notes of three well-known melodies as they scroll past.": "נגנו בכלי בסגנון תרמין על ידי החלקת האצבע למעלה ולמטה. עקבו אחרי הצלילים של שלוש מנגינות מוכרות כשהן חולפות."});
/*ng:bottletuner*/Object.assign(NAMES, {"Bottle Tuner": "כיוון בקבוקים"}); Object.assign(TEXT, {"Bottle Tuner": "כיוון בקבוקים", "Add or pour out water to tune each bottle to the target note, then tap it to check. Six bottles, three tries each, and only your ears to guide you.": "הוסיפו או שפכו מים כדי לכוון כל בקבוק לצליל המטרה, ואז הקישו כדי לבדוק. שישה בקבוקים, שלושה ניסיונות לכל אחד, ורק האוזניים שלכם מנחות."});
/*ng:notevalues*/Object.assign(NAMES, {"Note Values": "ערכי תווים"}); Object.assign(TEXT, {"Note Values": "ערכי תווים", "Whole notes, half notes, quarters and eighths: how long does each one last? Test yourself on note lengths, dots, rests and time signatures.": "תו שלם, חצי, רבע ושמינית: כמה זמן כל אחד נמשך? בדקו את עצמכם על אורכי תווים, נקודות, הפסקות ומשקלים."});
/*ng:humanbody*/Object.assign(NAMES, {"Human Body": "גוף האדם"}); Object.assign(TEXT, {"Human Body": "גוף האדם", "How many bones do you have? Which organ cleans your blood? Where is the smallest bone? Twenty questions about the amazing human body.": "כמה עצמות יש לכם? איזה איבר מנקה את הדם? איפה העצם הקטנה ביותר? עשרים שאלות על גוף האדם המדהים."});
/*ng:cellparts*/Object.assign(NAMES, {"Cell Parts": "חלקי התא"}); Object.assign(TEXT, {"Cell Parts": "חלקי התא", "Nucleus, mitochondria, chloroplasts and cell walls: what does each part of a living cell do? Plant and animal cells compared.": "גרעין, מיטוכונדריה, כלורופלסטים ודופן התא: מה עושה כל חלק בתא חי? השוואה בין תאי צמח ובעלי חיים."});
/*ng:peagenetics*/Object.assign(NAMES, {"Pea Genetics": "גנטיקה של אפונה"}); Object.assign(TEXT, {"Pea Genetics": "גנטיקה של אפונה", "Discover how traits pass from parents to children, just like Gregor Mendel did with pea plants: dominant and recessive genes, and Punnett squares.": "גלו איך תכונות עוברות מהורים לצאצאים, בדיוק כמו שגרגור מנדל עשה עם צמחי אפונה: גנים שולטים ורצסיביים, וריבועי פאנט."});
/*ng:balanceeq*/Object.assign(NAMES, {"Balance It!": "איזון משוואות"}); Object.assign(TEXT, {"Balance It!": "איזון משוואות", "Choose the numbers that balance each chemical equation, so every kind of atom appears the same number of times on both sides of the arrow.": "בחרו את המספרים שמאזנים כל משוואה כימית, כך שכל סוג אטום מופיע אותו מספר פעמים בשני צידי החץ."});
/*ng:sinkfloat*/Object.assign(NAMES, {"Sink or Float": "שוקע או צף"}); Object.assign(TEXT, {"Sink or Float": "שוקע או צף", "Use mass and volume to work out an object's density, then predict whether it floats or sinks in water, oil, honey or the salty Dead Sea.": "השתמשו במסה ובנפח כדי לחשב את הצפיפות של חפץ, ואז נחשו אם הוא צף או שוקע במים, שמן, דבש או בים המלח."});
/*ng:pendulum*/Object.assign(NAMES, {"Pendulum Lab": "מעבדת מטוטלת"}); Object.assign(TEXT, {"Pendulum Lab": "מעבדת מטוטלת", "Change the length of your pendulum until it ticks in time with the hidden mystery pendulum, on Earth, the Moon, Mars and Jupiter.": "שנו את אורך המטוטלת שלכם עד שהיא מתקתקת בזמן עם מטוטלת המסתורין הנסתרת, על כדור הארץ, הירח, מאדים וצדק."});
/*ng:wavematch*/Object.assign(NAMES, {"Wave Match": "התאמת גלים"}); Object.assign(TEXT, {"Wave Match": "התאמת גלים", "Tune the frequency, amplitude and phase of your wave until it lies exactly on top of the target wave on the oscilloscope screen.": "כוונו את התדירות, המשרעת והמופע של הגל שלכם עד שהוא מונח בדיוק על גל המטרה במסך האוסצילוסקופ."});
/*ng:gaslab*/Object.assign(NAMES, {"Gas Lab": "מעבדת גזים"}); Object.assign(TEXT, {"Gas Lab": "מעבדת גזים", "Heat the gas, squeeze it with the piston, or pump in more particles. Hit each target pressure and discover the gas laws for yourself.": "חממו את הגז, דחסו אותו עם הבוכנה, או שאבו עוד חלקיקים. הגיעו לכל לחץ יעד וגלו בעצמכם את חוקי הגזים."});
/*ng:chargehockey*/Object.assign(NAMES, {"Charge Hockey": "הוקי מטענים"}); Object.assign(TEXT, {"Charge Hockey": "הוקי מטענים", "Place positive and negative charges so their pushes and pulls steer a charged puck around the walls and into the goal.": "הניחו מטענים חיוביים ושליליים כך שהדחיפות והמשיכות שלהם ינווטו דסקית טעונה סביב הקירות אל השער."});
/*ng:rippletank*/Object.assign(NAMES, {"Ripple Tank": "מיכל גלים"}); Object.assign(TEXT, {"Ripple Tank": "מיכל גלים", "Drop stones in water and watch waves spread, bounce and interfere. Try two sources, a single slit, the famous double slit, or draw your own walls.": "זרקו אבנים למים וצפו בגלים מתפשטים, מוחזרים ומתאבכים. נסו שני מקורות, סדק יחיד, את הסדק הכפול המפורסם, או ציירו קירות משלכם."});
/*ng:timescircle*/Object.assign(NAMES, {"Times Circle": "מעגל הכפל"}); Object.assign(TEXT, {"Times Circle": "מעגל הכפל", "Put dots round a circle and join each one to the dot found by multiplying its number. Simple times tables turn into hearts, stars and flowers.": "שימו נקודות סביב מעגל וחברו כל אחת לנקודה שמתקבלת מהכפלת המספר שלה. לוח הכפל הפשוט הופך ללבבות, כוכבים ופרחים."});
/*ng:flowfield*/Object.assign(NAMES, {"Flow Field": "שדה זרימה"}); Object.assign(TEXT, {"Flow Field": "שדה זרימה", "Release thousands of particles that drift along invisible currents. Their trails build up into flowing, silky art. Every field is different.": "שחררו אלפי חלקיקים שנסחפים לאורך זרמים בלתי נראים. השובלים שלהם נבנים ליצירה זורמת ומשיית. כל שדה שונה."});
/*ng:fractaltree*/Object.assign(NAMES, {"Fractal Tree": "עץ פרקטלי"}); Object.assign(TEXT, {"Fractal Tree": "עץ פרקטלי", "Grow a tree from one simple rule: every branch splits into smaller branches. Drag to reshape it, change the season and let it sway in the wind.": "גדלו עץ מחוק פשוט אחד: כל ענף מתפצל לענפים קטנים יותר. גררו כדי לעצב אותו, החליפו עונה ותנו לו להתנועע ברוח."});
/*ng:tilemaker*/Object.assign(NAMES, {"Tile Maker": "יוצר האריחים"}); Object.assign(TEXT, {"Tile Maker": "יוצר האריחים", "Draw a little tile and watch it repeat into a pattern. Switch between repeating, mirroring, turning and brick layouts, just like real tiles and wallpaper.": "ציירו אריח קטן וצפו בו חוזר לדפוס. עברו בין חזרה, מראה, סיבוב וסידור לבנים, בדיוק כמו אריחים וטפטים אמיתיים."});
/*ng:stainedglass*/Object.assign(NAMES, {"Stained Glass": "ויטראז׳ צבעוני"}); Object.assign(TEXT, {"Stained Glass": "ויטראז׳ צבעוני", "Tap to place pieces of coloured glass. Each piece grows until it meets its neighbours, making a glowing stained-glass window.": "הקישו כדי להניח חתיכות זכוכית צבעונית. כל חתיכה גדלה עד שהיא פוגשת את השכנות שלה, ויוצרת חלון ויטראז׳ זוהר."});
/*ng:marbling*/Object.assign(NAMES, {"Marbling": "שישוש"}); Object.assign(TEXT, {"Marbling": "שישוש", "Drop ink onto water and drag a comb through it to make swirling marbled patterns, just like the traditional art of paper marbling.": "הטיפו דיו על מים וגררו דרכו מסרק כדי ליצור דפוסי שיש מסתלסלים, בדיוק כמו האמנות המסורתית של שישוש נייר."});
/*ng:harmonograph*/Object.assign(NAMES, {"Harmonograph": "הרמונוגרף"}); Object.assign(TEXT, {"Harmonograph": "הרמונוגרף", "A drawing machine powered by swinging pendulums. Every setting draws a different looping, fading curve, from gentle spirals to delicate knots.": "מכונת ציור שמונעת במטוטלות מתנדנדות. כל הגדרה מציירת עקומה אחרת שמסתלסלת ודועכת, מספירלות עדינות ועד קשרים עדינים."});
/*ng:sandart*/Object.assign(NAMES, {"Sand Art": "אמנות חול"}); Object.assign(TEXT, {"Sand Art": "אמנות חול", "Pour layers of coloured sand into a jar. Move as you pour to build up hills, valleys and stripes, like a seaside sand-art souvenir.": "שפכו שכבות של חול צבעוני לצנצנת. זוזו בזמן השפיכה כדי לבנות גבעות, עמקים ופסים, כמו מזכרת אמנות חול מחוף הים."});
/*ng:tinytown*/Object.assign(NAMES, {"Tiny Town": "עיירה קטנה"}); Object.assign(TEXT, {"Tiny Town": "עיירה קטנה", "Build a little isometric town tile by tile: houses, shops, towers, trees, roads, water and gardens. Switch to night and watch the windows light up.": "בנו עיירה איזומטרית קטנה אריח אחר אריח: בתים, חנויות, מגדלים, עצים, כבישים, מים וגינות. עברו ללילה וצפו בחלונות נדלקים."});
/*ng:lavalamp*/Object.assign(NAMES, {"Lava Lamp": "מנורת לבה"}); Object.assign(TEXT, {"Lava Lamp": "מנורת לבה", "Warm wax blobs rise, cool and sink, merging and splitting as they go. Change the colours, add blobs, turn up the heat and relax.": "כתמי שעווה חמים עולים, מתקררים ושוקעים, מתמזגים ומתפצלים בדרך. החליפו צבעים, הוסיפו כתמים, הגבירו את החום ותירגעו."});
/*ng:homophones*/Object.assign(NAMES, {"Homophones": "הומופונים"}); Object.assign(TEXT, {"Homophones": "הומופונים", "There, their or they're? To, too or two? Choose the right word to complete each sentence. Words that sound the same can be tricky!": "There, their או they're? To, too או two? בחרו את המילה הנכונה להשלמת כל משפט. מילים שנשמעות אותו דבר יכולות להיות מבלבלות!"});
/*ng:plurals*/Object.assign(NAMES, {"Plurals": "רבים באנגלית"}); Object.assign(TEXT, {"Plurals": "רבים באנגלית", "One mouse, two\u2026 mice! Choose the correct plural for each word, from easy ones like boxes to tricky ones like geese, oxen and cacti.": "עכבר אחד, שניים… mice! בחרו את צורת הרבים הנכונה לכל מילה, מקלות כמו boxes ועד מסובכות כמו geese, oxen ו-cacti."});
/*ng:spellcheck*/Object.assign(NAMES, {"Spell Check": "בדיקת איות"}); Object.assign(TEXT, {"Spell Check": "בדיקת איות", "Which spelling is right? Pick the correct spelling of forty of the most commonly misspelled English words, from 'because' to 'rhythm'.": "איזה איות נכון? בחרו את האיות הנכון של ארבעים מהמילים באנגלית שהכי הרבה טועים בהן, מ-'because' ועד 'rhythm'."});
/*ng:idioms*/Object.assign(NAMES, {"Idioms": "ניבים באנגלית"}); Object.assign(TEXT, {"Idioms": "ניבים באנגלית", "'Break the ice', 'piece of cake', 'raining cats and dogs'\u2026 What do these funny English sayings really mean?": "'Break the ice', 'piece of cake', 'raining cats and dogs'… מה באמת אומרים הביטויים המצחיקים האלה באנגלית?"});
/*ng:partsofspeech*/Object.assign(NAMES, {"Parts of Speech": "חלקי דיבר"}); Object.assign(TEXT, {"Parts of Speech": "חלקי דיבר", "Is the highlighted word a noun, a verb, an adjective or an adverb? Learn the building blocks of English sentences.": "האם המילה המודגשת היא שם עצם, פועל, שם תואר או תואר הפועל? למדו את אבני הבניין של משפטים באנגלית."});
/*ng:wordtranslate*/Object.assign(NAMES, {"Word Translate": "תרגום מילים"}); Object.assign(TEXT, {"Word Translate": "תרגום מילים", "Practise everyday words between English and Hebrew. English speakers translate into Hebrew; Hebrew speakers translate into English.": "תרגלו מילים יומיומיות בין אנגלית לעברית. דוברי אנגלית מתרגמים לעברית; דוברי עברית מתרגמים לאנגלית."});
/*ng:prefixes*/Object.assign(NAMES, {"Prefixes & Suffixes": "תחיליות וסופיות"}); Object.assign(TEXT, {"Prefixes & Suffixes": "תחיליות וסופיות", "un-, re-, dis-, pre-, -ful, -less, -ness\u2026 Build new English words from word parts and work out what they mean.": "un-, re-, dis-, pre-, -ful, -less, -ness… בנו מילים חדשות באנגלית מחלקי מילים וגלו מה הן אומרות."});
/*ng:cryptogram*/Object.assign(NAMES, {"Cryptogram": "קריפטוגרמה"}); Object.assign(TEXT, {"Cryptogram": "קריפטוגרמה", "Every letter of a well-known saying has been swapped for a different letter. Crack the code to reveal the message. Five sayings per game.": "כל אות של פתגם מוכר הוחלפה באות אחרת. פצחו את הצופן כדי לגלות את המסר. חמישה פתגמים בכל משחק."});
/*ng:picturecrossword*/Object.assign(NAMES, {"Picture Crossword": "תשבץ תמונות"}); Object.assign(TEXT, {"Picture Crossword": "תשבץ תמונות", "Little crosswords where every clue is a picture. Spell the name of each picture across or down. New puzzles every game.": "תשבצים קטנים שבהם כל רמז הוא תמונה. איית את השם של כל תמונה לרוחב או לאורך. תשבצים חדשים בכל משחק."});
/*ng:anagramrush*/Object.assign(NAMES, {"Anagram Rush": "מרוץ אנגרמות"}); Object.assign(TEXT, {"Anagram Rush": "מרוץ אנגרמות", "Make as many English words as you can from six letters before the clock runs out. Can you find the word that uses all six?": "צרו כמה שיותר מילים באנגלית משש אותיות לפני שהשעון נגמר. תמצאו את המילה שמשתמשת בכל השש?"});
/*ng:isolation*/Object.assign(NAMES, {"Isolation": "בידוד"}); Object.assign(TEXT, {"Isolation": "בידוד", "Move your piece one step in any direction, then knock out a square anywhere. Trap the computer's piece so it can't move!": "הזיזו את הכלי שלכם צעד אחד לכל כיוון, ואז הוציאו משבצת בכל מקום. לכדו את הכלי של המחשב כך שלא יוכל לזוז!"});
/*ng:sim*/Object.assign(NAMES, {"Sim": "סים"}); Object.assign(TEXT, {"Sim": "סים", "Six dots, fifteen lines. Take turns colouring a line in your colour. The first player to complete a triangle in their own colour loses!": "שש נקודות, חמישה עשר קווים. תורות צובעים קו בצבע שלכם. השחקן הראשון שמשלים משולש בצבע שלו מפסיד!"});
/*ng:chomp*/Object.assign(NAMES, {"Chomp": "נגיסה"}); Object.assign(TEXT, {"Chomp": "נגיסה", "Take turns biting a chocolate bar. Each bite eats a square and everything above and to the right. Whoever has to eat the poisoned corner loses!": "תורות נוגסים בחפיסת שוקולד. כל נגיסה אוכלת משבצת וכל מה שמעליה ומימינה. מי שנאלץ לאכול את הפינה המורעלת מפסיד!"});
/*ng:neutreeko*/Object.assign(NAMES, {"Neutreeko": "נויטריקו"}); Object.assign(TEXT, {"Neutreeko": "נויטריקו", "Three pieces each on a small board. Every piece slides as far as it can in any direction. Get your three in a row to win.": "שלושה כלים לכל צד על לוח קטן. כל כלי מחליק הכי רחוק שהוא יכול לכל כיוון. הציבו שלושה בשורה כדי לנצח."});
/*ng:domineering*/Object.assign(NAMES, {"Domineering": "דומינרינג"}); Object.assign(TEXT, {"Domineering": "דומינרינג", "You place dominoes standing up, the computer lays them down sideways. Squeeze each other out: whoever can't fit a domino loses.": "אתם מניחים אבני דומינו עומדות, המחשב משכיב אותן לרוחב. דחקו זה את זה: מי שלא מצליח להכניס אבן מפסיד."});
/*ng:jungle*/Object.assign(NAMES, {"Jungle": "ג׳ונגל"}); Object.assign(TEXT, {"Jungle": "ג׳ונגל", "An old Chinese animal chess game. Bigger animals capture smaller ones, but the little rat can beat the elephant. Lions and tigers leap over rivers. Get into the enemy den to win.": "משחק שחמט חיות סיני עתיק. חיות גדולות אוכלות קטנות, אבל העכבר הקטן יכול לנצח את הפיל. אריות ונמרים קופצים מעל נהרות. היכנסו למאורת האויב כדי לנצח."});
/*ng:edgepush*/Object.assign(NAMES, {"Edge Push": "דחיפת קצוות"}); Object.assign(TEXT, {"Edge Push": "דחיפת קצוות", "Take a blank or own cube from the edge of the board and push it back in at the end of its row or column, shifting the others along. Make a line of five to win.": "קחו קובייה ריקה או שלכם מקצה הלוח ודחפו אותה חזרה בקצה השורה או העמודה שלה, כך שהאחרות זזות. צרו שורה של חמש כדי לנצח."});
/*ng:alquerque*/Object.assign(NAMES, {"Alquerque": "אלקרקה"}); Object.assign(TEXT, {"Alquerque": "אלקרקה", "The ancient ancestor of draughts. Move along the lines and jump over enemy pieces to capture them, even several in a row. Capture all twelve to win.": "האב הקדום של הדמקה. זוזו לאורך הקווים וקפצו מעל כלי האויב כדי לאכול אותם, גם כמה ברצף. אכלו את כל השנים עשר כדי לנצח."});
/*ng:baghchal*/Object.assign(NAMES, {"Bagh-Chal": "בָּאג-צ׳אל"}); Object.assign(TEXT, {"Bagh-Chal": "בָּאג-צ׳אל", "Tigers and goats from Nepal. Four tigers try to capture five goats by jumping over them; twenty goats try to trap every tiger so it can't move.": "נמרים ועזים מנפאל. ארבעה נמרים מנסים לאכול חמש עזים בקפיצה מעליהן; עשרים עזים מנסות ללכוד כל נמר כך שלא יוכל לזוז."});
/*ng:musketeers*/Object.assign(NAMES, {"Three Musketeers": "שלושת המוסקטרים"}); Object.assign(TEXT, {"Three Musketeers": "שלושת המוסקטרים", "Three heroes against twenty-two soldiers. The musketeers capture by moving onto a soldier; the soldiers win by squeezing all three musketeers into one line.": "שלושה גיבורים נגד עשרים ושניים חיילים. המוסקטרים אוכלים בתנועה על חייל; החיילים מנצחים אם הם דוחקים את שלושת המוסקטרים לשורה אחת."});
/*ng:slant*/Object.assign(NAMES, {"Slant": "אלכסונים"}); Object.assign(TEXT, {"Slant": "אלכסונים", "Draw a diagonal line in every square. Each number says how many lines touch that corner, and the lines must never form a closed loop.": "ציירו קו אלכסוני בכל משבצת. כל מספר אומר כמה קווים נוגעים בפינה הזו, והקווים לעולם לא יוצרים לולאה סגורה."});
/*ng:signpost*/Object.assign(NAMES, {"Signpost": "שלטי כיוון"}); Object.assign(TEXT, {"Signpost": "שלטי כיוון", "Every square has an arrow pointing towards the next square in a chain. Number the squares from 1 to the end so each arrow points to the next number.": "לכל משבצת יש חץ שמצביע לכיוון המשבצת הבאה בשרשרת. מספרו את המשבצות מ-1 עד הסוף כך שכל חץ מצביע למספר הבא."});
/*ng:galaxies*/Object.assign(NAMES, {"Galaxies": "גלקסיות"}); Object.assign(TEXT, {"Galaxies": "גלקסיות", "Split the grid into regions so each region contains exactly one dot and is perfectly symmetrical around it, like a spinning galaxy.": "חלקו את הרשת לאזורים כך שבכל אזור יש בדיוק נקודה אחת והוא סימטרי לגמרי סביבה, כמו גלקסיה מסתובבת."});
/*ng:mapcolor*/Object.assign(NAMES, {"Map Colour": "צביעת מפות"}); Object.assign(TEXT, {"Map Colour": "צביעת מפות", "Colour every country so no two neighbours share a colour, using only four colours. A few countries are pinned for you.": "צבעו כל מדינה כך ששתי שכנות לעולם לא באותו צבע, בעזרת ארבעה צבעים בלבד. כמה מדינות נעוצות בשבילכם."});
/*ng:twiddle*/Object.assign(NAMES, {"Twiddle": "סיבובים"}); Object.assign(TEXT, {"Twiddle": "סיבובים", "Rotate 2\u00d72 blocks of tiles a quarter-turn at a time to put the numbers back in order. Every move affects four tiles at once!": "סובבו גושים של 2×2 אריחים רבע סיבוב בכל פעם כדי להחזיר את המספרים לסדר. כל מהלך משפיע על ארבעה אריחים בבת אחת!"});
/*ng:rowshift*/Object.assign(NAMES, {"Row Shift": "הזזת שורות"}); Object.assign(TEXT, {"Row Shift": "הזזת שורות", "Slide whole rows left or right and whole columns up or down (they wrap around) to put the numbers back in order.": "הזיזו שורות שלמות ימינה או שמאלה ועמודות שלמות למעלה או למטה (הן מסתובבות) כדי להחזיר את המספרים לסדר."});
/*ng:traintracks*/Object.assign(NAMES, {"Train Tracks": "מסילות רכבת"}); Object.assign(TEXT, {"Train Tracks": "מסילות רכבת", "Lay one track from the entrance on the left to the exit at the bottom. The numbers say how many squares in each row and column contain track.": "הניחו מסילה אחת מהכניסה משמאל ועד היציאה למטה. המספרים אומרים כמה משבצות בכל שורה ועמודה מכילות מסילה."});
/*ng:jigsawsudoku*/Object.assign(NAMES, {"Jigsaw Sudoku": "סודוקו פאזל"}); Object.assign(TEXT, {"Jigsaw Sudoku": "סודוקו פאזל", "A sudoku where the boxes are wiggly jigsaw shapes. Every row, every column and every shape must contain each number once.": "סודוקו שבו התיבות הן צורות פאזל מפותלות. כל שורה, כל עמודה וכל צורה חייבות להכיל כל מספר פעם אחת."});
/*ng:abclogic*/Object.assign(NAMES, {"ABC Logic": "לוגיקת ABC"}); Object.assign(TEXT, {"ABC Logic": "לוגיקת ABC", "Place letters so each row and column has each letter exactly once, with some blanks. Letters around the edge show which letter you meet first from that side.": "הציבו אותיות כך שבכל שורה ועמודה יש כל אות בדיוק פעם אחת, עם כמה משבצות ריקות. האותיות סביב הקצה מראות איזו אות פוגשים ראשונה מאותו צד."});
/*ng:hidato*/Object.assign(NAMES, {"Hidato": "הידאטו"}); Object.assign(TEXT, {"Hidato": "הידאטו", "Fill in the missing numbers so 1, 2, 3\u2026 up to the last number form a chain, with each number touching the next one, including diagonally.": "מלאו את המספרים החסרים כך ש-1, 2, 3… עד המספר האחרון יוצרים שרשרת, כשכל מספר נוגע בבא אחריו, כולל באלכסון."});
/*ng:babyanimals*/Object.assign(NAMES, {"Baby Animals": "גורי חיות"}); Object.assign(TEXT, {"Baby Animals": "גורי חיות", "A baby cat is a kitten, a baby frog is a tadpole\u2026 What do we call the babies of sixteen animals?": "גור של חתול הוא חתלתול, צאצא של צפרדע הוא ראשן… איך קוראים לצאצאים של שש עשרה חיות?"});
/*ng:animalsounds*/Object.assign(NAMES, {"Animal Sounds": "קולות חיות"}); Object.assign(TEXT, {"Animal Sounds": "קולות חיות", "Moo, baa, quack, roar\u2026 Which animal makes each sound? A friendly first quiz for little ones.": "מוו, מֶה, גע גע, שאגה… איזו חיה משמיעה כל קול? חידון ראשון וחביב לקטנטנים."});
/*ng:startswith*/Object.assign(NAMES, {"Starts With": "מתחיל ב…"}); Object.assign(TEXT, {"Starts With": "מתחיל ב…", "Which picture starts with the letter shown? A first phonics game for young English readers, from A for apple to Z for zebra.": "איזו תמונה מתחילה באות שמוצגת? משחק צלילים ראשון לקוראים צעירים באנגלית, מ-A של apple ועד Z של zebra."});
/*ng:picturesums*/Object.assign(NAMES, {"Picture Sums": "תרגילי בתמונות"}); Object.assign(TEXT, {"Picture Sums": "תרגילי בתמונות", "Count the pictures and add them up! Gentle adding, and later taking away, with apples, stars and fish.": "ספרו את התמונות וחברו! חיבור עדין, ואחר כך חיסור, עם תפוחים, כוכבים ודגים."});
/*ng:whatsnext*/Object.assign(NAMES, {"What's Next?": "מה הבא?"}); Object.assign(TEXT, {"What's Next?": "מה הבא?", "Find the missing number in a counting pattern, from counting by ones to counting by twos, fives and tens, forwards and backwards.": "מצאו את המספר החסר בדפוס ספירה, מספירה באחד ועד ספירה בשתיים, חמש ועשר, קדימה ואחורה."});
/*ng:biggersmaller*/Object.assign(NAMES, {"Bigger or Smaller?": "גדול או קטן?"}); Object.assign(TEXT, {"Bigger or Smaller?": "גדול או קטן?", "Which one is bigger in real life? An ant or a mouse? The Moon or the Earth? Compare animals, vehicles, fruit and even planets.": "מה יותר גדול במציאות? נמלה או עכבר? הירח או כדור הארץ? השוו חיות, כלי רכב, פירות ואפילו כוכבים."});
/*ng:dottodot*/Object.assign(NAMES, {"Dot to Dot": "חבר את הנקודות"}); Object.assign(TEXT, {"Dot to Dot": "חבר את הנקודות", "Join the numbered dots in order to draw a hidden picture. Can you guess what it is before you finish?": "חברו את הנקודות הממוספרות לפי הסדר כדי לצייר תמונה נסתרת. תוכלו לנחש מה זה לפני שתסיימו?"});
/*ng:colorbaskets*/Object.assign(NAMES, {"Colour Baskets": "סלי צבעים"}); Object.assign(TEXT, {"Colour Baskets": "סלי צבעים", "Drag each thing into the basket of its colour. Red apples, yellow bananas, green frogs\u2026 quick, before the next one arrives!": "גררו כל דבר לסל בצבע שלו. תפוחים אדומים, בננות צהובות, צפרדעים ירוקות… מהר, לפני שהבא מגיע!"});
/*ng:feelings*/Object.assign(NAMES, {"Feelings": "רגשות"}); Object.assign(TEXT, {"Feelings": "רגשות", "Happy, sad, angry, scared, surprised\u2026 Look at each face and name the feeling. A gentle game about emotions.": "שמח, עצוב, כועס, מפוחד, מופתע… הסתכלו על כל פרצוף ותנו שם לרגש. משחק עדין על רגשות."});
/*ng:shadowmatch*/Object.assign(NAMES, {"Shadow Match": "התאמת צללים"}); Object.assign(TEXT, {"Shadow Match": "התאמת צללים", "Whose shadow is this? Look at each black silhouette and find the picture it belongs to.": "של מי הצל הזה? הסתכלו על כל צללית שחורה ומצאו לאיזו תמונה היא שייכת."});
/*ng:hexescape*/Object.assign(NAMES, {"Hex Escape": "בריחה משושה"}); Object.assign(TEXT, {"Hex Escape": "בריחה משושה", "Walls close in from every side towards the centre. Spin your little arrow around the middle and slip through the gaps. How long can you last?": "קירות נסגרים מכל הכיוונים לעבר המרכז. סובבו את החץ הקטן סביב האמצע וחמקו דרך הפרצות. כמה זמן תשרדו?"});
/*ng:bubblesplit*/Object.assign(NAMES, {"Bubble Split": "פיצול בועות"}); Object.assign(TEXT, {"Bubble Split": "פיצול בועות", "Fire your harpoon straight up to pop the bouncing bubbles. Every hit splits a bubble into two smaller, faster ones!": "ירו את הצלצל ישר למעלה כדי לפוצץ את הבועות הקופצות. כל פגיעה מפצלת בועה לשתיים קטנות ומהירות יותר!"});
/*ng:moonbuggy*/Object.assign(NAMES, {"Moon Buggy": "רכב ירח"}); Object.assign(TEXT, {"Moon Buggy": "רכב ירח", "Drive across the Moon, jumping craters and blasting boulders and alien saucers on the way. How far can you go?": "נסעו על פני הירח, קפצו מעל מכתשים ופוצצו סלעים וצלחות מעופפות בדרך. כמה רחוק תגיעו?"});
/*ng:tubeblaster*/Object.assign(NAMES, {"Tube Blaster": "פיצוץ במנהרה"}); Object.assign(TEXT, {"Tube Blaster": "פיצוץ במנהרה", "Guard the rim of a glowing 3D tube. Spin around the edge and blast the shapes climbing up towards you before they reach the top.": "שמרו על שפת מנהרה תלת-ממדית זוהרת. הסתובבו סביב הקצה ופוצצו את הצורות שמטפסות לעברכם לפני שהן מגיעות למעלה."});
/*ng:skyjoust*/Object.assign(NAMES, {"Sky Joust": "דו-קרב בשמיים"}); Object.assign(TEXT, {"Sky Joust": "דו-קרב בשמיים", "Flap your flying mount and bump into enemy riders from above to knock them out. The higher rider always wins! Collect the eggs before they hatch.": "נפנפו עם בעל הכנף שלכם והתנגשו ברוכבי האויב מלמעלה כדי להפיל אותם. הרוכב הגבוה יותר תמיד מנצח! אספו את הביצים לפני שהן בוקעות."});
/*ng:paperroute*/Object.assign(NAMES, {"Paper Route": "חלוקת עיתונים"}); Object.assign(TEXT, {"Paper Route": "חלוקת עיתונים", "Ride your bike down the street and throw newspapers into the mailboxes of the houses that want one. Watch out for cars, and grab extra bundles of papers!": "רכבו על האופניים ברחוב וזרקו עיתונים לתיבות הדואר של הבתים שרוצים. היזהרו ממכוניות, ואספו חבילות עיתונים נוספות!"});
/*ng:cubehop*/Object.assign(NAMES, {"Cube Hop": "קפיצות קוביות"}); Object.assign(TEXT, {"Cube Hop": "קפיצות קוביות", "Hop around a pyramid of cubes to change every top to the target colour, while dodging the bouncing red balls. Don't hop off the edge!": "קפצו על פירמידת קוביות כדי לשנות כל צד עליון לצבע המטרה, ותתחמקו מהכדורים האדומים הקופצים. אל תקפצו מהקצה!"});
/*ng:flowrush*/Object.assign(NAMES, {"Flow Rush": "מרוץ צינורות"}); Object.assign(TEXT, {"Flow Rush": "מרוץ צינורות", "Water is about to flow! Lay the pipe pieces you're given to build the longest pipeline you can before the water catches up with you.": "המים עומדים לזרום! הניחו את חלקי הצינור שאתם מקבלים כדי לבנות את הצינור הארוך ביותר לפני שהמים משיגים אתכם."});
/*ng:skytaxi*/Object.assign(NAMES, {"Sky Taxi": "מונית שמיים"}); Object.assign(TEXT, {"Sky Taxi": "מונית שמיים", "Fly a hovering taxi between landing pads, picking up passengers and dropping them where they want to go. Land gently, and watch your fuel!": "הטיסו מונית מרחפת בין מנחתים, אספו נוסעים והורידו אותם לאן שהם רוצים. נחתו בעדינות, ושימו לב לדלק!"});
/*ng:dinosaurs*/Object.assign(NAMES, {"Dinosaurs": "דינוזאורים"}); Object.assign(TEXT, {"Dinosaurs": "דינוזאורים", "Three horns or bony plates? Meat or leaves? Test what you know about dinosaurs, fossils and the world they lived in.": "שלוש קרניים או לוחות עצם? בשר או עלים? בדקו כמה אתם יודעים על דינוזאורים, מאובנים והעולם שבו חיו."});
/*ng:oceans*/Object.assign(NAMES, {"Oceans": "אוקיינוסים"}); Object.assign(TEXT, {"Oceans": "אוקיינוסים", "Which ocean is the biggest? How deep is the deepest trench? What causes the tides? Dive into a quiz about oceans, seas and sea life.": "איזה אוקיינוס הכי גדול? כמה עמוק המכתש העמוק ביותר? מה גורם לגאות? צללו לחידון על אוקיינוסים, ימים וחיים בים."});
/*ng:jewishholidays*/Object.assign(NAMES, {"Jewish Holidays": "חגי ישראל"}); Object.assign(TEXT, {"Jewish Holidays": "חגי ישראל", "Matzah, shofar, sukkah or menorah? Match the customs to the right festival in this quiz about the Jewish year.": "מצה, שופר, סוכה או חנוכייה? התאימו את המנהגים לחג הנכון בחידון על השנה היהודית."});
/*ng:hebrewmonths*/Object.assign(NAMES, {"Hebrew Months": "חודשי השנה"}); Object.assign(TEXT, {"Hebrew Months": "חודשי השנה", "Tishrei, Cheshvan, Kislev\u2026 Which month comes next, and which holiday falls in each? Learn the Hebrew calendar one question at a time.": "תשרי, חשוון, כסלו… איזה חודש בא הבא, ואיזה חג חל בכל אחד? למדו את הלוח העברי שאלה אחר שאלה."});
/*ng:unitconvert*/Object.assign(NAMES, {"Unit Convert": "המרת יחידות"}); Object.assign(TEXT, {"Unit Convert": "המרת יחידות", "Centimetres to metres, grams to kilograms, minutes to hours: convert between metric units and pick the biggest amount.": "סנטימטרים למטרים, גרמים לקילוגרמים, דקות לשעות: המירו בין יחידות מידה ובחרו את הכמות הגדולה ביותר."});
/*ng:foodgroups*/Object.assign(NAMES, {"Food Groups": "קבוצות מזון"}); Object.assign(TEXT, {"Food Groups": "קבוצות מזון", "Grains, dairy, protein, fruit and vegetables: sort foods into groups and learn what vitamins and minerals do for your body.": "דגנים, מוצרי חלב, חלבונים, פירות וירקות: מיינו מזונות לקבוצות ולמדו מה ויטמינים ומינרלים עושים לגוף."});
/*ng:sportsquiz*/Object.assign(NAMES, {"Sports Quiz": "חידון ספורט"}); Object.assign(TEXT, {"Sports Quiz": "חידון ספורט", "How many players in a basketball team? What's 'love' in tennis? How long is a marathon? A quiz about the rules and records of sport.": "כמה שחקנים יש בקבוצת כדורסל? מה זה 'לאב' בטניס? כמה ארוך מרתון? חידון על החוקים והשיאים של הספורט."});
/*ng:computerparts*/Object.assign(NAMES, {"Computer Parts": "חלקי מחשב"}); Object.assign(TEXT, {"Computer Parts": "חלקי מחשב", "CPU, RAM, SSD, GPU: what does each part of a computer do? Learn the inside of your computer and the words people use for it.": "מעבד, RAM, SSD, כרטיס מסך: מה עושה כל חלק במחשב? למדו מה יש בתוך המחשב ואת המילים שמשתמשים בהן."});
/*ng:birds*/Object.assign(NAMES, {"Birds": "ציפורים"}); Object.assign(TEXT, {"Birds": "ציפורים", "Which bird is the biggest? Which can fly backwards? Why are flamingos pink? A quiz about birds, from ostriches to hummingbirds.": "איזו ציפור הכי גדולה? איזו יכולה לעוף אחורה? למה פלמינגו ורודים? חידון על ציפורים, מיענים ועד יונקי דבש."});
/*ng:insects*/Object.assign(NAMES, {"Insects": "חרקים"}); Object.assign(TEXT, {"Insects": "חרקים", "Six legs or eight? What does a caterpillar become? Why do bees matter to farmers? A quiz about the tiny creatures all around us.": "שש רגליים או שמונה? למה הופך זחל? למה דבורים חשובות לחקלאים? חידון על היצורים הקטנטנים שמסביבנו."});
/*ng:orderops*/Object.assign(NAMES, {"Order of Operations": "סדר פעולות"}); Object.assign(TEXT, {"Order of Operations": "סדר פעולות", "Is 2 + 3 \u00d7 4 equal to 20 or 14? Work out each calculation in the right order: brackets first, then \u00d7 and \u00f7, then + and \u2212.": "האם 2 + 3 × 4 שווה ל-20 או ל-14? חשבו כל תרגיל בסדר הנכון: קודם סוגריים, אחר כך × ו-÷, ובסוף + ו-−."});
/*ng:squareroots*/Object.assign(NAMES, {"Squares and Roots": "ריבועים ושורשים"}); Object.assign(TEXT, {"Squares and Roots": "ריבועים ושורשים", "7\u00b2 is 7 rows of 7 tiles. \u221a64 is the side of a square with area 64. Learn square numbers and square roots by seeing them as real squares.": "7² הם 7 שורות של 7 אריחים. √64 הוא הצלע של ריבוע ששטחו 64. למדו מספרים ריבועיים ושורשים ריבועיים כשרואים אותם כריבועים אמיתיים."});
/*ng:divisibility*/Object.assign(NAMES, {"Divisibility": "חלוקה"}); Object.assign(TEXT, {"Divisibility": "חלוקה", "Does 738 divide by 9? Does 515 divide by 3? Learn the quick rules that tell you without doing the whole division.": "האם 738 מתחלק ב-9? האם 515 מתחלק ב-3? למדו את הכללים המהירים שמגלים בלי לחלק עד הסוף."});
/*ng:dotestimate*/Object.assign(NAMES, {"Dot Estimate": "הערכת נקודות"}); Object.assign(TEXT, {"Dot Estimate": "הערכת נקודות", "Dots flash up for a moment, then disappear. There's no time to count: how many do you think there were?": "נקודות מופיעות לרגע ונעלמות. אין זמן לספור: כמה לדעתכם היו?"});
/*ng:averages*/Object.assign(NAMES, {"Averages": "ממוצע וחציון"}); Object.assign(TEXT, {"Averages": "ממוצע וחציון", "Find the mean, median, mode and range of a list of numbers. Which one is the middle? Which one is the most common?": "מצאו את הממוצע, החציון, השכיח והטווח של רשימת מספרים. מי באמצע? מי הכי נפוץ?"});
/*ng:negatives*/Object.assign(NAMES, {"Negative Numbers": "מספרים שליליים"}); Object.assign(TEXT, {"Negative Numbers": "מספרים שליליים", "What's \u22123 + 5? What's 4 \u2212 (\u22122)? Add, subtract and multiply negative numbers, with a number line that shows each jump.": "כמה זה −3 + 5? כמה זה 4 − (−2)? חברו, חסרו והכפילו מספרים שליליים, עם ציר מספרים שמראה כל קפיצה."});
/*ng:symmetrylines*/Object.assign(NAMES, {"Symmetry Lines": "צירי סימטריה"}); Object.assign(TEXT, {"Symmetry Lines": "צירי סימטריה", "Could you fold this shape so both halves match? How many ways? Count the lines of symmetry in shapes and letters, from 0 to infinity.": "האם אפשר לקפל את הצורה כך ששני החצאים יתאימו? בכמה דרכים? ספרו את צירי הסימטריה של צורות ואותיות, מ-0 ועד אינסוף."});
/*ng:polygons*/Object.assign(NAMES, {"Polygons": "מצולעים"}); Object.assign(TEXT, {"Polygons": "מצולעים", "Triangle, pentagon, octagon\u2026 Count the sides to name each shape, even the wonky ones. Later, find how many degrees their angles add up to.": "משולש, מחומש, מתומן… ספרו את הצלעות כדי לתת שם לכל צורה, גם לעקומות. בהמשך, מצאו את סכום הזוויות שלהן."});
/*ng:probability*/Object.assign(NAMES, {"Probability": "הסתברות"}); Object.assign(TEXT, {"Probability": "הסתברות", "Reach into the bag without looking. Which colour are you most likely to pick? What's the chance of red? Is blue likely, unlikely or impossible?": "הכניסו יד לשקית בלי להסתכל. איזה צבע הכי סביר שתוציאו? מה הסיכוי לאדום? האם כחול סביר, לא סביר או בלתי אפשרי?"});
/*ng:graphreader*/Object.assign(NAMES, {"Graph Reader": "קורא גרפים"}); Object.assign(TEXT, {"Graph Reader": "קורא גרפים", "A class voted for their favourite fruit, pet or sport. Read the bar chart to find out how many voted, who won and by how much.": "כיתה הצביעה על הפרי, חיית המחמד או הספורט האהובים. קראו את גרף העמודות כדי לגלות כמה הצביעו, מי ניצח ובכמה."});
/*ng:ringfortress*/Object.assign(NAMES, {"Ring Fortress": "מבצר הטבעות"}); Object.assign(TEXT, {"Ring Fortress": "מבצר הטבעות", "A cannon hides behind three spinning energy rings. Blast a path through the rings and hit the cannon, while dodging the fireballs it fires at you!": "תותח מסתתר מאחורי שלוש טבעות אנרגיה מסתובבות. פרצו דרך בטבעות ופגעו בתותח, ותתחמקו מכדורי האש שהוא יורה עליכם!"});
/*ng:castlebounce*/Object.assign(NAMES, {"Castle Bounce": "מבצרים קופצים"}); Object.assign(TEXT, {"Castle Bounce": "מבצרים קופצים", "Four castles, one bouncing fireball. Move your shield to protect your king and bounce the fireball into the other castles. The last king standing wins the round!": "ארבעה מבצרים, כדור אש אחד שקופץ. הזיזו את המגן כדי להגן על המלך שלכם והקפיצו את כדור האש אל המבצרים האחרים. המלך האחרון שנשאר מנצח בסיבוב!"});
/*ng:eggcatch*/Object.assign(NAMES, {"Egg Catch": "תופסים ביצים"}); Object.assign(TEXT, {"Egg Catch": "תופסים ביצים", "A hen hops along the fence dropping eggs, faster and faster. Slide your basket to catch every one! Golden eggs are worth extra.": "תרנגולת קופצת לאורך הגדר ומפילה ביצים, מהר יותר ויותר. הזיזו את הסל כדי לתפוס כל אחת! ביצי זהב שוות יותר."});
/*ng:icepush*/Object.assign(NAMES, {"Ice Push": "דחיפת קרח"}); Object.assign(TEXT, {"Ice Push": "דחיפת קרח", "You're a penguin in a maze of ice blocks. Push a block and it slides until it hits something, squashing any snow monsters in its way!": "אתם פינגווין במבוך של קוביות קרח. דחפו קובייה והיא מחליקה עד שהיא פוגעת במשהו, ומועכת כל מפלצת שלג בדרכה!"});
/*ng:barrelclimb*/Object.assign(NAMES, {"Barrel Climb": "טיפוס חביות"}); Object.assign(TEXT, {"Barrel Climb": "טיפוס חביות", "A grumpy giant at the top is rolling barrels down the girders. Climb the ladders, jump over the barrels and reach the star at the top!": "ענק רגזן למעלה מגלגל חביות במורד הקורות. טפסו בסולמות, קפצו מעל החביות והגיעו לכוכב למעלה!"});
/*ng:startunnel*/Object.assign(NAMES, {"Star Tunnel": "מנהרת הכוכבים"}); Object.assign(TEXT, {"Star Tunnel": "מנהרת הכוכבים", "Fly down an endless space tunnel. Steer through the holes in the walls, dodge the tumbling rocks and grab the stars. It keeps getting faster!": "טוסו במנהרת חלל אינסופית. נווטו דרך החורים בקירות, התחמקו מהסלעים המתגלגלים ואספו כוכבים. זה רק נהיה מהר יותר!"});
/*ng:juicebar*/Object.assign(NAMES, {"Juice Bar": "בר מיצים"}); Object.assign(TEXT, {"Juice Bar": "בר מיצים", "Thirsty customers walk up four counters. Slide them a juice before they reach you, and catch the empty cups they send back!": "לקוחות צמאים מתקדמים לאורך ארבעה דלפקים. החליקו להם מיץ לפני שהם מגיעים אליכם, ותפסו את הכוסות הריקות שהם שולחים בחזרה!"});
/*ng:caveraid*/Object.assign(NAMES, {"Cave Raid": "פשיטה במערה"}); Object.assign(TEXT, {"Cave Raid": "פשיטה במערה", "Fly through a scrolling cavern, firing ahead and dropping bombs. Hit fuel tanks to stay in the air, blast rockets before they launch, and don't touch the walls!": "טוסו דרך מערה גוללת, ירו קדימה והטילו פצצות. פגעו במכלי דלק כדי להישאר באוויר, פוצצו טילים לפני שהם ממריאים, ואל תיגעו בקירות!"});
/*ng:helirescue*/Object.assign(NAMES, {"Heli Rescue": "חילוץ במסוק"}); Object.assign(TEXT, {"Heli Rescue": "חילוץ במסוק", "Fly your rescue helicopter to the huts, land gently so the people can climb aboard, and bring them home to the base. Watch out for the tanks!": "הטיסו את מסוק החילוץ לבקתות, נחתו בעדינות כדי שהאנשים יעלו, והביאו אותם הביתה לבסיס. היזהרו מהטנקים!"});
/*ng:torpedorun*/Object.assign(NAMES, {"Torpedo Run": "שיגור טורפדו"}); Object.assign(TEXT, {"Torpedo Run": "שיגור טורפדו", "Ships cross the horizon at different speeds. Aim ahead of them and launch your torpedoes so they meet. How many can you hit in 60 seconds?": "ספינות חוצות את האופק במהירויות שונות. כוונו לפניהן ושגרו טורפדות כך שייפגשו. בכמה תפגעו ב-60 שניות?"});
export { NAMES, TEXT };
