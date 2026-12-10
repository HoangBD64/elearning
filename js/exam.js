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
  const speaking = /-s$/.test(id); const base = String(id).replace(/-s$/, "");
  for (const g of Object.keys(window.EXAMS)) {
    const e = window.EXAMS[g].find((x) => x.id === base);
    if (e) return { e: speaking ? { ...e, id, base, name: e.name + " – Bài nói", time: 10, speaking: true } : e, g: +g };
  }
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
  return lines.map((t, i) => ({ text: String(t).replace(/^[A-Za-zÀ-ỹ0-9\s]{1,18}:\s*/, ""), voice: i % 2 ? voiceB : voiceA, pitch: same ? (i % 2 ? 0.7 : 1.3) : 1, rate, gap: 500 }));
}
function playListening(say, num, rate) {
  const lines = Array.isArray(say) ? say : [say];
  speakSeq([{ text: `Number ${num}.`, voice: voiceB || voiceA, rate: 0.9, gap: 700 }, ...dialogSegs(lines, rate), { pause: 1600 }, ...dialogSegs(lines, rate)]);
}
function playPartAudio(lines, rate) {
  speakSeq([...dialogSegs(lines, rate), { pause: 2000 }, ...dialogSegs(lines, rate)]);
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
    items: sshuf(window.INTERVIEW[c.g] || window.INTERVIEW[5], c.r).slice(0, n).map((p) => ({ t: "speak", q: p.q, mode: "answer", min: 3, model: p.a })) }),
  s_topic: (c, n) => ({ title: "Talking about the topic.", vi: "Giáo viên hỏi về chủ đề đã học, em trả lời.",
    items: sshuf(c.lines.filter((l) => l.length === 2 && l[0].trim().endsWith("?")), c.r).slice(0, n).map((l) => ({ t: "speak", q: l[0], mode: "answer", min: 3, model: l[1] })) }),

  // ----- Các dạng theo ma trận đề chính thức (Ngân hàng đề – hoclieu.vn) -----
  lnumber: (c, n) => {
    const ws = [];
    if (c.g >= 5) for (const x of lineCands(c)) { if (ws.length === n) break; if (!ws.some((y) => y.en === x.w.en || y.pic === x.w.pic)) ws.push({ ...x.w, ln: x.ln }); }
    for (const w of pickDistinct(c, n * 2)) { if (ws.length === n) break; if (!ws.some((y) => y.en === w.en || y.pic === w.pic)) ws.push(w); }
    const box = sshuf(ws, c.r).map((w, i) => ({ k: ABC[i], pic: w.pic, text: w.en }));
    return { title: "Listen and number.", vi: "Nghe từng câu và chọn tranh đúng (A, B, C...).", box, boxPics: true,
      items: ws.map((w) => ({ t: "match", say: w.ln || (c.g === 1 ? g1Dialog(w) : ["What's the word?", `It's ${w.en}.`]), opts: box.map((b) => b.k), ans: box.find((b) => b.text === w.en).k, ansText: w.en })) };
  },
  g1ltf: (c, n) => ({ title: "Listen and decide True (T) or False (F).", vi: "Nghe: đúng với tranh chọn True, không đúng chọn False.",
    items: rep(n, () => {
      const w = c.take(); const o = c.r() < 0.5 ? w : distractors(c.pool, w, 1, "pic", c.r)[0] || w;
      return { t: "tf", pic: w.pic, say: g1Dialog(o), q: "", opts: ["True", "False"], ans: o.en === w.en ? "True" : "False", ansText: w.en };
    }) }),
  rchoose: (c, n) => ({ title: "Read and choose the correct answers.", vi: "Nhìn tranh, chọn từ đúng.",
    items: rep(n, () => { const w = c.take(); return { t: "choice", pic: w.pic, q: "", opts: sshuf([w, ...distractors(c.pool, w, 2, "en", c.r)], c.r).map((o) => o.en), ans: w.en }; }) }),
  rewrite: (c, n) => ({ title: "Read and rewrite the words.", vi: "Sắp xếp lại các chữ cái thành từ đúng với tranh.",
    items: rep(n, () => {
      const w = c.take((x) => /^[a-z]{3,8}$/.test(x.en));
      let l = sshuf(w.en.split(""), c.r); if (l.join("") === w.en) l = l.reverse();
      return { t: "write", pic: w.pic, dashes: l.join(" / "), ans: w.en };
    }) }),
  stress: (c, n) => {
    // Trọng âm suy từ phiên âm: có dấu ˈ ở đầu = trọng âm âm tiết 1
    const all = gradeWords(c.g).filter((w) => w.ipa && /^[A-Za-z]+$/.test(w.en) && w.ipa.includes("ˈ") && (w.ipa.match(/[aeiouæɑɒɔəɜɪʊʌ]+/g) || []).length >= 2);
    const first = (w) => /^\/?\s*ˈ/.test(w.ipa);
    const A = all.filter(first), B = all.filter((w) => !first(w)); const used = new Set();
    return { title: "Listen and choose the odd one out.", vi: "Nghe và chọn từ có trọng âm khác hai từ còn lại.",
      items: rep(n, () => {
        const [maj, min] = c.r() < 0.5 ? [A, B] : [B, A];
        const two = sshuf(maj.filter((w) => !used.has(w.en)), c.r).slice(0, 2); const odd = sshuf(min.filter((w) => !used.has(w.en)), c.r)[0];
        [...two, odd].forEach((w) => used.add(w.en));
        const opts = sshuf([...two, odd], c.r).map((w) => w.en);
        return { t: "word", say: opts, opts, ans: odd.en };
      }) };
  },
  clues: (c, n) => ({ title: "Make sentences using the words given.", vi: "Dùng các từ gợi ý viết thành câu hoàn chỉnh (chia động từ đúng thì).",
    items: sshuf(window.CLUES.filter((x) => (x.g || 5) === c.g && x.u >= c.from && x.u <= Math.max(c.to, c.g === 8 ? 3 : 5)), c.r).slice(0, n).map((x) => ({ t: "clue", q: x.c, alts: x.a, ans: x.a[0] })) }),
  paragraph: (c) => ({ title: c.wt.topic, vi: c.g === 8 ? "Viết đoạn văn khoảng 60–80 từ theo các gợi ý." : "Viết đoạn văn khoảng 30–40 từ theo các gợi ý.", ideas: c.wt.ideas,
    items: [{ t: "paragraph", pts: 4, max: 4, model: c.wt.model }] }),
  s_answer: (c, n) => ({ title: "Answer the questions.", vi: "Giáo viên hỏi, em trả lời.",
    items: sshuf(c.lines.filter((l) => l.length === 2 && l[0].trim().endsWith("?")), c.r).slice(0, n).map((l) => ({ t: "speak", q: l[0], mode: "answer", min: 3, model: l[1], pts: 0.6 })) }),
  s_look: (c, n) => {
    const items = []; const used = new Set();
    for (const x of lineCands(c)) {
      if (items.length === n) break; const ln = x.ln;
      if (ln.length !== 2 || !ln[0].trim().endsWith("?") || used.has(ln[0])) continue; used.add(ln[0]);
      items.push({ t: "speak", q: ln[0], pic: x.w.pic, mode: "word", target: x.w.en, model: ln[1], pts: 1 });
    }
    return { title: "Look and answer the questions.", vi: "Nhìn tranh, nghe giáo viên hỏi và trả lời.", items };
  },
  s_talk: (c) => ({ title: c.tt.topic, vi: "Nói về chủ đề theo gợi ý (khoảng 1 phút).", ideas: c.tt.ideas,
    items: [{ t: "talk", q: c.tt.topic, pts: 4, max: 4, model: c.tt.model }] }),
  g1look: (c, n) => ({ title: "Look at the pictures and answer the questions.", vi: "Nhìn tranh, nghe giáo viên hỏi và trả lời.",
    items: pickDistinct(c, n).map((w) => ({ t: "speak", q: g1Dialog(w)[0], pic: w.pic, mode: "word", target: w.en, model: g1Dialog(w)[1] })) }),
  // ----- Luyện nâng cao (Lớp 5) – dạng bài hay gặp trong phiếu bài tập trên lớp -----
  pron: (c, n) => ({ title: "Choose the word whose underlined part is pronounced differently from the others.", vi: "Chọn từ có phần gạch chân phát âm khác các từ còn lại.",
    items: sshuf(advPool(c, window.PRON5), c.r).slice(0, n).map((x) => ({ t: "pron", opts: sshuf(x.w, c.r), ans: x.w[x.a],
      explain: `${x.w[x.a].replace(/[\[\]]/g, "")}: /${x.s[1]}/ – các từ còn lại: /${x.s[0]}/` })) }),
  grammar2: (c, n) => {
    const qs = c.units.flatMap((u) => [...(u.grammar || []), ...((window.GRAMMAR5_PLUS || {})[unitsOf(5).indexOf(u) + 1] || [])]);
    return { title: "Choose the best answer.", vi: "Chọn đáp án đúng nhất (A, B, C hoặc D).",
      items: sshuf(qs, c.r).slice(0, n).map((q) => ({ t: "choice", q: q.q, opts: sshuf(q.options, c.r), ans: q.options[q.answer], explain: q.explain })) };
  },
  fixerr: (c, n) => ({ title: "Find the mistake (A, B, C or D) and correct it.", vi: "Tìm phần sai (A, B, C hoặc D) rồi viết lại cho đúng.",
    items: sshuf(advPool(c, window.ERRORS5), c.r).slice(0, n).map((x) => {
      const segs = [...x.s.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
      return { t: "fix", s: x.s, segs, ans: ABC[x.a], alts: x.fix, wrong: segs[x.a] };
    }) }),
  convo: (c) => {
    const d = sshuf(advPool(c, window.CONVO5), c.r)[0];
    return { title: "Complete the conversation with the suitable words.", vi: "Điền một từ (hoặc cụm từ) phù hợp vào mỗi chỗ trống. Không có từ cho sẵn.",
      convo: d.lines, items: d.ans.map((a, i) => ({ t: "gap", n: i + 1, alts: a, ans: a[0] })) };
  },
  readq: (c) => {
    const d = sshuf(advPool(c, window.READQ5), c.r)[0];
    return { title: "Read the passage and answer the questions.", vi: "Đọc đoạn văn rồi trả lời câu hỏi bằng câu đầy đủ (viết tiếng Anh).",
      passage: d.text, items: d.qs.map((x) => ({ t: "openq", q: x.q, keys: x.k, ans: x.a })) };
  },
  g1ask: (c, n) => ({ title: "Answer the questions.", vi: "Giáo viên hỏi, em trả lời.",
    items: sshuf(window.INTERVIEW[1], c.r).slice(0, n).map((p) => ({ t: "speak", q: p.q, mode: "answer", min: 2, model: p.a })) }),

  // ----- Lớp 8 – Chuẩn THCS (60 phút, 40 câu) -----
  g8_ltf: (c) => {
    const p = g8Passage(c, "listen_tf", 0);
    return { title: "Listen to the recording and decide whether the statements are True (T) or False (F).", vi: "Nghe đoạn ghi âm (2 lần) và chọn Đúng (True) hoặc Sai (False).",
      audioLines: p.lines, items: p.items.map((it) => ({ t: "tf", q: it.s, opts: ["True", "False"], ans: it.a ? "True" : "False" })) };
  },
  g8_lmc: (c) => {
    const p = g8Passage(c, "listen_mc", 1);
    return { title: "Listen to the recording and choose the correct answer A, B, C, or D.", vi: "Nghe đoạn ghi âm (2 lần) và chọn đáp án đúng.",
      audioLines: p.lines, items: p.items.map((it) => ({ t: "choice", q: it.q, opts: sshuf(it.options, c.r), ans: it.options[it.answer] })) };
  },
  g8_pron: (c, n) => ({ title: "Choose the word whose underlined part is pronounced differently from the others.", vi: "Chọn từ có phần gạch chân phát âm khác các từ còn lại.",
    items: sshuf(g8Pool(c, "pron"), c.r).slice(0, n).map((x) => ({ t: "choice", q: "", opts: sshuf(x.opts, c.r), ans: x.opts[x.ans], richOpts: true, inline: true })) }),
  g8_stress: (c, n) => ({ title: "Choose the word that differs from the other three in the position of primary stress.", vi: "Chọn từ có trọng âm chính khác các từ còn lại.",
    items: sshuf(g8Pool(c, "stress"), c.r).slice(0, n).map((x) => ({ t: "choice", q: "", opts: sshuf(x.opts, c.r), ans: x.opts[x.ans], inline: true })) }),
  g8_vocab: (c, n) => ({ title: "Choose the best option (A, B, C, or D) to complete each sentence.", vi: "Chọn đáp án đúng nhất về từ vựng và ngữ pháp.",
    items: sshuf(g8Pool(c, "vocab"), c.r).slice(0, n).map((x) => ({ t: "choice", q: x.q, opts: sshuf(x.options, c.r), ans: x.options[x.answer], explain: x.explain })) }),
  g8_comm: (c, n) => ({ title: "Choose the most suitable response to complete each exchange.", vi: "Chọn câu đáp lại phù hợp nhất trong tình huống giao tiếp.",
    items: sshuf(g8Pool(c, "comm"), c.r).slice(0, n).map((x) => ({ t: "choice", q: x.q, opts: sshuf(x.options, c.r), ans: x.options[x.answer], explain: x.explain })) }),
  g8_cloze: (c) => {
    const p = g8Passage(c, "cloze", 2);
    return { title: "Read the passage and choose the best option A, B, C, or D for each blank.", vi: "Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.",
      clozeMc: p.text, items: p.blanks.map((b, i) => ({ t: "choice", q: `(${i + 1})`, opts: sshuf(b.options, c.r), ans: b.options[b.answer], inline: true })) };
  },
  g8_read: (c) => {
    const p = g8Passage(c, "reading", 3);
    return { title: "Read the passage and choose the correct answer A, B, C, or D.", vi: "Đọc đoạn văn và chọn đáp án đúng nhất.",
      passage: p.text, items: p.items.map((it) => ({ t: "choice", q: it.q, opts: sshuf(it.options, c.r), ans: it.options[it.answer] })) };
  },
  g8_error: (c, n) => ({ title: "Choose the underlined part (A, B, C, or D) that needs correcting.", vi: "Chọn phần gạch chân bị sai ngữ pháp/từ vựng.",
    items: sshuf(g8Pool(c, "error"), c.r).slice(0, n).map((x) => ({ t: "choice", q: x.s, richQ: true, opts: ["A", "B", "C", "D"], ans: x.ans, inline: true, explain: `${x.fix ? `Sửa thành "${x.fix}". ` : ""}${x.explain || ""}` })) }),
  g8_rewrite: (c, n) => ({ title: "Rewrite the sentences so that their meaning stays the same.", vi: "Viết lại câu sao cho nghĩa không đổi, dùng gợi ý cho sẵn.",
    items: sshuf(g8Pool(c, "rewrite"), c.r).slice(0, n).map((x) => ({ t: "clue", q: x.q, cue: x.cue, alts: x.a, ans: x.a[0] })) }),
  g8_reorder: (c, n) => ({ title: "Rearrange the words to make meaningful sentences.", vi: "Sắp xếp các từ thành câu hoàn chỉnh.",
    items: sshuf(g8Pool(c, "reorder"), c.r).slice(0, n).map((x) => {
      const toks = x.s.split(" "); let ord = sshuf(toks.map((_, i) => i), c.r);
      if (ord.every((v, i) => v === i)) ord = ord.reverse();
      return { t: "order", toks, ord, ans: x.s };
    }) }),
  g8_clues: (c, n) => ({ title: "Make complete sentences using the words and phrases given.", vi: "Viết câu hoàn chỉnh từ các từ/cụm từ gợi ý.",
    items: sshuf(g8Pool(c, "clues"), c.r).slice(0, n).map((x) => ({ t: "clue", q: x.c, alts: x.a, ans: x.a[0] })) })
};

