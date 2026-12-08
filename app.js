"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

/* Fallback copy of data/lessons.json so local file:// preview works identically to Vercel */
const FALLBACK_LESSONS = [
  {
    id: "be-verbs",
    unit: "Unit 1",
    title: "Be 動詞入門",
    level: "A1",
    summary: "am / is / are 的基本用法",
    knowledge: {
      title: "be 動詞：am、is、are",
      description: "be 動詞要依主詞改變形式，可用來表達身分、狀態或位置。",
      rules: [
        "I → am，例如 I am a student.",
        "He / She / It → is，例如 She is happy.",
        "You / We / They → are，例如 They are friends."
      ]
    },
    questions: [
      {
        id: "b1",
        question: "I ___ a student.",
        options: ["am", "is", "are", "be"],
        answer: 0,
        explanation: "主詞是 I 時，現在式 be 動詞要使用 am。完整句子是 I am a student."
      },
      {
        id: "b2",
        question: "She ___ happy.",
        options: ["am", "is", "are", "be"],
        answer: 1,
        explanation: "主詞 She 是第三人稱單數，所以要搭配 is。完整句子是 She is happy."
      },
      {
        id: "b3",
        question: "They ___ my friends.",
        options: ["am", "is", "are", "be"],
        answer: 2,
        explanation: "主詞 They 是複數，應搭配 are。完整句子是 They are my friends."
      }
    ]
  },
  {
    id: "simple-present",
    unit: "Unit 2",
    title: "現在簡單式",
    level: "A1–A2",
    summary: "習慣、日常與第三人稱單數",
    knowledge: {
      title: "Simple Present：現在簡單式",
      description: "描述習慣、日常生活或一般事實。肯定句使用原形動詞；第三人稱單數通常要加 -s 或 -es。",
      rules: [
        "I / You / We / They + 原形動詞，例如 We play soccer.",
        "He / She / It + 動詞 -s / -es，例如 He goes to school.",
        "疑問句常用 Do / Does；Does 後面的動詞使用原形，例如 Does she like English?"
      ]
    },
    questions: [
      {
        id: "s1",
        question: "He ___ to school every day.",
        options: ["go", "goes", "going", "gone"],
        answer: 1,
        explanation: "He 是第三人稱單數，go 要改成 goes。"
      },
      {
        id: "s2",
        question: "We ___ basketball on weekends.",
        options: ["plays", "playing", "play", "played"],
        answer: 2,
        explanation: "主詞 We 是複數，現在簡單式使用動詞原形 play。"
      },
      {
        id: "s3",
        question: "Does she ___ English?",
        options: ["likes", "like", "liked", "liking"],
        answer: 1,
        explanation: "有助動詞 Does 時，後面的主要動詞要用原形 like，不能使用 likes。"
      }
    ]
  }
];

/* FCA-aligned Knowledge Point Graph (connects directly to in-lesson popup remedy!) */
const CONCEPT_NODES = [
  {
    id: "kp-subject-be",
    code: "K1 · 基礎核心",
    title: "主詞與 Be 動詞配對",
    lessonId: "be-verbs",
    prereqs: [],
    relation: "前置核心：辨別第一人稱 (I)、第三人稱單數與複數主詞",
    detail: "能區分單數主詞（He/She/It/人名）與複數主詞（You/We/They/兩個人以上），不只是 Be 動詞的規則，更是後面學現在簡單式動詞變化的共同地基。",
    remedy: "先找出句子的主詞是單數還是複數：I→am、單數→is、複數→are。",
    rules: [
      "I → am（例如：I am a junior high student.）",
      "He / She / It / 單數名詞 → is（例如：My sister is very excited.）",
      "You / We / They / 複數名詞 → are（例如：Tom and Amy are in Class 802.）"
    ]
  },
  {
    id: "kp-third-singular",
    code: "K2 · 進階銜接",
    title: "第三人稱單數動詞變化",
    lessonId: "simple-present",
    prereqs: ["kp-subject-be"],
    relation: "承接 K1：三單主詞搭配一般動詞需加 -s / -es",
    detail: "延續 K1 的主詞判斷，當句子描述習慣或事實且主詞為 He / She / It / 單數人名時，一般動詞字尾必須加 -s 或 -es（例如 go → goes, study → studies）。",
    remedy: "先回想 K1 判斷主詞是否為「第三人稱單數」，是的話一般動詞要加 -s / -es。",
    rules: [
      "I / You / We / They + 原形動詞（例如：We play basketball on weekends.）",
      "He / She / It + 動詞 -s / -es（例如：He goes to school by bus every morning.）",
      "常搭配頻率副詞或時間：every day、on weekends、usually。"
    ]
  },
  {
    id: "kp-aux-question",
    code: "K3 · 疑問句型",
    title: "Do / Does 助動詞疑問句",
    lessonId: "simple-present",
    prereqs: ["kp-subject-be", "kp-third-singular"],
    relation: "承接 K1＋K2：Does 出現時，後方主要動詞恢復原形",
    detail: "國中段考超高頻陷阱！當助動詞 Does 已經幫第三人稱單數承擔變化後，後面的主要動詞絕對不能再加 s（正確：Does she like... / 錯誤：Does she likes...）。",
    remedy: "記住「照妖鏡原則」：句子裡出現 Do / Does，後面的動詞一律變回原形！",
    rules: [
      "Do + I / you / we / they + 原形動詞？（例如：Do they live near the station?）",
      "Does + he / she / it + 原形動詞？（例如：Does she practice English after dinner?）",
      "簡答對應：Yes, she does. / No, she doesn't."
    ]
  },
  {
    id: "kp-fca-bridge",
    code: "K4 · 預留擴充（FCA）",
    title: "跨單元複合文法（完成式／條件句）",
    lessonId: null,
    prereqs: ["kp-third-singular", "kp-aux-question"],
    relation: "預留接軌：Dify 知識庫＋FCA 專家概念格",
    detail: "此節點預留串接後端 Dify / FCA 專家知識庫（例如：完成式 Have+Vpp、If 條件句＋助動詞跨單元複合題）。後續教材組與後端補上資料即可自動啟用。",
    remedy: "後續擴充節點，待 Dify 知識庫資料串接後將自動啟用跨單元補救。",
    rules: [
      "範例（完成式）：I have lived in Tokyo for three years.",
      "範例（跨單元條件＋助動詞）：If you need help, you should ask him."
    ]
  }
];

