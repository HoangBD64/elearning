"use strict";
/* Đề kiểm tra định kì: sinh đề theo cấu trúc, làm bài có giờ, chấm điểm thang 10, lưu lịch sử.
   Dùng các tiện ích chung trong app.js (P, G, unitsOf, unitWords, speak, esc, norm, ...). */

// ---------- Ngẫu nhiên có hạt giống (cùng số đề → cùng câu hỏi) ----------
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
const ABC = "ABCD";
const MAX_PLAYS = 3;

function examConf(id) {
  for (const g of Object.keys(window.EXAMS)) { const e = window.EXAMS[g].find((x) => x.id === id); if (e) return { e, g: +g }; }
  return null;
}
const examUnits = (g, e) => unitsOf(g).slice(e.from - 1, e.to);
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

// ---------- Sinh đề ----------
function buildExam(id, v) {
  const { e, g } = examConf(id);
  const r = mulberry(hashStr(id + "#" + v));
  const units = examUnits(g, e);
  const pool = units.flatMap((u) => unitWords(u).map((w) => ({ ...w, letter: u.letter })));
  return g === 1 ? buildG1(pool, r) : buildG5(e, units, pool, r, v);
}

function buildG1(pool, r) {
  const take = taker(pool, r);
  const picItem = (n) => { const w = take(); return { t: "pic", say: w.en, opts: sshuf([w, ...distractors(pool, w, n, "pic", r)], r).map((o) => ({ pic: o.pic, val: o.en })), ans: w.en }; };
  const P1 = Array.from({ length: 4 }, () => picItem(1));
  const P2 = Array.from({ length: 4 }, () => picItem(2));
  const P3 = Array.from({ length: 4 }, () => { const w = take(); return { t: "choice", pic: w.pic, opts: sshuf([w, ...distractors(pool, w, 2, "en", r)], r).map((o) => o.en), ans: w.en }; });
  const lettersAll = "abcdefghilmnoprstuw".split("");
  const cands = sshuf(pool.filter((w) => /^[a-z]{3,}$/.test(w.en) && w.letter && w.en.includes(w.letter[0].toLowerCase())), r);
  const extra = sshuf(pool.filter((w) => /^[a-z]{3,}$/.test(w.en)), r);
  const usedP4 = new Set();
  const P4 = [];
  for (const w of [...cands, ...extra]) {
    if (P4.length === 4) break;
    if (usedP4.has(w.en)) continue; usedP4.add(w.en);
    const L = w.letter && w.en.includes(w.letter[0].toLowerCase()) ? w.letter[0].toLowerCase() : w.en[0];
    const idx = w.en.indexOf(L);
    P4.push({ t: "letter", pic: w.pic, masked: w.en.slice(0, idx) + "_" + w.en.slice(idx + 1), opts: sshuf([L, ...sshuf(lettersAll.filter((x) => x !== L), r).slice(0, 2)], r), ans: L, full: w.en });
  }
  const P5 = Array.from({ length: 4 }, () => { const w = take(); return { t: "speak", pic: w.pic, text: w.en, hideText: true }; });
  return { sections: [
    { skill: "Listening", vi: "Nghe", points: 4, parts: [
      { title: "Part 1. Listen and tick A or B.", vi: "Nghe và chọn hình đúng: A hoặc B.", items: P1 },
      { title: "Part 2. Listen and circle.", vi: "Nghe và khoanh vào hình đúng.", items: P2 }] },
    { skill: "Reading & Writing", vi: "Đọc – Viết", points: 4, parts: [
      { title: "Part 3. Look and circle the correct word.", vi: "Nhìn hình và chọn từ đúng.", items: P3 },
      { title: "Part 4. Look and write the missing letter.", vi: "Nhìn hình và chọn chữ cái còn thiếu.", items: P4 }] },
    { skill: "Speaking", vi: "Nói", points: 2, parts: [
      { title: "Part 5. Point and say.", vi: "Nhìn hình và nói to từ tiếng Anh.", items: P5 }] }
  ] };
}

