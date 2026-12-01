"use strict";
/* Đề kiểm tra định kì + luyện theo dạng bài.
   - Sinh đề theo cấu trúc (BLUEPRINT), cố định theo số đề.
   - Đề thi dùng đúng form đề thật: hướng dẫn tiếng Anh, không gợi ý thêm.
   - Phần nghe: hội thoại hai giọng (giọng A hỏi, giọng B trả lời).
   - Phần nói: giáo viên (giọng máy) hỏi, học sinh trả lời qua micro; người lớn có thể chấm.
   Dùng tiện ích chung trong app.js (P, G, unitsOf, unitWords, speak, esc, norm, ...). */

// ---------- Ngẫu nhiên có hạt giống ----------
function mulberry(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const sshuf = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ABC = "ABCDEFGH";
const MAX_PLAYS = 2; // mỗi lần bấm: đọc số câu + hội thoại 2 lần (như file nghe thật)
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordRe = (w) => new RegExp("(^|[^A-Za-z])(" + escRe(w) + ")(?=[^A-Za-z]|$)", "i");
const rep = (n, f) => Array.from({ length: n }, f);

function examConf(id) {
  for (const g of Object.keys(window.EXAMS)) { const e = window.EXAMS[g].find((x) => x.id === id); if (e) return { e, g: +g }; }
  return null;
}
function distractors(pool, target, n, key, r, prefer) {
  const seen = new Set([String(target[key]).toLowerCase()]); const out = [];
  let cand = sshuf(pool, r);
  if (prefer) cand = [...cand.filter(prefer), ...cand.filter((x) => !prefer(x))];
  for (const c of cand) { const k = String(c[key]).toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(c); } if (out.length === n) break; }
  return out;
}
function taker(pool, r) {
  let q = sshuf(pool, r);
  return (filter = () => true) => {
    let i = q.findIndex(filter);
    if (i < 0) { q = sshuf(pool, r); i = q.findIndex(filter); if (i < 0) i = 0; }
    return q.splice(i, 1)[0];
  };
}

// ---------- Hai giọng đọc cho hội thoại (ưu tiên giọng "Natural" gần người thật) ----------
let voiceA = null, voiceB = null;
function pickDialogVoices() {
  if (!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
  const nat = vs.filter((v) => /natural|neural|online/i.test(v.name));
  const fem = /female|samantha|zira|jenny|aria|ana\b|michelle|emma|ava|susan|karen|moira|tessa|libby|sonia|natasha|google us english/i;
  const male = /\bmale\b|david|mark|guy|christopher|eric|roger|andrew|brian|steffan|daniel|alex|fred|ryan|george|thomas|william|google uk english male/i;
  const isMale = (v) => male.test(v.name) && !/female/i.test(v.name);
  voiceA = nat.find((v) => fem.test(v.name)) || vs.find((v) => fem.test(v.name)) || nat[0] || vs[0] || null;
  voiceB = nat.find((v) => isMale(v) && v !== voiceA) || vs.find((v) => isMale(v) && v !== voiceA) || vs.find((v) => v !== voiceA) || voiceA;
}
if ("speechSynthesis" in window) { pickDialogVoices(); speechSynthesis.addEventListener("voiceschanged", pickDialogVoices); }
// Đọc lần lượt các đoạn, có khoảng nghỉ (Web Speech không có lệnh "nghỉ" nên tự hẹn giờ)
let speakToken = 0;
function speakSeq(segs) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel(); const my = ++speakToken; let i = 0;
  const next = () => {
    if (my !== speakToken || i >= segs.length) return;
    const sg = segs[i++];
    if (sg.pause) { setTimeout(next, sg.pause); return; }
    const u = new SpeechSynthesisUtterance(sg.text);
    u.lang = "en-US"; u.rate = sg.rate || 0.85; if (sg.voice) u.voice = sg.voice; if (sg.pitch) u.pitch = sg.pitch;
    u.onend = () => setTimeout(next, sg.gap || 400); u.onerror = () => setTimeout(next, 50);
    speechSynthesis.speak(u);
  };
  next();
}
function dialogSegs(lines, rate) {
  const same = !voiceB || voiceA === voiceB; // chỉ có một giọng → đổi cao độ để phân biệt hai người
  return lines.map((t, i) => ({ text: t, voice: i % 2 ? voiceB : voiceA, pitch: same ? (i % 2 ? 0.7 : 1.3) : 1, rate, gap: 500 }));
}
function playListening(say, num, rate) {
  const lines = Array.isArray(say) ? say : [say];
  speakSeq([{ text: `Number ${num}.`, voice: voiceB || voiceA, rate: 0.9, gap: 700 }, ...dialogSegs(lines, rate), { pause: 1600 }, ...dialogSegs(lines, rate)]);
}
function speakLines(lines, rate = 0.85) { speakSeq(dialogSegs(lines, rate)); }
const speakSay = (say, rate) => speakLines(Array.isArray(say) ? say : [say], rate);

// ---------- Ngữ cảnh sinh câu hỏi ----------
function makeCtx(g, from, to, seed) {
  const r = mulberry(hashStr(String(seed)));
  const units = unitsOf(g).slice(from - 1, to);
  const pool = units.flatMap((u) => unitWords(u).map((w) => ({ ...w, letter: u.letter })));
  const lines = units.flatMap((u) => u.sentences.map((s) => s.en.split(" – ")));
  return { g, from, to, r, units, pool, lines, take: taker(pool, r) };
}
// Câu thoại có chứa một từ vựng trong phạm vi (ở câu cuối) → dùng cho nghe
function lineCands(c, filter = () => true) {
  const out = [];
  for (const ln of c.lines) {
    const last = ln[ln.length - 1];
    const ws = c.pool.filter((w) => filter(w) && wordRe(w.en).test(last)).sort((a, b) => b.en.length - a.en.length);
    if (ws.length) out.push({ ln, w: ws[0] });
  }
  return sshuf(out, c.r);
}

