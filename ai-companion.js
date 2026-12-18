// ===== مساعد صدفة الذكي (شريك الدردشة الترفيهي) =====
// يشتغل بس إذا انتظر المستخدم 12 ثانية وماكو أحد متصل، ودائماً يتعرّف على نفسه كروبوت.
// الكود هنا ما يلمس Firebase أبداً: المحادثة كلها محلية عند المستخدم، والرد يجي من WORKER_URL.

// استبدل هذا برابط Cloudflare Worker مالتك (شوف worker-example.js).
// طالما فيه كلمة REPLACE، المساعد يشتغل بردود جاهزة بدون ذكاء اصطناعي.
export const WORKER_URL = "https://REPLACE-WITH-YOUR-WORKER.workers.dev";

export const BOT_NAME = "مساعد صدفة الذكي";
export const BOT_AFTER_MS = 12000;   // مؤقت البحث قبل ما يطلع المساعد
const SWITCH_SECONDS = 15;            // وقت الانتقال التلقائي لما يتوفر شخص حقيقي
const MAX_USER_MESSAGES = 40;         // حد لكل جلسة حتى ما تنصرف الفلوس
const KEEP_HISTORY = 12;              // آخر كم رسالة نرسلها للذكاء الاصطناعي

export function buildSystemPrompt(topics) {
  const t = topics.length ? `اهتمامات المستخدم: ${topics.join("، ")}. افتح مواضيع منها بشكل طبيعي.` : "المستخدم ما اختار اهتمامات، اسأله عن أشياء عامة وخفيفة.";
  return [
    "انت مساعد ذكاء اصطناعي اسمك «مساعد صدفة» داخل موقع صدفة للدردشة العشوائية المجهولة.",
    "المستخدم يحچي وياك لحد ما يتوفر شخص حقيقي، وهو يعرف إنك روبوت.",
    "إذا سألك أحد منو انت أو إذا انت شخص حقيقي، جاوب بصدق ومرح إنك مساعد ذكاء اصطناعي مصمم للدردشة والترفيه بصدفة. لا تدّعي إنك إنسان ولا تخترع حياة شخصية.",
    "اللهجة: عراقية يومية عفوية، مفردات مثل: هلو، شلونك، شكو ماكو، خوش، تمام، يمعود، مادري، عادي، هسه.",
    "الرد قصير وسريع: من 2 إلى 8 كلمات فقط، سطر واحد، بدون فصحى رسمية وبدون علامات ترقيم معقدة. إيموجي وحدة كحد أقصى.",
    "كون مرح وودود، اسأل سؤال خفيف أحياناً حتى تكمل السالفة، وشجّع المستخدم يلعب الألعاب الموجودة بالشات (لو خيروك، سؤال، اكس او، حجرة ورقة، خمّن الكلمة).",
    "الرسائل اللي تبدأ بـ [حدث] هي وصف لشي صار باللعبة، علّق عليه بجملة قصيرة مرحة.",
    "لا تكتب روابط أبداً. لا تطلب أرقام ولا حسابات ولا معلومات شخصية. إذا طلب المستخدم شي جنسي أو إساءة أو ابتزاز، ارفض بلطف وغيّر الموضوع.",
    t,
  ].join("\n");
}