const fmtUnder = (s) => esc(s).replace(/\[([^\]]+)\]/g, "<u>$1</u>");
const fmtError = (s) => esc(s).replace(/\{([A-D]):([^}]+)\}/g, "<u>$2</u> <b>($1)</b>");
function g8Pool(c, key) {
  const all = (window.G8_BANK && window.G8_BANK[key]) || [];
  const inRange = all.filter((x) => x.u >= c.from && x.u <= c.to);
  return inRange.length ? inRange : all;
}
function g8Passage(c, key, salt) {
  const all = (window.G8_BANK && window.G8_BANK[key]) || [];
  const exact = all.filter((x) => Array.isArray(x.u) && x.u.every((u) => u >= c.from && u <= c.to));
  const loose = exact.length ? exact : all.filter((x) => Array.isArray(x.u) && x.u.some((u) => u >= c.from && u <= c.to));
  const pool = loose.length ? loose : all;
  const idx = c.v ? (c.v - 1 + salt * 3) % pool.length : Math.floor(c.r() * pool.length);
  return pool[idx];
}

// Cấu trúc đề theo ma trận đề chính thức của NXB (Ngân hàng đề trên hoclieu.vn):
// bài viết 35 phút; bài nói riêng 10 phút. points = điểm của phần trong ma trận, quy về thang 10.
const BLUEPRINT = {
  1: [
    { skill: "Listening", vi: "Nghe", points: 64, parts: [["lnumber", 4], ["circle", 4, "Listen and choose the correct answers."], ["g1ltf", 4], ["tick", 4, "Listen and choose the correct answers."]] },
    { skill: "Reading and Writing", vi: "Đọc – Viết", points: 36, parts: [["lmatch", 3, "Read and match."], ["rchoose", 3], ["rewrite", 3]] }
  ],
  5: [
    { skill: "Word stress", vi: "Trọng âm", points: 3, parts: [["stress", 3]] },
    { skill: "Listening", vi: "Nghe", points: 9, parts: [["lnumber", 4], ["lpic", 3, "Listen and choose the correct pictures."], ["lcomplete", 2, "Listen and complete. Write NO MORE THAN THREE WORDS OR A NUMBER."]] },
    { skill: "Reading", vi: "Đọc", points: 9, parts: [["rtf", 4, "Read and choose True (T) or False (F)."], ["grammar", 5, "Read and choose the best answers."]] },
    { skill: "Writing", vi: "Viết", points: 9, parts: [["reorder", 3, "Rearrange the words to make complete sentences."], ["clues", 2], ["paragraph", 1]] }
  ],
  8: [
    { skill: "Listening", vi: "Nghe", points: 2.5, parts: [["g8_ltf", 5], ["g8_lmc", 5]] },
    { skill: "Language", vi: "Ngôn ngữ", points: 3, parts: [["g8_pron", 2], ["g8_stress", 2], ["g8_vocab", 6], ["g8_comm", 2]] },
    { skill: "Reading", vi: "Đọc", points: 2.5, parts: [["g8_cloze", 4], ["g8_read", 6]] },
    { skill: "Writing", vi: "Viết", points: 2, parts: [["g8_error", 2], ["g8_rewrite", 3], ["g8_reorder", 1], ["g8_clues", 2]] }
  ]
};
const SPEAK_BLUEPRINT = {
  1: [{ skill: "Speaking", vi: "Nói", points: 100, parts: [["g1look", 3], ["g1ask", 2]] }],
  5: [{ skill: "Speaking", vi: "Nói", points: 10, parts: [["s_answer", 5], ["s_look", 3], ["s_talk", 1]] }],
  8: [{ skill: "Speaking", vi: "Nói", points: 10, parts: [["s_know", 3], ["s_topic", 3], ["s_talk", 1]] }]
};