// ---------- Lớp 1 ----------
const G1_NUM = new Set("one two three four five six seven eight nine ten".split(" "));
const G1_ING = { run: "running", fall: "falling", wash: "washing" };
const G1_MASS = new Set(["milk", "water", "chips", "noodles", "home", "hair"]);
function g1Dialog(w) {
  const e = w.en;
  if (G1_NUM.has(e)) return ["How many?", cap(e) + "."];
  if (e === "red") return ["What colour is it?", "It's red."];
  if (G1_ING[e]) return ["What are they doing?", `They're ${G1_ING[e]}.`];
  if (G1_MASS.has(e)) return ["What can you see?", `I can see ${e}.`];
  return ["What's this?", `It's ${/^[aeiou]/i.test(e) ? "an" : "a"} ${e}.`];
}
function pickDistinct(c, n) {
  const out = []; let tries = 0;
  while (out.length < n && tries++ < 200) { const w = c.take(); if (!out.some((x) => x.en === w.en || x.pic === w.pic)) out.push(w); }
  return out;
}
function picItem(c, w, nd, say) {
  return { t: "pic", say, opts: sshuf([w, ...distractors(c.pool, w, nd, "pic", c.r)], c.r).map((o) => ({ pic: o.pic, val: o.en })), ans: w.en };
}

// ---------- Từ không phù hợp cho "Look and write" (không vẽ được thành tranh rõ ràng) ----------
const NOT_DRAWABLE = new Set(["always", "usually", "often", "sometimes", "never", "past", "upstairs", "downstairs", "fun", "useful",
  "interesting", "above", "under", "beside", "active", "clever", "friendly", "helpful", "exciting", "fantastic", "peaceful",
  "beautiful", "cool", "hot", "cold", "class", "Japanese", "American", "Australian", "Malaysian", "pink", "subject", "forty"]);