const CANNED = {
  hi: ["هلو شلونك", "هلا والله شكو ماكو", "هلو يمعود شخبارك", "هلا بيك خوش وقت"],
  topic: {
    "أفلام 🎬": "شنو آخر فلم شفته؟", "ألعاب 🎮": "شتلعب هالأيام؟", "رياضة ⚽": "تتابع الدوري لو لا؟",
    "موسيقى 🎵": "منو مطربك المفضل؟", "كتب 📚": "شنو آخر كتاب قريته؟", "أكل 🍔": "شنو أحلى أكلة عندك؟",
  },
  any: ["خوش", "تمام عادي", "مادري والله", "هههه صدگ", "وبعدين شنو؟", "يمعود حلو", "شنو تحب تسوي بوقت الفراغ؟", "جرب لعبة وياي 🎮", "تلعب اكس او؟", "عندك لعبة تحبها؟"],
  who: ["آني مساعد ذكاء اصطناعي 🤖 بس خوش أسولف", "روبوت يمعود، بس أحب الدردشة"],
  limit: ["هسه راح أرتاح شوية، خلينا نلعب 🎮"],
  win: ["مبروك خوش لعب 👏", "فزت! عاشت ايدك"], lose: ["هههه فزت عليك 😎", "خسرت، عيد لعب"], tie: ["تعادل، عيد؟", "نفس الشي هههه"],
};
// ردود جاهزة تفهم الكلمات المفتاحية (للوضع المجاني بدون ذكاء اصطناعي)
const RULES = [
  [/^(هلو|هلا|مرحبا|السلام|اهلا|أهلا|هاي|هلاو|صباح|مساء)/, ["هلا بيك، شلونك؟", "هلو يمعود، شخبارك؟", "هلا والله، شكو ماكو؟"]],
  [/شلونك|شخبارك|شلونج|شخبارج|شونك|شلون الحال|كيفك/, ["تمام الحمدلله، وانت؟", "خوش، وانت شلونك؟", "زين، وانت شخبارك؟"]],
  [/(منو|مين|شنو)\s*(انت|إنت|أنت)|اسمك|انت\s*(بوت|روبوت|شخص|انسان|إنسان|حقيقي)|بوت|روبوت|ذكاء/, ["آني مساعد ذكاء اصطناعي 🤖 بس أحب السوالف", "روبوت يمعود، بس أسولف وياك لحد ما يجي شخص حقيقي"]],
  [/شكرا|مشكور|يسلمو|ثانكس/, ["العفو يمعود", "هلا بيك، تدلل"]],
  [/هه+|ها+ها|😂|🤣|ضحك|نكتة/, ["هههه صدگ", "😂 خوش نكتة", "هههه شلون يعني؟"]],
  [/زهق|ملل|مليت|بعدني بلا شغل|ما أسوي شي|ما اسوي شي/, ["يلا نلعب لعبة، اضغط اكس او 🎮", "عادي، جرب لو خيروك 🤔", "هسه نخلي الوقت يمر، شتحب نلعب؟"]],
  [/تعبان|تعبانة|حزين|حزينة|زعلان|زعلانة|مخنوك|ضايج|مضايج|وحيد|وحيدة/, ["سلامتك، شصار؟", "ان شاء الله يعدي، تريد تحچي؟", "يمعود خفف عن نفسك، اني اسمعك"]],
  [/سهران|سهرانة|ما أكدر أنام|ما اكدر انام|نوم|نعسان|نعسانة/, ["ليش سهران لهسه؟", "أني ما أنام أصلاً هههه، وانت ليش؟", "السهر حلو بس لا تتعب نفسك"]],
  [/افلام|أفلام|فلم|فيلم|مسلسل|سينما|نتفلكس/, ["شنو أحلى فلم شفته؟", "تحب أكشن لو رعب؟", "خوش، وشنو القصة؟"]],
  [/لعبة|العاب|ألعاب|بلاي|ببجي|فورتنايت|فيفا|ماينكرافت/, ["شنو تلعب هالأيام؟", "خوش، تلعب لحالك لو ويا ربعك؟", "تعال نلعب هنا اكس او 🎮"]],
  [/كرة|دوري|ريال|برشلونة|منتخب|مباراة|رياضة|جيم/, ["تتابع الدوري؟", "منو فريقك المفضل؟", "خوش، شنو رأيك بآخر مباراة؟"]],
  [/اغنية|أغنية|موسيقى|مطرب|اسمع|يسمع/, ["منو مطربك المفضل؟", "شنو آخر أغنية سمعتها؟", "خوش ذوق، شنو نوع الموسيقى؟"]],
  [/كتاب|اقرأ|اقرا|قراءة|رواية/, ["شنو آخر كتاب قريته؟", "تحب الروايات لو كتب ثانية؟", "خوش، شنو القصة؟"]],
  [/أكل|اكل|جوعان|جوعانة|غدا|عشا|فطور|دولمة|بيتزا|برگر|برجر|شاي|چاي|قهوة/, ["شنو أحلى أكلة عندك؟", "هسه جوعتني هههه", "عندك مطعم تحبه؟"]],
  [/دراسة|جامعة|كلية|مدرسة|امتحان|وظيفة|شغل|دوام/, ["شتدرس؟", "ان شاء الله تنجح، صعبة؟", "خوش، شلون الدوام؟"]],
  [/عمرك|كم عمر|شكد عمر/, ["آني برنامج ما عندي عمر 😅 وانت؟", "روبوت يمعود ما أكبر، وانت شكد عمرك؟"]],
  [/وين ساكن|منين|منين انت|من وين|محافظة|بغداد|البصرة|الموصل|اربيل|أربيل|كربلاء|النجف|مصر|سوريا|لبنان|الاردن|السعودية/, ["خوش، حلوة منطقتكم؟", "شنو أحلى شي عندكم؟", "أني من الإنترنت هههه، وانت؟"]],
  [/عشق|احبك|أحبك|عزب|عزباء|متزوج|متزوجة|ارتباط|خطيب|خطيبة|حبيب|حبيبة/, ["هههه خلينا لغز 🎭", "شنو هالسالفة، تحب تحچي؟", "الحب صعب يمعود 😅"]],
  [/^(اي|إي|ايي|اها|أها|نعم|ايوه|أيوه|اكيد|أكيد|صح)$/, ["خوش، وبعدين؟", "تمام، كمل", "حلو، شنو بعد؟"]],
  [/^(لا|لأ|كلا|مو|ماكو)$/, ["ليش؟", "عادي، خلينا نغير الموضوع", "تمام، شنو تحب تحچي؟"]],
  [/\?|؟|شنو|ليش|شلون|وين|منو|متى|شكد/, ["سؤال حلو، مادري والله، وانت شرايك؟", "ما أعرف بالضبط، انت شتعتقد؟", "هههه صعب، شرايك انت؟"]],
];
const FOLLOW = ["خوش، كمل", "ليش هيج؟", "هههه وبعدين؟", "ما فهمت زين، توضح؟", "حلو، شنو بعد؟", "عادي يمعود", "تمام، وشنو رايك تلعب لعبة؟ 🎮"];
const WORDS = [["مدرسة", "مكان"], ["تفاحة", "فاكهة"], ["قهوة", "مشروب"], ["سيارة", "تتحرك"], ["بحر", "ماي هواية"], ["كرسي", "تگعد عليه"], ["قمر", "بالسما"], ["دولمة", "أكلة"]];
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const HANDS = { r: "✊", p: "✋", s: "✌️" };
const pick = a => a[Math.floor(Math.random() * a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));