function buildG5(e, units, pool, r, v) {
  const take = taker(pool, r);
  const textIds = e.texts || [e.id];
  const readings = textIds.flatMap((t) => window.EXAM_TEXTS[t].reading);
  const clozes = textIds.flatMap((t) => window.EXAM_TEXTS[t].cloze);
  // Ghép bài đọc với bài điền từ sao cho các đề không trùng cặp (6 × 6 = 36 cặp cho mỗi kì)
  const n0 = v - 1;
  const rd = readings[n0 % readings.length];
  const cz = clozes[(n0 + Math.floor(n0 / readings.length)) % clozes.length];

  const P1 = Array.from({ length: 4 }, () => {
    const w = take();
    const d = distractors(pool, w, 2, "en", r, (x) => x.en[0].toLowerCase() === w.en[0].toLowerCase());
    return { t: "word", say: w.en, opts: sshuf([w.en, ...d.map((x) => x.en)], r), ans: w.en };
  });
  const P2 = Array.from({ length: 3 }, () => { const w = take(); return { t: "pic", say: w.en, opts: sshuf([w, ...distractors(pool, w, 2, "pic", r)], r).map((o) => ({ pic: o.pic, val: o.en })), ans: w.en }; });
  const pairs = units.flatMap((u) => u.sentences.map((s) => s.en.split(" – ")).filter((p) => p.length === 2 && p[0].trim().endsWith("?")));
  const P3 = sshuf(pairs, r).slice(0, 3).map((p) => {
    const others = sshuf(pairs.filter((x) => x[1] !== p[1]), r).slice(0, 2).map((x) => x[1]);
    return { t: "qa", say: p[0], q: p[0], opts: sshuf([p[1], ...others], r), ans: p[1] };
  });
  const P4 = sshuf(units.flatMap((u) => u.grammar || []), r).slice(0, 4).map((q) => ({ t: "choice", q: q.q, opts: sshuf(q.options, r), ans: q.options[q.answer], explain: q.explain }));
  const P5 = rd.items.map((it) => ({ t: "tf", q: it.s, opts: ["True", "False"], ans: it.a ? "True" : "False" }));
  const bank = sshuf(cz.bank, r);
  const P6 = cz.answers.map((a, i) => ({ t: "cloze", n: i + 1, opts: bank, ans: a }));
  const P7 = sshuf(units.flatMap((u) => u.sentences.flatMap((s) => s.en.split(" – "))).filter((s) => { const n = s.split(" ").length; return n >= 4 && n <= 9; }), r)
    .slice(0, 3).map((s) => {
      const toks = s.split(" "); let ord = sshuf(toks.map((_, i) => i), r);
      if (ord.every((x, i) => x === i)) ord = ord.reverse();
      return { t: "order", toks, ord, ans: s };
    });
  const P8 = Array.from({ length: 3 }, () => {
    const w = take((x) => /^[A-Za-z]{3,11}$/.test(x.en));
    return { t: "write", pic: w.pic, vi: w.vi, hint: w.en[0] + " " + "_ ".repeat(w.en.length - 1).trim(), ans: w.en };
  });
  const speakSents = sshuf(units.flatMap((u) => u.sentences.flatMap((s) => s.en.split(" – "))).filter((s) => { const n = s.split(" ").length; return n >= 3 && n <= 8; }), r);
  const P9 = [take(), take()].map((w) => ({ t: "speak", pic: w.pic, text: w.en })).concat(speakSents.slice(0, 2).map((s) => ({ t: "speak", text: s })));
  return { sections: [
    { skill: "Listening", vi: "Nghe", points: 2.5, parts: [
      { title: "Part 1. Listen and circle the correct word.", vi: "Nghe và chọn từ đúng.", items: P1 },
      { title: "Part 2. Listen and choose the correct picture.", vi: "Nghe và chọn hình đúng.", items: P2 },
      { title: "Part 3. Listen and choose the correct answer.", vi: "Nghe câu hỏi và chọn câu trả lời đúng.", items: P3 }] },
    { skill: "Reading", vi: "Đọc", points: 2.5, parts: [
      { title: "Part 4. Choose the correct answer.", vi: "Chọn đáp án đúng để hoàn thành câu.", items: P4 },
      { title: "Part 5. Read the passage and choose True or False.", vi: "Đọc đoạn văn rồi chọn Đúng (True) hoặc Sai (False).", passage: rd.text, items: P5 }] },
    { skill: "Writing", vi: "Viết", points: 2.5, parts: [
      { title: "Part 6. Read and fill in the blanks.", vi: "Đọc và điền từ vào chỗ trống (có một từ thừa).", cloze: cz.text, bank, items: P6 },
      { title: "Part 7. Rearrange the words to make correct sentences.", vi: "Sắp xếp các từ thành câu đúng.", items: P7 },
      { title: "Part 8. Look and write the word.", vi: "Nhìn hình và viết từ tiếng Anh.", items: P8 }] },
    { skill: "Speaking", vi: "Nói", points: 2.5, parts: [
      { title: "Part 9. Read aloud.", vi: "Đọc to từ và câu dưới đây.", items: P9 }] }
  ] };
}