// ---------- Các dạng bài ----------
const GEN = {
  // Lớp 1
  tick: (c, n) => ({ title: "Listen and tick A or B.", vi: "Nghe và chọn hình đúng (A hoặc B).",
    items: rep(n, () => { const w = c.take(); return picItem(c, w, 1, g1Dialog(w)); }) }),
  circle: (c, n) => ({ title: "Listen and circle.", vi: "Nghe và khoanh vào hình đúng (A, B hoặc C).",
    items: rep(n, () => { const w = c.take(); return picItem(c, w, 2, g1Dialog(w)); }) }),
  lmatch: (c, n) => {
    const ws = pickDistinct(c, n);
    const box = sshuf(ws, c.r).map((w, i) => ({ k: ABC[i], text: w.en }));
    return { title: "Look and match.", vi: "Nhìn tranh và nối với từ đúng.", box,
      items: ws.map((w) => ({ t: "match", pic: w.pic, opts: box.map((b) => b.k), ans: box.find((b) => b.text === w.en).k, ansText: w.en })) };
  },
  letters: (c, n) => {
    const all = "abcdefghilmnoprstuw".split("");
    const cand = sshuf(c.pool.filter((w) => /^[a-z]{3,}$/.test(w.en)), c.r);
    const pref = [...cand.filter((w) => w.letter && w.en.includes(w.letter[0].toLowerCase())), ...cand];
    const used = new Set(); const items = [];
    for (const w of pref) {
      if (items.length === n) break; if (used.has(w.en)) continue; used.add(w.en);
      const L = w.letter && w.en.includes(w.letter[0].toLowerCase()) ? w.letter[0].toLowerCase() : all.find((x) => w.en.includes(x));
      const i = w.en.indexOf(L);
      items.push({ t: "letterIn", pic: w.pic, masked: w.en.slice(0, i) + "_" + w.en.slice(i + 1), ans: L, full: w.en });
    }
    return { title: "Look and write the missing letter.", vi: "Nhìn tranh và viết chữ cái còn thiếu.", items };
  },
  g1speak: (c, n) => {
    const per = sshuf(window.INTERVIEW[1], c.r)[0];
    const ws = pickDistinct(c, n - 1);
    return { title: "Listen and answer. (The teacher asks, you answer.)", vi: "Nghe giáo viên hỏi và trả lời.",
      items: [{ t: "speak", q: per.q, mode: "answer", min: 2, model: per.a },
        ...ws.map((w) => ({ t: "speak", q: g1Dialog(w)[0], pic: w.pic, mode: "word", target: w.en, model: g1Dialog(w)[1] }))] };
  },

  // Lớp 5 – Nghe
  sounds: (c, n) => ({ title: "Listen to the sounds and circle the correct words.", vi: "Nghe và khoanh vào từ đúng.",
    items: sshuf(window.PHONICS, c.r).slice(0, n).map((set) => { const target = set[Math.floor(c.r() * set.length)]; return { t: "word", say: [target], opts: sshuf(set, c.r), ans: target }; }) }),
  lpic: (c, n) => {
    const cand = lineCands(c); const used = new Set(); const items = [];
    for (const x of cand) { if (items.length === n) break; if (used.has(x.w.en)) continue; used.add(x.w.en); items.push(picItem(c, x.w, 2, x.ln)); }
    while (items.length < n) { const w = c.take((y) => !used.has(y.en)); used.add(w.en); items.push(picItem(c, w, 2, ["What's the word?", `It's ${w.en}.`])); }
    return { title: "Listen and tick the correct picture.", vi: "Nghe đoạn hội thoại và chọn hình đúng.", items };
  },
  lcomplete: (c, n) => {
    // Chỗ trống là một từ đơn thuộc từ vựng của các Unit (kể cả từ nằm trong cụm, vd "seashells" trong "collect seashells")
    const STOP = new Set(["what", "with", "will", "your", "there", "they", "this", "that", "have", "from", "would", "like", "because", "about", "should", "some", "the", "and", "for"]);
    const vocab = new Set(c.pool.flatMap((w) => w.en.toLowerCase().split(/[\s-]+/)).filter((t) => /^[a-z]{4,}$/.test(t) && !STOP.has(t)));
    const used = new Set(); const items = [];
    for (const ln of sshuf(c.lines, c.r)) {
      if (items.length === n) break; const last = ln[ln.length - 1];
      if (used.has(last)) continue;
      const tok = sshuf(last.split(/[^A-Za-z']+/).filter((t) => vocab.has(t.toLowerCase())), c.r)[0];
      if (!tok) continue; used.add(last);
      items.push({ t: "complete", say: ln, gap: last.replace(wordRe(tok), "$1________"), ans: tok });
    }
    return { title: "Listen and complete.", vi: "Nghe và điền một từ còn thiếu.", items };
  },
  ltf: (c, n) => {
    const cand = lineCands(c); const items = []; const used = new Set();
    for (const x of cand) {
      if (items.length === n) break; const last = x.ln[x.ln.length - 1];
      if (used.has(last)) continue; used.add(last);
      const truth = c.r() < 0.5;
      let stmt = last;
      if (!truth) {
        // Thay bằng từ cùng loại: cùng nhóm từ (vd always → usually), nếu không thì cùng Unit, cùng số chữ
        const tgt = x.w.en.toLowerCase(); const multi = tgt.includes(" ");
        const okAlt = (w) => w.toLowerCase() !== tgt && !wordRe(w).test(last) && (multi
          ? w.includes(" ") && w.toLowerCase().split(" ")[0] === tgt.split(" ")[0] // cụm từ: cùng động từ đầu (do morning exercise → do yoga)
          : !w.includes(" "));
        const cat = window.ODD_CATS.find((k) => k.w.some((w) => w.toLowerCase() === tgt));
        const alts = cat ? cat.w.filter(okAlt) : c.pool.filter((w) => w.unitId === x.w.unitId && okAlt(w.en)).map((w) => w.en);
        if (!alts.length) { items.push({ t: "tf", say: x.ln, q: last, opts: ["True", "False"], ans: "True" }); continue; }
        stmt = last.replace(wordRe(x.w.en), "$1" + alts[Math.floor(c.r() * alts.length)]);
      }
      items.push({ t: "tf", say: x.ln, q: stmt, opts: ["True", "False"], ans: truth ? "True" : "False" });
    }
    return { title: "Listen and tick True (T) or False (F).", vi: "Nghe rồi chọn Đúng (True) hoặc Sai (False).", items };
  },

  // Lớp 5 – Đọc / ngôn ngữ
  odd: (c, n) => {
    const cats = window.ODD_CATS.filter((x) => x.u <= Math.max(c.to, 5)); // cần ít nhất vài nhóm từ
    const items = []; const usedA = new Set();
    for (const A of sshuf(cats, c.r)) {
      if (items.length === n) break; if (usedA.has(A)) continue;
      const Bs = cats.filter((x) => x !== A && x.t === "n");
      if (!Bs.length) continue; usedA.add(A);
      const B = Bs[Math.floor(c.r() * Bs.length)];
      const three = sshuf(A.w, c.r).slice(0, 3); const odd = B.w[Math.floor(c.r() * B.w.length)];
      items.push({ t: "odd", opts: sshuf([...three, odd], c.r), ans: odd });
    }
    return { title: "Choose the odd one out.", vi: "Chọn từ khác loại với các từ còn lại.", items };
  },
  grammar: (c, n) => ({ title: "Choose the correct answer.", vi: "Chọn đáp án đúng để hoàn thành câu.",
    items: sshuf(c.units.flatMap((u) => u.grammar || []), c.r).slice(0, n).map((q) => ({ t: "choice", q: q.q, opts: sshuf(q.options, c.r), ans: q.options[q.answer], explain: q.explain })) }),
  rmatch: (c, n) => {
    const qs = []; const seen = new Set();
    for (const ln of sshuf(c.lines.filter((l) => l.length === 2 && l[0].trim().endsWith("?")), c.r)) {
      if (seen.has(ln[1]) || seen.has(ln[0])) continue; seen.add(ln[0]); seen.add(ln[1]); qs.push(ln);
    }
    const pick = qs.slice(0, n); const extra = qs[n];
    const box = sshuf([...pick.map((p) => p[1]), ...(extra ? [extra[1]] : [])], c.r).map((t, i) => ({ k: ABC[i], text: t }));
    return { title: "Read and match.", vi: "Đọc và nối câu hỏi với câu trả lời đúng (có một câu trả lời thừa).", box,
      items: pick.map((p) => ({ t: "match", q: p[0], opts: box.map((b) => b.k), ans: box.find((b) => b.text === p[1]).k, ansText: p[1] })) };
  },
  rtf: (c) => ({ title: "Read the passage and tick True (T) or False (F).", vi: "Đọc đoạn văn rồi chọn Đúng (True) hoặc Sai (False).",
    passage: c.rd.text, items: c.rd.items.map((it) => ({ t: "tf", q: it.s, opts: ["True", "False"], ans: it.a ? "True" : "False" })) }),

  // Lớp 5 – Viết
  cloze: (c) => { const bank = sshuf(c.cz.bank, c.r); return { title: "Read and complete. There is one extra word.", vi: "Đọc và điền từ vào chỗ trống (có một từ thừa).",
    cloze: c.cz.text, bank, items: c.cz.answers.map((a, i) => ({ t: "cloze", n: i + 1, opts: bank, ans: a })) }; },
  lwrite: (c, n) => ({ title: "Look at the pictures and write the words.", vi: "Nhìn tranh và viết từ.",
    items: rep(n, () => { const w = c.take((x) => /^[A-Za-z]{3,11}$/.test(x.en) && !NOT_DRAWABLE.has(x.en) && !/^\d+$/.test(x.pic)); return { t: "write", pic: w.pic, dashes: "_ ".repeat(w.en.length).trim(), ans: w.en }; }) }),
  reorder: (c, n) => ({ title: "Reorder the words to make correct sentences.", vi: "Sắp xếp các từ thành câu đúng.",
    items: sshuf(c.lines.flat().filter((s) => { const k = s.split(" ").length; return k >= 4 && k <= 9; }), c.r).slice(0, n).map((s) => {
      const toks = s.split(" "); let ord = sshuf(toks.map((_, i) => i), c.r);
      if (ord.every((x, i) => x === i)) ord = ord.reverse();
      return { t: "order", toks, ord, ans: s };
    }) }),

  // Lớp 5 – Nói
  s_know: (c, n) => ({ title: "Getting to know each other.", vi: "Giáo viên hỏi về bản thân em, em trả lời.",
    items: sshuf(window.INTERVIEW[5], c.r).slice(0, n).map((p) => ({ t: "speak", q: p.q, mode: "answer", min: 3, model: p.a })) }),
  s_topic: (c, n) => ({ title: "Talking about the topic.", vi: "Giáo viên hỏi về chủ đề đã học, em trả lời.",
    items: sshuf(c.lines.filter((l) => l.length === 2 && l[0].trim().endsWith("?")), c.r).slice(0, n).map((l) => ({ t: "speak", q: l[0], mode: "answer", min: 3, model: l[1] })) })
};

// Cấu trúc đề (theo các đề kiểm tra định kì Global Success đang lưu hành)
const BLUEPRINT = {
  1: [
    { skill: "Listening", vi: "Nghe", points: 4, parts: [["tick", 4], ["circle", 4]] },
    { skill: "Reading & Writing", vi: "Đọc – Viết", points: 4, parts: [["lmatch", 4], ["letters", 4]] },
    { skill: "Speaking", vi: "Nói", points: 2, parts: [["g1speak", 4]] }
  ],
  5: [
    { skill: "Listening", vi: "Nghe", points: 2.5, parts: [["sounds", 3], ["lpic", 3], ["lcomplete", 2], ["ltf", 2]] },
    { skill: "Reading", vi: "Đọc", points: 2.5, parts: [["odd", 2], ["grammar", 2], ["rmatch", 4], ["rtf", 4]] },
    { skill: "Writing", vi: "Viết", points: 2.5, parts: [["cloze", 4], ["lwrite", 3], ["reorder", 3]] },
    { skill: "Speaking", vi: "Nói", points: 2.5, parts: [["s_know", 2], ["s_topic", 3]] }
  ]
};

function pickTexts(c, e, v) {
  if (c.g !== 5) return;
  const ids = e ? (e.texts || [e.id]) : Object.keys(window.EXAM_TEXTS).filter((k) => { const x = examConf(k); return x && x.e.to <= Math.max(c.to, 5); });
  const readings = ids.flatMap((t) => window.EXAM_TEXTS[t].reading);
  const clozes = ids.flatMap((t) => window.EXAM_TEXTS[t].cloze);
  const n0 = e ? v - 1 : Math.floor(c.r() * 1000);
  c.rd = readings[n0 % readings.length];
  c.cz = clozes[(n0 + Math.floor(n0 / readings.length)) % clozes.length];
}
function finalize(ex) { let n = 0; ex.sections.forEach((s) => s.parts.forEach((p) => p.items.forEach((it) => { it.idx = n++; }))); ex.total = n; return ex; }
function buildExam(id, v) {
  const { e, g } = examConf(id);
  const c = makeCtx(g, e.from, e.to, id + "#" + v);
  pickTexts(c, e, v);
  return finalize({ sections: BLUEPRINT[g].map((s) => ({ ...s, parts: s.parts.map(([k, n]) => GEN[k](c, n)) })) });
}

// ---------- Luyện theo dạng ----------
const PRACTICE = {
  1: [
    { k: "tick", n: 8, name: "Listen and tick A or B", vi: "Nghe hội thoại, chọn 1 trong 2 hình" },
    { k: "circle", n: 8, name: "Listen and circle", vi: "Nghe hội thoại, chọn 1 trong 3 hình" },
    { k: "lmatch", n: 6, name: "Look and match", vi: "Nối tranh với từ" },
    { k: "letters", n: 8, name: "Look and write the missing letter", vi: "Viết chữ cái còn thiếu" },
    { k: "g1speak", n: 5, name: "Speaking – Listen and answer", vi: "Giáo viên hỏi, em trả lời" }
  ],
  5: [
    { k: "sounds", n: 8, name: "Listen to the sounds and circle", vi: "Phân biệt âm" },
    { k: "lpic", n: 6, name: "Listen and tick the correct picture", vi: "Nghe hội thoại, chọn hình" },
    { k: "lcomplete", n: 6, name: "Listen and complete", vi: "Nghe và điền từ" },
    { k: "ltf", n: 6, name: "Listen and tick True or False", vi: "Nghe hội thoại, chọn Đúng/Sai" },
    { k: "odd", n: 8, name: "Choose the odd one out", vi: "Chọn từ khác loại" },
    { k: "grammar", n: 8, name: "Choose the correct answer", vi: "Ngữ pháp" },
    { k: "rmatch", n: 5, name: "Read and match", vi: "Nối câu hỏi với câu trả lời" },
    { k: "rtf", n: 4, name: "Read and tick True or False", vi: "Đọc hiểu đoạn văn" },
    { k: "cloze", n: 4, name: "Read and complete", vi: "Điền từ vào đoạn văn" },
    { k: "lwrite", n: 6, name: "Look and write", vi: "Nhìn tranh viết từ" },
    { k: "reorder", n: 5, name: "Reorder the words", vi: "Sắp xếp từ thành câu" },
    { k: "s_know", n: 4, name: "Speaking – Getting to know each other", vi: "Trả lời về bản thân" },
    { k: "s_topic", n: 5, name: "Speaking – Talking about the topic", vi: "Trả lời theo chủ đề" }
  ]
};
function buildPractice(g, k, to) {
  const t = PRACTICE[g].find((x) => x.k === k);
  const c = makeCtx(g, 1, to, k + Date.now());
  pickTexts(c, null, 0);
  return finalize({ sections: [{ skill: t.name, vi: t.vi, points: 10, parts: [GEN[k](c, t.n)] }] });
}

// ---------- Chấm điểm ----------
function isCorrect(it, val) {
  if (val === undefined || val === null || val === "") return false;
  if (["write", "order", "complete", "letterIn"].includes(it.t)) return norm(val) === norm(it.ans);
  if (it.t === "speak") return val === true;
  return val === it.ans;
}
function gradeExam(ex, ans) {
  let raw = 0; const secs = [];
  ex.sections.forEach((s) => {
    const items = s.parts.flatMap((p) => p.items);
    const ok = items.filter((it) => isCorrect(it, ans[it.idx])).length;
    const pts = items.length ? (s.points * ok) / items.length : 0;
    raw += pts; secs.push({ skill: s.skill, vi: s.vi, ok, total: items.length, pts, max: s.points });
  });
  const score = Math.min(10, Math.max(1, Math.round(raw))); // Thông tư 27: thang 10, số nguyên, không cho điểm 0
  return { raw, score, secs };
}
const ratingOf = (score) => (score >= 9 ? "Hoàn thành tốt" : score >= 5 ? "Hoàn thành" : "Chưa hoàn thành");
const fmtPts = (x) => String(Math.round(x * 100) / 100).replace(".", ",");

// ---------- Danh sách đề ----------
let examTimer = null;
function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }
function gradeSwitch(g) { return `<div class="grade-switch">${Object.keys(G).map((n) => `<button data-g="${n}" class="${+n === g ? "on" : ""}">${G[n].icon} ${G[n].name}</button>`).join("")}</div>`; }
function bindGradeSwitch() { $$("[data-g]").forEach((b) => (b.onclick = () => { P().grade = +b.dataset.g; save(); render(); })); }
function blueprintText(g) {
  return BLUEPRINT[g].map((s) => `<b>${s.vi}</b> (${fmtPts(s.points)}đ): ${s.parts.map(([k, n]) => `${GEN_TITLE(k)} – ${n} câu`).join("; ")}`).join("<br>");
}
const GEN_TITLE = (k) => { for (const g of [1, 5]) { const t = PRACTICE[g].find((x) => x.k === k); if (t) return t.name; } return k; };

function viewExams() {
  const g = P().grade; const list = window.EXAMS[g] || [];
  const hist = P().exams || {};
  const total = list.length ? buildExam(list[0].id, 1).total : 0;
  app.innerHTML = `${gradeSwitch(g)}
    <h1>📝 Kiểm tra – ${G[g].name}</h1>
    <div class="card info-card">
      <div class="row between"><b>Cấu trúc mỗi đề (${total} câu, thang điểm 10)</b><div class="row"><a class="btn primary" href="#/practice">🎯 Luyện từng dạng bài</a><a class="btn" href="#/mytests">📂 Đề của tôi (đề thật + file nghe)</a></div></div>
      <div style="font-size:.95rem">${blueprintText(g)}</div>
      <div class="muted">Đề dùng đúng hình thức đề thật: hướng dẫn bằng tiếng Anh, không có gợi ý thêm. Phần nghe là hội thoại hai người; mỗi lần bấm nghe, máy đọc câu đó 2 lần như file nghe thật, mỗi câu bấm nghe tối đa ${MAX_PLAYS} lần. Phần nói: giáo viên hỏi, học sinh trả lời qua micro; bố mẹ/thầy cô có thể chấm Đạt/Chưa đạt. Điểm cho theo Thông tư 27: số nguyên, không cho điểm 0.</div>
    </div>
    <div class="exam-list">
      ${list.map((e) => {
        const h = hist[e.id] || [];
        const best = h.length ? Math.max(...h.map((x) => x.score)) : null;
        return `<div class="card exam-card">
          <div class="row between"><div><h2>${esc(e.name)}</h2>
            <div class="muted" style="font-weight:700">Unit ${e.from} – ${e.to} · ${e.time} phút · ${total} câu</div></div>
            ${best !== null ? `<div class="score-badge s${best >= 9 ? 3 : best >= 5 ? 2 : 1}"><b>${best}</b><small>cao nhất</small></div>` : ""}</div>
          <div class="ver-grid mt">${rep(e.versions, (_, k) => {
            const done = h.filter((x) => x.v === k + 1);
            const last = done.length ? done[done.length - 1].score : null;
            return `<a class="btn sm ${last === null ? "" : "done-v"}" href="#/exam/${e.id}/${k + 1}">Đề ${k + 1}${last !== null ? `<small>${last}đ</small>` : ""}</a>`;
          }).join("")}</div>
          <div class="muted" style="font-size:.85rem;margin-top:.5rem;font-weight:700">Đã làm ${new Set(h.map((x) => x.v)).size}/${e.versions} đề</div>
          ${h.length ? `<div class="muted hist">Lần gần nhất: ${h.slice(-3).reverse().map((x) => `Đề ${x.v} – <b>${x.score}đ</b> (${new Date(x.at).toLocaleDateString("vi-VN")})`).join(" · ")}</div>` : ""}
        </div>`;
      }).join("")}
    </div>
    <div class="card mt"><h2>🔗 Đề tham khảo trên mạng</h2>
      <p class="muted">Các bộ đề do các trang dưới đây biên soạn hoặc sưu tầm, kèm file nghe và đáp án. Bấm để mở trang gốc. Hiện chưa tìm thấy trang nào công bố công khai đề riêng của các trường tiểu học Hà Nội; muốn có đề đúng của trường, hãy xin giáo viên của bé.</p>
      <ul class="links">${(window.REF_LINKS[g] || []).map((l) => `<li><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a></li>`).join("")}</ul>
    </div>`;
  bindGradeSwitch();
}

function viewPractice() {
  const g = P().grade; const units = unitsOf(g);
  const saved = Math.min(units.length, P().practiceTo?.[g] || units.length);
  app.innerHTML = `${gradeSwitch(g)}
    <a class="back" href="#/exams">← Đề kiểm tra</a>
    <h1>🎯 Luyện từng dạng bài – ${G[g].name}</h1>
    <div class="card info-card"><div class="row"><b>Ôn từ Unit 1 đến</b>
      <select id="toUnit">${units.map((u, i) => `<option value="${i + 1}" ${i + 1 === saved ? "selected" : ""}>Unit ${i + 1}: ${esc(u.title)}</option>`).join("")}</select></div>
      <div class="muted">Mỗi lần bấm sẽ ra một bộ câu hỏi mới. Không tính giờ; làm xong được chấm và xem lại đáp án.</div></div>
    <div class="practice-grid">${PRACTICE[g].map((t) => `<a class="card ptype" href="#/practice-run/${t.k}">
      <b>${esc(t.name)}</b><span class="muted">${esc(t.vi)} · ${t.n} câu</span></a>`).join("")}</div>`;
  bindGradeSwitch();
  $("#toUnit").onchange = (ev) => { P().practiceTo = P().practiceTo || {}; P().practiceTo[g] = +ev.target.value; save(); };
}
function viewPracticeRun(k) {
  const g = P().grade; const t = PRACTICE[g].find((x) => x.k === k);
  if (!t) return (location.hash = "#/practice");
  const to = Math.min(unitsOf(g).length, P().practiceTo?.[g] || unitsOf(g).length);
  const ex = buildPractice(g, k, to);
  runExam({ title: `Luyện: ${t.name}`, time: 0, practice: true, g, back: "#/practice",
    onDone: (res) => ({ again: () => viewPracticeRun(k), next: null, label: `Unit 1 – ${to}` }) }, ex);
}

// ---------- Làm bài ----------
function viewExam(id, vStr) {
  const conf = examConf(id); const v = Math.max(1, +vStr || 1);
  if (!conf) return (location.hash = "#/exams");
  const { e, g } = conf;
  if (P().grade !== g) { P().grade = g; save(); }
  const ex = buildExam(id, v);
  app.innerHTML = `<div class="act"><a class="back" href="#/exams">← Danh sách đề</a>
    <div class="card finish">
      <div class="big">📝</div><h1>${esc(e.name)} – Đề ${v}</h1>
      <p class="muted" style="font-weight:700">${G[g].name} · Unit ${e.from} – ${e.to} · ${ex.total} câu · ${e.time} phút</p>
      <table class="mt" style="max-width:460px;margin:0 auto">${ex.sections.map((s) => `<tr><td><b>${s.vi}</b> (${s.skill})</td><td>${s.parts.reduce((a, p) => a + p.items.length, 0)} câu</td><td>${fmtPts(s.points)} điểm</td></tr>`).join("")}</table>
      <p class="muted mt">Phần nghe: mỗi lần bấm 🔊, đoạn hội thoại được đọc 2 lần; mỗi câu bấm tối đa ${MAX_PLAYS} lần. Hết giờ, bài sẽ tự nộp.<br>Phần nói cần micro, hoặc một người lớn ngồi cạnh để chấm.</p>
      <button class="btn primary big mt" id="start">Bắt đầu làm bài ▶</button>
    </div></div>`;
  $("#start").onclick = () => runExam({ title: `${e.name} – Đề ${v}`, time: e.time, g, back: "#/exams",
    onSave: (res, used) => {
      P().exams = P().exams || {};
      const h = (P().exams[e.id] = P().exams[e.id] || []);
      h.push({ v, score: res.score, raw: Math.round(res.raw * 100) / 100, secs: res.secs.map((s) => ({ skill: s.skill, ok: s.ok, total: s.total })), at: Date.now(), min: used });
      if (h.length > 50) h.splice(0, h.length - 50);
    },
    onDone: () => ({ again: () => viewExam(e.id, String(v)), next: v < e.versions ? `#/exam/${e.id}/${v + 1}` : null, nextLabel: `Đề ${v + 1}` }) }, ex);
}

function runExam(meta, ex) {
  const { g } = meta; const total = ex.total;
  const ans = {}; const plays = {}; const orders = {};
  const started = Date.now();
  const deadline = meta.time ? started + meta.time * 60000 : 0;
  let submitted = false;
  const rate = g === 1 ? 0.75 : 0.85;

  const optBtns = (it, opts, cls = "") => `<div class="ex-opts ${cls}">${opts.map((o, k) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${ABC[k]}</span>${esc(o)}</button>`).join("")}</div>`;
  const letterBtns = (it) => `<div class="ex-opts inline letters">${it.opts.map((o) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${esc(o)}</span></button>`).join("")}</div>`;
  const playBtn = (it) => `<button class="icon-btn" data-play="${it.idx}" title="Listen">🔊</button><small class="plays" id="pl${it.idx}">×${MAX_PLAYS}</small>`;
  function itemHtml(it, num) {
    it.num = num;
    const head = `<span class="qn">${num}.</span>`;
    switch (it.t) {
      case "pic": return `<div class="ex-q">${head}${playBtn(it)}</div>
        <div class="ex-tiles">${it.opts.map((o, k) => `<button class="ex-tile" data-i="${it.idx}" data-v="${esc(o.val)}"><span class="ltr">${ABC[k]}</span><span class="pic">${o.pic}</span></button>`).join("")}</div>`;
      case "word": return `<div class="ex-q">${head}${playBtn(it)}</div>${optBtns(it, it.opts, "inline")}`;
      case "complete": return `<div class="ex-q">${head}${playBtn(it)}<span>${esc(it.gap)}</span></div>
        <input type="text" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
      case "tf": return `<div class="ex-q">${head}${it.say ? playBtn(it) : ""}<span>${esc(it.q)}</span></div>${optBtns(it, it.opts, "inline tf")}`;
      case "odd": return `<div class="ex-q">${head}</div>${optBtns(it, it.opts, "inline")}`;
      case "choice": return `<div class="ex-q">${head}<span>${esc(it.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</span></div>${optBtns(it, it.opts)}`;
      case "match": return `<div class="ex-q">${head}${it.pic ? `<span class="ex-pic">${it.pic}</span>` : `<span>${esc(it.q)}</span>`}</div>${letterBtns(it)}`;
      case "letterIn": return `<div class="ex-q">${head}<span class="ex-pic">${it.pic}</span><span class="masked">${esc(it.masked)}</span>
        <input type="text" class="one" maxlength="1" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
      case "cloze": return `<div class="ex-q">${head}<span>(${it.n})</span>
        <select data-sel="${it.idx}"><option value=""></option>${it.opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
      case "order": return `<div class="ex-q">${head}<span class="order-src">${it.ord.map((k) => esc(it.toks[k])).join(" / ")}</span></div>
        <div class="answer-area" id="oa${it.idx}"></div>
        <div class="bank" id="ob${it.idx}">${it.ord.map((k) => `<button class="chipw" data-o="${it.idx}" data-k="${k}">${esc(it.toks[k])}</button>`).join("")}</div>`;
      case "write": return `<div class="ex-q">${head}<span class="ex-pic">${it.pic}</span><span class="dashes">${esc(it.dashes)}</span></div>
        <input type="text" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
      case "speak": return `<div class="ex-q">${head}<button class="btn sm" data-ask="${it.idx}">👩‍🏫 Teacher</button>${it.pic ? `<span class="ex-pic">${it.pic}</span>` : ""}
          ${Recognition ? `<button class="btn primary sm" data-mic="${it.idx}">🎤 Answer</button>` : ""}</div>
        <div class="heard" id="hd${it.idx}"></div>
        <details class="grader"><summary>Người chấm</summary>
          <div class="muted">Câu hỏi: <b>${esc(it.q)}</b><br>Trả lời mẫu: <b>${esc(it.model)}</b>${it.mode === "word" ? ` (cần nói được từ <b>${esc(it.target)}</b>)` : ""}</div>
          <div class="row" style="margin-top:.4rem"><button class="btn sm" data-sp="${it.idx}" data-ok="1">✓ Đạt</button><button class="btn sm" data-sp="${it.idx}" data-ok="0">✗ Chưa đạt</button></div>
        </details>`;
    }
    return "";
  }

  let num = 0, partNo = 0;
  app.innerHTML = `
    <div class="exam-bar"><a class="x" href="${meta.back}" title="Thoát">✕</a><b>${esc(meta.title)}</b>
      <span class="spacer"></span><span class="pill" id="answered">0/${total}</span>${deadline ? `<span class="pill timer" id="timer">⏱ --:--</span>` : ""}
      <button class="btn green sm" id="submitTop">Nộp bài</button></div>
    <div class="exam">
      ${ex.sections.map((s) => `<section class="ex-sec">${meta.practice ? "" : `<h2>${s.skill.toUpperCase()} <span class="muted">(${fmtPts(s.points)} points)</span></h2>`}
        ${s.parts.map((p) => `<div class="card ex-part"><h3>Part ${++partNo}. ${esc(p.title)}</h3>${meta.practice ? `<div class="muted vi-instr">${esc(p.vi)}</div>` : ""}
          ${p.passage ? `<div class="passage">${esc(p.passage)}</div>` : ""}
          ${p.box ? `<div class="match-box">${p.box.map((b) => `<div><b>${b.k}.</b> ${esc(b.text)}</div>`).join("")}</div>` : ""}
          ${p.cloze ? `<div class="bankbox">${p.bank.map((b) => `<span>${esc(b)}</span>`).join("")}</div><div class="passage">${esc(p.cloze).replace(/\{(\d)\}/g, "<b>(<span>$1</span>) ________</b>")}</div>` : ""}
          ${p.items.map((it) => `<div class="ex-item" id="it${it.idx}">${itemHtml(it, ++num)}</div>`).join("")}
        </div>`).join("")}</section>`).join("")}
      <div class="row center mt"><button class="btn green big" id="submitBottom">Nộp bài ✓</button></div>
    </div>`;

  const items = ex.sections.flatMap((s) => s.parts.flatMap((p) => p.items));
  const byIdx = (i) => items[+i];
  const updateCount = () => { $("#answered").textContent = `${items.filter((it) => ans[it.idx] !== undefined && ans[it.idx] !== "").length}/${total}`; };

  $$("[data-play]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.play; plays[i] = plays[i] || 0;
    if (plays[i] >= MAX_PLAYS) return;
    plays[i]++; playListening(byIdx(i).say, byIdx(i).num, rate);
    const left = MAX_PLAYS - plays[i];
    $("#pl" + i).textContent = "×" + left;
    if (!left) b.disabled = true;
  }));
  $$(".ex-opt, .ex-tile").forEach((b) => (b.onclick = () => {
    const i = b.dataset.i; ans[i] = b.dataset.v;
    $$(`[data-i="${i}"]`).forEach((x) => x.classList.toggle("sel", x === b)); updateCount();
  }));
  $$("[data-sel]").forEach((s) => (s.onchange = () => { ans[s.dataset.sel] = s.value; updateCount(); }));
  $$("[data-w]").forEach((inp) => (inp.oninput = () => { ans[inp.dataset.w] = inp.value.trim(); updateCount(); }));
  items.filter((it) => it.t === "order").forEach((it) => {
    orders[it.idx] = [];
    const refresh = () => {
      const picked = orders[it.idx];
      $("#oa" + it.idx).innerHTML = picked.map((k, p) => `<button class="chipw" data-rm="${it.idx}" data-p="${p}">${esc(it.toks[k])}</button>`).join("");
      $$(`#ob${it.idx} .chipw`).forEach((c) => c.classList.toggle("used", picked.includes(+c.dataset.k)));
      $$(`[data-rm="${it.idx}"]`).forEach((c) => (c.onclick = () => { picked.splice(+c.dataset.p, 1); refresh(); }));
      ans[it.idx] = picked.length === it.toks.length ? picked.map((k) => it.toks[k]).join(" ") : "";
      updateCount();
    };
    $$(`#ob${it.idx} .chipw`).forEach((c) => (c.onclick = () => { const k = +c.dataset.k; if (!orders[it.idx].includes(k)) { orders[it.idx].push(k); refresh(); } }));
  });
  // Phần nói
  const setSpeak = (i, ok, note) => {
    ans[i] = ok;
    $$(`[data-sp="${i}"]`).forEach((x) => x.classList.toggle("sel", (x.dataset.ok === "1") === ok));
    if (note !== undefined) $("#hd" + i).innerHTML = note;
    updateCount();
  };
  $$("[data-ask]").forEach((b) => (b.onclick = () => { const it = byIdx(b.dataset.ask); if (voiceA) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(it.q); u.lang = "en-US"; u.rate = rate; u.voice = voiceA; speechSynthesis.speak(u); } else speak(it.q, rate); }));
  $$("[data-sp]").forEach((b) => (b.onclick = () => setSpeak(b.dataset.sp, b.dataset.ok === "1")));
  $$("[data-mic]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.mic; const it = byIdx(i);
    const rec = new Recognition(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
    b.disabled = true; b.textContent = "🎙️ ...";
    rec.onresult = (ev) => {
      const alts = [...ev.results[0]].map((a) => a.transcript);
      const ok = it.mode === "word"
        ? alts.some((a) => (" " + norm(a) + " ").includes(" " + norm(it.target) + " "))
        : alts.some((a) => norm(a).split(" ").filter(Boolean).length >= (it.min || 3));
      setSpeak(i, ok, `<span class="${ok ? "ok-t" : "bad-t"}">${ok ? "✓" : "✗"}</span> "${esc(alts[0])}"`);
    };
    rec.onerror = (ev) => { $("#hd" + i).innerHTML = `<span class="bad-t">Micro: ${esc(ev.error)}</span>`; };
    rec.onend = () => { b.disabled = false; b.textContent = "🎤 Answer"; };
    rec.start();
  }));

  if (deadline) {
    const tick = () => {
      const left = Math.max(0, deadline - Date.now());
      const t = $("#timer"); if (!t) return stopExamTimer();
      t.textContent = `⏱ ${String(Math.floor(left / 60000)).padStart(2, "0")}:${String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}`;
      t.classList.toggle("warn", left < 5 * 60000);
      if (left <= 0) { alert("Hết giờ! Bài làm sẽ được nộp."); submit(true); }
    };
    stopExamTimer(); examTimer = setInterval(tick, 1000); tick();
  }

  function submit(force) {
    if (submitted) return;
    const answered = items.filter((it) => ans[it.idx] !== undefined && ans[it.idx] !== "").length;
    if (!force && answered < total && !confirm(`Bạn mới làm ${answered}/${total} câu. Vẫn nộp bài?`)) return;
    submitted = true; stopExamTimer(); speechSynthesis.cancel();
    const res = gradeExam(ex, ans);
    const used = Math.max(1, Math.round((Date.now() - started) / 60000));
    if (meta.onSave) meta.onSave(res, used);
    // từ làm sai → đưa vào Ôn tập
    const allW = gradeWords(g);
    items.forEach((it) => {
      if (it.t === "speak" || isCorrect(it, ans[it.idx])) return;
      const key = it.ansText || it.full || it.target || it.ans;
      const w = allW.find((x) => x.en.toLowerCase() === String(key).toLowerCase()); if (w) scheduleNow(w);
    });
    P().stats.t += total; P().stats.c += res.secs.reduce((a, s) => a + s.ok, 0);
    logActivity(); save();
    showResult(meta, ex, ans, res, used);
  }
  $("#submitTop").onclick = () => submit(false);
  $("#submitBottom").onclick = () => submit(false);
}