/*
  Mixed-mode Duolingo Levels per Unit!
  Each level mixes: quiz (選擇題), listening (進階情境聽力), listen-scramble (聽寫拖曳含干擾字), scramble (中翻英拖曳), speaking (口說跟讀).
*/
const UNIT_LEVELS = {
  "be-verbs": [
    {
      key: "be-verbs:L1",
      icon: "🌱",
      label: "第 1 關：身分與基本配對",
      sub: "混合：選擇＋聽力＋重組",
      tasks: [
        {
          kind: "quiz",
          id: "b1",
          kpId: "kp-subject-be",
          question: "I ___ a junior high student in Taoyuan.",
          options: ["am", "is", "are", "be"],
          answer: 0,
          hint: "看看句首的主詞是「I（我）」，現在式 Be 動詞只有一個專屬搭檔喔！",
          explanation: "主詞是 I 時，現在式 Be 動詞固定搭配 am。"
        },
        {
          kind: "listening",
          id: "bl1",
          kpId: "kp-subject-be",
          audio: "Tom and his sister are not at home right now. They are at the library.",
          instruction: "仔細聽完這兩句話，請問 Tom 和妹妹現在在哪裡？",
          options: [
            "他們現在都在家裡休息。",
            "他們現在不在家，人在圖書館。",
            "只有 Tom 在圖書館，妹妹在家。",
            "他們正在學校打籃球。"
          ],
          answer: 1,
          hint: "注意聽前半句的「are not at home」以及後半句最後的地點名詞「library」。",
          explanation: "原句：Tom and his sister are not at home right now. They are at the library.（兩個人是複數主詞，搭配 are）。"
        },
        {
          kind: "listen-scramble",
          id: "bls1",
          kpId: "kp-subject-be",
          audio: "She is happy because today is her birthday.",
          answer: "She is happy today.",
          audioOverride: "She is happy today.",
          distractors: ["are", "am"],
          hint: "主詞是第三人稱單數 She，Be 動詞不要選到干擾字 are 或 am！",
          explanation: "正確句子：She is happy today.（are 與 am 是干擾單字，不需要放進去）。"
        },
        {
          kind: "speaking",
          id: "bsp1",
          kpId: "kp-subject-be",
          sentence: "They are my best friends at school.",
          zh: "他們是我在學校最好的朋友。",
          hint: "注意 They 搭配 are，唸清楚 friends 的複數尾音。"
        }
      ]
    },
    {
      key: "be-verbs:L2",
      icon: "🧭",
      label: "第 2 關：單複數陷阱與情境聽寫",
      sub: "混合：選擇＋進階聽寫＋口說",
      tasks: [
        {
          kind: "quiz",
          id: "b2",
          kpId: "kp-subject-be",
          question: "My English teacher and my math teacher ___ very kind to us.",
          options: ["am", "is", "are", "be"],
          answer: 2,
          hint: "別被 teacher 單數騙了！用 and 連接了「兩位老師」，主詞是單數還是複數？",
          explanation: "My English teacher and my math teacher 是兩個人（複數主詞），所以要搭配 are。"
        },
        {
          kind: "listening",
          id: "bl2",
          kpId: "kp-subject-be",
          audio: "Is your brother ready for the math test? No, he is still studying in his room.",
          instruction: "聽完對話，哪一個敘述是正確的？",
          options: [
            "哥哥已經準備好數學考試了。",
            "哥哥還沒準備好，還在房間裡唸書。",
            "哥哥現在不在房間裡。",
            "他們正在討論英文考試。"
          ],
          answer: 1,
          hint: "抓關鍵字：Is your brother ready...? No, he is still studying...",
          explanation: "原句：Is your brother ready for the math test? No, he is still studying in his room."
        },
        {
          kind: "listen-scramble",
          id: "bls2",
          kpId: "kp-subject-be",
          audioOverride: "My parents are busy on Monday.",
          answer: "My parents are busy on Monday.",
          distractors: ["is", "in"],
          hint: "parents 是複數名詞（父母兩人），星期幾前面介系詞要用 on。",
          explanation: "正確句子：My parents are busy on Monday.（is 與 in 為干擾字）。"
        },
        {
          kind: "speaking",
          id: "bsp2",
          kpId: "kp-subject-be",
          sentence: "Is the library open on Sunday?",
          zh: "圖書館星期天有開放嗎？",
          hint: "疑問句把 Be 動詞 Is 移到句首，句尾語調微微上揚。"
        }
      ]
    }
  ],
  "simple-present": [
    {
      key: "simple-present:L1",
      icon: "⚡",
      label: "第 1 關：日常習慣與三單變化",
      sub: "混合：選擇＋聽力＋重組＋口說",
      tasks: [
        {
          kind: "quiz",
          id: "s1",
          kpId: "kp-third-singular",
          question: "Kevin ___ to school by bus every morning.",
          options: ["go", "goes", "going", "is go"],
          answer: 1,
          hint: "主詞 Kevin 是第三人稱單數（等同 He），且有 every morning 表日常習慣，動詞 go 要怎麼變？",
          explanation: "現在簡單式描述每天習慣，主詞 Kevin 為第三人稱單數，go 必須加上 -es 變成 goes。"
        },
        {
          kind: "listening",
          id: "sl1",
          kpId: "kp-third-singular",
          audio: "My sister usually plays the piano after dinner, but on weekends we play basketball together.",
          instruction: "聽完這段話，他們「週末」會一起做什麼？",
          options: [
            "一起在晚餐後彈鋼琴。",
            "妹妹自己在家唸英文。",
            "他們週末一起打籃球。",
            "他們每天早上一起去公園跑步。"
          ],
          answer: 2,
          hint: "前半句講晚餐後（after dinner），題目問的是後半句的「on weekends（週末）」。",
          explanation: "原句：My sister usually plays the piano after dinner, but on weekends we play basketball together.（注意 sister→plays，we→play）。"
        },
        {
          kind: "listen-scramble",
          id: "sls1",
          kpId: "kp-third-singular",
          audioOverride: "He studies English every night.",
          answer: "He studies English every night.",
          distractors: ["study", "studys"],
          hint: "聽清楚動詞結尾！第三人稱單數 He 搭配 study 要去 y 加 ies。",
          explanation: "正確句子：He studies English every night.（study 與錯誤拼法 studys 皆為干擾字）。"
        },
        {
          kind: "speaking",
          id: "ssp1",
          kpId: "kp-third-singular",
          sentence: "We play basketball on weekends.",
          zh: "我們週末打籃球。",
          hint: "主詞 We 是複數，動詞 play 維持原形不加 s。"
        }
      ]
    },
    {
      key: "simple-present:L2",
      icon: "🔥",
      label: "第 2 關：Do / Does 問句陷阱綜合戰",
      sub: "混合：選擇＋聽辨陷阱＋拖曳＋口說",
      tasks: [
        {
          kind: "quiz",
          id: "s3",
          kpId: "kp-aux-question",
          question: "Does your sister ___ English songs after school?",
          options: ["likes", "like", "liking", "is like"],
          answer: 1,
          hint: "照妖鏡提示：句首已經出現「Does」了，後面的主要動詞還要加 s 嗎？",
          explanation: "有助動詞 Does 時，後面的主要動詞必須恢復原形 like，不能再加 s。"
        },
        {
          kind: "listening",
          id: "sl2",
          kpId: "kp-aux-question",
          audio: "Does Eric live near the train station? No, he doesn't. He takes the MRT to school.",
          instruction: "聽完對話，哪一個選項符合內容？",
          options: [
            "Eric 住在火車站旁邊，走路去上學。",
            "Eric 不住在火車站附近，他搭捷運上學。",
            "Eric 每天搭火車去上學。",
            "Eric 放學後會去火車站等朋友。"
          ],
          answer: 1,
          hint: "注意回答是「No, he doesn't.」，接著聽他搭什麼交通工具（MRT）。",
          explanation: "原句：Does Eric live near the train station? No, he doesn't. He takes the MRT to school."
        },
        {
          kind: "listen-scramble",
          id: "sls2",
          kpId: "kp-aux-question",
          audioOverride: "Does she like English class?",
          answer: "Does she like English class?",
          distractors: ["Do", "likes"],
          hint: "第三人稱單數疑問句開頭用 Does，而且後面動詞要選原形 like（別選到 likes！）。",
          explanation: "正確句子：Does she like English class?（Do 與 likes 為文法陷阱干擾字）。"
        },
        {
          kind: "speaking",
          id: "ssp2",
          kpId: "kp-aux-question",
          sentence: "Does she practice English every day?",
          zh: "她每天都練習英文嗎？",
          hint: "句首 Does 接原形動詞 practice，結尾疑問句語調上揚。"
        }
      ]
    }
  ]
};

let lessons = [];
let activeView = "path";
let activeLessonId = "be-verbs";
let asking = false;
let sfxEnabled = true;
let aiMode = "dictionary";
let dictionaryConversationId = null;
let dictionaryUserId = null;
const aiChatSnapshots = { dictionary: null, teacher: null };

/* Progress tracking */
const completedLevels = new Set();
const kpRecords = new Map(); // kpId -> { correct: number, wrong: number }
let firstTryCorrect = 0;
let firstTryTotal = 0;
let totalXp = 0;

/* Flashcards state */
let fcLessonId = "be-verbs";
let flashcards = [];
let fcIndex = 0;

/* Active focused session state */
let session = null;
let dragState = null;
let activeRecognition = null;
let isRecording = false;
let audioCtx = null;