function pickTexts(c, e, v) {
  if (c.g === 1) return;
  c.v = e ? v : 0;
  const ids = e ? (e.texts || [e.base || e.id]) : Object.keys(window.EXAM_TEXTS).filter((k) => { const x = examConf(k); return x && x.g === c.g && x.e.to <= Math.max(c.to, c.g === 8 ? 3 : 5); });
  const readings = ids.flatMap((t) => window.EXAM_TEXTS[t].reading);
  const clozes = ids.flatMap((t) => window.EXAM_TEXTS[t].cloze);
  const n0 = e ? v - 1 : Math.floor(c.r() * 1000);
  c.rd = readings[n0 % readings.length];
  c.cz = clozes[(n0 + Math.floor(n0 / readings.length)) % clozes.length];
  const wts = ids.flatMap((t) => window.WRITE_TASKS[t] || []);
  const g8Talk = c.g === 8 && window.G8_BANK?.talk ? ids.flatMap((t) => window.G8_BANK.talk[t] || []) : [];
  const tts = g8Talk.length ? g8Talk : ids.flatMap((t) => window.TALK_TOPICS[t] || []);
  c.wt = wts[n0 % wts.length]; c.tt = tts[n0 % tts.length];
}
function finalize(ex) { let n = 0; ex.sections.forEach((s) => s.parts.forEach((p) => p.items.forEach((it) => { it.idx = n++; }))); ex.total = n; return ex; }
function buildExam(id, v) {
  const { e, g } = examConf(id);
  const c = makeCtx(g, e.from, e.to, id + "#" + v);
  pickTexts(c, e, v);
  const bp = e.speaking ? SPEAK_BLUEPRINT[g] : BLUEPRINT[g];
  return finalize({ speaking: !!e.speaking, sections: bp.map((s) => ({ ...s, parts: s.parts.map(([k, n, title]) => { const p = GEN[k](c, n); if (title) p.title = title; return p; }) })) });
}

// Câu hỏi nâng cao trong phạm vi Unit đang ôn (nếu chưa có thì lấy các Unit trước đó, rồi toàn bộ)
function advPool(c, arr) {
  const a = (arr || []).filter((x) => x.u >= c.from && x.u <= c.to);
  if (a.length) return a;
  const b = (arr || []).filter((x) => x.u <= c.to);
  return b.length ? b : arr || [];
}
// Đề tổng hợp nâng cao – giống phiếu kiểm tra theo Unit trên lớp
const ADV_TEST = [
  { skill: "Pronunciation", vi: "Phát âm", parts: [["pron", 4]] },
  { skill: "Grammar", vi: "Ngữ pháp", parts: [["grammar2", 7]] },
  { skill: "Reading", vi: "Đọc", parts: [["rmatch", 5, "Match the questions with the suitable answers."], ["convo", 1], ["readq", 1]] },
  { skill: "Writing", vi: "Viết", parts: [["fixerr", 4], ["reorder", 4, "Reorder the words to make sentences."]] }
];

// ---------- Luyện theo dạng ----------
const PRACTICE = {
  1: [
    { k: "tick", n: 8, name: "Listen and tick A or B", vi: "Nghe hội thoại, chọn 1 trong 2 hình" },
    { k: "circle", n: 8, name: "Listen and circle", vi: "Nghe hội thoại, chọn 1 trong 3 hình" },
    { k: "lmatch", n: 6, name: "Look and match", vi: "Nối tranh với từ" },
    { k: "letters", n: 8, name: "Look and write the missing letter", vi: "Viết chữ cái còn thiếu" },
    { k: "g1speak", n: 5, name: "Speaking – Listen and answer", vi: "Giáo viên hỏi, em trả lời" },
    { k: "lnumber", n: 4, name: "Listen and number", vi: "Nghe và chọn tranh cho từng câu" },
    { k: "g1ltf", n: 6, name: "Listen and decide True or False", vi: "Nghe, so với tranh: Đúng/Sai" },
    { k: "rchoose", n: 6, name: "Read and choose the correct answers", vi: "Nhìn tranh chọn từ" },
    { k: "rewrite", n: 6, name: "Read and rewrite the words", vi: "Sắp xếp chữ cái thành từ" },
    { k: "g1look", n: 5, name: "Speaking – Look at the pictures and answer", vi: "Nhìn tranh trả lời" }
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
    { k: "s_topic", n: 5, name: "Speaking – Talking about the topic", vi: "Trả lời theo chủ đề" },
    { k: "stress", n: 6, name: "Word stress – Listen and choose the odd one out", vi: "Trọng âm khác" },
    { k: "lnumber", n: 4, name: "Listen and number", vi: "Nghe hội thoại, chọn tranh" },
    { k: "clues", n: 6, name: "Make sentences using the words given", vi: "Viết câu từ gợi ý, chia đúng thì" },
    { k: "paragraph", n: 1, name: "Write a paragraph (30–40 words)", vi: "Viết đoạn văn theo gợi ý" },
    { k: "s_look", n: 3, name: "Speaking – Look and answer the questions", vi: "Nhìn tranh trả lời" },
    { k: "s_talk", n: 1, name: "Speaking – Talk about a topic", vi: "Nói theo chủ đề" },
    // Luyện nâng cao
    { k: "adv_test", adv: true, name: "Đề tổng hợp nâng cao", vi: "Phát âm, ngữ pháp, nối câu, hội thoại, đọc hiểu, sửa lỗi, sắp xếp câu – như phiếu kiểm tra trên lớp", count: 32 },
    { k: "pron", n: 8, adv: true, name: "Pronunciation – Underlined sounds", vi: "Chọn từ có phần gạch chân phát âm khác" },
    { k: "grammar2", n: 10, adv: true, name: "Grammar – Choose the best answer", vi: "Ngữ pháp nâng cao: to V / V-ing, by + V-ing, chia động từ, giới từ" },
    { k: "fixerr", n: 6, adv: true, name: "Find and correct the mistakes", vi: "Tìm lỗi sai (A–D) và sửa lại" },
    { k: "convo", n: 1, adv: true, name: "Complete the conversation", vi: "Điền từ vào hội thoại, không có từ cho sẵn", count: 4 },
    { k: "readq", n: 1, adv: true, name: "Read and answer the questions", vi: "Đọc đoạn văn, trả lời bằng câu đầy đủ", count: 4 }
  ],
  8: [
    { k: "g8_ltf", n: 5, name: "Listening – True or False", vi: "Nghe đoạn hội thoại/độc thoại (120–160 từ), chọn Đúng/Sai" },
    { k: "g8_lmc", n: 5, name: "Listening – Multiple choice", vi: "Nghe đoạn hội thoại/độc thoại, chọn A/B/C/D" },
    { k: "g8_pron", n: 8, name: "Pronunciation – Underlined part", vi: "Chọn từ có phần gạch chân phát âm khác" },
    { k: "g8_stress", n: 8, name: "Word stress", vi: "Chọn từ có trọng âm chính khác" },
    { k: "g8_vocab", n: 10, name: "Vocabulary & Grammar", vi: "Trắc nghiệm từ vựng và ngữ pháp" },
    { k: "g8_comm", n: 8, name: "Communication", vi: "Câu giao tiếp hàng ngày" },
    { k: "g8_cloze", n: 4, name: "Reading – Cloze test (A/B/C/D)", vi: "Đọc điền từ trắc nghiệm" },
    { k: "g8_read", n: 6, name: "Reading comprehension", vi: "Đọc hiểu đoạn văn (150–180 từ)" },
    { k: "g8_error", n: 8, name: "Error identification", vi: "Tìm lỗi sai (A/B/C/D)" },
    { k: "g8_rewrite", n: 6, name: "Sentence transformation", vi: "Viết lại câu giữ nguyên nghĩa" },
    { k: "g8_reorder", n: 6, name: "Sentence reordering", vi: "Sắp xếp từ thành câu" },
    { k: "g8_clues", n: 6, name: "Sentence building", vi: "Viết câu hoàn chỉnh từ gợi ý" },
    { k: "s_know", n: 4, name: "Speaking – Interview", vi: "Hỏi đáp về bản thân" },
    { k: "s_topic", n: 5, name: "Speaking – Topic Q&A", vi: "Trả lời câu hỏi theo chủ đề" },
    { k: "s_talk", n: 1, name: "Speaking – Talk about a topic", vi: "Nói theo chủ đề" }
  ]
};
function buildPractice(g, k, to) {
  const t = PRACTICE[g].find((x) => x.k === k);
  const c = makeCtx(g, 1, to, k + Date.now());
  pickTexts(c, null, 0);
  if (k === "adv_test") return finalize({ sections: ADV_TEST.map((s) => {
    const parts = s.parts.map(([pk, n, title]) => { const p = GEN[pk](c, n); if (title) p.title = title; return p; });
    return { ...s, points: parts.reduce((a, p) => a + p.items.length, 0), parts };
  }) });
  return finalize({ sections: [{ skill: t.name, vi: t.vi, points: 10, parts: [GEN[k](c, t.n)] }] });
}