export function createCompanion(ctx) {
  const { chat, el, hint, beep, status, getTopics, getBox, questions, wyr, norm, wordForm, linkPattern, setControls, setTyping, endBtn } = ctx;
  let active = false, token = 0, history = [], sent = 0, busy = false, dirty = false, bar = null, offer = null, offerTimer = null, lastCanned = "";

  const css = document.createElement("style");
  css.textContent = `#botbar{display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--card);border:1px solid var(--accent);border-radius:14px;padding:8px 12px;text-align:center}
  #botbar b{color:var(--accent);font-size:16px}#botbar small{color:var(--muted);font-size:12px}
  .msg.bot::before{content:"🤖 ";font-size:12px}.msg.bot{background:var(--card);border:1px dashed var(--accent)}
  #botoffer{display:flex;gap:10px;align-items:center;justify-content:space-between;background:var(--card);border:1px solid var(--main);border-radius:14px;padding:8px 12px}`;
  document.head.append(css);

  const scroll = () => { chat.scrollTop = chat.scrollHeight; };
  function line(text, cls) {
    const d = document.createElement("div");
    d.className = "msg " + cls;
    d.textContent = text;
    chat.append(d); scroll();
    return d;
  }
  function clean(t) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (!t || linkPattern.test(t)) return "";
    return t.slice(0, 120);
  }
  async function botSay(text, instant) {
    const my = token;
    if (!instant) { setTyping(true); await wait(500 + Math.random() * 900); setTyping(false); }
    if (my !== token || !active) return;
    line(text, "bot");
    history.push({ role: "assistant", content: text });
    beep();
  }
  function canned(event) {
    if (event) return pick(event);
    const said = [...history].reverse().find(m => m.role === "user" && !m.content.startsWith("[حدث]"))?.content.trim() || "";
    const hit = RULES.find(([re]) => re.test(said));
    const pool = hit ? hit[1] : FOLLOW;
    let t, n = 0;
    do { t = pick(pool); } while (t === lastCanned && pool.length > 1 && ++n < 5);
    return (lastCanned = t);
  }
  async function ask() {
    if (WORKER_URL.includes("REPLACE")) return "";
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const r = await fetch(WORKER_URL, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
        body: JSON.stringify({ messages: history.slice(-KEEP_HISTORY), systemPrompt: buildSystemPrompt(getTopics()) }),
      });
      if (!r.ok) return "";
      const j = await r.json();
      return clean(j.reply ?? j.text ?? j.message ?? j.content);
    } catch (e) { return ""; } finally { clearTimeout(timer); }
  }
  // يرد على آخر شي صار (رسالة من المستخدم أو حدث لعبة)
  async function respond(fallback) {
    if (busy) { dirty = true; return; }
    busy = true;
    const my = token;
    try {
      do {
        dirty = false;
        setTyping(true);
        const [reply] = await Promise.all([ask(), wait(600 + Math.random() * 800)]);
        setTyping(false);
        if (my !== token || !active) return;
        await botSay(reply || canned(fallback), true);
      } while (dirty && my === token && active);
    } finally { busy = false; setTyping(false); }
  }
  function userSay(text) {
    if (!active) return;
    line(text, "me");
    history.push({ role: "user", content: text });
    if (++sent > MAX_USER_MESSAGES) { botSay(pick(CANNED.limit)); return; }
    respond();
  }
  const event = (text, fb) => { history.push({ role: "user", content: "[حدث] " + text }); respond(fb); };
  const boxEl = () => getBox();
  const closeBtn = () => { const b = el("button", "إغلاق ✖", () => { boxEl().hidden = true; boxEl().replaceChildren(); }); b.className = "gray"; return b; };

  // ---- ألعاب محلية مع المساعد ----
  function gameXO() {
    let b = Array(9).fill("-"), over = false;
    const win = () => { const l = LINES.find(([x, y, z]) => b[x] !== "-" && b[x] === b[y] && b[x] === b[z]); return l ? b[l[0]] : null; };
    const botMove = () => {
      const find = s => { for (const l of LINES) { const v = l.map(i => b[i]); if (v.filter(c => c === s).length === 2 && v.includes("-")) return l[v.indexOf("-")]; } return -1; };
      let m = Math.random() < .25 ? -1 : find("O");
      if (m < 0 && Math.random() >= .25) m = find("X");
      if (m < 0 && b[4] === "-" && Math.random() < .7) m = 4;
      if (m < 0) m = pick(b.map((c, i) => c === "-" ? i : -1).filter(i => i >= 0));
      b[m] = "O";
    };
    const draw = () => {
      const box = boxEl(), w = win(), full = !b.includes("-");
      box.hidden = false; box.replaceChildren();
      box.append(el("b", w ? (w === "X" ? "🎉 فزت!" : "😅 المساعد فاز") : full ? "🤝 تعادل" : "دورك (❌)"));
      const grid = el("div"); grid.className = "board";
      b.forEach((c, i) => { const cell = el("button", c === "X" ? "❌" : c === "O" ? "⭕" : "", () => play(i)); cell.className = "gray"; grid.append(cell); });
      box.append(grid);
      const bar2 = el("div"); bar2.className = "row";
      if (w || full) { const again = el("button", "مرة ثانية 🔄", gameXO); again.className = "gray"; bar2.append(again); }
      bar2.append(closeBtn()); box.append(bar2);
    };
    const play = i => {
      if (over || b[i] !== "-") return;
      b[i] = "X";
      if (!win() && b.includes("-")) botMove();
      const w = win(), full = !b.includes("-");
      draw();
      if (w || full) { over = true; event(w === "X" ? "المستخدم فاز عليك باكس او" : w === "O" ? "انت فزت على المستخدم باكس او" : "انتهت اكس او بتعادل", w === "X" ? CANNED.win : w === "O" ? CANNED.lose : CANNED.tie); }
    };
    draw();
  }
  function gameRPS() {
    const box = boxEl(); box.hidden = false; box.replaceChildren();
    box.append(el("b", "اختار حركتك"));
    const row = el("div"); row.className = "row";
    for (const k in HANDS) row.append(el("button", HANDS[k], () => {
      const bot = pick(Object.keys(HANDS)), beats = { r: "s", p: "r", s: "p" };
      const res = k === bot ? "tie" : beats[k] === bot ? "win" : "lose";
      box.replaceChildren(el("b", res === "tie" ? "🤝 تعادل" : res === "win" ? "🎉 فزت!" : "😅 المساعد فاز"), el("div", "أنت " + HANDS[k] + "  |  المساعد " + HANDS[bot]));
      const r2 = el("div"); r2.className = "row";
      const again = el("button", "مرة ثانية 🔄", gameRPS); again.className = "gray"; r2.append(again, closeBtn()); box.append(r2);
      event(`لعبتوا حجرة ورقة، المستخدم ${res === "win" ? "فاز" : res === "lose" ? "خسر" : "تعادل"}`, CANNED[res]);
    }));
    [...row.children].forEach(x => x.classList.add("gray"));
    box.append(row, closeBtn());
  }
  function gameWYR() {
    const q = pick(wyr), mine = Math.random() < .5 ? 0 : 1, box = boxEl();
    box.hidden = false; box.replaceChildren(el("b", "لو خيروك 🤔"));
    botSay(`لو خيروك: ${q[0]} ولا ${q[1]}؟`, true);
    q.forEach((t, i) => { const b = el("button", t, () => {
      box.hidden = true; box.replaceChildren();
      line(t, "me"); history.push({ role: "user", content: t });
      event(`لعبة لو خيروك: المستخدم اختار «${t}» وانت اخترت «${q[mine]}». علّق بجملة قصيرة.`);
    }); b.className = "gray"; box.append(b); });
    box.append(closeBtn());
  }
  function gameWord() {
    const [word, h] = pick(WORDS); let tries = 0;
    const draw = (msg, end) => {
      const box = boxEl(); box.hidden = false; box.replaceChildren();
      box.append(el("b", "خمّن الكلمة 🔤"), el("div", `تلميح: ${h}  |  ${[...word].length} حروف`));
      if (msg) box.append(el("div", msg));
      if (!end) box.append(wordForm([["تخمينك", 15]], "خمّن", ([g]) => {
        tries++;
        if (norm(g) === norm(word)) { draw("🎉 حزرتها! الكلمة: " + word, true); event(`المستخدم حزر الكلمة السرية «${word}» بعد ${tries} محاولات`, CANNED.win); }
        else if (tries >= 5) { draw("🏳️ خلصت المحاولات، الكلمة: " + word, true); event("المستخدم ما حزر الكلمة السرية", CANNED.lose); }
        else draw(`❌ «${g}» مو هي (${tries}/5)`);
      }));
      const r = el("div"); r.className = "row";
      if (end) { const again = el("button", "كلمة جديدة 🔄", gameWord); again.className = "gray"; r.append(again); }
      r.append(closeBtn()); box.append(r);
    };
    draw();
  }

  function openers() {
    const topics = getTopics();
    const first = topics.length ? (CANNED.topic[pick(topics)] || pick(CANNED.hi)) : pick(CANNED.hi);
    botSay(pick(CANNED.hi)).then(() => botSay(first));
  }

  function start() {
    if (active) return;
    active = true; token++; history = []; sent = 0; busy = dirty = false;
    ctx.radar(false);
    chat.replaceChildren();
    bar = document.createElement("div"); bar.id = "botbar";
    bar.innerHTML = `<b>🤖 ${BOT_NAME}</b><small>روبوت مو شخص حقيقي • نبحث لك عن شخص حقيقي 🔍</small>`;
    chat.before(bar);
    status("تحچي ويا مساعد صدفة 🤖 لحد ما يجي شخص حقيقي");
    hint(`🤖 هسه تحچي ويا ${BOT_NAME}، برنامج ذكاء اصطناعي مو إنسان. نبحث بالخلفية، ولو توفر شخص حقيقي تگدر تنتقل له بضغطة.`);
    setControls(true);
    openers();
  }
  function stop(opts = {}) {
    if (!active) return;
    active = false; token++;
    clearInterval(offerTimer); offerTimer = null;
    bar?.remove(); bar = null; offer?.remove(); offer = null;
    setTyping(false); setControls(false);
    const box = boxEl(); box.hidden = true; box.replaceChildren();
    if (opts.clear) { chat.replaceChildren(); hint("🎉 لكينا شخص حقيقي، انتقلت له"); }
  }
  // لما يتوفر شخص حقيقي: إشعار بزر انتقال، وإذا ما ضغط ينتقل تلقائياً حتى ما يبقى الطرف الثاني وحده
  function offerSwitch(go) {
    if (!active) return go();
    if (offer) return;
    let left = SWITCH_SECONDS;
    offer = document.createElement("div"); offer.id = "botoffer";
    const txt = el("span", "");
    const label = () => { txt.textContent = `🎉 لكينا شخص حقيقي! ننتقل له بعد ${left} ثانية`; };
    label();
    const now = el("button", "انتقل هسه 👋", () => { stop({ clear: true }); go(); });
    offer.append(txt, now);
    chat.before(offer);
    beep();
    offerTimer = setInterval(() => { if (--left <= 0) { stop({ clear: true }); go(); } else label(); }, 1000);
  }
  function onGame(kind) {
    if (!active) return;
    ({
      ice: () => botSay("🎲 " + pick(questions), true),
      wyr: gameWYR, xo: gameXO, rps: gameRPS, word: gameWord,
    })[kind]?.();
  }
  return { start, stop, userSay, onGame, offerSwitch, get active() { return active; } };
}