// ---------- Chấm điểm ----------
function isCorrect(it, val) {
  if (val === undefined || val === null || val === "") return false;
  if (it.t === "write" || it.t === "order") return norm(val) === norm(it.ans);
  if (it.t === "speak") return val === true;
  return val === it.ans;
}
function gradeExam(ex, ans) {
  let raw = 0; const secs = [];
  ex.sections.forEach((s) => {
    const items = s.parts.flatMap((p) => p.items);
    const ok = items.filter((it) => isCorrect(it, ans[it.idx])).length;
    const pts = (s.points * ok) / items.length;
    raw += pts; secs.push({ skill: s.skill, vi: s.vi, ok, total: items.length, pts, max: s.points });
  });
  const score = Math.min(10, Math.max(1, Math.round(raw))); // Thông tư 27: thang 10, số nguyên, không cho điểm 0
  return { raw, score, secs };
}
const ratingOf = (score) => (score >= 9 ? "Hoàn thành tốt" : score >= 5 ? "Hoàn thành" : "Chưa hoàn thành");

// ---------- Danh sách đề ----------
let examTimer = null;
function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }

function viewExams() {
  const g = P().grade; const list = window.EXAMS[g] || [];
  const hist = P().exams || {};
  const fmt = g === 1
    ? "Nghe 8 câu (4 điểm) · Đọc – Viết 8 câu (4 điểm) · Nói 4 câu (2 điểm)"
    : "Nghe 10 câu · Đọc 8 câu · Viết 10 câu · Nói 4 câu (mỗi kỹ năng 2,5 điểm)";
  app.innerHTML = `
    <div class="grade-switch">${Object.keys(G).map((n) => `<button data-g="${n}" class="${+n === g ? "on" : ""}">${G[n].icon} ${G[n].name}</button>`).join("")}</div>
    <h1>📝 Đề kiểm tra định kì – ${G[g].name}</h1>
    <div class="card info-card">
      <div><b>Cấu trúc đề:</b> ${fmt}.</div>
      <div class="muted">Dạng bài tham khảo theo đề kiểm tra định kì Tiếng Anh Global Success hiện hành. Chấm theo thang điểm 10, làm tròn thành số nguyên (Thông tư 27/2020/TT-BGDĐT). Phần Nói được máy chấm qua micro, hoặc bố mẹ/thầy cô chấm Đạt / Chưa đạt.</div>
    </div>
    <div class="exam-list">
      ${list.map((e) => {
        const h = hist[e.id] || [];
        const best = h.length ? Math.max(...h.map((x) => x.score)) : null;
        return `<div class="card exam-card">
          <div class="row between"><div><h2>${esc(e.name)}</h2>
            <div class="muted" style="font-weight:700">Unit ${e.from} – ${e.to} · ${e.time} phút · ${g === 1 ? 20 : 32} câu</div></div>
            ${best !== null ? `<div class="score-badge s${best >= 9 ? 3 : best >= 5 ? 2 : 1}"><b>${best}</b><small>cao nhất</small></div>` : ""}</div>
          <div class="ver-grid mt">${Array.from({ length: e.versions }, (_, k) => {
            const done = h.filter((x) => x.v === k + 1);
            const last = done.length ? done[done.length - 1].score : null;
            return `<a class="btn sm ${last === null ? "" : "done-v"}" href="#/exam/${e.id}/${k + 1}" title="${last !== null ? `Lần gần nhất: ${last} điểm` : "Chưa làm"}">Đề ${k + 1}${last !== null ? `<small>${last}đ</small>` : ""}</a>`;
          }).join("")}</div>
          <div class="muted" style="font-size:.85rem;margin-top:.5rem;font-weight:700">Đã làm ${new Set(h.map((x) => x.v)).size}/${e.versions} đề</div>
          ${h.length ? `<div class="muted hist">Lần gần nhất: ${h.slice(-3).reverse().map((x) => `Đề ${x.v} – <b>${x.score}đ</b> (${new Date(x.at).toLocaleDateString("vi-VN")})`).join(" · ")}</div>` : ""}
        </div>`;
      }).join("")}
    </div>`;
  $$("[data-g]").forEach((b) => (b.onclick = () => { P().grade = +b.dataset.g; save(); render(); }));
}