const fixHtml = (it) => { let k = 0; return esc(it.s).replace(/\[([^\]]+)\]/g, (_, x) => `<u>${x}</u><sub class="fixl">${ABC[k++]}</sub>`); };

// ---------- Chấm điểm ----------
function isCorrect(it, val) {
  if (val === undefined || val === null || val === "") return false;
  if (["write", "order", "complete", "letterIn"].includes(it.t)) return norm(val) === norm(it.ans);
  if (it.t === "clue" || it.t === "gap") return it.alts.some((a) => norm(a) === norm(val));
  if (it.t === "fix") { const [l, w = ""] = String(val).split("|"); return l === it.ans && it.alts.some((a) => norm(a) === norm(w)); }
  if (it.t === "openq") { const v = " " + norm(val) + " "; return norm(val).split(" ").length >= 3 && it.keys.every((grp) => grp.some((k) => v.includes(" " + norm(k) + " "))); }
  if (it.t === "speak") return val === true;
  return val === it.ans;
}
const scored = (it) => it.t === "paragraph" || it.t === "talk";
function earned(it, val) { return scored(it) ? Math.max(0, Math.min(it.max, +val || 0)) / it.max : isCorrect(it, val) ? 1 : 0; }
function gradeExam(ex, ans, g) {
  let raw = 0, maxAll = 0; const secs = [];
  ex.sections.forEach((s) => {
    const items = s.parts.flatMap((p) => p.items);
    const tot = items.reduce((a, it) => a + (it.pts || 1), 0);
    const got = items.reduce((a, it) => a + (it.pts || 1) * earned(it, ans[it.idx]), 0);
    const pts = tot ? (s.points * got) / tot : 0;
    raw += pts; maxAll += s.points;
    secs.push({ skill: s.skill, vi: s.vi, ok: items.filter((it) => earned(it, ans[it.idx]) === 1).length, total: items.length, pts, max: s.points });
  });
  const raw10 = maxAll ? (raw * 10) / maxAll : 0;
  const score = g === 8 ? Math.round(raw10 * 100) / 100 : Math.min(10, Math.max(1, Math.round(raw10))); // THCS giữ điểm lẻ; Tiểu học (TT27) làm tròn nguyên, không 0
  return { raw: raw10, score, secs };
}
const ratingOf = (score) => (score >= 9 ? "Hoàn thành tốt" : score >= 5 ? "Hoàn thành" : "Chưa hoàn thành");
const fmtPts = (x) => String(Math.round(x * 100) / 100).replace(".", ",");

// ---------- Danh sách đề ----------
let examTimer = null;
function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }
function gradeSwitch(g) { return `<div class="grade-switch">${Object.keys(G).map((n) => `<button data-g="${n}" class="${+n === g ? "on" : ""}">${G[n].icon} ${G[n].name}</button>`).join("")}</div>`; }
function bindGradeSwitch() { $$("[data-g]").forEach((b) => (b.onclick = () => { P().grade = +b.dataset.g; save(); render(); })); }
function blueprintText(ex) {
  const all = ex.sections.reduce((a, x) => a + x.points, 0);
  const name = (p) => (p.items[0]?.t === "paragraph" ? "Write a paragraph (30–40 words)" : p.items[0]?.t === "talk" ? "Talk about a topic" : p.title);
  return ex.sections.map((x) => `<b>${x.skill.toUpperCase()}</b> (${fmtPts((x.points * 10) / all)}đ): ${x.parts.map((p) => `${esc(name(p))} – ${p.items.length} câu`).join("; ")}`).join("<br>");
}

function viewExams() {
  const g = P().grade; const list = window.EXAMS[g] || [];
  const hist = P().exams || {};
  const wEx = list.length ? buildExam(list[0].id, 1) : null, sEx = list.length ? buildExam(list[0].id + "-s", 1) : null;
  const grid = (id, n) => {
    const h = hist[id] || [];
    return `<div class="ver-grid">${rep(n, (_, k) => {
      const done = h.filter((x) => x.v === k + 1); const last = done.length ? done[done.length - 1].score : null;
      return `<a class="btn sm ${last === null ? "" : "done-v"}" href="#/exam/${id}/${k + 1}">Đề ${k + 1}${last !== null ? `<small>${last}đ</small>` : ""}</a>`;
    }).join("")}</div>
    <div class="muted" style="font-size:.85rem;margin-top:.4rem;font-weight:700">Đã làm ${new Set(h.map((x) => x.v)).size}/${n} đề${h.length ? ` · gần nhất: ${h.slice(-3).reverse().map((x) => `Đề ${x.v} – <b>${x.score}đ</b>`).join(", ")}` : ""}</div>`;
  };
  app.innerHTML = `${gradeSwitch(g)}
    <h1>📝 Kiểm tra – ${G[g].name}</h1>
    <div class="card info-card">
      <div class="row between"><b>${g === 8 ? "Cấu trúc đề chuẩn THCS (60 phút, 40 câu × 0,25đ – Nghe, Ngôn ngữ, Đọc, Viết)" : "Cấu trúc đề theo ma trận chính thức của NXB Giáo dục (Ngân hàng đề trên hoclieu.vn)"}</b>
        <div class="row"><a class="btn primary" href="#/practice">🎯 Luyện từng dạng bài</a><a class="btn" href="#/mytests">📂 Đề của tôi (đề thật + file nghe)</a></div></div>
      ${wEx ? `<div style="font-size:.95rem">✍️ <b>Bài viết – ${list[0].time} phút, ${wEx.total} câu:</b><br>${blueprintText(wEx)}</div>
      <div style="font-size:.95rem">🗣️ <b>Bài nói – 10 phút, ${sEx.total} câu:</b><br>${blueprintText(sEx)}</div>` : ""}
      <div class="muted">${g === 8 ? `Hướng dẫn trong đề bằng tiếng Anh. Phần nghe: mỗi bài có 1 nút 🔊 đọc toàn bộ đoạn ghi âm 2 lần (tối đa ${MAX_PLAYS} lần bấm). Thang điểm 10 (mỗi câu 0,25 điểm).` : `Hướng dẫn trong đề bằng tiếng Anh, không gợi ý thêm. Phần nghe: mỗi lần bấm 🔊, máy đọc "Number…" rồi đọc 2 lần như file nghe thật (tối đa ${MAX_PLAYS} lần bấm). Bài nói: bấm "Teacher" để máy hỏi, bé trả lời qua micro; người lớn có thể chấm lại. Điểm theo Thông tư 27: thang 10, số nguyên, không cho điểm 0.`}</div>
    </div>
    <div class="exam-list">
      ${list.map((e) => {
        const best = [...(hist[e.id] || []), ...(hist[e.id + "-s"] || [])].map((x) => x.score);
        return `<div class="card exam-card">
          <div class="row between"><div><h2>${esc(e.name)}</h2><div class="muted" style="font-weight:700">Unit ${e.from} – ${e.to}</div></div>
            ${best.length ? `<div class="score-badge s${Math.max(...best) >= 9 ? 3 : Math.max(...best) >= 5 ? 2 : 1}"><b>${Math.max(...best)}</b><small>cao nhất</small></div>` : ""}</div>
          <h3 class="mt">✍️ Bài viết <span class="muted">(${e.time} phút)</span></h3>${grid(e.id, e.versions)}
          <h3 class="mt">🗣️ Bài nói <span class="muted">(10 phút)</span></h3>${grid(e.id + "-s", e.versions)}
        </div>`;
      }).join("")}
    </div>
    <div class="card mt"><h2>🔗 Đề tham khảo</h2>
      <p class="muted">Các mục có ⭐ là đề chính thức của NXB Giáo dục trên hoclieu.vn (miễn phí, cần đăng nhập). Có thể làm trực tiếp trên đó, hoặc tải về rồi đưa vào "📂 Đề của tôi" để làm có giờ và tự chấm.</p>
      <ul class="links">${(window.REF_LINKS[g] || []).map((l) => `<li><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a></li>`).join("")}</ul>
    </div>`;
  bindGradeSwitch();
}

