// الترجمة الإنكليزية للواجهة. تشتغل إذا اخترت English من الصفحة الرئيسية.
(function () {
  var LANG = "ar";
  try { LANG = localStorage.getItem("lang") === "en" ? "en" : "ar"; } catch (e) {}
  window.LANG = LANG;
  if (LANG === "en") { document.documentElement.lang = "en"; document.documentElement.dir = "ltr"; }

  var EN = {
    // ---- واجهة عامة ----
    "صدفة": "Sodfa", "🌙 صدفة": "🌙 Sodfa", "خليك لغز 🎭": "Stay a mystery 🎭", "💡 خليك لغز 🎭": "💡 Stay a mystery 🎭",
    "دردشة عشوائية مجهولة ويا شخص ما تعرفه، بدون تسجيل": "Anonymous random chat with a stranger. No sign-up.",
    "اسم مستعار (اختياري)": "Nickname (optional)", "رمز اختياري": "Optional emoji",
    "اهتماماتك (اختياري)": "Your interests (optional)", "نوع الغرفة (اختياري)": "Room type (optional)",
    "ابدأ": "Start", "شارك الموقع 🔗": "Share the site 🔗", "🎨 الثيم": "🎨 Theme", "🔠 الخط": "🔠 Font size",
    "القوانين والخصوصية": "Rules & privacy", "📲 ثبّت التطبيق": "📲 Install the app", "جاري التحميل...": "Loading...",
    "🔔 نبهني لما يدخل أحد": "🔔 Notify me when someone joins", "🔔 التنبيه شغّال ✅": "🔔 Alert is on ✅",
    "🔕 فعّل الإشعارات للموقع من إعدادات المتصفح حتى يشتغل التنبيه": "🔕 Allow notifications for this site in your browser settings so the alert can work",
    "🔔 راح يوصلك إشعار لما يدخل أحد (والصفحة مفتوحة بالخلفية)": "🔔 You'll get a notification when someone joins (while the page stays open in the background)",
    "👋 فيه ناس دخلت صدفة هسه!": "👋 People just joined Sodfa!", "🎉 دخل شخص وتطابقتوا! ارجع للمحادثة": "🎉 Someone joined and you matched! Come back to the chat",
    "🍾 رسالة بزجاجة": "🍾 Message in a bottle", "🌌 غرفة الليل": "🌌 Night room", "🤫 حائط الاعترافات": "🤫 Confession wall",
    "انتسخ الرابط ✅": "Link copied ✅",
    "أفلام 🎬": "Movies 🎬", "ألعاب 🎮": "Games 🎮", "رياضة ⚽": "Sports ⚽", "موسيقى 🎵": "Music 🎵", "كتب 📚": "Books 📚", "أكل 🍔": "Food 🍔",
    "💬 سوالف": "💬 Chit-chat", "🌙 ليل": "🌙 Night", "🎮 ألعاب": "🎮 Games",
    "🌙 ليل ": "🌙 Night", "☕ گهوة": "☕ Coffee", "🌧️ مطر": "🌧️ Rain", "🌸 ورد": "🌸 Roses", "🐈‍⬛ قطة الليل": "🐈‍⬛ Night cat",
    "✨ ليلة النجوم": "✨ Starry night", "✈️ غيوم": "✈️ Clouds", "🦆 البطة": "🦆 Duck", "🍓 كارو": "🍓 Gingham", "🌷 توليب": "🌷 Tulips",
    "❄️ شتاء": "❄️ Winter", "🌙 رمضان": "🌙 Ramadan", "🎉 عيد": "🎉 Eid", "🖼️ صورة من جهازك": "🖼️ Photo from your device",
    // ---- بوابة العمر ----
    "قبل ما تبدي 🎭": "Before you start 🎭", "للبالغين (+18) فقط.": "Adults (18+) only.",
    "كن لطيف، ممنوع الإساءة والتحرش.": "Be kind. No abuse or harassment.",
    "المحادثات تنحفظ وممكن تنراجع عند الإبلاغ.": "Chats are stored and may be reviewed if reported.",
    "عمري 18+ وموافق": "I'm 18+ and I agree", "رجوع": "Back",
    // ---- المحادثة ----
    "التالي": "Next", "إنهاء": "End", "إبلاغ": "Report", "إرسال": "Send", "اكتب رسالتك": "Message...",
    "الطرف الثاني يكتب...": "The other person is typing...", "تقييم جيد": "Good rating", "تقييم سيئ": "Bad rating",
    "ملصقات": "Stickers", "شكل الرسالة": "Message style", "صورة": "Photo", "نكمل 🤝": "Keep going 🤝",
    "إلغاء البحث": "Cancel search", "ندورلك على شخص...": "Looking for someone...", "ندورلك على غريب...": "Looking for a stranger...",
    "متصل ويا شخص غريب. سلّم عليه 👋": "Connected with a stranger. Say hi 👋",
    "تم إلغاء البحث.": "Search cancelled.", "انتهت المحادثة.": "The chat has ended.",
    "الطرف الثاني طلع من المحادثة. تگدر تقيّمه من 👍 👎 فوگ.": "The other person left. You can rate them with 👍 👎 above.",
    "الطرف الثاني انقطع، ننتظره...": "The other person disconnected, waiting for them...",
    "وصل الإبلاغ، وما راح تتطابق وياه مرة ثانية.": "Report sent. You won't be matched with them again.",
    "🚫 تم حظرك من الموقع.": "🚫 You have been banned from the site.",
    "ما گدرنا نتصل. جرّب مرة ثانية.": "Couldn't connect. Try again.", "ما گدرنا نتصل. تأكد من إعدادات Firebase.": "Couldn't connect.",
    "متأكد تريد تنهي المحادثة؟": "Are you sure you want to end the chat?",
    "🚫 الروابط ممنوعة": "🚫 Links are not allowed", "🚫 الروابط ممنوعة، اكتب اسم الحساب بس": "🚫 Links are not allowed, just type the account name",
    "🔄 رجعناك لمحادثتك": "🔄 You're back in your chat", "🗑️ انحذفت رسالة": "🗑️ A message was deleted",
    "↩️": "↩️", "✖": "✖", "إغلاق": "Close", "إغلاق ✖": "Close ✖", "مسح 🧽": "Clear 🧽",
    "إلك رسالة جديدة 💬": "You have a new message 💬", "غريب": "Stranger", "أنت": "You", "📷 صورة": "📷 Photo", "شي": "thing",
    "شنو سبب الإبلاغ؟": "Why are you reporting?", "إساءة أو تحرش": "Abuse or harassment", "ابتزاز أو احتيال": "Blackmail or scam",
    "يبين قاصر": "Looks underage", "إزعاج أو إعلانات": "Spam or ads", "سبب ثاني": "Other reason",
    "🎭 نفس الغرفة: ": "🎭 Same room: ",
    "الصور تبين مضبّبة وما تنفتح إلا إذا ضغطت عليها": "Photos appear blurred until you tap them",
    "📷 الغريب يريد يتبادل صور": "📷 The stranger wants to exchange photos", "نسمح ✅": "Allow ✅", "لا": "No",
    "📷 الصور مفعّلة بينكم. تبين مضبّبة لحد ما تضغط عليها": "📷 Photos are on. They stay blurred until you tap them",
    "📷 طلبت تفعيل الصور، ننتظر موافقة الغريب": "📷 You asked to enable photos, waiting for the stranger",
    "📷 ننتظر موافقة الغريب على الصور": "📷 Waiting for the stranger to allow photos",
    "اضغط على الصورة للعرض. إذا مزعجة اضغط إبلاغ 🚩": "Tap the photo to view it. If it's bothering you, tap Report 🚩",
    "وصلت الحد الأعلى للصور بهذي المحادثة": "You reached the photo limit for this chat",
    "⚠️ ما گدرنا نجهز الصورة": "⚠️ Couldn't prepare the photo", "⚠️ ما انرسلت الصورة": "⚠️ Photo wasn't sent", "⚠️ ما انرسلت": "⚠️ Not sent",
    "👍 شكراً لتقييمك": "👍 Thanks for your rating", "👎 وصل تقييمك": "👎 Rating sent",
    "🫥 تختفي المحادثة": "🫥 Vanishing chat", "🫥 مفعّل ✅": "🫥 On ✅", "🫥 ننتظر الغريب": "🫥 Waiting for the stranger", "🫥 مفعّل بالفعل": "🫥 Already on",
    "ننتظر موافقة الغريب": "Waiting for the stranger", "ننتظر موافقة الغريب...": "Waiting for the stranger...",
    "🫥 المحادثة راح تنحذف لما تنتهي (إلا إذا انبلّغ عنها)": "🫥 This chat will be deleted when it ends (unless it's reported)",
    "🫥 طلبت محادثة تختفي، ننتظر موافقة الغريب": "🫥 You asked for a vanishing chat, waiting for the stranger",
    "⚠️ ما گدرنا نمسح (يمكن المحادثة مبلّغ عنها)": "⚠️ Couldn't clear (the chat may have been reported)",
    "🎀 رجع الشكل العادي": "🎀 Back to the normal style",
    "عادي": "Normal", "💗 قلب": "💗 Heart", "☁️ غيمة": "☁️ Cloud", "✨ نجمة": "✨ Star", "🐱 قطة": "🐱 Cat", "🌈 قوس": "🌈 Rainbow", "🖤 غامق": "🖤 Dark",
    // ---- الغموض والحسابات ----
    "خلص وقت الغموض ⏳": "Mystery time is over ⏳", "قرب يخلص وقت الغموض": "Mystery time is almost over",
    "الغريب يريد يكمل، وانت؟": "The stranger wants to continue. Do you?", "ننتظر موافقة الغريب...": "Waiting for the stranger...",
    "🔓 الاثنين وافقوا، كملوا براحتكم": "🔓 You both agreed. Chat freely.", "تريدون تتعارفون؟ 🔓": "Want to get to know each other? 🔓",
    "ما يطلع حسابك إلا إذا الغريب هم دز حسابه": "Your account is only shown if the stranger sends theirs too",
    "حسابك (انستا، تليكرام...)": "Your account (Instagram, Telegram...)", "بادل الحسابات": "Swap accounts", "لا، خليني لغز 🎭": "No, keep me a mystery 🎭",
    "ننتظر الغريب...": "Waiting for the stranger...", "🔓 حساب الغريب:": "🔓 The stranger's account:",
    "⚠️ ما صار، القواعد الجديدة مو منشورة": "⚠️ Failed, new rules aren't published",
    "🚫 الروابط ممنوعة، اكتب اسم الحساب بس ": "🚫 No links, just the account name",
    // ---- الألعاب ----
    "🎲 سؤال": "🎲 Question", "🤔 لو خيروك": "🤔 Would you rather", "❌⭕ اكس او": "❌⭕ Tic-tac-toe", "✊ حجرة ورقة": "✊ Rock paper scissors",
    "🔤 خمّن الكلمة": "🔤 Guess the word", "🎭 صدق لو كذب": "🎭 Truth or lie", "📖 كلمة بكلمة": "📖 Word by word",
    "🧠 تحدي أسئلة": "🧠 Quiz", "🤝 نفس الشي؟": "🤝 Same thing?", "🎨 رسم": "🎨 Draw",
    "لو خيروك 🤔": "Would you rather 🤔", "مرة ثانية 🔄": "Play again 🔄", "🎉 فزت!": "🎉 You won!", "😅 الغريب فاز": "😅 The stranger won", "🤝 تعادل": "🤝 Draw",
    "اختار حركتك": "Pick your move", "سؤال ثاني 🔄": "Another one 🔄",
    "اكتب كلمة سرية والغريب يحزرها": "Type a secret word and the stranger guesses it", "الكلمة السرية": "Secret word", "تلميح، مثلاً: حيوان": "Hint, e.g. animal",
    "تخمينك": "Your guess", "خمّن": "Guess", "استسلمت 🏳️": "I give up 🏳️", "كلمة جديدة 🔄": "New word 🔄", "🏳️ انتهت": "🏳️ Over", "احزر الكلمة 🔤": "Guess the word 🔤",
    "الغريب يحاول يحزر...": "The stranger is guessing...", "🎯 الغريب حزرها!": "🎯 The stranger got it!", "🎉 حزرتها!": "🎉 You got it!", "ابدي": "Start",
    "اكتب جملة عن نفسك، والغريب يحزر صدق لو كذب": "Write a statement about yourself and the stranger guesses true or false",
    "جملة عن نفسك، مثلاً: عمري 25 سنة": "A statement about you, e.g. I'm 25", "هذا صدق ✅": "This is true ✅", "هذا كذب ❌": "This is a lie ❌",
    "صدق لو كذب 🎭": "Truth or lie 🎭", "الغريب يحزر...": "The stranger is guessing...", "صدق ✅": "True ✅", "كذب ❌": "Lie ❌",
    "😅 كشفك": "😅 You got caught", "🎉 خدعته!": "🎉 You fooled them!", "🎯 كشفته!": "🎯 You caught them!", "😵 خدعك!": "😵 They fooled you!", "جولة ثانية 🔄": "Another round 🔄",
    "كلمة بكلمة 📖": "Word by word 📖", "ابدوا القصة بأي كلمة": "Start the story with any word", "كلمتك (وحدة بس)": "Your word (one only)", "أضف": "Add",
    "دور الغريب...": "The stranger's turn...", "انتهت القصة ✅": "Finish the story ✅", "قصة جديدة 🔄": "New story 🔄",
    "تحدي الأسئلة 🧠": "Quiz challenge 🧠", "خلصت! ننتظر الغريب...": "Done! Waiting for the stranger...", "أسئلة ثانية 🔄": "New questions 🔄",
    "نفس الشي؟ 🤝": "Same thing? 🤝", "اكتب هنا": "Type here", "أرسل": "Send", "🎉 نفس الشي! توافقتوا": "🎉 Same thing! You matched", "🙈 مختلفين، جولة ثانية؟": "🙈 Different. Another round?",
    "فاكهة": "fruit", "لون": "color", "حيوان": "animal", "مدينة": "city", "أكلة": "dish", "مهنة": "job", "لعبة": "game", "دولة": "country",
    "تسافر للماضي": "Travel to the past", "تسافر للمستقبل": "Travel to the future", "تقرا أفكار الناس": "Read people's minds", "تختفي متى ما تريد": "Turn invisible whenever you want",
    "تعيش بالبحر": "Live by the sea", "تعيش بالجبل": "Live in the mountains", "شتا طول السنة": "Winter all year", "صيف طول السنة": "Summer all year",
    "فلوس هواية ووقت قليل": "Lots of money, little time", "وقت هواية وفلوس قليلة": "Lots of time, little money", "بدون موبايل شهر": "A month without your phone",
    "بدون أكلتك المفضلة سنة": "A year without your favorite food", "تعرف كل اللغات": "Know every language", "تعزف كل الآلات": "Play every instrument",
    "سهر للفجر": "Stay up until dawn", "گعدة من الفجر": "Wake up at dawn",
    // ---- أسئلة كسر الجمود ----
    "شنو أغرب موقف صار وياك؟": "What's the weirdest thing that happened to you?", "لو ربحت مليون دولار هسه، شنو أول شي تسويه؟": "If you won a million dollars right now, what's the first thing you'd do?",
    "تحب السهر لو الكعدة من الصبح؟": "Night owl or early bird?", "شنو أكلة ما تمل منها؟": "What dish do you never get tired of?", "شنو آخر أغنية سمعتها؟": "What's the last song you listened to?",
    "لو تگدر تسافر هسه، وين تروح؟": "If you could travel right now, where would you go?", "شنو شي تعلمته متأخر؟": "What did you learn late in life?", "شنو أكثر شي يضحكك؟": "What makes you laugh the most?",
    "لو تگدر تغيّر شي واحد بحياتك، شنو يكون؟": "If you could change one thing in your life, what would it be?", "شنو أحلى ذكرى من طفولتك؟": "What's your best childhood memory?",
    "شنو أغرب أكلة جربتها؟": "What's the strangest food you've tried?", "لو عندك يوم إجازة بدون حدود، شنو تسوي؟": "If you had a day off with no limits, what would you do?",
    "شنو الصفة اللي تحبها بالناس؟": "What trait do you like most in people?", "شنو أول شي تسويه بالصبح؟": "What's the first thing you do in the morning?",
    "لو تقدر تتعلم مهارة بيوم، شنو تختار؟": "If you could master a skill overnight, what would you pick?", "شنو أجمل مكان رحت إله؟": "What's the most beautiful place you've been to?",
    "شنو أكثر شي تندم عليه؟": "What do you regret the most?", "شنو الفلم اللي تعيد مشاهدته؟": "What movie do you rewatch?", "تحب الصيف لو الشتا ولماذا؟": "Summer or winter, and why?",
    "شنو أحلى هدية انطيتها أو انطوك؟": "What's the best gift you gave or received?", "شنو الشي اللي يخليك تضحك بدون سبب؟": "What makes you laugh for no reason?",
    "لو تقابل نفسك قبل 10 سنين، شنو تگله؟": "If you met yourself 10 years ago, what would you say?", "شنو أغرب حلم شفته؟": "What's the weirdest dream you've had?",
    "شنو أكلتك لما تكون حزين؟": "What do you eat when you're sad?", "شنو أحسن نصيحة سمعتها؟": "What's the best advice you've heard?", "شنو هدفك للسنة الجاية؟": "What's your goal for next year?",
    "لو تعيش بأي مدينة بالعالم، وين؟": "If you could live in any city in the world, where?", "شنو شي بسيط يفرحك؟": "What simple thing makes you happy?",
    "شنو أغنية ترجعك لذكرى معينة؟": "What song takes you back to a certain memory?", "شنو أسوأ شي صار بيوم دراستك؟": "What's the worst thing that happened on a school day?",
    "لو تگدر تلتقي بأي شخص، منو؟": "If you could meet anyone, who?", "شنو الشي اللي تتمنى تتعلمه من جديد؟": "What would you love to learn from scratch?",
    "شنو أكثر كلمة تستخدمها؟": "What word do you use the most?", "تفضل الصحبة لو الوحدة؟": "Company or solitude?", "شنو أول شي تشتريه لو ربحت فلوس؟": "What's the first thing you'd buy if you won money?",
    "شنو أحلى وقت باليوم عندك؟": "What's your favorite time of day?", "شنو آخر شي ضحكك من قلبك؟": "What last made you laugh out loud?", "شنو أكثر شي تخاف منه؟": "What are you most afraid of?",
    // ---- أسئلة التحدي ----
    "شنو أكبر كوكب بالمجموعة الشمسية؟": "What's the largest planet in the solar system?", "المشتري": "Jupiter", "زحل": "Saturn", "الأرض": "Earth",
    "كم قلب عند الأخطبوط؟": "How many hearts does an octopus have?", "كم لون بقوس قزح؟": "How many colors in a rainbow?", "شنو عاصمة اليابان؟": "What's the capital of Japan?",
    "طوكيو": "Tokyo", "سيول": "Seoul", "بكين": "Beijing", "أي معدن سائل بدرجة الحرارة العادية؟": "Which metal is liquid at room temperature?", "الحديد": "Iron", "الزئبق": "Mercury", "النحاس": "Copper",
    "شنو أكبر محيط بالعالم؟": "What's the largest ocean?", "الأطلسي": "Atlantic", "الهندي": "Indian", "الهادي": "Pacific",
    "كم لاعب يلعب من كل فريق بكرة القدم داخل الملعب؟": "How many players per team are on the pitch in football?", "منو رسم الموناليزا؟": "Who painted the Mona Lisa?",
    "فان گوخ": "Van Gogh", "دافنشي": "Da Vinci", "بيكاسو": "Picasso", "شنو أصغر كوكب بالمجموعة الشمسية؟": "What's the smallest planet in the solar system?", "المريخ": "Mars", "الزهرة": "Venus", "عطارد": "Mercury",
    "شنو عاصمة مصر؟": "What's the capital of Egypt?", "القاهرة": "Cairo", "الاسكندرية": "Alexandria", "الجيزة": "Giza", "كم ثانية بالدقيقة؟": "How many seconds in a minute?",
    "شنو أكبر قارة بالعالم؟": "What's the largest continent?", "أفريقيا": "Africa", "أوروبا": "Europe", "آسيا": "Asia", "أي كوكب يسمونه الكوكب الأحمر؟": "Which planet is called the Red Planet?", "نبتون": "Neptune",
    "شنو أطول حيوان بالعالم؟": "What's the tallest animal?", "الفيل": "Elephant", "الزرافة": "Giraffe", "الجمل": "Camel", "كم ضلع للمثلث؟": "How many sides does a triangle have?",
    "شنو أسرع حيوان بري؟": "What's the fastest land animal?", "الفهد": "Cheetah", "الأسد": "Lion", "الحصان": "Horse", "H2O هي صيغة...": "H2O is the formula for...", "الملح": "Salt", "الماء": "Water", "الهواء": "Air",
    "أين تقع الأهرامات؟": "Where are the pyramids?", "العراق": "Iraq", "الأردن": "Jordan", "مصر": "Egypt", "كم ساعة باليوم؟": "How many hours in a day?",
    "شنو نهرين العراق الرئيسيين؟": "What are Iraq's two main rivers?", "النيل والفرات": "Nile and Euphrates", "دجلة والفرات": "Tigris and Euphrates", "دجلة والنيل": "Tigris and Nile",
    // ---- أسئلة اليوم (تتكرر من أعلى) ----
    // ---- الرسم ----
    // ---- الزجاجة ----
    "اكتب رسالة مجهولة وارميها. شخص عشوائي يلتقطها ويرد عليك. تشتغل حتى إذا ماكو أحد متصل.": "Write an anonymous message and throw it. A random person catches it and replies. Works even when nobody is online.",
    "✍️ ارمي زجاجة": "✍️ Throw a bottle", "🎣 التقط زجاجة": "🎣 Catch a bottle", "📬 ردودي": "📬 My replies", "📬 ردودي...": "📬 My replies...",
    "✍️ رسالتك": "✍️ Your message", "اكتب رسالتك المجهولة...": "Write your anonymous message...", "ارمِها 🍾": "Throw it 🍾",
    "وصلت الحد اليومي (3 زجاجات). ارجع باجر 🌙": "Daily limit reached (3 bottles). Come back tomorrow 🌙",
    "انرمت الزجاجة 🌊": "Bottle thrown 🌊", "رجّع بعد شوي من '📬 ردودي' تشوف إذا أحد رد.": "Check '📬 My replies' later to see if anyone replied.",
    "⚠️ ما انرسلت. تأكد من قواعد Firebase الجديدة.": "⚠️ Not sent. Check the new Firebase rules.", "🎣 ندور على زجاجة...": "🎣 Looking for a bottle...",
    "⚠️ ما گدرنا نوصل للزجاجات": "⚠️ Couldn't reach the bottles", "ماكو زجاجات هسه 🌊": "No bottles right now 🌊", "جرّب بعدين، أو ارمي زجاجتك.": "Try later, or throw your own bottle.",
    "🍾 التقطت زجاجة": "🍾 You caught a bottle", "اكتب ردك...": "Write your reply...", "أرسل الرد": "Send reply", "🚩 إبلاغ": "🚩 Report", "🎣 زجاجة ثانية": "🎣 Another bottle",
    "وصل ردك 💌": "Reply sent 💌", "صاحب الزجاجة راح يشوفه.": "The bottle's owner will see it.", "⚠️ ما انرسل الرد.": "⚠️ Reply wasn't sent.",
    "ماكو ردود بعد.": "No replies yet.", "ما گدرنا نبلّغ": "Couldn't report", "وصل الإبلاغ": "Report sent",
    // ---- غرفة الليل ----
    "طلعني": "Leave", "اكتب للمجموعة": "Type to the group", "اضغط على رسالة شخص حتى تبلّغ عنه 🚩": "Tap someone's message to report them 🚩",
    "ندخلك لغرفة الليل...": "Joining the night room...", "تبلّغ عن هذا الشخص وتخفي رسائله؟": "Report this person and hide their messages?",
    "⚠️ ما گدرنا ندخل. تأكد من قواعد Firebase الجديدة.": "⚠️ Couldn't join. Check the new Firebase rules.",
    // ---- الحائط ----
    "🤫 حائط الاعترافات ": "🤫 Confession wall", "اكتب اعتراف قصير بدون اسم. الناس تتفاعل عليه بإيموجي.": "Write a short confession with no name. People react with emojis.",
    "اكتب اعترافك المجهول...": "Write your anonymous confession...", "انشر 🤫": "Post 🤫", "✅ اننشر اعترافك": "✅ Your confession is posted",
    "وصلت الحد اليومي (اعترافين). ارجع باجر 🌙": "Daily limit reached (2 confessions). Come back tomorrow 🌙",
    "⚠️ ما انرسل. تأكد من قواعد Firebase الجديدة.": "⚠️ Not sent. Check the new Firebase rules.", "⚠️ ما گدرنا نحمّل الحائط. تأكد من قواعد Firebase الجديدة.": "⚠️ Couldn't load the wall. Check the new Firebase rules.",
    "ماكو اعترافات بعد. كون أول واحد!": "No confessions yet. Be the first!", "تبلّغ عن هذا الاعتراف؟": "Report this confession?",
    "وصل الإبلاغ وانخفى الاعتراف عندك.": "Report sent and the confession is hidden for you.",
    // ---- الساعة ----
    "🔥 ساعة صدفة شغالة هسه! الكل يدخل ويدور على غريب": "🔥 Sodfa Hour is on now! Everyone's here looking for a stranger",
    // ---- القواعد ----
    "⚠️ الألعاب تحتاج قواعد Firebase الجديدة": "⚠️ Games need the new Firebase rules", "⚠️ التفاعل يحتاج قواعد Firebase الجديدة": "⚠️ Reactions need the new Firebase rules",
    "⚠️ التقييم يحتاج قواعد Firebase الجديدة": "⚠️ Rating needs the new Firebase rules", "⚠️ الحذف يحتاج قواعد Firebase الجديدة": "⚠️ Deleting needs the new Firebase rules",
    "⚠️ الرسم يحتاج قواعد Firebase الجديدة": "⚠️ Drawing needs the new Firebase rules", "⚠️ الصور تحتاج قواعد Firebase الجديدة": "⚠️ Photos need the new Firebase rules",
    "⚠️ يحتاج قواعد Firebase الجديدة": "⚠️ Needs the new Firebase rules"
  };

  // أشكال فيها أرقام أو كلام مدموج
  var PATTERNS = [
    [/^🟢 (\d+) متصلين هسه$/, function (m) { return "🟢 " + m[1] + " online now"; }],
    [/^🔥 (\d+) أيام ورا بعض$/, function (m) { return "🔥 " + m[1] + " days in a row"; }],
    [/^🔥 اليوم الأول بسلسلتك$/, function () { return "🔥 Day one of your streak"; }],
    [/^⏰ ساعة صدفة \(10 مساءً\) بعد (.+)$/, function (m) { return "⏰ Sodfa Hour (10 PM Baghdad) in " + m[1]; }],
    [/^🍾 رسالة بزجاجة \((\d+) جديد\)$/, function (m) { return "🍾 Message in a bottle (" + m[1] + " new)"; }],
    [/^متصل ويا (.*?)\s*\. سلّم عليه 👋$/, function (m) { return "Connected with " + (m[1].indexOf("شخص غريب") === 0 ? "a stranger" + m[1].slice(8) : m[1]) + ". Say hi 👋"; }],
    [/^❓ سؤال اليوم: (.*)$/, function (m) { return "❓ Question of the day: " + tr(m[1]); }],
    [/^🎲 (.*)$/, function (m) { var t = tr(m[1]); return t === m[1] ? null : "🎲 " + t; }],
    [/^✨ اهتمامكم المشترك: (.*)$/, function (m) { return "✨ Shared interests: " + m[1].split("، ").map(tr).join(", "); }],
    [/^🎀 اخترت شكل: (.*)$/, function (m) { return "🎀 Style selected: " + tr(m[1]); }],
    [/^دورك \((.)\)$/, function (m) { return "Your turn (" + m[1] + ")"; }],
    [/^(?:تلميح: (.*)  \|  )?(\d+) حروف$/, function (m) { return (m[1] ? "Hint: " + m[1] + "  |  " : "") + m[2] + " letters"; }],
    [/^الكلمة: (.*)$/, function (m) { return "The word: " + m[1]; }],
    [/^آخر محاولة: (.*) ❌ \((\d+)\)$/, function (m) { return "Last try: " + m[1] + " ❌ (" + m[2] + ")"; }],
    [/^أنت: (.*)  \|  الغريب: (.*)$/, function (m) { return "You: " + m[1] + "  |  Stranger: " + m[2]; }],
    [/^أنت (.*)  \|  الغريب (.*)$/, function (m) { return "You " + m[1] + "  |  Stranger " + m[2]; }],
    [/^نتيجتك (\d)\/5  \|  الغريب (\d)\/5$/, function (m) { return "Your score " + m[1] + "/5  |  Stranger " + m[2] + "/5"; }],
    [/^\((\d)\/5\) (.*)$/, function (m) { return "(" + m[1] + "/5) " + tr(m[2]); }],
    [/^↩️ ترد على: (.*)$/, function (m) { return "↩️ Replying to: " + m[1]; }],
    [/^رسالتك: (.*)$/, function (m) { return "Your message: " + m[1]; }],
    [/^الرد: (.*)$/, function (m) { return "Reply: " + m[1]; }],
    [/^الجملة كانت: (.*)$/, function (m) { return "The statement was: " + tr(m[1]); }],
    [/^اكتب أول (.*) يخطر ببالك$/, function (m) { return "Type the first " + tr(m[1]) + " that comes to mind"; }],
    [/^👥 (\d+) بالغرفة\. اكتب بأدب، وممنوع الروابط\.$/, function (m) { return "👥 " + m[1] + " in the room. Be polite. No links."; }],
    [/^🎭 نفس الغرفة: (.*)$/, function (m) { return "🎭 Same room: " + tr(m[1]); }],
    [/^متصل ويا (.*)$/, function (m) { return "Connected with " + m[1]; }]
  ];

  function tr(s) {
    if (LANG !== "en" || typeof s !== "string") return s;
    var t = s.trim();
    if (!t) return s;
    var hit = Object.prototype.hasOwnProperty.call(EN, t) ? EN[t] : null;
    if (hit === null) {
      for (var i = 0; i < PATTERNS.length; i++) {
        var m = t.match(PATTERNS[i][0]);
        if (m) { var r = PATTERNS[i][1](m); if (r) { hit = r; break; } }
      }
    }
    return hit === null ? s : s.replace(t, hit);
  }
  window.tr = tr;

  function langButton() {
    var b = document.getElementById("langbtn");
    if (!b) return;
    b.textContent = LANG === "en" ? "🌍 عربي" : "🌍 English";
    b.onclick = function () { try { localStorage.setItem("lang", LANG === "en" ? "ar" : "en"); } catch (e) {} location.reload(); };
  }
  function boot() {
    langButton();
    if (LANG !== "en") return;
    translateAll();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();

  function translateAll() {
  document.title = "Sodfa | Anonymous random chat for Iraqis and Arabs";
  var USER_SKIP = "#chat .msg:not(.deleted), #gchat, #bottle .box, #wall .box, .msg .q, input, textarea, select, script, style";
  function skip(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (el.closest(".imgnote, .gl")) return false;
    return !!el.closest(USER_SKIP);
  }
  function fixNode(n) {
    if (n.nodeType === 3) {
      if (skip(n)) return;
      var v = tr(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      var attrs = ["placeholder", "aria-label"];
      if (n.matches && n.matches("input,textarea,button,canvas")) attrs.forEach(function (a) { var v = n.getAttribute(a); if (v) { var t = tr(v); if (t !== v) n.setAttribute(a, t); } });
      for (var c = n.firstChild; c; c = c.nextSibling) fixNode(c);
      if (n.querySelectorAll) n.querySelectorAll("[placeholder],[aria-label]").forEach(function (e) { attrs.forEach(function (a) { var v = e.getAttribute(a); if (v) { var t = tr(v); if (t !== v) e.setAttribute(a, t); } }); });
    }
  }
  fixNode(document.body);
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === "characterData") fixNode(m.target);
      else if (m.type === "attributes") { var v = m.target.getAttribute(m.attributeName); if (v) { var t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else m.addedNodes.forEach(fixNode);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label"] });

  }
  if (LANG === "en") {
    var oc = window.confirm, oa = window.alert;
    window.confirm = function (m) { return oc.call(window, tr(m)); };
    window.alert = function (m) { return oa.call(window, tr(m)); };
  }
})();