// ---------- Làm bài ----------
function viewExam(id, vStr) {
  const conf = examConf(id); const v = Math.max(1, +vStr || 1);
  if (!conf) return (location.hash = "#/exams");
  const { e, g } = conf;
  if (P().grade !== g) { P().grade = g; save(); }
  const ex = buildExam(id, v);
  let n = 0; ex.sections.forEach((s) => s.parts.forEach((p) => p.items.forEach((it) => { it.idx = n++; })));
  const total = n;
  app.innerHTML = `<div class="act"><a class="back" href="#/exams">← Danh sách đề</a>
    <div class="card finish">
      <div class="big">📝</div><h1>${esc(e.name)} – Đề ${v}</h1>
      <p class="muted" style="font-weight:700">${G[g].name} · Unit ${e.from} – ${e.to} · ${total} câu · ${e.time} phút</p>
      <table class="mt" style="max-width:420px;margin:0 auto">${ex.sections.map((s) => `<tr><td><b>${s.vi}</b> (${s.skill})</td><td>${s.parts.reduce((a, p) => a + p.items.length, 0)} câu</td><td>${String(s.points).replace(".", ",")} điểm</td></tr>`).join("")}</table>
      <p class="muted mt">Phần nghe: mỗi câu được nghe tối đa ${MAX_PLAYS} lần. Hết giờ, bài sẽ tự nộp.<br>Hãy đeo tai nghe hoặc bật loa, ngồi ở nơi yên tĩnh nhé!</p>
      <button class="btn primary big mt" id="start">Bắt đầu làm bài ▶</button>
    </div></div>`;
  $("#start").onclick = () => runExam(e, g, v, ex, total);
}