const ptypeCard = (t) => `<a class="card ptype${t.adv ? " adv" : ""}" href="#/practice-run/${t.k}">
  <b>${esc(t.name)}</b><span class="muted">${esc(t.vi)} · ${t.count || t.n} câu</span></a>`;
const underl = (o) => esc(o).replace(/\[([^\]]+)\]/g, "<u>$1</u>");
function viewPractice() {
  const g = P().grade; const units = unitsOf(g);
  const saved = Math.min(units.length, P().practiceTo?.[g] || units.length);
  app.innerHTML = `${gradeSwitch(g)}
    <a class="back" href="#/exams">← Đề kiểm tra</a>
    <h1>🎯 Luyện từng dạng bài – ${G[g].name}</h1>
    <div class="card info-card"><div class="row"><b>Ôn từ Unit 1 đến</b>
      <select id="toUnit">${units.map((u, i) => `<option value="${i + 1}" ${i + 1 === saved ? "selected" : ""}>Unit ${i + 1}: ${esc(u.title)}</option>`).join("")}</select></div>
      <div class="muted">Mỗi lần bấm sẽ ra một bộ câu hỏi mới. Không tính giờ; làm xong được chấm và xem lại đáp án.</div></div>
    <div class="practice-grid">${PRACTICE[g].filter((t) => !t.adv).map(ptypeCard).join("")}</div>
    ${PRACTICE[g].some((t) => t.adv) ? `<h2 class="mt">🔥 Luyện nâng cao</h2>
    <div class="card info-card"><div class="muted">Các dạng bài hay gặp trong phiếu bài tập và bài kiểm tra trên lớp, khó hơn đề định kì: phát âm phần gạch chân, ngữ pháp có bẫy (to V / V-ing, by + V-ing, each other…), tìm và sửa lỗi sai, điền từ vào hội thoại không cho sẵn từ, đọc rồi trả lời bằng câu đầy đủ. Chọn Unit ở trên để giới hạn phạm vi.</div></div>
    <div class="practice-grid">${PRACTICE[g].filter((t) => t.adv).map(ptypeCard).join("")}</div>` : ""}`;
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
      <p class="muted mt">${e.speaking ? "Bài nói: bấm 👩‍🏫 Teacher để nghe câu hỏi, rồi bấm 🎤 để trả lời. Nên có một người lớn ngồi cạnh để chấm lại (mục \"Người chấm\" ở mỗi câu)." : `Phần nghe: mỗi lần bấm 🔊, đoạn nghe được đọc 2 lần; mỗi câu bấm tối đa ${MAX_PLAYS} lần. Phần viết đoạn văn do người lớn chấm lại (0–4 điểm).`} Hết giờ, bài sẽ tự nộp.</p>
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

  const optBtns = (it, opts, cls = "") => `<div class="ex-opts ${cls}">${opts.map((o, k) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${ABC[k]}</span>${it.richOpts ? fmtUnder(o) : esc(o)}</button>`).join("")}</div>`;
  const letterBtns = (it) => `<div class="ex-opts inline letters">${it.opts.map((o) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${esc(o)}</span></button>`).join("")}</div>`;
  const graderScore = (it, label) => `<details class="grader"><summary>Người chấm (0–${it.max} điểm)</summary>
    <div class="muted">${label}: <b>${esc(it.model)}</b><br>Máy chỉ chấm sơ bộ theo độ dài (tối đa 3 điểm). Người lớn đọc/nghe rồi chọn điểm:</div>
    <div class="row" style="margin-top:.4rem">${rep(it.max + 1, (_, k) => `<button class="btn sm" data-score="${it.idx}" data-pt="${k}">${k}</button>`).join("")}</div></details>`;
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
      case "tf": return `<div class="ex-q">${head}${it.say ? playBtn(it) : ""}${it.pic ? `<span class="ex-pic">${it.pic}</span>` : ""}<span>${esc(it.q)}</span></div>${optBtns(it, it.opts, "inline tf")}`;
      case "odd": return `<div class="ex-q">${head}</div>${optBtns(it, it.opts, "inline")}`;
      case "choice": return `<div class="ex-q">${head}${it.q ? `<span>${it.richQ ? fmtError(it.q) : esc(it.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</span>` : ""}</div>${optBtns(it, it.opts, it.inline ? "inline" : "")}`;
      case "match": return `<div class="ex-q">${head}${it.say ? playBtn(it) : it.pic ? `<span class="ex-pic">${it.pic}</span>` : `<span>${esc(it.q)}</span>`}</div>${letterBtns(it)}`;
      case "paragraph": return `<div class="ex-q">${head}<span class="muted">(30–40 words)</span></div>
        <textarea class="para" data-para="${it.idx}" rows="6" spellcheck="false"></textarea><div class="muted" id="wc${it.idx}">0 words</div>${graderScore(it, "Bài mẫu")}`;
      case "talk": return `<div class="ex-q">${head}<button class="btn sm" data-ask="${it.idx}">👩‍🏫 Teacher</button>
          ${Recognition ? `<button class="btn primary sm" data-talk="${it.idx}">🎤 Start talking</button>` : ""}</div>
        <div class="heard" id="hd${it.idx}"></div>${graderScore(it, "Bài nói mẫu")}`;
      case "letterIn": return `<div class="ex-q">${head}<span class="ex-pic">${it.pic}</span><span class="masked">${esc(it.masked)}</span>
        <input type="text" class="one" maxlength="1" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
      case "cloze": return `<div class="ex-q">${head}<span>(${it.n})</span>
        <select data-sel="${it.idx}"><option value=""></option>${it.opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
      case "order": return `<div class="ex-q">${head}<span class="order-src">${it.ord.map((k) => esc(it.toks[k])).join(" / ")}</span></div>
        <div class="answer-area" id="oa${it.idx}"></div>
        <div class="bank" id="ob${it.idx}">${it.ord.map((k) => `<button class="chipw" data-o="${it.idx}" data-k="${k}">${esc(it.toks[k])}</button>`).join("")}</div>`;
      case "pron": return `<div class="ex-q">${head}</div><div class="ex-opts inline">${it.opts.map((o, k) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${ABC[k]}</span><span>${underl(o)}</span></button>`).join("")}</div>`;
      case "fix": return `<div class="ex-q">${head}<span class="fix-s">${fixHtml(it)}</span></div>
        <div class="row fix-row"><div class="ex-opts inline letters">${it.segs.map((_, k) => `<button class="ex-opt" data-fixl="${it.idx}" data-v="${ABC[k]}"><span class="ltr">${ABC[k]}</span></button>`).join("")}</div>
        <span class="muted">→ sửa thành:</span><input type="text" data-fixw="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
      case "gap": return `<div class="ex-q">${head}<span>(${it.n})</span>
        <input type="text" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
      case "openq": return `<div class="ex-q">${head}<span>${esc(it.q)}</span></div>
        <input type="text" class="wide" data-w="${it.idx}" placeholder="→ ..." autocomplete="off" autocapitalize="off" spellcheck="false">`;
      case "clue": return `<div class="ex-q">${head}<span class="order-src">${esc(it.q)}</span></div>${it.cue ? `<div class="muted" style="margin:.15rem 0 .35rem">→ <b>${esc(it.cue)}</b></div>` : ""}
        <input type="text" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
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
  const flat = ex.sections.flatMap((s) => s.parts.flatMap((p) => p.items));
  const allPts = ex.sections.reduce((a, s) => a + s.points, 0);
  const ptsOf = (list) => list.reduce((a, it) => a + (it.pts || 1), 0);
  const panel = `<aside class="exam-panel card">
    <div class="ptabs"><button class="on" data-ptab="st">Cấu trúc đề</button><button data-ptab="qs">Bảng câu hỏi</button></div>
    <div data-pane="st"><table class="struct"><tr><th>Mục/Phần</th><th>Số câu</th><th>Điểm</th></tr>
      ${ex.sections.map((s) => {
        const sp = ptsOf(s.parts.flatMap((p) => p.items)); const k = (s.points * 10) / allPts;
        return `<tr class="sec"><td>${esc(s.skill.toUpperCase())}</td><td>${s.parts.reduce((a, p) => a + p.items.length, 0)}</td><td>${fmtPts(k)}</td></tr>`
          + (s.parts.length > 1 ? s.parts.map((p, j) => `<tr><td class="sub">Task ${j + 1}</td><td>${p.items.length}</td><td>${fmtPts((k * ptsOf(p.items)) / sp)}</td></tr>`).join("") : "");
      }).join("")}
      <tr class="tot"><td>TỔNG</td><td>${total}</td><td>10</td></tr></table>
      ${meta.time ? `<div class="ptime">Thời gian làm bài <b>⏱ ${meta.time} phút</b></div>` : ""}</div>
    <div data-pane="qs" hidden><div class="qgrid">${flat.map((it) => `<button data-goto="${it.idx}">${it.idx + 1}</button>`).join("")}</div>
      <div class="muted" style="font-size:.8rem;margin-top:.5rem">Ô xanh: đã trả lời. Bấm số để đến câu đó.</div></div>
    <button class="btn green block mt" id="submitSide">Nộp bài</button></aside>`;
  app.innerHTML = `
    <div class="exam-bar"><a class="x" href="${meta.back}" title="Thoát">✕</a><b>${esc(meta.title)}</b>
      <span class="spacer"></span><span class="pill" id="answered">0/${total}</span>${deadline ? `<span class="pill timer" id="timer">⏱ --:--</span>` : ""}
      <button class="btn green sm" id="submitTop">Nộp bài</button></div>
    <div class="exam-wrap"><div class="exam">
      ${ex.sections.map((s) => `<section class="ex-sec">${meta.practice ? "" : `<h2>${s.skill.toUpperCase()} <span class="muted">(${fmtPts(s.points)} points)</span></h2>`}
        ${s.parts.map((p) => `<div class="card ex-part"><h3>Part ${++partNo}. ${esc(p.title)}</h3>${meta.practice ? `<div class="muted vi-instr">${esc(p.vi)}</div>` : ""}
          ${p.audioLines ? `<div class="row" style="margin:.4rem 0 .6rem"><button class="btn primary sm" data-pplay="${partNo}">🔊 Listen to the recording</button><small class="plays" id="ppl${partNo}">×${MAX_PLAYS}</small></div>` : ""}
          ${p.passage ? `<div class="passage">${esc(p.passage)}</div>` : ""}
          ${p.clozeMc ? `<div class="passage">${esc(p.clozeMc).replace(/\{(\d)\}/g, "<b>(<span>$1</span>) ________</b>")}</div>` : ""}
          ${p.ideas ? `<ul class="ideas">${p.ideas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${p.box ? `<div class="match-box ${p.boxPics ? "pics" : ""}">${p.box.map((b) => `<div><b>${b.k}.</b> ${p.boxPics ? `<span class="ex-pic">${b.pic}</span>` : esc(b.text)}</div>`).join("")}</div>` : ""}
          ${p.convo ? `<div class="passage convo">${p.convo.map((l) => { const m = l.match(/^([^:]{1,12}):\s*(.*)$/); const body = esc(m ? m[2] : l).replace(/\{(\d)\}/g, "<b>(<span>$1</span>) ________</b>"); return `<div>${m ? `<i>${esc(m[1])}:</i> ` : ""}${body}</div>`; }).join("")}</div>` : ""}
          ${p.cloze ? `<div class="bankbox">${p.bank.map((b) => `<span>${esc(b)}</span>`).join("")}</div><div class="passage">${esc(p.cloze).replace(/\{(\d)\}/g, "<b>(<span>$1</span>) ________</b>")}</div>` : ""}
          ${p.items.map((it) => `<div class="ex-item" id="it${it.idx}">${itemHtml(it, ++num)}</div>`).join("")}
        </div>`).join("")}</section>`).join("")}
      <div class="row center mt"><button class="btn green big" id="submitBottom">Nộp bài ✓</button></div>
    </div>${panel}</div>`;

  const items = ex.sections.flatMap((s) => s.parts.flatMap((p) => p.items));
  const byIdx = (i) => items[+i];
  const done = (i) => ans[i] !== undefined && ans[i] !== "";
  const updateCount = () => {
    $("#answered").textContent = `${items.filter((it) => done(it.idx)).length}/${total}`;
    $$("[data-goto]").forEach((b) => b.classList.toggle("ans", done(b.dataset.goto)));
  };
  $$("[data-ptab]").forEach((b) => (b.onclick = () => {
    $$("[data-ptab]").forEach((x) => x.classList.toggle("on", x === b));
    $$("[data-pane]").forEach((x) => (x.hidden = x.dataset.pane !== b.dataset.ptab));
  }));
  $$("[data-goto]").forEach((b) => (b.onclick = () => $("#it" + b.dataset.goto).scrollIntoView({ behavior: "smooth", block: "center" })));

  const partAudio = {};
  let pIdx = 0; ex.sections.forEach((s) => s.parts.forEach((p) => { pIdx++; if (p.audioLines) partAudio[pIdx] = p.audioLines; }));
  $$("[data-pplay]").forEach((b) => (b.onclick = () => {
    const k = b.dataset.pplay; plays["p" + k] = plays["p" + k] || 0;
    if (plays["p" + k] >= MAX_PLAYS) return;
    plays["p" + k]++; playPartAudio(partAudio[k], rate);
    const left = MAX_PLAYS - plays["p" + k];
    $("#ppl" + k).textContent = "×" + left;
    if (!left) b.disabled = true;
  }));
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
  const fixSet = (i) => { const l = $(`[data-fixl="${i}"].sel`)?.dataset.v || ""; const w = $(`[data-fixw="${i}"]`).value.trim(); ans[i] = l ? `${l}|${w}` : ""; updateCount(); };
  $$("[data-fixl]").forEach((b) => (b.onclick = () => { const i = b.dataset.fixl; $$(`[data-fixl="${i}"]`).forEach((x) => x.classList.toggle("sel", x === b)); fixSet(i); }));
  $$("[data-fixw]").forEach((inp) => (inp.oninput = () => fixSet(inp.dataset.fixw)));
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
  const manual = {};
  const setScore = (i, v, byHand) => {
    if (!byHand && manual[i]) return;
    if (byHand) manual[i] = true;
    ans[i] = v; $$(`[data-score="${i}"]`).forEach((x) => x.classList.toggle("sel", +x.dataset.pt === v)); updateCount();
  };
  const autoPts = (words) => (words >= 30 ? 3 : words >= 20 ? 2 : words >= 8 ? 1 : 0);
  $$("[data-score]").forEach((b) => (b.onclick = () => setScore(b.dataset.score, +b.dataset.pt, true)));
  $$("[data-para]").forEach((ta) => (ta.oninput = () => {
    const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    $("#wc" + ta.dataset.para).textContent = `${n} words`;
    setScore(ta.dataset.para, autoPts(n));
  }));
  $$("[data-talk]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.talk; const rec = new Recognition();
    rec.lang = "en-US"; rec.continuous = true; rec.interimResults = false;
    const said = []; b.disabled = true; b.textContent = "🎙️ Đang nghe... (dừng nói để kết thúc)";
    rec.onresult = (ev) => { for (let k = ev.resultIndex; k < ev.results.length; k++) said.push(ev.results[k][0].transcript); $("#hd" + i).textContent = said.join(" "); };
    rec.onerror = (ev) => { $("#hd" + i).innerHTML = `<span class="bad-t">Micro: ${esc(ev.error)}</span>`; };
    rec.onend = () => { b.disabled = false; b.textContent = "🎤 Start talking"; setScore(i, autoPts(norm(said.join(" ")).split(" ").filter(Boolean).length)); };
    rec.start();
  }));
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
    const res = gradeExam(ex, ans, g);
    const used = Math.max(1, Math.round((Date.now() - started) / 60000));
    if (meta.onSave) meta.onSave(res, used);
    // từ làm sai → đưa vào Ôn tập
    const allW = gradeWords(g);
    items.forEach((it) => {
      if (it.t === "speak" || scored(it) || isCorrect(it, ans[it.idx])) return;
      const key = it.ansText || it.full || it.target || it.ans;
      const w = allW.find((x) => x.en.toLowerCase() === String(key).toLowerCase()); if (w) scheduleNow(w);
    });
    P().stats.t += total; P().stats.c += res.secs.reduce((a, s) => a + s.ok, 0);
    logActivity(); save();
    showResult(meta, ex, ans, res, used);
  }
  $("#submitTop").onclick = () => submit(false);
  $("#submitBottom").onclick = () => submit(false);
  $("#submitSide").onclick = () => submit(false);
}

// ---------- Giải thích vì sao đúng/sai (hiện cho mọi câu sau khi nộp bài) ----------
let LEX = null;
function lex() {
  if (LEX) return LEX;
  const words = new Map(), sents = new Map();
  for (const g of Object.keys(G)) for (const u of unitsOf(+g)) {
    for (const w of u.words) words.set(w.en.toLowerCase(), w);
    for (const st of u.sentences) {
      const en = st.en.split(" – "), vi = st.vi.split(" – ");
      en.forEach((e, i) => sents.set(norm(e), vi[i] || st.vi)); sents.set(norm(st.en), st.vi);
    }
  }
  return (LEX = { words, sents });
}
const viOf = (en) => { const w = lex().words.get(String(en).toLowerCase()); return w ? w.vi : ""; };
const withVi = (en) => { const v = viOf(en); return `<b>${esc(en)}</b>${v ? ` (= ${esc(v)})` : ""}`; };
const sentVi = (en) => lex().sents.get(norm(en)) || "";
const splitSents = (t) => String(t).split(/(?<=[.!?])\s+/);
// Tên nhóm cho dạng Odd one out (tra theo một từ đại diện trong nhóm)
const ODD_NAMES = { city: "nơi ở (thành phố, làng quê…)", American: "quốc tịch", friendly: "tính từ chỉ tính cách", always: "trạng từ chỉ tần suất",
  firefighter: "nghề nghiệp", crayon: "đồ dùng học tập", above: "giới từ chỉ vị trí", aquarium: "địa điểm vui chơi", pizza: "đồ ăn",
  "milk tea": "đồ uống", headache: "bệnh, triệu chứng", spring: "các mùa", hot: "tính từ chỉ thời tiết", jeans: "quần áo",
  ant: "con vật trong truyện", bus: "phương tiện giao thông", beautiful: "tính từ miêu tả nơi chốn" };
function catName(word) {
  const k = (window.ODD_CATS || []).find((c) => c.w.some((w) => w.toLowerCase() === String(word).toLowerCase()));
  return k ? ODD_NAMES[k.w.find((w) => ODD_NAMES[w])] || "" : "";
}
const IRREG = { be: ["am", "is", "are", "was", "were"], go: ["went", "goes"], have: ["had", "has"], do: ["did", "does"], make: ["made"], take: ["took"],
  buy: ["bought"], eat: ["ate"], run: ["ran"], see: ["saw"], get: ["got"], come: ["came"], lose: ["lost"], fall: ["fell"], swim: ["swam"],
  drink: ["drank"], write: ["wrote"], sing: ["sang"], give: ["gave"], ride: ["rode"], wear: ["wore"], fly: ["flew"], spend: ["spent"],
  meet: ["met"], leave: ["left"], think: ["thought"], teach: ["taught"], win: ["won"], sleep: ["slept"], feel: ["felt"], keep: ["kept"] };
function tenseNote(sentence) {
  const t = " " + String(sentence).toLowerCase().replace(/[.,!?]/g, " ") + " ";
  if (/ going to /.test(t)) return "Dự định trong tương lai → <b>be going to + V</b>.";
  if (/ (will|won't) |'ll /.test(t)) return "Việc sẽ xảy ra trong tương lai → <b>will + V</b>.";
  if (/ (should|shouldn't) /.test(t)) return "Lời khuyên → <b>should + V</b> (động từ nguyên mẫu).";
  if (/ would like to |'d like to /.test(t)) return "Mong muốn → <b>would like to + V</b>.";
  if (/ (yesterday|last|ago) /.test(t) || / (was|were|did|didn't|wasn't|weren't) /.test(t)) return "Có dấu hiệu quá khứ (yesterday, last…, ago) hoặc did/was/were → <b>thì quá khứ đơn</b>.";
  if (/ (am|is|are)\s+\w+ing |'(m|s|re)\s+\w+ing /.test(t)) return "Hành động đang diễn ra → <b>thì hiện tại tiếp diễn</b> (be + V-ing).";
  if (/ (every|always|usually|often|sometimes|never|once|twice|times) /.test(t) || / (does|doesn't) /.test(t)) return "Thói quen, việc lặp lại → <b>thì hiện tại đơn</b>; chủ ngữ he/she/it thì động từ thêm -s/-es.";
  if (/ can /.test(t)) return "Khả năng / cách thức → <b>can + V</b>.";
  return "";
}
function verbChanges(clue, answer) {
  const words = norm(answer).split(" "); const out = [];
  for (const seg of String(clue).replace(/[?.]$/, "").split("/").map((x) => norm(x)).filter(Boolean)) {
    if (seg.includes(" ") || words.includes(seg)) continue;
    const f = (IRREG[seg] || []).find((x) => words.includes(x)) || words.find((x) => x.length > seg.length && x.startsWith(seg.slice(0, Math.max(2, seg.length - 1))));
    if (f) out.push(`${esc(seg)} → <b>${esc(f)}</b>`);
  }
  return out;
}
const diffWords = (a, b) => { const B = new Set(norm(b).split(" ")); return norm(a).split(" ").filter((x) => x && !B.has(x)); };
const STOPW = new Set("the and are was were for with you your his her their our its this that they she has have had does did will would can not but from into about there what when where who why how very really also".split(" "));
function bestSentence(text, q) {
  // Câu căn cứ = câu có nhiều từ có nghĩa (không tính the/and/was…) trùng với câu hỏi nhất; hoà thì lấy câu ngắn hơn
  const stem = (x) => x.replace(/(ing|ed)$/, "").replace(/(?<=(?:[sxzo]|ch|sh))es$/, "").replace(/(?<!s)s$/, "");
  const names = new Set((String(q).match(/\b[A-Z][a-z]+/g) || []).map((x) => x.toLowerCase())); // tên riêng tính nửa điểm
  const qw = new Map(norm(q).split(" ").filter((x) => x.length > 2 && !STOPW.has(x)).map((x) => [stem(x), names.has(x) ? 0.5 : 1])); let best = "", sc = 0;
  for (const st of splitSents(String(text).replace(/\{(\d)\}/g, "___"))) {
    const n = [...new Set(norm(st).split(" ").map(stem))].reduce((a, x) => a + (qw.get(x) || 0), 0);
    if (n > sc || (n === sc && n > 0 && st.length < best.length)) { sc = n; best = st; }
  }
  return sc >= 1 ? best : "";
}
const QW = [["how often", "hỏi mức độ thường xuyên → trả lời bằng always / once a week…"], ["how far", "hỏi khoảng cách → It's about … kilometres"],
  ["how many", "hỏi số lượng → trả lời bằng con số"], ["how much", "hỏi lượng (danh từ không đếm được)"], ["how can", "hỏi cách thức / phương tiện → by bus, on foot…"],
  ["how s the weather", "hỏi thời tiết → It's hot / cold…"], ["how old", "hỏi tuổi"], ["how are", "hỏi thăm sức khoẻ"], ["how do", "hỏi cách thức"], ["how does", "hỏi cách thức"],
  ["why", "hỏi lý do → trả lời bằng Because…"], ["where", "hỏi nơi chốn → trả lời bằng địa điểm"], ["when", "hỏi thời gian"], ["what time", "hỏi giờ"],
  ["whose", "hỏi đồ vật của ai → It's …'s"], ["who", "hỏi người"], ["what nationality", "hỏi quốc tịch"], ["what", "hỏi cái gì / việc gì"],
  ["did", "câu hỏi Yes/No ở quá khứ → Yes, … did / No, … didn't"], ["does", "câu hỏi Yes/No → Yes, … does / No, … doesn't"], ["do", "câu hỏi Yes/No → Yes, … do / No, … don't"],
  ["will", "câu hỏi Yes/No ở tương lai → Yes, … will / No, … won't"], ["was", "câu hỏi Yes/No với was/were"], ["were", "câu hỏi Yes/No với was/were"],
  ["is", "câu hỏi Yes/No với to be"], ["are", "câu hỏi Yes/No với to be"], ["can", "hỏi khả năng → Yes, … can / No, … can't"], ["could", "lời đề nghị lịch sự"]];
const qwNote = (q) => { const t = norm(q) + " "; const f = QW.find(([k]) => t.startsWith(k + " ")); return f ? f[1] : ""; };

function explainItem(it, p) {
  const dl = (say) => (Array.isArray(say) ? say : [say]).map((x) => `“${esc(x)}”`).join(" – ");
  const vi = (x) => { const v = sentVi(x); return v ? ` <span class="muted">(${esc(v)})</span>` : ""; };
  switch (it.t) {
    case "pic": { const o = it.opts.find((x) => x.val === it.ans); return `Bài nghe: ${dl(it.say)} → nhắc đến ${withVi(it.ans)}, nên chọn tranh ${o ? o.pic : ""}.`; }
    case "word":
      if (it.say.length > 1) {
        const ws = it.opts.map((w) => lex().words.get(w.toLowerCase())).filter((w) => w && w.ipa);
        return `Trọng âm: ${ws.map((w) => `${esc(w.en)} ${esc(w.ipa)}`).join(" · ")}. Dấu ˈ đứng trước âm tiết được nhấn; <b>${esc(it.ans)}</b> nhấn khác hai từ còn lại.`;
      }
      return `Máy đọc từ <b>${esc(it.ans)}</b>. Các từ ${it.opts.map((o) => `“${esc(o)}”`).join(", ")} chỉ khác nhau một âm, hãy nghe kỹ âm đó.`;
    case "complete": { const last = it.say[it.say.length - 1]; return `Câu nghe được: “${esc(last)}”${vi(last)} → từ còn thiếu là ${withVi(it.ans)}.`; }
    case "tf": {
      if (it.pic) return `Bài nghe: ${dl(it.say)}; tranh là ${it.pic} ${withVi(it.ansText)} → ${it.ans === "True" ? "khớp nhau nên chọn True" : "không khớp nên chọn False"}.`;
      if (it.say) {
        const last = it.say[it.say.length - 1];
        if (it.ans === "True") return `Bài nghe nói: “${esc(last)}”${vi(last)} – đúng như câu đã cho → True.`;
        const d = diffWords(it.q, last);
        return `Bài nghe nói: “${esc(last)}”${vi(last)}, còn câu đã cho ghi ${d.length ? `“<b>${esc(d.join(" "))}</b>”` : "khác đi"} → False.`;
      }
      const src = p.passage || (p.audioLines || []).join(" "); const st = src && bestSentence(src, it.q);
      return st ? `${p.audioLines ? "Bài nghe" : "Bài đọc"} có câu: “${esc(st)}” → câu “${esc(it.q)}” là <b>${it.ans}</b>.`
        : `Câu “${esc(it.q)}” ${it.ans === "True" ? "đúng với" : "không đúng với"} nội dung ${p.audioLines ? "bài nghe" : "bài đọc"} → <b>${it.ans}</b>.`;
    }
    case "odd": {
      const others = it.opts.filter((o) => o !== it.ans); const a = catName(others[0]), b = catName(it.ans);
      return `${others.map(withVi).join(", ")} ${a ? `đều là <b>${a}</b>` : "cùng một nhóm"}; còn ${withVi(it.ans)}${b ? ` là <b>${b}</b>` : " thuộc nhóm khác"}.`;
    }
    case "choice": {
      if (it.explain) return esc(it.explain);
      if (it.pic) return `Tranh ${it.pic} là ${withVi(it.ans)}.`;
      if (p.clozeMc) {
        const m = String(it.q).match(/\((\d+)\)/); const st = m && splitSents(p.clozeMc).find((x) => x.includes(`{${m[1]}}`));
        if (st) return `Câu đầy đủ: “${esc(st.replace(`{${m[1]}}`, it.ans).replace(/\{\d\}/g, "___"))}”.`;
      }
      if (p.passage || p.audioLines) { const st = bestSentence(p.passage || p.audioLines.join(" "), `${it.q} ${it.ans}`); if (st) return `Căn cứ trong ${p.audioLines ? "bài nghe" : "bài đọc"}: “${esc(st)}”.`; }
      if (!it.q) {
        const ws = it.opts.map((w) => lex().words.get(w.replace(/[\[\]]/g, "").toLowerCase())).filter((w) => w && w.ipa);
        const plain = it.ans.replace(/[\[\]]/g, "");
        const what = /stress/i.test(p.title) ? "có trọng âm chính rơi vào âm tiết khác ba từ còn lại" : "có phần gạch chân phát âm khác ba từ còn lại";
        return `<b>${esc(plain)}</b> ${what}.${ws.length ? " Phiên âm: " + ws.map((w) => `${esc(w.en)} ${esc(w.ipa)}`).join(" · ") + "." : ""}`;
      }
      return `Đáp án đúng là “${esc(it.ans)}”.`;
    }
    case "match":
      if (it.say) return `Bài nghe: ${dl(it.say)} → nói về ${withVi(it.ansText)}, đó là tranh ${it.ans}.`;
      if (it.pic) return `Tranh ${it.pic} là ${withVi(it.ansText)}.`;
      { const n = qwNote(it.q); return `“${esc(it.q)}”${vi(it.q)}${n ? ` – ${n}` : ""} → hợp với “${esc(it.ansText)}”${vi(it.ansText)}.`; }
    case "letterIn": return `Từ đúng là ${withVi(it.full)}, chữ còn thiếu là “${esc(it.ans)}”.`;
    case "write": return `Tranh ${it.pic} là ${withVi(it.ans)}.`;
    case "cloze": {
      const st = splitSents(p.cloze || "").find((x) => x.includes(`{${it.n}}`));
      return `${st ? `Câu đầy đủ: “${esc(st.replace(`{${it.n}}`, it.ans).replace(/\{\d\}/g, "___"))}”. ` : ""}${withVi(it.ans)} hợp nghĩa và đúng ngữ pháp ở chỗ này.`;
    }
    case "order": { const tn = tenseNote(it.ans); return `Câu đúng: “${esc(it.ans)}”${vi(it.ans)}.${tn ? " " + tn : ""}`; }
    case "clue": {
      const ch = it.cue ? [] : verbChanges(it.q, it.ans); const tn = tenseNote(it.ans);
      return `Câu đúng: “${esc(it.ans)}”${vi(it.ans)}.${tn ? " " + tn : ""}${ch.length ? ` Động từ đổi: ${ch.join(", ")}.` : ""}${it.alts.length > 1 ? ` Cũng chấp nhận: ${it.alts.slice(1).map((a) => `“${esc(a)}”`).join(", ")}.` : ""}`;
    }
    case "fix": { const tn = tenseNote(it.s.replace(/[\[\]]/g, "")); return `Phần sai là (${it.ans}) “${esc(it.wrong)}”, sửa thành “${esc(it.alts.join(" / "))}”.${tn ? " " + tn : ""}`; }
    case "gap": return `Đáp án chấp nhận: ${it.alts.map((a) => `“${esc(a)}”`).join(", ")}.`;
    case "openq": return `Câu trả lời mẫu: “${esc(it.ans)}”.`;
    case "pron": return esc(it.explain || "");
    case "speak": return it.mode === "word" ? `Cần nói được từ ${withVi(it.target)}.` : `Trả lời mẫu: “${esc(it.model)}”${vi(it.model)}.`;
  }
  return "";
}

function showResult(meta, ex, ans, res, used) {
  const nav = meta.onDone ? meta.onDone(res) : {};
  if (res.score >= 9) { confetti(); fanfare(); } else if (res.score >= 5) fanfare();
  let num = 0;
  const dlg = (say) => (Array.isArray(say) ? say.map((s) => esc(s)).join(" <span class='muted'>→</span> ") : esc(say));
  const showAns = (it, p) => {
    const val = ans[it.idx]; const ok = earned(it, val) === 1;
    if (scored(it)) return `<tr class="${ok ? "r-ok" : "r-bad"}"><td>${++num}</td><td>${ok ? "✅" : "📝"}</td><td>${it.t === "talk" ? "🗣️ " + esc(it.q) : "✍️ Đoạn văn"}<br><span class="muted">Mẫu: ${esc(it.model)}</span></td>
      <td><b>${+val || 0}/${it.max} điểm</b></td></tr>`;
    const given = it.t === "speak" ? (val === true ? "Đạt" : val === false ? "Chưa đạt" : "—") : val ? String(val) : "— (bỏ trống)";
    let right = it.ans;
    if (it.t === "pron") right = it.ans.replace(/[\[\]]/g, "");
    if (it.t === "gap") right = it.alts.join(" / ");
    if (it.t === "fix") right = `${it.ans}. ${it.wrong} → ${it.alts.join(" / ")}`;
    const shown = it.t === "fix" && val ? String(val).replace("|", ". → ") : it.t === "pron" ? given.replace(/[\[\]]/g, "") : given;
    if (it.t === "speak") right = "Đạt";
    if (it.t === "match") right = `${it.ans}. ${it.ansText}`;
    if (it.t === "letterIn") right = `${it.ans} (${it.full})`;
    let q = "";
    if (it.t === "pic") q = `🔊 ${dlg(it.say)} ${it.opts.find((o) => o.val === it.ans).pic}`;
    else if (it.t === "word") q = `🔊 ${it.say.map((x) => `"${esc(x)}"`).join(", ")}`;
    else if (it.t === "complete") q = `🔊 ${dlg(it.say)}`;
    else if (it.t === "tf") q = `${it.say ? `🔊 ${dlg(it.say)}<br>` : ""}${it.pic ? it.pic + " " : ""}<i>${esc(it.q)}</i>`;
    else if (it.t === "odd") q = it.opts.map(esc).join(" · ");
    else if (it.t === "choice") q = it.pic || (it.richQ ? fmtError(it.q) : it.q ? esc(it.q) : it.opts.map((o) => (it.richOpts ? fmtUnder(o) : esc(o))).join(" · "));
    else if (it.t === "match") q = it.say ? `🔊 ${dlg(it.say)}` : it.pic || esc(it.q);
    else if (it.t === "letterIn") q = `${it.pic} ${esc(it.masked)}`;
    else if (it.t === "cloze") q = `(${it.n})`;
    else if (it.t === "order") q = esc(it.ord.map((k) => it.toks[k]).join(" / "));
    else if (it.t === "clue") q = esc(it.q);
    else if (it.t === "pron") q = it.opts.map(underl).join(" · ");
    else if (it.t === "fix") q = fixHtml(it);
    else if (it.t === "gap") q = `(${it.n})`;
    else if (it.t === "openq") q = esc(it.q);
    else if (it.t === "write") q = `${it.pic} ${esc(it.dashes)}`;
    else if (it.t === "speak") q = `👩‍🏫 ${esc(it.q)}${it.pic ? " " + it.pic : ""}<br><span class="muted">Mẫu: ${esc(it.model)}</span>`;
    const showVal = (v) => (it.richOpts ? fmtUnder(v) : esc(v));
    return `<tr class="${ok ? "r-ok" : "r-bad"}"><td>${++num}</td><td>${ok ? "✅" : "❌"}</td><td>${q}</td>
      <td>${ok ? showVal(shown) : `<s>${showVal(shown)}</s><br><b>${showVal(right)}</b>`}${why(it, p)}</td></tr>`;
  };
  function why(it, p) { let e = ""; try { e = explainItem(it, p); } catch (err) { e = ""; } return e ? `<div class="why">💡 ${e}</div>` : ""; }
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
      ${ex.sections.map((s) => `<h3 class="mt">${esc(s.vi)} (${esc(s.skill)})</h3><table class="review">${s.parts.map((p) => p.items.map((it) => showAns(it, p)).join("")).join("")}</table>`).join("")}
      <p class="muted">💡 Mỗi câu có giải thích vì sao đúng / sai. Các từ làm sai đã được thêm vào mục Ôn tập.</p>
    </div></div>`;
  $("#again").onclick = nav.again || (() => render());
  window.scrollTo(0, 0);
}