function elem(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/* ===== Built-in Web Audio API Sound Effects (Zero external files!) ===== */
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startTime, duration, type = "sine", volume = 0.14) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playSfx(kind) {
  if (!sfxEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  if (kind === "correct") {
    // Bright Duolingo-like ascending chime
    playTone(523.25, now, 0.14, "triangle", 0.15);        // C5
    playTone(659.25, now + 0.09, 0.16, "triangle", 0.15); // E5
    playTone(783.99, now + 0.18, 0.28, "sine", 0.16);     // G5
  } else if (kind === "wrong") {
    // Gentle soft low double-tone
    playTone(280, now, 0.14, "triangle", 0.12);
    playTone(215, now + 0.12, 0.24, "triangle", 0.12);
  } else if (kind === "complete") {
    // Celebratory short fanfare
    playTone(523.25, now, 0.13, "triangle", 0.14);
    playTone(659.25, now + 0.11, 0.13, "triangle", 0.14);
    playTone(783.99, now + 0.22, 0.14, "triangle", 0.15);
    playTone(1046.5, now + 0.34, 0.38, "sine", 0.17);
  }
}

/* Free Web Speech API TTS */
function speakEnglish(text, rate = 0.94) {
  if (!text) return;
  if (!("speechSynthesis" in window)) {
    alert("此瀏覽器不支援語音朗讀功能。");
    return;
  }
  window.speechSynthesis.cancel();
  const cleanText = text.replace(/___/g, "blank").replace(/^.*例如\s*/u, "");
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "en-US";
  utter.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const enVoice = voices.find((v) => v.lang.startsWith("en-US")) || voices.find((v) => v.lang.startsWith("en"));
  if (enVoice) utter.voice = enVoice;
  window.speechSynthesis.speak(utter);
}

function extractEnglishSentence(rule) {
  const idx = rule.indexOf("例如");
  if (idx !== -1) return rule.slice(idx + 2).replace(/^[:：\s]+/, "").replace(/[）)]+$/, "").trim();
  const match = rule.match(/[A-Za-z][A-Za-z0-9\s,'?!.-]+/);
  return match ? match[0].trim() : "";
}

function getConceptById(id) {
  return CONCEPT_NODES.find((n) => n.id === id) || CONCEPT_NODES[0];
}

function getConceptStatus(node) {
  if (!node.lessonId) return "future";
  const rec = kpRecords.get(node.id);
  if (!rec || (rec.correct === 0 && rec.wrong === 0)) return "pending";
  if (rec.wrong > 0 && rec.correct <= rec.wrong) return "weak";
  return "mastered";
}

function recordKpResult(kpId, isCorrect) {
  const cur = kpRecords.get(kpId) || { correct: 0, wrong: 0 };
  if (isCorrect) cur.correct++;
  else cur.wrong++;
  kpRecords.set(kpId, cur);
}

/* Backend API health check (preserved for V3 /api/coach & /api/knowledge) */
async function checkApi() {
  const apiEl = $("#api-status");
  const kbEl = $("#kb-status");
  const dictionaryEl = $("#dictionary-status");

  if (location.protocol === "file:") {
    apiEl.textContent = "○ 本地預覽（部署上線後自動連線）";
    kbEl.textContent = "○ 本地預覽（部署上線後自動連線）";
    if (dictionaryEl) dictionaryEl.textContent = "○ 本地預覽（部署上線後自動連線）";
    return;
  }

  try {
    const res = await fetch("/api/coach", { cache: "no-store" });
    if (!res.ok) throw new Error();
    const data = await res.json();
    apiEl.textContent = data.aiReady ? "● Gemini 已設定" : "○ 尚未設定 Gemini 金鑰";
    apiEl.classList.toggle("ready", Boolean(data.aiReady));
  } catch {
    apiEl.textContent = "○ Gemini API 尚未連線";
  }

  try {
    const res = await fetch("/api/knowledge", { cache: "no-store" });
    if (!res.ok) throw new Error();
    const data = await res.json();
    kbEl.textContent = data.difyReady ? "● Dify 已設定" : "○ Dify 尚未設定";
    kbEl.classList.toggle("ready", Boolean(data.difyReady));
  } catch {
    kbEl.textContent = "○ Dify 後端未連線";
  }

  try {
    const res = await fetch("/api/dictionary", { cache: "no-store" });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (dictionaryEl) {
      dictionaryEl.textContent = data.dictionaryReady ? "● Dify 英文字典已設定" : "○ 尚未設定英文字典金鑰";
      dictionaryEl.classList.toggle("ready", Boolean(data.dictionaryReady));
    }
  } catch {
    if (dictionaryEl) dictionaryEl.textContent = "○ Dify 英文字典後端未連線";
  }
}

async function initialize() {
  try {
    const res = await fetch("/data/lessons.json", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!Array.isArray(data.lessons) || !data.lessons.length) throw new Error("bad format");
    lessons = data.lessons;
  } catch {
    lessons = FALLBACK_LESSONS;
  }

  activeLessonId = lessons[0].id;
  fcLessonId = lessons[0].id;

  renderPath();
  renderRightRail();
  renderUnitPills();
  buildFlashcards();
  renderConceptTree();
  bindScrambleDropZones();
  // Keep the existing textbook tutor available while opening the new dictionary mode first.
  aiMode = "teacher";
  setAiMode("dictionary");
  checkApi();
}

/* ===== View Switching ===== */
function switchView(viewName) {
  activeView = viewName;
  $$(".nav-item").forEach((btn) => {
    const on = btn.dataset.view === viewName;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", String(on));
  });
  ["path", "flashcards", "concepts", "ai", "dev"].forEach((name) => {
    $(`#view-${name}`).hidden = name !== viewName;
  });
  if (viewName === "concepts") renderConceptTree();
}

/* ===== Duolingo-Style Mixed Learning Path ===== */
function getAllPathNodes() {
  const list = [];
  lessons.forEach((lesson) => {
    list.push({
      key: `${lesson.id}:guide`,
      type: "guide",
      lesson,
      icon: "📖",
      label: "單元文法導讀",
      sub: "先看核心知識點"
    });
    const lvls = UNIT_LEVELS[lesson.id] || [];
    lvls.forEach((lvl) => {
      list.push({
        key: lvl.key,
        type: "mixed",
        lesson,
        levelDef: lvl,
        icon: lvl.icon,
        label: lvl.label,
        sub: lvl.sub
      });
    });
  });
  return list;
}

function renderPath() {
  const root = $("#learning-path");
  root.replaceChildren();

  const allNodes = getAllPathNodes();
  const nextPendingKey = (allNodes.find((n) => !completedLevels.has(n.key)) || allNodes[0]).key;

  lessons.forEach((lesson) => {
    const sec = elem("section", "unit-section");

    const banner = elem("div", "unit-banner");
    const info = elem("div");
    info.append(
      elem("div", "unit-banner-kicker", `${lesson.unit} · CEFR ${lesson.level}`),
      elem("h2", "", lesson.title),
      elem("p", "", lesson.summary)
    );
    const guideBtn = elem("button", "unit-guide-btn", "📖 文法筆記");
    guideBtn.type = "button";
    guideBtn.addEventListener("click", () => startGuideSession(lesson));
    banner.append(info, guideBtn);

    const nodesWrap = elem("div", "path-nodes");
    const unitNodes = allNodes.filter((n) => n.lesson.id === lesson.id);

    unitNodes.forEach((node, idx) => {
      const done = completedLevels.has(node.key);
      const isCurrent = node.key === nextPendingKey;
      const offsets = ["offset-0", "offset-1", "offset-2"];
      const offsetClass = offsets[idx % offsets.length];

      const stepEl = elem("div", `path-step ${offsetClass}`);
      if (isCurrent) {
        stepEl.append(elem("div", "start-callout", "從這裡開始"));
      }

      const btn = elem("button", `node-btn ${done ? "completed" : isCurrent ? "current" : ""}`);
      btn.type = "button";
      btn.setAttribute("aria-label", `${lesson.unit} ${node.label}`);
      btn.textContent = node.icon;

      if (done) btn.append(elem("span", "node-check", "✓"));

      btn.addEventListener("click", () => {
        if (node.type === "guide") startGuideSession(lesson);
        else startMixedLevel(lesson, node.levelDef);
      });

      stepEl.append(
        btn,
        elem("span", "node-label", node.label),
        elem("span", "node-sub", node.sub)
      );
      nodesWrap.append(stepEl);
    });

    sec.append(banner, nodesWrap);
    root.append(sec);
  });

  /* Upcoming FCA Unit 3 placeholder */
  const futureSec = elem("section", "unit-section");
  const futureBanner = elem("div", "unit-banner upcoming");
  const fInfo = elem("div");
  fInfo.append(
    elem("div", "unit-banner-kicker", "Unit 3 · 預留擴充（FCA 跨單元知識庫）"),
    elem("h2", "", "完成式 × 助動詞 × If 條件句"),
    elem("p", "", "待 Dify 知識庫與教材組補充進 lessons.json 後，即可自動接上新混合關卡。")
  );
  const fBtn = elem("button", "btn-outline", "看知識點圖譜");
  fBtn.type = "button";
  fBtn.addEventListener("click", () => switchView("concepts"));
  futureBanner.append(fInfo, fBtn);
  futureSec.append(futureBanner);
  root.append(futureSec);
}

/* ===== Right Rail Summary ===== */
function renderRightRail() {
  const totalNodes = getAllPathNodes().length;
  const doneCount = completedLevels.size;
  const pct = Math.round((doneCount / totalNodes) * 100);

  $("#xp-badge").textContent = `${totalXp} XP`;
  $("#overall-progress-fill").style.width = `${pct}%`;
  $("#stat-nodes").textContent = `${doneCount} / ${totalNodes}`;
  $("#stat-accuracy").textContent = firstTryTotal ? `${Math.round((firstTryCorrect / firstTryTotal) * 100)}%` : "--%";

  const kpList = $("#rail-concept-list");
  kpList.replaceChildren();
  CONCEPT_NODES.forEach((node) => {
    const st = getConceptStatus(node);
    const li = elem("li", "rail-kp-item");
    const left = elem("span", "rail-kp-name");
    left.append(elem("i", `dot ${st}`), elem("span", "", node.title));
    const right = elem("span", "muted", st === "mastered" ? "已掌握" : st === "weak" ? "需補強" : st === "future" ? "預留" : "待測");
    li.append(left, right);
    kpList.append(li);
  });

  const weakNode = CONCEPT_NODES.find((n) => getConceptStatus(n) === "weak");
  $("#rail-tip-text").textContent = weakNode
    ? `「${weakNode.title}」曾有答錯紀錄！闖關時答錯除了可即時點開知識點小卡，也會在關卡尾聲安排提示重測。`
    : "每關融合聽、說、讀、寫四種互動，答錯時會立即連結到對應知識點並於關尾重測，真正把弱點補起來！";
}

/* ===== Focused Session Engine (Mixed Queue + Mistake Retry Loop) ===== */
function startGuideSession(lesson) {
  activeLessonId = lesson.id;
  session = {
    nodeKey: `${lesson.id}:guide`,
    isGuide: true,
    lesson,
    label: "單元文法導讀",
    queue: [{ kind: "guide" }],
    index: 0,
    completedCount: 0,
    initialTotal: 1,
    checked: false,
    selectedChoice: null,
    mistakes: [],
    retriesSolved: 0,
    scrambleWords: [],
    pickedIndices: [],
    speakPassed: false
  };
  openOverlay();
}

function startMixedLevel(lesson, levelDef) {
  activeLessonId = lesson.id;
  const queue = levelDef.tasks.map((t) => ({ ...t, isRetry: false }));
  session = {
    nodeKey: levelDef.key,
    isGuide: false,
    lesson,
    label: levelDef.label,
    queue,
    index: 0,
    completedCount: 0,
    initialTotal: queue.length,
    checked: false,
    selectedChoice: null,
    mistakes: [],
    retriesSolved: 0,
    scrambleWords: [],
    pickedIndices: [],
    speakPassed: false
  };
  openOverlay();
}

function openOverlay() {
  $("#lesson-overlay").hidden = false;
  $("#kp-modal").hidden = true;
  document.body.style.overflow = "hidden";
  renderCurrentTask();
}

function stopRecognition() {
  if (activeRecognition) {
    try { activeRecognition.abort(); } catch {}
    activeRecognition = null;
  }
  isRecording = false;
  const btn = $("#mic-record-btn");
  if (btn) btn.classList.remove("recording");
  const label = $("#mic-btn-label");
  if (label) label.textContent = "按一下開始唸英文";
}

function closeSession() {
  stopRecognition();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  session = null;
  dragState = null;
  $("#kp-modal").hidden = true;
  $("#lesson-overlay").hidden = true;
  document.body.style.overflow = "";
  renderPath();
  renderRightRail();
  renderUnitPills();
}

function resetFooter(btnLabel, disabled = false) {
  const footer = $("#session-footer");
  footer.className = "session-footer";
  $("#session-feedback-title").textContent = "";
  $("#session-feedback-text").textContent = "";
  $("#session-remedy-row").hidden = true;
  const btn = $("#session-primary-btn");
  btn.textContent = btnLabel;
  btn.disabled = disabled;
}

function getCurrentTask() {
  if (!session || session.index >= session.queue.length) return null;
  return session.queue[session.index];
}

function renderCurrentTask() {
  if (!session) return;
  stopRecognition();

  ["guide", "quiz", "listening", "scramble", "speaking", "complete"].forEach((s) => {
    $(`#stage-${s}`).hidden = true;
  });
  $("#retry-hint-box").hidden = true;
  $("#session-retry-pill").hidden = true;

  const task = getCurrentTask();
  const totalInQueue = session.queue.length;
  const pct = Math.min(100, Math.round((session.index / totalInQueue) * 100));
  $("#session-progress-fill").style.width = `${pct}%`;
  $("#session-step-label").textContent = `${Math.min(session.index + 1, totalInQueue)} / ${totalInQueue}`;
  $("#session-unit-pill").textContent = `${session.lesson.unit} · ${session.label}`;

  if (!task) {
    renderSessionComplete();
    return;
  }

  session.checked = false;
  session.selectedChoice = null;
  session.speakPassed = false;

  if (task.kind === "guide") {
    $("#stage-guide").hidden = false;
    $("#session-kp-pill").textContent = "📖 重點導讀";
    $("#session-title").textContent = session.lesson.knowledge.title;
    $("#guide-desc").textContent = session.lesson.knowledge.description;
    const ul = $("#guide-rules");
    ul.replaceChildren();
    session.lesson.knowledge.rules.forEach((rule) => {
      const li = elem("li", "guide-rule-item");
      li.append(elem("span", "", rule));
      const eng = extractEnglishSentence(rule);
      if (eng) {
        const b = elem("button", "icon-btn", "🔊 朗讀");
        b.type = "button";
        b.addEventListener("click", () => speakEnglish(eng, 0.94));
        li.append(b);
      }
      ul.append(li);
    });
    resetFooter("我懂了，完成導讀 ✓", false);
    return;
  }

  const kp = getConceptById(task.kpId);
  $("#session-kp-pill").textContent = `🔗 ${kp.title}`;

  if (task.isRetry) {
    $("#session-retry-pill").hidden = false;
    $("#retry-hint-box").hidden = false;
    $("#retry-hint-text").textContent = task.hint || kp.remedy;
  }

  if (task.kind === "quiz") {
    $("#stage-quiz").hidden = false;
    $("#session-title").textContent = "選出最適合填入空格的答案";
    $("#quiz-question").textContent = task.question;
    $("#quiz-inline-hint").hidden = true;
    $("#quiz-inline-hint").textContent = `💡 提示：${task.hint || kp.remedy}`;

    const opts = $("#quiz-options");
    opts.replaceChildren();
    task.options.forEach((text, idx) => {
      const btn = elem("button", "duo-option");
      btn.type = "button";
      btn.append(elem("span", "opt-key", String(idx + 1)), elem("span", "", text));
      btn.addEventListener("click", () => {
        if (session.checked) return;
        session.selectedChoice = idx;
        $("#quiz-options").querySelectorAll(".duo-option").forEach((b, i) => b.classList.toggle("selected", i === idx));
        $("#session-primary-btn").disabled = false;
      });
      opts.append(btn);
    });
    resetFooter("檢查答案", true);
    return;
  }

  if (task.kind === "listening") {
    $("#stage-listening").hidden = false;
    $("#session-title").textContent = task.instruction;
    $("#listen-instruction").textContent = "先完整聽完英文句子／短對話（可按慢速重聽），再選出正確答案";
    $("#listen-inline-hint").hidden = true;
    $("#listen-inline-hint").textContent = `💡 聽力關鍵提示：${task.hint || kp.remedy}`;

    const opts = $("#listen-options");
    opts.replaceChildren();
    task.options.forEach((text, idx) => {
      const btn = elem("button", "duo-option");
      btn.type = "button";
      btn.append(elem("span", "opt-key", String(idx + 1)), elem("span", "", text));
      btn.addEventListener("click", () => {
        if (session.checked) return;
        session.selectedChoice = idx;
        $("#listen-options").querySelectorAll(".duo-option").forEach((b, i) => b.classList.toggle("selected", i === idx));
        $("#session-primary-btn").disabled = false;
      });
      opts.append(btn);
    });
    resetFooter("檢查答案", true);
    setTimeout(() => {
      if (getCurrentTask() === task) speakEnglish(task.audio, 0.92);
    }, 260);
    return;
  }

  if (task.kind === "listen-scramble" || task.kind === "scramble") {
    const isListenMode = task.kind === "listen-scramble";
    $("#stage-scramble").hidden = false;
    $("#session-title").textContent = isListenMode
      ? "🎧 聽寫拼句：聽語音並拖曳字卡排成正確句子"
      : "🧩 將單字卡排成正確英文句子";
    $("#scramble-caption").innerHTML = isListenMode
      ? "先聽語音，再將下方單字卡<strong>拖曳或點擊</strong>到作答區（⚠️ 內含干擾單字，不用全部放進去！）"
      : "將下方單字卡<strong>拖曳或點擊</strong>到作答區（作答區內可左右拖曳調整順序）";
    $("#scramble-hint").textContent = isListenMode ? "點擊「🔊 播放語音」聽句子並拼出正確英文" : task.hint;
    $("#scramble-inline-hint").hidden = true;
    $("#scramble-inline-hint").textContent = `💡 提示：${task.hint || kp.remedy}`;

    const answerTokens = task.answer.split(/\s+/);
    const distractors = task.distractors || [];
    session.scrambleWords = shuffleArray([...answerTokens, ...distractors]);
    if (session.scrambleWords.join(" ") === task.answer && session.scrambleWords.length > 1) {
      session.scrambleWords.reverse();
    }
    session.pickedIndices = [];
    renderScrambleZones();
    resetFooter("檢查句子", true);

    if (isListenMode) {
      setTimeout(() => {
        if (getCurrentTask() === task) speakEnglish(task.audioOverride || task.answer, 0.9);
      }, 260);
    }
    return;
  }

  if (task.kind === "speaking") {
    $("#stage-speaking").hidden = false;
    $("#session-title").textContent = "🎤 口說跟讀：大聲唸出這句英文";
    $("#speak-zh-hint").textContent = task.zh;

    const wordsBox = $("#speak-target-words");
    wordsBox.replaceChildren();
    task.sentence.split(/\s+/).forEach((word) => {
      wordsBox.append(elem("span", "speak-word", word));
    });

    $("#speak-result-box").hidden = true;
    $("#speak-transcript").textContent = "";
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const note = $("#speak-env-note");
    if (!SpeechRec) {
      note.textContent = "⚠️ 目前瀏覽器不支援語音辨識，建議使用 Chrome 或 Edge；可先聽示範發音或點下方跳過。";
      $("#mic-record-btn").disabled = true;
    } else if (location.protocol === "file:") {
      note.textContent = "ℹ️ 本機檔案（file://）可能受限麥克風權限；傳上 Vercel HTTPS 網址後即可順暢開啟麥克風！";
      $("#mic-record-btn").disabled = false;
    } else {
      note.textContent = "請允許麥克風權限並大聲唸出句子（吻合度達 75% 即過關）。";
      $("#mic-record-btn").disabled = false;
    }
    resetFooter("請先唸出句子（或點上方跳過）", true);
  }
}

function handleSessionPrimaryClick() {
  if (!session) return;
  const task = getCurrentTask();

  if (!task) {
    closeSession();
    return;
  }

  if (task.kind === "guide") {
    playSfx("complete");
    session.index++;
    renderCurrentTask();
    return;
  }

  if (!session.checked) {
    if (task.kind === "quiz") checkChoiceTask(task, "#quiz-options");
    else if (task.kind === "listening") checkChoiceTask(task, "#listen-options");
    else if (task.kind === "listen-scramble" || task.kind === "scramble") checkScrambleTask(task);
    else if (task.kind === "speaking") {
      session.index++;
      renderCurrentTask();
    }
  } else {
    session.index++;
    renderCurrentTask();
  }
}

function queueMistakeRetry(task) {
  // Schedule missed question at the end of the session (limit to 1 retry queue entry per task to avoid infinite frustration)
  const alreadyQueuedAhead = session.queue.slice(session.index + 1).some((t) => t.id === task.id);
  if (!alreadyQueuedAhead) {
    session.queue.push({ ...task, isRetry: true });
  }
}

function showTaskFeedback(task, correct, titleText, detailText) {
  const kp = getConceptById(task.kpId);
  const footer = $("#session-footer");
  footer.className = `session-footer ${correct ? "good" : "bad"}`;
  $("#session-feedback-title").textContent = titleText;
  $("#session-feedback-text").textContent = detailText;

  if (!task.isRetry) {
    firstTryTotal++;
    if (correct) firstTryCorrect++;
  } else if (correct) {
    session.retriesSolved++;
  }
  recordKpResult(task.kpId, correct);

  if (correct) {
    playSfx("correct");
    $("#session-remedy-row").hidden = true;
  } else {
    playSfx("wrong");
    queueMistakeRetry(task);
    if (!session.mistakes.some((m) => m.id === task.id)) {
      session.mistakes.push({ id: task.id, kp, title: task.question || task.instruction || task.answer });
    }
    $("#session-remedy-row").hidden = false;
    $("#session-remedy-text").textContent = `🔁 已加入本關末尾「錯題重測」！對應知識點：${kp.title}`;
  }

  const isLast = session.index === session.queue.length - 1;
  $("#session-primary-btn").textContent = isLast ? "查看結算 →" : "繼續 →";
  $("#session-primary-btn").disabled = false;
}

function checkChoiceTask(task, containerSelector) {
  const choice = session.selectedChoice;
  if (choice === null) return;
  session.checked = true;
  const correct = choice === task.answer;

  $(containerSelector).querySelectorAll(".duo-option").forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove("selected");
    if (idx === task.answer) btn.classList.add("correct");
    else if (idx === choice) btn.classList.add("wrong");
  });

  showTaskFeedback(
    task,
    correct,
    correct ? (task.isRetry ? "✅ 太棒了！錯題成功克服！" : "✅ 答對了！觀念很穩喔！") : `❌ 正確答案是：${task.options[task.answer]}`,
    task.explanation
  );
}