function runExam(e, g, v, ex, total) {
  const ans = {}; const plays = {}; const orders = {};
  const deadline = Date.now() + e.time * 60000;
  let submitted = false;

  const optBtns = (it, opts, cls = "") => `<div class="ex-opts ${cls}">${opts.map((o, k) => `<button class="ex-opt" data-i="${it.idx}" data-v="${esc(o)}"><span class="ltr">${ABC[k]}</span>${esc(o)}</button>`).join("")}</div>`;
  const playBtn = (it) => `<button class="icon-btn" data-play="${it.idx}" title="Nghe">🔊</button><small class="plays" id="pl${it.idx}">${MAX_PLAYS} lượt nghe</small>`;
  function itemHtml(it, num) {
    const head = `<span class="qn">${num}.</span>`;
    switch (it.t) {
      case "pic": return `<div class="ex-q">${head}${playBtn(it)}</div>
        <div class="ex-tiles">${it.opts.map((o, k) => `<button class="ex-tile" data-i="${it.idx}" data-v="${esc(o.val)}"><span class="ltr">${ABC[k]}</span><span class="pic">${o.pic}</span></button>`).join("")}</div>`;
      case "word": return `<div class="ex-q">${head}${playBtn(it)}</div>${optBtns(it, it.opts, "inline")}`;
      case "qa": return `<div class="ex-q">${head}${playBtn(it)}<span class="muted">Nghe câu hỏi</span></div>${optBtns(it, it.opts)}`;
      case "choice": return `<div class="ex-q">${head}${it.pic ? `<span class="ex-pic">${it.pic}</span>` : `<span>${esc(it.q).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</span>`}</div>${optBtns(it, it.opts, it.pic ? "inline" : "")}`;
      case "tf": return `<div class="ex-q">${head}<span>${esc(it.q)}</span></div>${optBtns(it, it.opts, "inline")}`;
      case "letter": return `<div class="ex-q">${head}<span class="ex-pic">${it.pic}</span><span class="masked">${esc(it.masked)}</span></div>${optBtns(it, it.opts, "inline")}`;
      case "cloze": return `<div class="ex-q">${head}<span>Chỗ trống (${it.n})</span>
        <select data-sel="${it.idx}"><option value="">— chọn từ —</option>${it.opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
      case "order": return `<div class="ex-q">${head}<span class="muted">Chạm vào các từ theo đúng thứ tự</span></div>
        <div class="answer-area" id="oa${it.idx}"></div>
        <div class="bank" id="ob${it.idx}">${it.ord.map((k) => `<button class="chipw" data-o="${it.idx}" data-k="${k}">${esc(it.toks[k])}</button>`).join("")}</div>`;
      case "write": return `<div class="ex-q">${head}<span class="ex-pic">${it.pic}</span><span><b>${esc(it.vi)}</b><br><span class="muted">${esc(it.hint)}</span></span></div>
        <input type="text" data-w="${it.idx}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Viết từ tiếng Anh...">`;
      case "speak": return `<div class="ex-q">${head}${it.pic ? `<span class="ex-pic">${it.pic}</span>` : ""}${it.hideText ? `<span class="muted sm-note">(Đáp án cho người chấm: <b>${esc(it.text)}</b>)</span>` : `<span class="speak-text">${esc(it.text)}</span>`}</div>
        <div class="row">${Recognition ? `<button class="btn primary sm" data-mic="${it.idx}">🎤 Bấm và nói</button>` : ""}
          <span class="muted sm-note">${Recognition ? "hoặc người lớn chấm:" : "Người lớn nghe và chấm:"}</span>
          <button class="btn sm" data-sp="${it.idx}" data-ok="1">✓ Đạt</button><button class="btn sm" data-sp="${it.idx}" data-ok="0">✗ Chưa đạt</button></div>
        <div class="heard" id="hd${it.idx}"></div>`;
    }
    return "";
  }

  let num = 0;
  app.innerHTML = `
    <div class="exam-bar"><a class="x" href="#/exams" title="Thoát">✕</a><b>${esc(e.name)} – Đề ${v}</b>
      <span class="spacer"></span><span class="pill" id="answered">0/${total}</span><span class="pill timer" id="timer">⏱ --:--</span>
      <button class="btn green sm" id="submitTop">Nộp bài</button></div>
    <div class="exam">
      ${ex.sections.map((s) => `<section class="ex-sec"><h2>${s.vi} <span class="muted">(${s.skill}) · ${String(s.points).replace(".", ",")} điểm</span></h2>
        ${s.parts.map((p) => `<div class="card ex-part"><h3>${esc(p.title)}</h3><div class="muted vi-instr">${esc(p.vi)}</div>
          ${p.passage ? `<div class="passage">${esc(p.passage)}</div>` : ""}
          ${p.cloze ? `<div class="bankbox">${p.bank.map((b) => `<span>${esc(b)}</span>`).join("")}</div><div class="passage">${esc(p.cloze).replace(/\{(\d)\}/g, "<b>($1) ________</b>")}</div>` : ""}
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
    plays[i]++; speak(byIdx(i).say, g === 1 ? 0.75 : 0.85);
    const left = MAX_PLAYS - plays[i];
    $("#pl" + i).textContent = left ? `còn ${left} lượt` : "hết lượt nghe";
    if (!left) b.disabled = true;
  }));
  $$(".ex-opt, .ex-tile").forEach((b) => (b.onclick = () => {
    const i = b.dataset.i; ans[i] = b.dataset.v;
    $$(`[data-i="${i}"]`).forEach((x) => x.classList.toggle("sel", x === b)); updateCount();
  }));
  $$("[data-sel]").forEach((s) => (s.onchange = () => { ans[s.dataset.sel] = s.value; updateCount(); }));
  $$("[data-w]").forEach((inp) => (inp.oninput = () => { ans[inp.dataset.w] = inp.value.trim(); updateCount(); }));
  // sắp xếp câu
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
  // phần nói
  const setSpeak = (i, ok, note) => {
    ans[i] = ok;
    $$(`[data-sp="${i}"]`).forEach((x) => x.classList.toggle("sel", (x.dataset.ok === "1") === ok));
    if (note !== undefined) $("#hd" + i).innerHTML = note;
    updateCount();
  };
  $$("[data-sp]").forEach((b) => (b.onclick = () => setSpeak(b.dataset.sp, b.dataset.ok === "1")));
  $$("[data-mic]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.mic; const it = byIdx(i);
    const rec = new Recognition(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
    b.disabled = true; b.textContent = "🎙️ Đang nghe...";
    rec.onresult = (ev) => {
      const alts = [...ev.results[0]].map((a) => a.transcript);
      const target = norm(it.text).split(" ");
      const best = Math.max(...alts.map((a) => { const h = new Set(norm(a).split(" ")); return target.filter((t) => h.has(t)).length / target.length; }));
      setSpeak(i, best >= 0.7, `<span class="${best >= 0.7 ? "ok-t" : "bad-t"}">${best >= 0.7 ? "✓ Máy chấm: Đạt" : "✗ Máy chấm: Chưa đạt"}</span> · Máy nghe được: "${esc(alts[0])}"`);
    };
    rec.onerror = (ev) => { $("#hd" + i).innerHTML = `<span class="bad-t">Không nghe được (${esc(ev.error)}). Người lớn có thể chấm bằng nút Đạt / Chưa đạt.</span>`; };
    rec.onend = () => { b.disabled = false; b.textContent = "🎤 Bấm và nói"; };
    rec.start();
  }));

  const tick = () => {
    const left = Math.max(0, deadline - Date.now());
    const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    const t = $("#timer"); if (!t) return stopExamTimer();
    t.textContent = `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    t.classList.toggle("warn", left < 5 * 60000);
    if (left <= 0) { alert("Hết giờ! Bài làm sẽ được nộp."); submit(true); }
  };
  stopExamTimer(); examTimer = setInterval(tick, 1000); tick();

  function submit(force) {
    if (submitted) return;
    const answered = items.filter((it) => ans[it.idx] !== undefined && ans[it.idx] !== "").length;
    if (!force && answered < total && !confirm(`Bạn mới làm ${answered}/${total} câu. Vẫn nộp bài?`)) return;
    submitted = true; stopExamTimer(); speechSynthesis.cancel();
    const res = gradeExam(ex, ans);
    const used = Math.round((Date.now() - (deadline - e.time * 60000)) / 60000);
    P().exams = P().exams || {};
    const h = (P().exams[e.id] = P().exams[e.id] || []);
    h.push({ v, score: res.score, raw: Math.round(res.raw * 100) / 100, secs: res.secs.map((s) => ({ skill: s.skill, ok: s.ok, total: s.total })), at: Date.now(), min: used });
    if (h.length > 30) h.splice(0, h.length - 30);
    items.forEach((it) => { if (!isCorrect(it, ans[it.idx]) && it.t !== "speak") { const w = gradeWords(g).find((x) => x.en === it.ans); if (w) scheduleNow(w); } });
    P().stats.t += total; P().stats.c += res.secs.reduce((a, s) => a + s.ok, 0);
    logActivity(); save();
    showResult(e, g, v, ex, ans, res, used);
  }
  $("#submitTop").onclick = () => submit(false);
  $("#submitBottom").onclick = () => submit(false);
}

function showResult(e, g, v, ex, ans, res, used) {
  const items = ex.sections.flatMap((s) => s.parts.flatMap((p) => p.items));
  if (res.score >= 9) { confetti(); fanfare(); } else if (res.score >= 5) fanfare();
  let num = 0;
  const showAns = (it) => {
    const val = ans[it.idx];
    const ok = isCorrect(it, val);
    const given = it.t === "speak" ? (val === true ? "Đạt" : val === false ? "Chưa đạt" : "—") : val ? String(val) : "— (bỏ trống)";
    const right = it.t === "speak" ? "Đạt" : it.t === "letter" ? `${it.ans}  (${it.full})` : it.ans;
    let q = "";
    if (it.t === "pic") q = `🔊 "${esc(it.say)}" ${it.opts.find((o) => o.val === it.ans).pic}`;
    else if (it.t === "word") q = `🔊 "${esc(it.say)}"`;
    else if (it.t === "qa") q = `🔊 ${esc(it.q)}`;
    else if (it.t === "choice") q = it.pic ? it.pic : esc(it.q);
    else if (it.t === "tf") q = esc(it.q);
    else if (it.t === "letter") q = `${it.pic} ${esc(it.masked)}`;
    else if (it.t === "cloze") q = `Chỗ trống (${it.n})`;
    else if (it.t === "order") q = "Sắp xếp câu";
    else if (it.t === "write") q = `${it.pic} ${esc(it.vi)}`;
    else if (it.t === "speak") q = `${it.pic || ""} ${esc(it.text)}`;
    return `<tr class="${ok ? "r-ok" : "r-bad"}"><td>${++num}</td><td>${ok ? "✅" : "❌"}</td><td>${q}</td>
      <td>${ok ? esc(given) : `<s>${esc(given)}</s><br><b>${esc(right)}</b>`}${it.explain && !ok ? `<div class="muted">${esc(it.explain)}</div>` : ""}</td></tr>`;
  };
  app.innerHTML = `<div class="act">
    <div class="card finish">
      <div class="eyebrow">${esc(e.name)} – Đề ${v}</div>
      <div class="score-big s${res.score >= 9 ? 3 : res.score >= 5 ? 2 : 1}">${res.score}<small>/10</small></div>
      <h2>${ratingOf(res.score)}</h2>
      <p class="muted" style="font-weight:700">Điểm chi tiết: ${String(Math.round(res.raw * 100) / 100).replace(".", ",")} · Làm trong ${used} phút</p>
      <table class="mt" style="max-width:440px;margin:0 auto">${res.secs.map((s) => `<tr><td><b>${s.vi}</b></td><td>${s.ok}/${s.total} câu</td><td>${String(Math.round(s.pts * 100) / 100).replace(".", ",")} / ${String(s.max).replace(".", ",")} điểm</td></tr>`).join("")}</table>
      <p class="muted mt" style="font-size:.85rem">Mức đánh giá chỉ để tham khảo. Theo Thông tư 27, điểm bài kiểm tra là số nguyên và không cho điểm 0.</p>
      <div class="row center mt"><a class="btn primary big" href="#/exams">Danh sách đề</a><button class="btn big" id="again">↻ Làm lại đề này</button>
        ${v < e.versions ? `<a class="btn big" href="#/exam/${e.id}/${v + 1}">Đề ${v + 1} ➜</a>` : ""}</div>
    </div>
    <div class="card mt"><h2>📋 Xem lại bài làm</h2>
      ${ex.sections.map((s) => `<h3 class="mt">${s.vi} (${s.skill})</h3><table class="review">${s.parts.map((p) => p.items.map(showAns).join("")).join("")}</table>`).join("")}
      <p class="muted">Các từ làm sai đã được thêm vào mục Ôn tập.</p>
    </div></div>`;
  $("#again").onclick = () => viewExam(e.id, String(v));
  window.scrollTo(0, 0);
}