function showResult(meta, ex, ans, res, used) {
  const nav = meta.onDone ? meta.onDone(res) : {};
  if (res.score >= 9) { confetti(); fanfare(); } else if (res.score >= 5) fanfare();
  let num = 0;
  const dlg = (say) => (Array.isArray(say) ? say.map((s) => esc(s)).join(" <span class='muted'>→</span> ") : esc(say));
  const showAns = (it) => {
    const val = ans[it.idx]; const ok = isCorrect(it, val);
    const given = it.t === "speak" ? (val === true ? "Đạt" : val === false ? "Chưa đạt" : "—") : val ? String(val) : "— (bỏ trống)";
    let right = it.ans;
    if (it.t === "speak") right = "Đạt";
    if (it.t === "match") right = `${it.ans}. ${it.ansText}`;
    if (it.t === "letterIn") right = `${it.ans} (${it.full})`;
    let q = "";
    if (it.t === "pic") q = `🔊 ${dlg(it.say)} ${it.opts.find((o) => o.val === it.ans).pic}`;
    else if (it.t === "word") q = `🔊 "${esc(it.say[0])}"`;
    else if (it.t === "complete") q = `🔊 ${dlg(it.say)}`;
    else if (it.t === "tf") q = `${it.say ? `🔊 ${dlg(it.say)}<br>` : ""}<i>${esc(it.q)}</i>`;
    else if (it.t === "odd") q = it.opts.map(esc).join(" · ");
    else if (it.t === "choice") q = esc(it.q);
    else if (it.t === "match") q = it.pic || esc(it.q);
    else if (it.t === "letterIn") q = `${it.pic} ${esc(it.masked)}`;
    else if (it.t === "cloze") q = `(${it.n})`;
    else if (it.t === "order") q = esc(it.ord.map((k) => it.toks[k]).join(" / "));
    else if (it.t === "write") q = `${it.pic} ${esc(it.dashes)}`;
    else if (it.t === "speak") q = `👩‍🏫 ${esc(it.q)}${it.pic ? " " + it.pic : ""}<br><span class="muted">Mẫu: ${esc(it.model)}</span>`;
    return `<tr class="${ok ? "r-ok" : "r-bad"}"><td>${++num}</td><td>${ok ? "✅" : "❌"}</td><td>${q}</td>
      <td>${ok ? esc(given) : `<s>${esc(given)}</s><br><b>${esc(right)}</b>`}${it.explain && !ok ? `<div class="muted">${esc(it.explain)}</div>` : ""}</td></tr>`;
  };
  const sc = res.score;
  app.innerHTML = `<div class="act">
    <div class="card finish">
      <div class="eyebrow">${esc(meta.title)}${nav.label ? " · " + esc(nav.label) : ""}</div>
      <div class="score-big s${sc >= 9 ? 3 : sc >= 5 ? 2 : 1}">${sc}<small>/10</small></div>
      <h2>${ratingOf(sc)}</h2>
      <p class="muted" style="font-weight:700">Điểm chi tiết: ${fmtPts(res.raw)} · Làm trong ${used} phút</p>
      ${meta.practice ? "" : `<table class="mt" style="max-width:460px;margin:0 auto">${res.secs.map((s) => `<tr><td><b>${s.vi}</b></td><td>${s.ok}/${s.total} câu</td><td>${fmtPts(s.pts)} / ${fmtPts(s.max)} điểm</td></tr>`).join("")}</table>`}
      <p class="muted mt" style="font-size:.85rem">Mức đánh giá chỉ để tham khảo. Theo Thông tư 27, điểm bài kiểm tra là số nguyên và không cho điểm 0.</p>
      <div class="row center mt"><a class="btn primary big" href="${meta.back}">${meta.practice ? "Chọn dạng khác" : "Danh sách đề"}</a>
        <button class="btn big" id="again">↻ ${meta.practice ? "Làm bộ mới" : "Làm lại đề này"}</button>
        ${nav.next ? `<a class="btn big" href="${nav.next}">${esc(nav.nextLabel || "Tiếp")} ➜</a>` : ""}</div>
    </div>
    <div class="card mt"><h2>📋 Xem lại bài làm</h2>
      ${ex.sections.map((s) => `<h3 class="mt">${esc(s.vi)} (${esc(s.skill)})</h3><table class="review">${s.parts.map((p) => p.items.map(showAns).join("")).join("")}</table>`).join("")}
      <p class="muted">Các từ làm sai đã được thêm vào mục Ôn tập.</p>
    </div></div>`;
  $("#again").onclick = nav.again || (() => render());
  window.scrollTo(0, 0);
}