function checkScrambleTask(task) {
  const built = session.pickedIndices.map((idx) => session.scrambleWords[idx]).join(" ");
  session.checked = true;
  const correct = built === task.answer;

  if (correct) speakEnglish(task.answer, 0.94);

  showTaskFeedback(
    task,
    correct,
    correct ? (task.isRetry ? "✅ 錯題拼句成功過關！" : "✅ 拼句完全正確！") : `❌ 正確句子是：${task.answer}`,
    task.explanation || `你拼的是：「${built}」`
  );
}

/* ===== Speaking Recognition & Scoring ===== */
function normalizeSpeechWords(str) {
  return str
    .toLowerCase()
    .replace(/\bi'm\b/g, "i am")
    .replace(/\bshe's\b/g, "she is")
    .replace(/\bhe's\b/g, "he is")
    .replace(/\bthey're\b/g, "they are")
    .replace(/\bdoesn't\b/g, "does not")
    .replace(/\beveryday\b/g, "every day")
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function evaluateSpeaking(transcript) {
  const task = getCurrentTask();
  if (!task || task.kind !== "speaking") return;

  const targetWords = normalizeSpeechWords(task.sentence);
  const spokenSet = new Set(normalizeSpeechWords(transcript));

  let matched = 0;
  const wordSpans = $$("#speak-target-words .speak-word");
  task.sentence.split(/\s+/).forEach((rawWord, idx) => {
    const clean = normalizeSpeechWords(rawWord)[0] || "";
    const hit = clean && spokenSet.has(clean);
    if (hit) matched++;
    if (wordSpans[idx]) {
      wordSpans[idx].classList.remove("hit", "miss");
      wordSpans[idx].classList.add(hit ? "hit" : "miss");
    }
  });

  const accuracy = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
  const passed = accuracy >= 75;

  $("#speak-result-box").hidden = false;
  $("#speak-transcript").textContent = `「${transcript}」`;
  $("#speak-score-pill").textContent = `吻合度 ${accuracy}%`;

  if (passed) {
    session.checked = true;
    session.speakPassed = true;
    showTaskFeedback(task, true, `✅ 發音很清楚！（吻合度 ${accuracy}%）`, `辨識句子：${transcript}`);
  } else {
    playSfx("wrong");
    const footer = $("#session-footer");
    footer.className = "session-footer bad";
    $("#session-feedback-title").textContent = `💪 差一點點（吻合度 ${accuracy}%）`;
    $("#session-feedback-text").textContent = "可以再按一次麥克風重唸（紅色字可加強發音），或直接點右側按鈕繼續。";
    $("#session-primary-btn").textContent = session.index === session.queue.length - 1 ? "查看結算 →" : "繼續 →";
    $("#session-primary-btn").disabled = false;
  }
}

function toggleSpeakingRecord() {
  const task = getCurrentTask();
  if (!task || task.kind !== "speaking") return;
  if (isRecording) {
    if (activeRecognition) activeRecognition.stop();
    return;
  }
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) return;

  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  const recognition = new SpeechRec();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  activeRecognition = recognition;
  isRecording = true;
  $("#mic-record-btn").classList.add("recording");
  $("#mic-btn-label").textContent = "⏹️ 聆聽中… 請唸出英文";

  let finalTranscript = "";
  let latestTranscript = "";

  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const piece = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += piece + " ";
      else interim += piece;
    }
    latestTranscript = (finalTranscript + interim).trim();
    if (latestTranscript) {
      $("#speak-result-box").hidden = false;
      $("#speak-transcript").textContent = `「${latestTranscript}」`;
      $("#speak-score-pill").textContent = "辨識中…";
    }
  };

  recognition.onerror = (event) => {
    const errMap = {
      "not-allowed": "麥克風權限被拒絕（上傳至 Vercel HTTPS 網址後即可正常授權使用）。",
      "service-not-allowed": "瀏覽器封鎖了語音辨識服務（上傳至 Vercel HTTPS 後即可啟用）。",
      "no-speech": "剛剛沒有聽到聲音，請靠近麥克風再試一次。",
      "audio-capture": "偵測不到麥克風裝置，可點下方先跳過此題。"
    };
    $("#speak-env-note").textContent = "⚠️ " + (errMap[event.error] || `語音辨識發生錯誤（${event.error}），可重試或先跳過。`);
    stopRecognition();
  };

  recognition.onend = () => {
    const resultText = (finalTranscript || latestTranscript).trim();
    stopRecognition();
    if (resultText) evaluateSpeaking(resultText);
  };

  try {
    recognition.start();
  } catch {
    stopRecognition();
  }
}

/* ===== In-Lesson Knowledge Point Popup Modal ===== */
function openKnowledgeModal(kpId) {
  const kp = getConceptById(kpId);
  $("#kp-modal-code").textContent = kp.code;
  $("#kp-modal-title").textContent = kp.title;
  $("#kp-modal-detail").textContent = kp.detail;

  const chain = $("#kp-modal-chain");
  chain.replaceChildren();
  const chainIds = [...(kp.prereqs || []), kp.id];
  chainIds.forEach((id, idx) => {
    const node = getConceptById(id);
    const pill = elem("span", `kp-chain-node ${id === kp.id ? "focus" : ""}`, node.title);
    chain.append(pill);
    if (idx < chainIds.length - 1) {
      chain.append(elem("span", "kp-chain-arrow", "→"));
    }
  });

  const rulesBox = $("#kp-modal-rules");
  rulesBox.replaceChildren();
  (kp.rules || []).forEach((rule) => {
    const row = elem("div", "kp-modal-rule");
    row.append(elem("span", "", rule));
    const eng = extractEnglishSentence(rule);
    if (eng) {
      const btn = elem("button", "icon-btn", "🔊");
      btn.type = "button";
      btn.title = "朗讀例句";
      btn.addEventListener("click", () => speakEnglish(eng, 0.94));
      row.append(btn);
    }
    rulesBox.append(row);
  });

  $("#kp-modal").hidden = false;
}

function closeKnowledgeModal() {
  $("#kp-modal").hidden = true;
}

/* ===== Session Complete ===== */
function renderSessionComplete() {
  $("#stage-complete").hidden = false;
  $("#session-progress-fill").style.width = "100%";
  $("#session-step-label").textContent = "完成";
  $("#session-title").textContent = "";

  playSfx("complete");
  const isFirstClear = !completedLevels.has(session.nodeKey);
  completedLevels.add(session.nodeKey);
  const earnedXp = isFirstClear ? 25 : 10;
  totalXp += earnedXp;

  $("#complete-heading").textContent = `🎉 關卡完成！+${earnedXp} XP`;
  $("#complete-sub").textContent = session.isGuide
    ? `已完成「${session.lesson.title}」文法導讀，可以開始混合闖關了！`
    : `已完成「${session.label}」全部互動練習${session.mistakes.length ? `（並克服了 ${session.retriesSolved} 題錯題重測！）` : "（一次全對！）"}`;

  const box = $("#complete-summary");
  box.replaceChildren();
  if (!session.mistakes.length) {
    box.append(
      elem("strong", "", "🌟 完美通關，沒有錯題！"),
      elem("p", "muted", "對應的知識點已更新為「已掌握」，回到地圖挑戰下一關吧。")
    );
  } else {
    box.append(elem("strong", "", `🔗 本關觸發過補救的知識點（共 ${session.mistakes.length} 題）：`));
    const ul = elem("ul");
    session.mistakes.forEach((m) => {
      ul.append(elem("li", "", `${m.kp.title} — ${m.kp.remedy}`));
    });
    box.append(ul);
  }

  resetFooter("回到學習地圖", false);
}

/* ===== Drag-and-Drop Sentence Scramble ===== */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clearScrambleDropIndicators() {
  $("#scramble-answer-zone").classList.remove("drag-over");
  $("#scramble-bank").classList.remove("drag-over");
  $$(".word-tile.drop-before, .word-tile.drop-after").forEach((el) => {
    el.classList.remove("drop-before", "drop-after");
  });
}

function insertOrMoveScrambleWord(targetPos) {
  if (!dragState || !session || session.checked) return;
  const { source, wordIdx, fromPos } = dragState;
  if (source === "bank") {
    if (session.pickedIndices.includes(wordIdx)) return;
    const pos = Math.max(0, Math.min(targetPos, session.pickedIndices.length));
    session.pickedIndices.splice(pos, 0, wordIdx);
  } else if (source === "answer" && typeof fromPos === "number") {
    if (fromPos === targetPos || fromPos + 1 === targetPos) return;
    const [moved] = session.pickedIndices.splice(fromPos, 1);
    const adjustedPos = fromPos < targetPos ? targetPos - 1 : targetPos;
    session.pickedIndices.splice(Math.max(0, Math.min(adjustedPos, session.pickedIndices.length)), 0, moved);
  }
  renderScrambleZones();
}

function renderScrambleZones() {
  if (!session) return;
  const ansZone = $("#scramble-answer-zone");
  const bank = $("#scramble-bank");
  ansZone.replaceChildren();
  bank.replaceChildren();
  clearScrambleDropIndicators();

  if (!session.pickedIndices.length) {
    ansZone.append(elem("span", "placeholder", "把下方單字卡拖到這裡，或直接點擊…"));
  } else {
    session.pickedIndices.forEach((wordIdx, pos) => {
      const tile = elem("button", "word-tile picked", session.scrambleWords[wordIdx]);
      tile.type = "button";
      tile.draggable = !session.checked;

      tile.addEventListener("click", () => {
        if (session.checked) return;
        session.pickedIndices.splice(pos, 1);
        renderScrambleZones();
      });

      tile.addEventListener("dragstart", (e) => {
        if (session.checked) return e.preventDefault();
        dragState = { source: "answer", wordIdx, fromPos: pos };
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(wordIdx));
        requestAnimationFrame(() => tile.classList.add("dragging"));
      });

      tile.addEventListener("dragend", () => {
        dragState = null;
        tile.classList.remove("dragging");
        clearScrambleDropIndicators();
      });

      tile.addEventListener("dragover", (e) => {
        if (!dragState || session.checked) return;
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = "move";
        clearScrambleDropIndicators();
        ansZone.classList.add("drag-over");
        const rect = tile.getBoundingClientRect();
        const isAfter = e.clientX > rect.left + rect.width / 2;
        tile.classList.add(isAfter ? "drop-after" : "drop-before");
      });

      tile.addEventListener("drop", (e) => {
        if (!dragState || session.checked) return;
        e.preventDefault();
        e.stopPropagation();
        const rect = tile.getBoundingClientRect();
        const isAfter = e.clientX > rect.left + rect.width / 2;
        const targetPos = isAfter ? pos + 1 : pos;
        clearScrambleDropIndicators();
        insertOrMoveScrambleWord(targetPos);
        dragState = null;
      });

      ansZone.append(tile);
    });
  }

  session.scrambleWords.forEach((word, idx) => {
    const used = session.pickedIndices.includes(idx);
    const tile = elem("button", `word-tile ${used ? "used" : ""}`, word);
    tile.type = "button";
    tile.disabled = used || session.checked;
    tile.draggable = !used && !session.checked;

    tile.addEventListener("click", () => {
      if (used || session.checked) return;
      session.pickedIndices.push(idx);
      renderScrambleZones();
    });

    tile.addEventListener("dragstart", (e) => {
      if (used || session.checked) return e.preventDefault();
      dragState = { source: "bank", wordIdx: idx };
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(idx));
      requestAnimationFrame(() => tile.classList.add("dragging"));
    });

    tile.addEventListener("dragend", () => {
      dragState = null;
      tile.classList.remove("dragging");
      clearScrambleDropIndicators();
    });

    bank.append(tile);
  });

  if (!session.checked) {
    // Allow checking as soon as at least 1 word is placed (important when distractors exist!)
    $("#session-primary-btn").disabled = session.pickedIndices.length === 0;
  }
}

function bindScrambleDropZones() {
  const ansZone = $("#scramble-answer-zone");
  const bank = $("#scramble-bank");

  ansZone.addEventListener("dragover", (e) => {
    if (!dragState || !session || session.checked) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    ansZone.classList.add("drag-over");
  });

  ansZone.addEventListener("dragleave", (e) => {
    if (!ansZone.contains(e.relatedTarget)) clearScrambleDropIndicators();
  });

  ansZone.addEventListener("drop", (e) => {
    if (!dragState || !session || session.checked) return;
    e.preventDefault();
    clearScrambleDropIndicators();
    insertOrMoveScrambleWord(session.pickedIndices.length);
    dragState = null;
  });

  bank.addEventListener("dragover", (e) => {
    if (!dragState || dragState.source !== "answer" || !session || session.checked) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    bank.classList.add("drag-over");
  });

  bank.addEventListener("dragleave", (e) => {
    if (!bank.contains(e.relatedTarget)) bank.classList.remove("drag-over");
  });

  bank.addEventListener("drop", (e) => {
    if (!dragState || dragState.source !== "answer" || !session || session.checked) return;
    e.preventDefault();
    const { fromPos } = dragState;
    clearScrambleDropIndicators();
    if (typeof fromPos === "number") {
      session.pickedIndices.splice(fromPos, 1);
      renderScrambleZones();
    }
    dragState = null;
  });
}

/* ===== Flashcards View ===== */
function renderUnitPills() {
  const fcBox = $("#fc-unit-pills");
  const aiBox = $("#ai-unit-pills");
  fcBox.replaceChildren();
  aiBox.replaceChildren();

  lessons.forEach((lesson) => {
    const b1 = elem("button", `pill-btn ${lesson.id === fcLessonId ? "active" : ""}`, `${lesson.unit} ${lesson.title}`);
    b1.type = "button";
    b1.addEventListener("click", () => {
      fcLessonId = lesson.id;
      renderUnitPills();
      buildFlashcards();
    });
    fcBox.append(b1);

    const b2 = elem("button", `pill-btn ${lesson.id === activeLessonId ? "active" : ""}`, `${lesson.unit} ${lesson.title}`);
    b2.type = "button";
    b2.addEventListener("click", () => {
      activeLessonId = lesson.id;
      renderUnitPills();
    });
    aiBox.append(b2);
  });
}

function buildFlashcards() {
  const lesson = lessons.find((l) => l.id === fcLessonId) || lessons[0];
  $("#fc-unit-label").textContent = `${lesson.unit} · ${lesson.title}`;
  flashcards = lesson.knowledge.rules.map((rule, idx) => {
    const parts = rule.split("，例如");
    const core = parts[0].trim();
    const example = parts[1] ? parts[1].trim() : extractEnglishSentence(rule);
    const front = core.includes("→")
      ? `主詞「${core.split("→")[0].trim()}」要搭配什麼？`
      : core.includes("+")
        ? `「${core.split("+")[0].trim()}」後面動詞怎麼變化？`
        : `重點 ${idx + 1}：${lesson.title} 規則`;
    return { front, back: core, example: example || rule };
  });
  fcIndex = 0;
  renderFlashcard();
}

function renderFlashcard() {
  const card = flashcards[fcIndex];
  if (!card) return;
  const el = $("#flashcard");
  el.classList.remove("flipped");
  el.setAttribute("aria-pressed", "false");
  $("#flashcard-front-text").textContent = card.front;
  $("#flashcard-back-text").textContent = card.back;
  $("#flashcard-example-text").textContent = `例句：${card.example}`;
  $("#flashcard-counter").textContent = `${fcIndex + 1} / ${flashcards.length}`;
}

/* ===== Concept Tree View ===== */
function renderConceptTree() {
  const tree = $("#concept-tree");
  tree.replaceChildren();

  CONCEPT_NODES.forEach((node, idx) => {
    const row = elem("div", "concept-row");
    const st = getConceptStatus(node);
    const stText = st === "mastered" ? "● 已掌握" : st === "weak" ? "● 需補強" : st === "future" ? "◌ 預留擴充" : "○ 待檢測";

    const btn = elem("button", `concept-card-btn ${st}`);
    btn.type = "button";

    const left = elem("div");
    left.append(
      elem("span", "muted", node.code),
      elem("strong", "", node.title),
      elem("span", "", node.relation)
    );
    btn.append(left, elem("span", "tiny-pill", stText));

    btn.addEventListener("click", () => {
      const detail = $("#concept-detail");
      detail.hidden = false;
      detail.replaceChildren(
        elem("strong", "", `${node.code}｜${node.title}`),
        elem("p", "", node.detail),
        elem("p", "muted", `💡 補救建議：${node.remedy}`)
      );
      if (node.lessonId) {
        const targetLesson = lessons.find((l) => l.id === node.lessonId);
        const targetLvl = (UNIT_LEVELS[node.lessonId] || [])[0];
        if (targetLesson && targetLvl) {
          const goBtn = elem("button", "btn-soft sm", `前往 ${targetLesson.unit} 混合闖關練習 →`);
          goBtn.type = "button";
          goBtn.addEventListener("click", () => startMixedLevel(targetLesson, targetLvl));
          detail.append(goBtn);
        }
      }
    });

    row.append(btn);
    if (idx < CONCEPT_NODES.length - 1) {
      row.append(elem("div", "concept-connector", "↓ 概念銜接"));
    }
    tree.append(row);
  });
}

/* ===== AI English Teacher modes: Dictionary Chatflow + textbook tutor ===== */
function getDictionaryUserId() {
  if (dictionaryUserId) return dictionaryUserId;
  const storageKey = "english-adventure-dictionary-user";
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved && /^[a-zA-Z0-9_-]{1,64}$/.test(saved)) {
      dictionaryUserId = saved;
      return dictionaryUserId;
    }
  } catch {}

  const randomId = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID().replace(/-/g, "")
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`;
  dictionaryUserId = `ea-${randomId}`.slice(0, 64);
  try { sessionStorage.setItem(storageKey, dictionaryUserId); } catch {}
  return dictionaryUserId;
}

function getDictionaryConversationId() {
  if (dictionaryConversationId) return dictionaryConversationId;
  try {
    dictionaryConversationId = sessionStorage.getItem("english-adventure-dictionary-conversation") || null;
  } catch {}
  return dictionaryConversationId;
}

function saveDictionaryConversationId(id) {
  dictionaryConversationId = id || null;
  try {
    if (dictionaryConversationId) sessionStorage.setItem("english-adventure-dictionary-conversation", dictionaryConversationId);
    else sessionStorage.removeItem("english-adventure-dictionary-conversation");
  } catch {}
}

function setAiMode(mode) {
  if (!["dictionary", "teacher"].includes(mode) || mode === aiMode) return;
  aiChatSnapshots[aiMode] = $("#chat-log").innerHTML;
  aiMode = mode;

  $$("[data-ai-mode]").forEach((button) => {
    const active = button.dataset.aiMode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = asking;
  });

  const isDictionary = mode === "dictionary";
  $("#ai-mode-description").textContent = isDictionary
    ? "查詢英文單字的中文意思、詞性、發音與例句；也可以接著追問用法。"
    : "針對目前單元的教材與文法知識點提問，AI 老師會參考 Dify 知識庫回答。";
  $("#ai-unit-pills").hidden = isDictionary;
  $("#teacher-quick-prompts").hidden = isDictionary;
  $("#dictionary-quick-prompts").hidden = !isDictionary;
  $("#explain-btn").hidden = isDictionary;
  $("#ask-text").placeholder = isDictionary
    ? "輸入想查詢的英文單字，例如 beautiful；也可以輸入追問"
    : "例如：為什麼 She 要搭配 is？可以給我另一個例句嗎？";
  $("#ask-btn").textContent = isDictionary ? "查詢單字" : "送出";

  const snapshot = aiChatSnapshots[mode];
  if (snapshot) {
    $("#chat-log").innerHTML = snapshot;
  } else {
    $("#chat-log").replaceChildren();
    appendChatBubble("assistant", isDictionary
      ? "嗨！我是你的英文字典。輸入英文單字，我會整理中文意思、詞性、發音與簡單例句。你也可以接著問我更多用法。"
      : "嗨！我是你的英文助教。你可以選下方快捷提問，或直接輸入文法疑問，我會參考知識庫教材幫你解答。");
    aiChatSnapshots[mode] = $("#chat-log").innerHTML;
  }
}

function appendChatBubble(role, text, sourceNote = "") {
  const log = $("#chat-log");
  const msg = elem("div", `chat-msg ${role}`);
  msg.append(elem("div", "avatar", role === "user" ? "我" : "AI"));
  const bubble = elem("div", "bubble");
  bubble.append(elem("p", "", text));
  if (sourceNote) bubble.append(elem("div", "bubble-source", sourceNote));
  msg.append(bubble);
  log.append(msg);
  log.scrollTop = log.scrollHeight;
  return bubble;
}

async function askAi(defaultExplain = false) {
  if (asking) return;
  const lesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];
  const q = lesson.questions[0];
  const text = defaultExplain
    ? "請用繁體中文解釋這一題的文法規則，再提供一個簡單例句。"
    : $("#ask-text").value.trim();

  const errBox = $("#ai-error");
  errBox.hidden = true;
  if (!text) {
    errBox.hidden = false;
    errBox.textContent = "請先輸入想問 AI 的英文問題，或點上方快速提問。";
    return;
  }
  if (text.length > 240) {
    errBox.hidden = false;
    errBox.textContent = "問題不能超過 240 個字。";
    return;
  }

  if (!defaultExplain) $("#ask-text").value = "";
  appendChatBubble("user", text);

  if (location.protocol === "file:") {
    appendChatBubble(
      "assistant",
      "目前為本機預覽模式（尚未連到 Vercel 後端）。上傳 GitHub 並由 Vercel 部署後，這裡會自動呼叫原本的 /api/coach，先檢索 Dify 知識庫再由 Gemini 回覆你！",
      "ℹ️ 保留原 /api/coach 接口，零修改相容"
    );
    return;
  }

  asking = true;
  $("#ask-btn").disabled = true;
  $("#explain-btn").disabled = true;
  $$("[data-ai-mode]").forEach((button) => { button.disabled = true; });
  const thinking = appendChatBubble("assistant", "AI 老師正在參考教材並思考…");

  try {
    const resp = await fetch("/api/coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: lesson.id, questionId: q.id, question: text })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || `API 呼叫失敗（HTTP ${resp.status}）`);

    const source =
      data.knowledgeMode === "dify"
        ? `✅ 本次已檢索 Dify 知識庫；來源：${(data.sources || []).map((s) => s.title).join("、")}`
        : data.knowledgeMode === "dify-no-match"
          ? "⚠️ Dify 已查詢但未找到匹配片段，本次主要使用本地教材。"
          : "ℹ️ 本次使用 V2 的本地 JSON 教材，尚未檢索 Dify。";

    thinking.replaceChildren(
      elem("p", "", data.answer || "AI 沒有回傳文字，請再試一次。"),
      elem("div", "bubble-source", source)
    );
  } catch (e) {
    thinking.replaceChildren(elem("p", "", "❗ " + e.message));
  } finally {
    asking = false;
    $("#ask-btn").disabled = false;
    $("#explain-btn").disabled = false;
    $$("[data-ai-mode]").forEach((button) => { button.disabled = false; });
  }
}

async function askDictionary() {
  if (asking) return;
  const text = $("#ask-text").value.trim();
  const errBox = $("#ai-error");
  errBox.hidden = true;

  if (!text) {
    errBox.hidden = false;
    errBox.textContent = "請先輸入想查詢的英文單字或追問內容。";
    return;
  }
  if (text.length > 240) {
    errBox.hidden = false;
    errBox.textContent = "查詢內容不能超過 240 個字。";
    return;
  }

  $("#ask-text").value = "";
  appendChatBubble("user", text);

  if (location.protocol === "file:") {
    appendChatBubble("assistant",
      "目前是本機 file:// 預覽模式，無法呼叫 Vercel 的 Dify 英文字典 API。請使用 Vercel 部署網址測試，或在本機啟動 Vercel 開發環境。",
      "ℹ️ 英文字典使用獨立的 Dify Chatflow API");
    return;
  }

  asking = true;
  $("#ask-btn").disabled = true;
  $("#dictionary-reset-btn").disabled = true;
  $$("[data-ai-mode]").forEach((button) => { button.disabled = true; });
  const thinking = appendChatBubble("assistant", "正在查詢單字…");

  try {
    const resp = await fetch("/api/dictionary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: text,
        conversationId: getDictionaryConversationId(),
        user: getDictionaryUserId()
      })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || `英文字典 API 呼叫失敗（HTTP ${resp.status}）`);
    if (typeof data.conversationId === "string" && data.conversationId) {
      saveDictionaryConversationId(data.conversationId);
    }
    thinking.replaceChildren(
      elem("p", "", data.answer || "英文字典沒有回傳文字，請再試一次。"),
      elem("div", "bubble-source", "📖 English Dictionary · Dify Chatflow")
    );
  } catch (error) {
    thinking.replaceChildren(elem("p", "", "❗ " + error.message));
  } finally {
    asking = false;
    $("#ask-btn").disabled = false;
    $("#dictionary-reset-btn").disabled = false;
    $$("[data-ai-mode]").forEach((button) => { button.disabled = false; });
  }
}

function askCurrentAiMode(defaultExplain = false) {
  if (aiMode === "dictionary") return askDictionary();
  return askAi(defaultExplain);
}

/* ===== Dify Knowledge Search (100% compatible with /api/knowledge) ===== */
async function searchKnowledge() {
  const query = $("#kb-query").value.trim();
  const area = $("#kb-results");
  const fb = $("#kb-feedback");
  area.replaceChildren();
  fb.hidden = false;
  fb.className = "inline-alert";

  if (!query) {
    fb.textContent = "請先輸入問題。";
    return;
  }
  if (location.protocol === "file:") {
    fb.textContent = "ℹ️ 本機預覽模式無法呼叫 /api/knowledge；推上 GitHub 部署至 Vercel 後即自動連線 Dify。";
    return;
  }

  const btn = $("#kb-search-btn");
  btn.disabled = true;
  fb.textContent = "正在查詢 Dify 知識庫…";

  try {
    const res = await fetch("/api/knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    fb.textContent = data.count ? `✅ 從 Dify 找到 ${data.count} 個教材片段。` : "⚠️ Dify 回傳 0 筆資料。";
    (data.records || []).forEach((record, i) => {
      const entry = elem("article", "kb-entry");
      entry.append(elem("h3", "", `${i + 1}. ${record.title}`), elem("p", "", record.text));
      if (typeof record.score === "number") entry.append(elem("span", "score", `相關性分數：${record.score}`));
      area.append(entry);
    });
  } catch (e) {
    fb.className = "inline-alert error";
    fb.textContent = "❗ " + e.message;
  } finally {
    btn.disabled = false;
  }
}

function resetDictionaryConversation() {
  saveDictionaryConversationId(null);
  $("#chat-log").replaceChildren();
  appendChatBubble("assistant", "已開始新的英文字典對話。請輸入想查詢的英文單字。");
  aiChatSnapshots.dictionary = $("#chat-log").innerHTML;
}

/* ===== Event Bindings ===== */
$$(".nav-item").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
$("#rail-to-concepts").addEventListener("click", () => switchView("concepts"));

$("#session-close-btn").addEventListener("click", closeSession);
$("#session-primary-btn").addEventListener("click", handleSessionPrimaryClick);

$("#sfx-toggle-btn").addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  const btn = $("#sfx-toggle-btn");
  btn.textContent = sfxEnabled ? "🔔" : "🔕";
  btn.setAttribute("aria-pressed", String(sfxEnabled));
});

$("#quiz-speak-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.question) speakEnglish(t.question, 0.94);
});
$("#quiz-slow-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.question) speakEnglish(t.question, 0.7);
});
$("#quiz-hint-btn").addEventListener("click", () => {
  $("#quiz-inline-hint").hidden = !$("#quiz-inline-hint").hidden;
});

$("#listen-play-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.audio) speakEnglish(t.audio, 0.92);
});
$("#listen-slow-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.audio) speakEnglish(t.audio, 0.68);
});
$("#listen-hint-btn").addEventListener("click", () => {
  $("#listen-inline-hint").hidden = !$("#listen-inline-hint").hidden;
});

$("#scramble-listen-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t) speakEnglish(t.audioOverride || t.answer, 0.9);
});
$("#scramble-slow-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t) speakEnglish(t.audioOverride || t.answer, 0.68);
});
$("#scramble-reset-btn").addEventListener("click", () => {
  if (!session || session.checked) return;
  session.pickedIndices = [];
  renderScrambleZones();
});
$("#scramble-hint-btn").addEventListener("click", () => {
  $("#scramble-inline-hint").hidden = !$("#scramble-inline-hint").hidden;
});

$("#speak-demo-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.sentence) speakEnglish(t.sentence, 0.92);
});
$("#speak-demo-slow-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.sentence) speakEnglish(t.sentence, 0.68);
});
$("#mic-record-btn").addEventListener("click", toggleSpeakingRecord);
$("#speak-skip-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (!t || t.kind !== "speaking") return;
  stopRecognition();
  session.index++;
  renderCurrentTask();
});

$("#session-open-kp-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.kpId) openKnowledgeModal(t.kpId);
});
$("#retry-open-kp-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  if (t?.kpId) openKnowledgeModal(t.kpId);
});
$("#kp-modal-close").addEventListener("click", closeKnowledgeModal);
$("#kp-modal-ok").addEventListener("click", closeKnowledgeModal);
$("#kp-modal").addEventListener("click", (e) => {
  if (e.target === $("#kp-modal")) closeKnowledgeModal();
});

$("#session-ask-ai-btn").addEventListener("click", () => {
  const t = getCurrentTask();
  const kp = t?.kpId ? getConceptById(t.kpId) : null;
  const lessonId = session?.lesson.id;
  const qText = t?.question || t?.audio || t?.answer || "";
  closeSession();
  if (lessonId) activeLessonId = lessonId;
  renderUnitPills();
  switchView("ai");
  if (qText) {
    $("#ask-text").value = `我剛剛答錯了「${qText}」，請針對「${kp ? kp.title : ""}」幫我講解文法規則，並給我一個類似例句。`;
    $("#ask-text").focus();
  }
});

$("#flashcard").addEventListener("click", () => {
  const el = $("#flashcard");
  const flipped = el.classList.toggle("flipped");
  el.setAttribute("aria-pressed", String(flipped));
});
$("#fc-prev-btn").addEventListener("click", () => {
  fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length;
  renderFlashcard();
});
$("#fc-next-btn").addEventListener("click", () => {
  fcIndex = (fcIndex + 1) % flashcards.length;
  renderFlashcard();
});
$("#fc-speak-btn").addEventListener("click", () => {
  if (flashcards[fcIndex]) speakEnglish(flashcards[fcIndex].example, 0.92);
});

$$(".quick-fill").forEach((btn) => {
  btn.addEventListener("click", () => {
    $("#ask-text").value = btn.dataset.prompt || "";
    $("#ask-text").focus();
  });
});
$("#ask-btn").addEventListener("click", () => askCurrentAiMode(false));
$("#explain-btn").addEventListener("click", () => askCurrentAiMode(true));
$$("[data-ai-mode]").forEach((button) => {
  button.addEventListener("click", () => setAiMode(button.dataset.aiMode));
});
$$(".dictionary-fill").forEach((button) => {
  button.addEventListener("click", () => {
    $("#ask-text").value = button.dataset.prompt || "";
    $("#ask-text").focus();
  });
});
$("#dictionary-reset-btn").addEventListener("click", resetDictionaryConversation);
$("#kb-search-btn").addEventListener("click", searchKnowledge);

initialize();