"use strict";
/* English Kids – học tiếng Anh Lớp 1 & Lớp 5, chạy hoàn toàn trên trình duyệt.
   Tiến độ lưu trong localStorage (không cần backend). */

// ================= Lưu trữ =================
const KEY = "english-kids:v2";
const DAY = 86400000;
const AVATARS = ["🐱", "🐶", "🐼", "🦊", "🐰", "🐯", "🐸", "🦄", "🐨", "🐵", "🐧", "🦁"];
let store = loadStore();

function loadStore() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.profiles) return s;
  } catch (e) { /* dữ liệu hỏng → tạo mới */ }
  return { current: null, profiles: {} };
}
function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
function newProfile(avatar, grade) {
  return { avatar, grade, cards: {}, days: {}, units: {}, exams: {}, stats: { c: 0, t: 0 }, created: Date.now() };
}
const P = () => (store.current && Object.prototype.hasOwnProperty.call(store.profiles, store.current) ? store.profiles[store.current] : null);

// ================= Tiện ích =================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const starsHtml = (n, max = 3) => `<span class="stars">${Array.from({ length: max }, (_, i) => `<span class="${i < n ? "on" : ""}">★</span>`).join("")}</span>`;

function logActivity() { const k = dayKey(); P().days[k] = (P().days[k] || 0) + 1; }
function streak() {
  const days = P().days; let n = 0; const d = new Date();
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ================= Âm thanh =================
let enVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  const us = vs.filter((v) => /^en[-_]US/i.test(v.lang));
  enVoice = us.find((v) => /natural|neural|online/i.test(v.name) && /aria|jenny|ana\b|michelle|emma|ava/i.test(v.name)) // giọng "Natural" của Edge
    || us.find((v) => /natural|neural|online/i.test(v.name))
    || us.find((v) => /Google|Samantha|Aria|Jenny|Ana/i.test(v.name)) || us[0] || vs.find((v) => v.lang.startsWith("en")) || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate || (P()?.grade === 1 ? 0.8 : 0.9);
  if (enVoice) u.voice = enVoice;
  speechSynthesis.speak(u);
}
let actx = null;
function tone(freqs, dur = 0.12, type = "sine") {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = actx.currentTime;
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      const t = t0 + i * dur;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    });
  } catch (e) { /* không có âm thanh cũng không sao */ }
}
const ding = () => tone([660, 990], 0.11);
const buzz = () => tone([220, 170], 0.14, "triangle");
const fanfare = () => tone([523, 659, 784, 1047], 0.13);
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function confetti() {
  const box = document.createElement("div"); box.className = "confetti";
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.textContent = ["🎉", "⭐", "🎈", "✨", "🌟"][i % 5];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDelay = Math.random() * 0.7 + "s";
    s.style.fontSize = 18 + Math.random() * 22 + "px";
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3500);
}

// ================= Dữ liệu bài học =================
const G = window.GRADES;
const unitsOf = (g) => G[g].units;
function findUnit(id) {
  for (const g of Object.keys(G)) {
    const idx = G[g].units.findIndex((u) => u.id === id);
    if (idx >= 0) return { u: G[g].units[idx], g: +g, idx };
  }
  return null;
}
const wid = (u, w) => u.id + "::" + w.en.toLowerCase();
const unitWords = (u) => u.words.map((w) => ({ ...w, id: wid(u, w), unitId: u.id }));
const gradeWords = (g) => unitsOf(g).flatMap(unitWords);
const us = (id) => P().units[id] || { stars: 0, best: 0, steps: {} };
function uState(id) { if (!P().units[id]) P().units[id] = { stars: 0, best: 0, steps: {} }; return P().units[id]; }
function markStep(id, step) { uState(id).steps[step] = 1; save(); }
function totalStars(g) { return unitsOf(g).reduce((a, u) => a + us(u.id).stars, 0); }

const STEPS = {
  1: [
    { k: "learn", icon: "👀", name: "Xem & nghe", desc: "Nhìn hình, nghe và nhắc lại từ mới" },
    { k: "listen", icon: "👂", name: "Nghe chọn hình", desc: "Nghe từ rồi chạm vào hình đúng" },
    { k: "speak", icon: "🗣️", name: "Nói theo", desc: "Đọc to từng từ" },
    { k: "sent", icon: "💬", name: "Mẫu câu", desc: "Nghe và nhắc lại câu ngắn" },
    { k: "test", icon: "🏆", name: "Thử thách", desc: "Trả lời đúng để nhận sao ⭐" }
  ],
  5: [
    { k: "learn", icon: "📖", name: "Học từ mới", desc: "Lật thẻ, nghe phát âm, ghi nhớ nghĩa" },
    { k: "sent", icon: "💬", name: "Mẫu câu", desc: "Nghe và hiểu các câu hỏi – đáp" },
    { k: "order", icon: "🧩", name: "Sắp xếp câu", desc: "Ghép từ thành câu đúng" },
    { k: "speak", icon: "🗣️", name: "Luyện nói", desc: "Đọc to từ vựng, máy chấm phát âm" },
    { k: "test", icon: "🏆", name: "Kiểm tra", desc: "Từ vựng + ngữ pháp, nhận sao ⭐" }
  ]
};
STEPS[4] = STEPS[5];
STEPS[8] = STEPS[5];
STEPS[9] = STEPS[5];
STEPS[6] = STEPS[5];
function nextStepOf(g, k) { const s = STEPS[g]; const i = s.findIndex((x) => x.k === k); return s[i + 1] || null; }

// ================= Lặp lại ngắt quãng =================
// r: 0 = chưa nhớ, 1 = khó, 2 = nhớ, 3 = dễ
function calcInterval(c, r) {
  if (r === 0) return 0;
  if (c.reps === 0) return [0, 1, 1, 3][r];
  if (c.reps === 1) return [0, 2, 3, 6][r];
  return Math.max(c.interval + 1, Math.round(c.interval * [0, 1.2, c.ease, c.ease * 1.3][r]));
}
function rateCard(id, r) {
  const c = P().cards[id] || { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: 0 };
  if (r === 0) {
    c.reps = 0; c.interval = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 60000;
  } else {
    c.interval = calcInterval(c, r);
    if (r === 1) c.ease = Math.max(1.3, c.ease - 0.15);
    if (r === 3) c.ease += 0.15;
    c.reps++; c.due = Date.now() + c.interval * DAY;
  }
  P().cards[id] = c; logActivity(); save();
}
function intervalLabel(id, r) {
  if (r === 0) return "gặp lại ngay";
  const iv = calcInterval(P().cards[id] || { ease: 2.5, interval: 0, reps: 0 }, r);
  return "ôn sau " + (iv >= 30 ? Math.round(iv / 30) + " tháng" : iv + " ngày");
}
const isLearned = (id) => (P().cards[id]?.reps || 0) > 0;
function dueWords(g) { const now = Date.now(); return gradeWords(g).filter((w) => P().cards[w.id] && P().cards[w.id].due <= now); }
function scheduleNow(w) {
  const c = P().cards[w.id];
  if (c) c.due = Date.now(); else P().cards[w.id] = { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: Date.now() };
}

// ================= Router =================
let keyHandler = null;
const setKeys = (fn) => { keyHandler = fn; };
document.addEventListener("keydown", (e) => {
  if (!keyHandler || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
  if (e.target.tagName === "BUTTON" && (e.key === "Enter" || e.code === "Space")) return;
  keyHandler(e);
});

function render() {
  setKeys(null);
  if (typeof stopExamTimer === "function") stopExamTimer();
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const page = parts[0] || "";
  if (!P() && !["who", "new"].includes(page)) { location.hash = Object.keys(store.profiles).length ? "#/who" : "#/new"; return; }
  renderTopbar(page);
  const views = { "": viewHome, unit: viewUnit, do: viewActivity, review: viewReview, progress: viewProgress, who: viewWho, new: viewNew, exams: viewExams, exam: viewExam, practice: viewPractice, "practice-run": viewPracticeRun, mytests: viewMyTests, "mytest-edit": viewMyTestEdit, mytest: viewMyTest };
  (views[page] || viewHome)(parts[1], parts[2]);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

function renderTopbar(page) {
  $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === (["unit", "do"].includes(page) ? "" : ["exam", "practice", "practice-run", "mytests", "mytest-edit", "mytest"].includes(page) ? "exams" : page)));
  $(".nav").style.display = P() ? "" : "none";
  const p = P();
  $("#me").innerHTML = p ? `
    <span class="pill" title="Số ngày học liên tiếp">🔥 ${streak()}</span>
    <span class="pill" title="Tổng số sao">⭐ ${totalStars(p.grade)}</span>
    <button class="avatar-btn" id="meBtn" title="Đổi người học"><span class="av">${p.avatar}</span><span class="nm">${esc(store.current)}</span></button>` : "";
  if (p) $("#meBtn").onclick = () => (location.hash = "#/who");
  // Trang làm bài / làm đề: ẩn sidebar và dải chọn lớp để tập trung
  document.body.classList.toggle("focus", !p || ["do", "exam", "practice-run", "mytest", "who", "new"].includes(page));
  renderBand(); renderSide(page, location.hash.split("/")[2]);
  $("#noteBtn").hidden = !p;
  if (!p) toggleNotes(false); else if (!$("#notePanel").hidden && $("#noteText").value !== (p.notes || "")) $("#noteText").value = p.notes || "";
}

// ================= Sổ ghi chú: mở được ở mọi màn, lưu riêng cho từng người học =================
function toggleNotes(open = $("#notePanel").hidden) {
  $("#notePanel").hidden = !open; $("#noteBtn").setAttribute("aria-expanded", open);
  if (open) { $("#noteText").value = P().notes || ""; $("#noteSaved").textContent = ""; $("#noteText").focus(); }
}
$("#noteBtn").onclick = () => toggleNotes();
$("#noteClose").onclick = () => toggleNotes(false);
$("#noteDl").onclick = () => {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([P().notes || ""], { type: "text/plain;charset=utf-8" }));
  a.download = `ghi-chu-${store.current}-${dayKey()}.txt`; a.click(); URL.revokeObjectURL(a.href);
};
$("#noteText").oninput = (e) => { P().notes = e.target.value; save(); $("#noteSaved").textContent = "Đã lưu ✓"; };
$("#noteText").onkeydown = (e) => { if (e.key === "Escape") { toggleNotes(false); $("#noteBtn").focus(); } };

function renderBand() {
  const p = P(); const band = $("#band");
  if (!p) { band.innerHTML = ""; return; }
  band.innerHTML = `<div class="band-in"><span class="band-label">Chọn lớp</span>
    ${Object.keys(G).map((n) => `<button class="gtab ${+n === p.grade ? "on" : ""}" data-band-g="${n}">${G[n].name}</button>`).join("")}
    <span class="band-book">📘 ${esc(G[p.grade].book)}</span></div>`;
  $$("[data-band-g]").forEach((b) => (b.onclick = () => {
    p.grade = +b.dataset.bandG; save();
    if (/^#\/(unit|do)\//.test(location.hash)) location.hash = "#/"; else render();
  }));
}

function renderSide(page, arg) {
  const p = P(); const side = $("#side");
  if (!p) { side.innerHTML = ""; return; }
  const g = p.grade;
  const item = (href, icon, label, on, cls = "") => `<a class="side-item ${cls} ${on ? "on" : ""}" href="${href}">${icon ? `<span class="si">${icon}</span>` : ""}<span>${label}</span></a>`;
  const inExams = ["exams", "practice", "mytests", "mytest-edit"].includes(page);
  side.innerHTML = `<div class="seg"><a href="#/" class="${inExams ? "" : "on"}">Bài học</a><a href="#/exams" class="${inExams ? "on" : ""}">Kiểm tra</a></div>
    ${item("#/", "📘", `Tiếng Anh ${g} – Global Success`, page === "")}
    ${unitsOf(g).map((u, i) => item(`#/unit/${u.id}`, "", `Unit ${i + 1}. ${esc(u.title)}`, page === "unit" && arg === u.id, "sub" + (us(u.id).stars ? " done" : ""))).join("")}
    <div class="side-sep"></div>
    ${item("#/review", "🔁", "Ôn tập", page === "review")}
    ${item("#/exams", "📝", "Kiểm tra định kì", page === "exams")}
    ${item("#/practice", "🎯", "Luyện từng dạng bài", page === "practice")}
    ${item("#/mytests", "📂", "Đề của tôi", ["mytests", "mytest-edit"].includes(page))}
    ${item("#/progress", "📊", "Tiến độ", page === "progress")}`;
}

// ================= Trang chủ =================
function viewHome() {
  const g = P().grade, units = unitsOf(g);
  const nextIdx = Math.max(0, units.findIndex((u) => us(u.id).stars === 0));
  const next = units[nextIdx];
  const due = dueWords(g).length;
  const allDone = units.every((u) => us(u.id).stars > 0);
  app.innerHTML = `
    <div class="grade-switch">${Object.keys(G).map((n) => `<button data-g="${n}" class="${+n === g ? "on" : ""}">${G[n].icon} ${G[n].name}</button>`).join("")}</div>
    <section class="card hero">
      <div>
        <div class="eyebrow">${allDone ? "Bạn đã hoàn thành mọi bài! Học lại nhé" : `Học tiếp nào, ${esc(store.current)}!`}</div>
        <h1>Unit ${nextIdx + 1}: ${esc(next.title)}</h1>
        <p>${esc(next.vi)}${next.letter ? ` · Chữ ${esc(next.letter)}` : ""} · ${next.words.length} từ mới</p>
        <a class="btn big" href="#/unit/${next.id}">▶ Bắt đầu học</a>
      </div>
      <div class="hero-icon">${next.icon}</div>
    </section>
    ${due ? `<div class="card banner"><div class="row"><span class="big-emoji">🔁</span><div><b>${due} từ cần ôn lại hôm nay</b><div class="muted">Ôn đúng lúc giúp nhớ lâu hơn!</div></div></div><a class="btn green" href="#/review">Ôn ngay</a></div>` : ""}
    <div class="row between mt"><div><h2 class="sec-title">Bài học SGK – ${G[g].name}</h2><div class="muted" style="font-weight:700">📘 Theo sách ${esc(G[g].book)}</div></div><span class="muted">⭐ ${totalStars(g)}/${units.length * 3}</span></div>
    <div id="audioPackBar" class="row" style="gap:.5rem;flex-wrap:wrap;margin:.4rem 0 .6rem"></div>
    <div class="units">
      ${units.map((u, i) => {
        const s = us(u.id); const steps = STEPS[g];
        return `<a class="unit c${i % 6} ${s.stars ? "done" : ""}" href="#/unit/${u.id}">
          <span class="unit-no">Unit ${i + 1}${u.letter ? ` · <span style="text-transform:none">${esc(u.letter)}</span>` : ""}</span>
          <span class="unit-icon">${u.icon}</span>
          <b>${esc(u.title)}</b><small>${esc(u.vi)}</small>
          <span class="foot">${starsHtml(s.stars)}<span class="dots">${steps.map((st) => `<i class="${s.steps[st.k] ? "on" : ""}"></i>`).join("")}</span></span>
          <span class="status ${s.stars ? "st-done" : Object.keys(s.steps).length ? "st-doing" : ""}">${s.stars ? "Đã hoàn thành" : Object.keys(s.steps).length ? "Đang học" : "Chưa học"}</span>
        </a>`;
      }).join("")}
    </div>`;
  $$("[data-g]").forEach((b) => (b.onclick = () => { P().grade = +b.dataset.g; save(); render(); }));
  if (typeof renderAudioPackBar === "function") renderAudioPackBar($("#audioPackBar"), g);
}

// ================= Trang bài học =================
function videoCard(id) {
  const v = (window.UNIT_VIDEOS || {})[id]; if (!v) return "";
  return `<div class="card video-card mt"><div class="row between"><h2>🎬 Nghe giọng thật</h2><a class="muted" href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener">Mở trên YouTube ↗</a></div>
    <div class="video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?rel=0" title="Video ${esc(v[1])}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    <small class="muted">Video của kênh ${esc(v[1])} trên YouTube</small></div>`;
}
function viewUnit(id) {
  const f = findUnit(id); if (!f) return (location.hash = "#/");
  const { u, g, idx } = f; const s = us(u.id);
  const steps = STEPS[g];
  const nextK = (steps.find((st) => !s.steps[st.k]) || {}).k;
  app.innerHTML = `
    <a class="back" href="#/">← Tất cả các Unit</a>
    <div class="unit-hero c${idx % 6}">
      <div class="unit-icon">${u.icon}</div>
      <div><div class="eyebrow">${G[g].name} · Unit ${idx + 1}${u.letter ? ` · <span style="text-transform:none">Chữ ${esc(u.letter)}</span>` : ""}</div><h1>${esc(u.title)}</h1><div class="muted" style="font-weight:700">${esc(u.vi)}</div>${starsHtml(s.stars)}</div>
    </div>
    <div class="steps">
      ${steps.map((st, k) => `<a class="step ${s.steps[st.k] ? "done" : ""} ${st.k === nextK ? "next" : ""}" href="#/do/${u.id}/${st.k}">
        <span class="step-num">${s.steps[st.k] ? "✓" : k + 1}</span><span class="step-icon">${st.icon}</span>
        <span><b>${st.name}</b><small>${st.desc}${st.k === "test" && s.best ? ` · Cao nhất: ${s.best}%` : ""}</small></span><span class="go">›</span></a>`).join("")}
    </div>
    ${videoCard(u.id)}
    <div id="unitAudio" class="mt"></div>
    <div class="row between mt"><h2>Từ vựng</h2><span class="muted">Chạm để nghe</span></div>
    <div class="word-grid">${u.words.map((w) => `<button class="word-tile" data-say="${esc(w.en)}"><span class="pic">${w.pic}</span><b>${esc(w.en)}</b><small>${esc(w.vi)}</small></button>`).join("")}</div>`;
  $$("[data-say]").forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  if (typeof renderUnitAudio === "function") renderUnitAudio(u, $("#unitAudio"));
}

// ================= Khung hoạt động =================
function frame(u, label, pct, body) {
  app.innerHTML = `<div class="act-head"><a class="x" href="#/unit/${u.id}" title="Thoát">✕</a>
    <div class="bar"><i style="width:${Math.round(pct)}%"></i></div><span class="muted" style="font-weight:800">${label}</span></div>
    <div class="act">${body}</div>`;
}
function finishScreen(u, g, stepK, { emoji = "🎉", title = "Giỏi lắm!", msg = "", stars = null, retry } = {}) {
  const nx = nextStepOf(g, stepK);
  app.innerHTML = `<div class="act"><div class="card finish">
    <div class="big pop">${emoji}</div><h1>${title}</h1>
    ${stars !== null ? starsHtml(stars) : ""}
    <p class="muted" style="font-weight:700">${msg}</p>
    <div class="row center mt">
      ${nx ? `<a class="btn primary big" href="#/do/${u.id}/${nx.k}">Tiếp: ${nx.icon} ${nx.name}</a>` : `<a class="btn primary big" href="#/">Về trang chủ</a>`}
      ${retry ? `<button class="btn big" id="retry">↻ Làm lại</button>` : ""}
      <a class="btn big" href="#/unit/${u.id}">Về Unit</a>
    </div></div></div>`;
  if (retry) $("#retry").onclick = retry;
  setKeys(null);
}

function viewActivity(id, k) {
  const f = findUnit(id); if (!f) return (location.hash = "#/");
  const { u, g } = f;
  const fn = { learn: actLearn, listen: actListen, speak: actSpeak, sent: actSentences, order: actOrder, test: actTest }[k];
  if (!fn || !STEPS[g].some((s) => s.k === k)) return (location.hash = "#/unit/" + id);
  fn(u, g);
}

// ---------- Học từ (thẻ) ----------
function actLearn(u, g) {
  runCards(shuffle(unitWords(u)), g, {
    label: "Học từ",
    frameUnit: u,
    onDone: (n) => { markStep(u.id, "learn"); fanfare(); finishScreen(u, g, "learn", { emoji: "🌟", title: "Học xong từ mới!", msg: `Bạn đã xem ${n} thẻ. Những từ "chưa nhớ" sẽ được nhắc lại trong mục Ôn tập.`, retry: () => actLearn(u, g) }); }
  });
}
function runCards(queue, g, { label, frameUnit, onDone, backHref }) {
  queue = [...queue];
  const total = queue.length; let seen = 0;
  const fr = (pct, body) => {
    if (frameUnit) return frame(frameUnit, label, pct, body);
    app.innerHTML = `<div class="act-head"><a class="x" href="${backHref || "#/"}">✕</a><div class="bar"><i style="width:${pct}%"></i></div><span class="muted" style="font-weight:800">${label}</span></div><div class="act">${body}</div>`;
  };
  function draw() {
    if (!queue.length) return onDone(seen);
    const w = queue[0];
    const pct = (seen / (seen + queue.length)) * 100;
    if (g === 1) {
      fr(pct, `<div class="card pic-card">
          <div class="pic-xl pop">${w.pic}</div>
          <div class="w">${esc(w.en)}</div><div class="vi">${esc(w.vi)}</div>
          <div class="row center mt"><button class="icon-btn xl" id="say" title="Nghe">🔊</button></div>
          <div class="hint">Nghe rồi đọc to theo nhé!</div>
        </div>
        <div class="rate">
          <button class="btn big red" data-r="0">🔁 Chưa nhớ</button>
          <button class="btn big green" data-r="2">👍 Nhớ rồi</button>
        </div>`);
      $("#say").onclick = () => speak(w.en);
    } else {
      fr(pct, `<div class="flash" id="flash"><div class="flash-inner">
          <div class="face front"><div class="pic">${w.pic}</div><div class="w">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || "")}</div>
            <div class="row center" style="margin-top:.6rem"><button class="icon-btn" data-say>🔊</button></div>
            <div class="hint">Chạm vào thẻ để xem nghĩa</div></div>
          <div class="face back"><div class="pic">${w.pic}</div><div class="vi">${esc(w.vi)}</div><div class="w" style="font-size:1.3rem">${esc(w.en)} <span class="ipa">${esc(w.ipa || "")}</span></div>
            ${w.ex ? `<div class="ex">"${esc(w.ex)}" <button class="icon-btn" style="width:34px;height:34px;font-size:1rem" data-ex>🔊</button></div>` : ""}</div>
        </div></div>
        <div class="rate" id="rate" style="visibility:hidden">
          <button class="btn red" data-r="0">😟 Chưa nhớ<small>${intervalLabel(w.id, 0)}</small></button>
          <button class="btn" data-r="2">🙂 Nhớ rồi<small>${intervalLabel(w.id, 2)}</small></button>
          <button class="btn green" data-r="3">😎 Quá dễ<small>${intervalLabel(w.id, 3)}</small></button>
        </div>`);
      const flash = $("#flash");
      const flip = () => { flash.classList.toggle("flipped"); $("#rate").style.visibility = "visible"; };
      flash.onclick = (e) => { if (!e.target.closest("button")) flip(); };
      $("[data-say]").onclick = () => speak(w.en);
      if ($("[data-ex]")) $("[data-ex]").onclick = () => speak(w.ex);
      setKeys((e) => {
        if (e.code === "Space") { e.preventDefault(); flip(); }
        else if ($("#rate").style.visibility === "visible" && ["1", "2", "3"].includes(e.key)) rate([0, 2, 3][+e.key - 1]);
      });
    }
    $$("[data-r]").forEach((b) => (b.onclick = () => rate(+b.dataset.r)));
    setTimeout(() => speak(w.en), 300);
  }
  function rate(r) {
    const w = queue.shift(); rateCard(w.id, r); seen++;
    if (r === 0) { queue.splice(Math.min(queue.length, 3), 0, w); buzz(); } else ding();
    draw();
  }
  draw();
}

// ---------- Nghe chọn hình (lớp 1) ----------
function picRounds(words, n) {
  const out = []; while (out.length < n) out.push(...shuffle(words));
  return out.slice(0, n);
}
function runPicQuiz(u, g, { label, rounds, practice, onEnd }) {
  const words = unitWords(u);
  const qs = picRounds(words, rounds);
  let i = 0, score = 0; const wrong = [];
  function draw() {
    if (i >= qs.length) return onEnd(score, qs.length, wrong);
    const w = qs[i];
    const opts = shuffle([w, ...shuffle(words.filter((x) => x.en !== w.en)).slice(0, 3)]);
    let firstTry = true, locked = false;
    frame(u, label, (i / qs.length) * 100, `
      <div class="prompt">Nghe và chạm vào hình đúng</div>
      <div class="row center"><button class="icon-btn xl" id="play">🔊</button></div>
      <div class="row center" style="margin-top:.6rem"><button class="btn sm" id="slow">🐢 Nghe chậm</button></div>
      <div class="tiles">${opts.map((o) => `<button class="tile" data-en="${esc(o.en)}"><span class="pic">${o.pic}</span><span class="lbl"></span></button>`).join("")}</div>`);
    $("#play").onclick = () => speak(w.en);
    $("#slow").onclick = () => speak(w.en, 0.5);
    setTimeout(() => speak(w.en), 300);
    $$(".tile").forEach((t) => (t.onclick = () => {
      if (locked) return;
      const ok = t.dataset.en === w.en;
      if (ok) {
        locked = true; t.classList.add("correct"); $(".lbl", t).textContent = w.en; ding();
        if (firstTry) score++; else wrong.push(w);
        P().stats.t++; if (firstTry) P().stats.c++; logActivity(); save();
        setTimeout(() => { i++; draw(); }, 900);
      } else {
        buzz(); t.classList.add("wrong", "shake"); $(".lbl", t).textContent = unitWords(u).find((x) => x.en === t.dataset.en).en;
        if (practice) { firstTry = false; setTimeout(() => t.classList.remove("shake"), 400); speak(w.en); }
        else {
          locked = true; firstTry = false; wrong.push(w); P().stats.t++; logActivity(); save();
          const c = $$(".tile").find((x) => x.dataset.en === w.en); c.classList.add("correct"); $(".lbl", c).textContent = w.en;
          setTimeout(() => { i++; draw(); }, 1500);
        }
      }
    }));
    setKeys((e) => { const n = +e.key; if (n >= 1 && n <= 4) $$(".tile")[n - 1]?.click(); });
  }
  draw();
}
function actListen(u, g) {
  runPicQuiz(u, g, {
    label: "Nghe chọn hình", rounds: Math.min(10, Math.max(8, u.words.length)), practice: true,
    onEnd: (score, total) => { markStep(u.id, "listen"); fanfare(); finishScreen(u, g, "listen", { emoji: score === total ? "🏅" : "👏", title: score === total ? "Tuyệt vời!" : "Làm tốt lắm!", msg: `Đúng ngay lần đầu ${score}/${total} câu.`, retry: () => actListen(u, g) }); }
  });
}

// ---------- Nói theo ----------
function actSpeak(u, g) {
  const words = shuffle(unitWords(u));
  let i = 0, good = 0;
  function draw() {
    if (i >= words.length) {
      markStep(u.id, "speak"); fanfare();
      return finishScreen(u, g, "speak", { emoji: "🎤", title: "Nói rất hay!", msg: Recognition ? `Máy nghe đúng ${good}/${words.length} từ.` : "Bạn đã luyện đọc hết các từ.", retry: () => actSpeak(u, g) });
    }
    const w = words[i];
    frame(u, "Nói theo", (i / words.length) * 100, `
      <div class="card pic-card">
        <div class="pic-xl pop" style="font-size:${g === 1 ? 7 : 4.5}rem">${w.pic}</div>
        <div class="w">${esc(w.en)}</div><div class="vi">${esc(w.ipa ? w.ipa + " · " : "")}${esc(w.vi)}</div>
        <div class="row center mt">
          <button class="btn" id="listen">🔊 Nghe</button><button class="btn" id="slow">🐢 Chậm</button>
          ${Recognition ? `<button class="btn primary" id="mic">🎤 Bấm và nói</button>` : ""}
        </div>
        <div id="res" class="mt">${Recognition ? `<div class="muted">Nghe mẫu, rồi bấm 🎤 và đọc to từ trên.</div>` : `<div class="muted">Trình duyệt này chưa hỗ trợ chấm phát âm (hãy dùng Chrome/Edge). Bạn hãy nghe và đọc to theo nhé!</div>`}</div>
      </div>
      <div class="row center mt"><button class="btn big primary" id="next">${i === words.length - 1 ? "Hoàn thành ✓" : "Từ tiếp theo ➜"}</button></div>`);
    $("#listen").onclick = () => speak(w.en);
    $("#slow").onclick = () => speak(w.en, 0.5);
    $("#next").onclick = () => { i++; draw(); };
    setTimeout(() => speak(w.en), 300);
    let passed = false;
    if (Recognition) $("#mic").onclick = () => {
      const rec = new Recognition(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
      const mic = $("#mic"), res = $("#res");
      mic.disabled = true; mic.textContent = "🎙️ Đang nghe...";
      rec.onresult = (e) => {
        const alts = [...e.results[0]].map((a) => a.transcript);
        const target = norm(w.en);
        const ok = alts.some((a) => { const n = norm(a); return n === target || (" " + n + " ").includes(" " + target + " "); });
        if (ok && !passed) { passed = true; good++; }
        ok ? ding() : buzz(); logActivity(); save();
        res.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}" style="position:static"><div><b class="t">${ok ? "🎉 Chuẩn rồi!" : "🤔 Gần đúng rồi, thử lại nhé!"}</b>Máy nghe được: "${esc(alts[0])}"</div></div>`;
      };
      rec.onerror = (e) => { res.innerHTML = `<div class="feedback bad" style="position:static">${e.error === "not-allowed" ? "Hãy cho phép dùng micro rồi thử lại." : "Không nghe rõ, thử lại nhé! (" + esc(e.error) + ")"}</div>`; };
      rec.onend = () => { mic.disabled = false; mic.textContent = "🎤 Bấm và nói"; };
      rec.start();
    };
  }
  draw();
}

// ---------- Mẫu câu ----------
function actSentences(u, g) {
  const heard = new Set();
  frame(u, "Mẫu câu", 0, `
    <div class="prompt">Bấm 🔊 để nghe từng câu và đọc theo. ${g >= 5 ? "Chạm vào dòng mờ để xem nghĩa." : ""}</div>
    <div class="card" style="padding:.3rem">${u.sentences.map((s, k) => `<div class="sent">
      <button class="icon-btn" data-k="${k}">🔊</button>
      <div><div class="en">${esc(s.en)}</div><div class="vi ${g >= 5 ? "hide" : ""}">${esc(s.vi)}</div></div>
      <span class="done-mark" id="m${k}"></span></div>`).join("")}</div>
    <div class="row center mt"><button class="btn" id="all">▶ Nghe tất cả</button><button class="btn" id="slowAll">🐢 Nghe chậm</button></div>
    <div class="row center mt"><button class="btn big primary" id="done" disabled>Hoàn thành ✓</button></div>
    <p class="center muted" id="hintDone">Nghe hết các câu để hoàn thành</p>`);
  const bar = $(".bar > i");
  const mark = (k) => {
    heard.add(k); $("#m" + k).textContent = "✓";
    bar.style.width = (heard.size / u.sentences.length) * 100 + "%";
    if (heard.size === u.sentences.length) { $("#done").disabled = false; $("#hintDone").textContent = ""; }
  };
  $$("[data-k]").forEach((b) => (b.onclick = () => { speak(u.sentences[+b.dataset.k].en); mark(+b.dataset.k); }));
  $$(".vi.hide").forEach((v) => (v.onclick = () => v.classList.remove("hide")));
  const playAll = (rate) => {
    speechSynthesis.cancel();
    u.sentences.forEach((s, k) => {
      const ut = new SpeechSynthesisUtterance(s.en); ut.lang = "en-US"; ut.rate = rate; if (enVoice) ut.voice = enVoice;
      ut.onstart = () => mark(k); speechSynthesis.speak(ut);
    });
  };
  $("#all").onclick = () => playAll(g === 1 ? 0.8 : 0.9);
  $("#slowAll").onclick = () => playAll(0.6);
  $("#done").onclick = () => { markStep(u.id, "sent"); logActivity(); save(); fanfare(); finishScreen(u, g, "sent", { emoji: "💬", title: "Hoàn thành mẫu câu!", msg: "Hãy thử nói các câu này với bạn bè hoặc bố mẹ nhé." }); };
}

// ---------- Sắp xếp câu (lớp 5) ----------
function actOrder(u, g) {
  const items = shuffle(u.sentences.flatMap((s) => { const en = s.en.split(" – "), vi = s.vi.split(" – "); return en.map((e, k) => ({ en: e, vi: vi[k] || s.vi })); }))
    .filter((it) => it.en.split(" ").length >= 3).slice(0, 6);
  let i = 0, score = 0;
  function draw() {
    if (i >= items.length) {
      markStep(u.id, "order"); fanfare();
      return finishScreen(u, g, "order", { emoji: "🧩", title: "Ghép câu giỏi quá!", msg: `Đúng ${score}/${items.length} câu.`, retry: () => actOrder(u, g) });
    }
    const it = items[i];
    const tokens = it.en.split(" ");
    let order = shuffle(tokens.map((t, k) => k));
    if (order.every((v, k) => v === k) && tokens.length > 1) order = order.reverse();
    const picked = [];
    frame(u, "Sắp xếp câu", (i / items.length) * 100, `
      <div class="card q-card">
        <div class="prompt">Sắp xếp các từ thành câu có nghĩa:</div>
        <div class="q-big" style="font-size:1.2rem;color:var(--primary)">"${esc(it.vi)}"</div>
        <div class="answer-area" id="ans"></div>
        <div class="bank" id="bank">${order.map((k) => `<button class="chipw" data-k="${k}">${esc(tokens[k])}</button>`).join("")}</div>
      </div>
      <div id="fb"><div class="row center mt"><button class="btn" id="clear">↺ Xếp lại</button><button class="btn big primary" id="check" disabled>Kiểm tra</button></div></div>`);
    const ans = $("#ans");
    const refresh = () => {
      ans.innerHTML = picked.map((k, p) => `<button class="chipw" data-p="${p}">${esc(tokens[k])}</button>`).join("");
      $$("#bank .chipw").forEach((b) => b.classList.toggle("used", picked.includes(+b.dataset.k)));
      $$("#ans .chipw").forEach((b) => (b.onclick = () => { picked.splice(+b.dataset.p, 1); refresh(); }));
      $("#check") && ($("#check").disabled = picked.length !== tokens.length);
    };
    $$("#bank .chipw").forEach((b) => (b.onclick = () => { if (!picked.includes(+b.dataset.k)) { picked.push(+b.dataset.k); refresh(); } }));
    $("#clear").onclick = () => { picked.length = 0; refresh(); };
    $("#check").onclick = () => {
      const ok = norm(picked.map((k) => tokens[k]).join(" ")) === norm(it.en);
      if (ok) { score++; ding(); } else buzz();
      P().stats.t++; if (ok) P().stats.c++; logActivity(); save();
      $$(".chipw").forEach((b) => (b.disabled = true));
      speak(it.en);
      $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><div><b class="t">${ok ? "🎉 Chính xác!" : "😅 Chưa đúng rồi"}</b>${ok ? "" : "Đáp án: "}<b>${esc(it.en)}</b></div><button class="btn ${ok ? "green" : "primary"}" id="next">Tiếp ➜</button></div>`;
      $("#next").onclick = () => { i++; draw(); }; $("#next").focus();
    };
    refresh();
  }
  draw();
}

// ---------- Câu hỏi trắc nghiệm / gõ từ (lớp 5) ----------
function buildVocabQs(words, pool, n) {
  const types = ["en2vi", "listen", "vi2en", "type"];
  const choices = (w, field) => {
    const seen = new Set([w[field].toLowerCase()]); const picks = [];
    for (const o of shuffle(pool)) { const v = o[field].toLowerCase(); if (!seen.has(v)) { seen.add(v); picks.push(o[field]); } if (picks.length === 3) break; }
    return shuffle([w[field], ...picks]);
  };
  return shuffle(words).slice(0, n).map((w, i) => {
    const t = types[i % types.length];
    if (t === "en2vi") return { w, kind: "choice", html: `<div class="prompt">Chọn nghĩa đúng:</div><div class="q-big">${w.pic} ${esc(w.en)}</div><div class="center muted">${esc(w.ipa || "")}</div>`, options: choices(w, "vi"), correct: w.vi, say: w.en };
    if (t === "vi2en") return { w, kind: "choice", html: `<div class="prompt">Từ tiếng Anh nào có nghĩa là:</div><div class="q-big">${w.pic} ${esc(w.vi)}</div>`, options: choices(w, "en"), correct: w.en, say: w.en };
    if (t === "listen") return { w, kind: "choice", listen: true, html: `<div class="prompt">Nghe và chọn từ đúng:</div><div class="row center"><button class="icon-btn xl" data-play>🔊</button></div>`, options: choices(w, "en"), correct: w.en, say: w.en };
    if (w.en.split(" ").length > 2) return { w, kind: "choice", html: `<div class="prompt">Chọn nghĩa đúng:</div><div class="q-big">${w.pic} ${esc(w.en)}</div><div class="center muted">${esc(w.ipa || "")}</div>`, options: choices(w, "vi"), correct: w.vi, say: w.en };
    return { w, kind: "type", html: `<div class="prompt">Viết từ tiếng Anh có nghĩa:</div><div class="q-big">${w.pic} ${esc(w.vi)}</div><div class="center muted">Gợi ý: ${esc(w.en.split("").map((ch, k) => (k === 0 || ch === " " ? ch : "_")).join(" "))}</div>`, answer: w.en, say: w.en };
  });
}
function grammarQs(u) {
  return (u.grammar || []).map((q) => ({
    kind: "choice", grammar: true,
    html: `<div class="prompt">Chọn từ đúng điền vào chỗ trống:</div><div class="q-big" style="font-size:1.35rem">${esc(q.q).replace("___", '<u style="color:var(--primary)">&nbsp;?&nbsp;</u>')}</div>`,
    options: shuffle(q.options), correct: q.options[q.answer], explain: q.explain, say: q.q.replace("___", q.options[q.answer])
  }));
}
function runQuiz(u, label, qs, onEnd) {
  let i = 0, score = 0; const wrongWords = [];
  function draw() {
    if (i >= qs.length) return onEnd(score, qs.length, wrongWords);
    const q = qs[i];
    frame(u, label, (i / qs.length) * 100, `<div class="card q-card">${q.html}
      ${q.kind === "choice"
        ? `<div class="options">${q.options.map((o, k) => `<button class="btn opt" data-v="${esc(o)}"><span class="k">${k + 1}</span>${esc(o)}</button>`).join("")}</div>`
        : `<div class="row mt"><input type="text" id="typed" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trả lời..."></div>
           <div class="row center mt"><button class="btn big primary" id="submit">Kiểm tra</button></div>`}
      </div><div id="fb"></div>`);
    if (q.listen) { $("[data-play]").onclick = () => speak(q.say); setTimeout(() => speak(q.say), 300); }
    const answer = (ok, given) => {
      if (ok) { score++; ding(); } else { buzz(); if (q.w) wrongWords.push(q.w); }
      P().stats.t++; if (ok) P().stats.c++; logActivity(); save();
      const right = q.kind === "choice" ? q.correct : q.answer;
      $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><div><b class="t">${ok ? "🎉 Chính xác!" : "😅 Chưa đúng"}</b>
        ${!ok ? `Đáp án đúng: <b>${esc(right)}</b><br>` : ""}${q.explain ? esc(q.explain) : q.w ? `${esc(q.w.en)} = ${esc(q.w.vi)}` : ""}</div>
        <button class="btn ${ok ? "green" : "primary"}" id="next">Tiếp ➜</button></div>`;
      $("#next").onclick = () => { i++; draw(); }; $("#next").focus();
      setKeys((e) => { if (e.key === "Enter") { i++; draw(); } });
      if (q.say) speak(q.say);
    };
    if (q.kind === "choice") {
      $$(".opt").forEach((b) => (b.onclick = () => {
        if ($(".opt.correct")) return;
        $$(".opt").forEach((o) => { o.disabled = true; if (o.dataset.v === q.correct) o.classList.add("correct"); });
        const ok = b.dataset.v === q.correct; if (!ok) b.classList.add("wrong", "shake");
        answer(ok);
      }));
      setKeys((e) => { const n = +e.key; if (n >= 1 && n <= 4 && !$(".opt.correct")) $$(".opt")[n - 1]?.click(); });
    } else {
      const inp = $("#typed"); inp.focus();
      const submit = () => { if (inp.disabled || !inp.value.trim()) return; inp.disabled = true; $("#submit").disabled = true; answer(norm(inp.value) === norm(q.answer)); };
      $("#submit").onclick = submit;
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } };
    }
  }
  draw();
}

// ---------- Kiểm tra / Thử thách ----------
function saveTestResult(u, score, total) {
  const pct = Math.round((score / total) * 100);
  const stars = pct >= 100 ? 3 : pct >= 80 ? 2 : pct >= 50 ? 1 : 0;
  const s = uState(u.id);
  s.best = Math.max(s.best || 0, pct); s.stars = Math.max(s.stars || 0, stars);
  if (stars > 0) s.steps.test = 1;
  save();
  return { pct, stars };
}
function testFinish(u, g, score, total, wrongWords, retry) {
  wrongWords.forEach(scheduleNow);
  const { pct, stars } = saveTestResult(u, score, total);
  if (stars >= 2) { confetti(); fanfare(); } else if (stars === 1) fanfare();
  const uniq = [...new Map(wrongWords.map((w) => [w.en, w])).values()];
  finishScreen(u, g, "test", {
    emoji: stars === 3 ? "🏆" : stars === 2 ? "🥈" : stars === 1 ? "👍" : "💪",
    title: stars === 3 ? "Xuất sắc!" : stars >= 1 ? "Làm tốt lắm!" : "Cố gắng thêm chút nữa nhé!",
    stars,
    msg: `Đúng ${score}/${total} câu (${pct}%). ${stars === 0 ? "Cần đúng từ 50% để nhận sao." : ""}
      ${uniq.length ? `<br>Ôn lại: ${uniq.map((w) => `${w.pic} <b>${esc(w.en)}</b>`).join(", ")}` : ""}`,
    retry
  });
}
function actTest(u, g) {
  if (g === 1) {
    return runPicQuiz(u, g, { label: "Thử thách", rounds: 8, practice: false,
      onEnd: (score, total, wrong) => testFinish(u, g, score, total, wrong, () => actTest(u, g)) });
  }
  const qs = shuffle([...buildVocabQs(unitWords(u), unitWords(u), 7), ...grammarQs(u)]);
  runQuiz(u, "Kiểm tra", qs, (score, total, wrong) => testFinish(u, g, score, total, wrong, () => actTest(u, g)));
}

// ================= Ôn tập =================
function viewReview() {
  const g = P().grade;
  const due = shuffle(dueWords(g));
  if (!due.length) {
    const learned = gradeWords(g).filter((w) => isLearned(w.id)).length;
    app.innerHTML = `<div class="act"><div class="card empty"><div class="big">✅</div><h1>Không có từ nào cần ôn</h1>
      <p class="muted" style="font-weight:700">${learned ? `Bạn đã học ${learned} từ ${G[g].name}. Hãy quay lại vào ngày mai nhé!` : "Hãy học bài đầu tiên để bắt đầu nhé!"}</p>
      <div class="row center mt"><a class="btn primary big" href="#/">Học bài mới</a>
      ${learned ? `<button class="btn big" id="practice">Luyện ngẫu nhiên 10 từ</button>` : ""}</div></div></div>`;
    if ($("#practice")) $("#practice").onclick = () => runReview(shuffle(gradeWords(g).filter((w) => isLearned(w.id))).slice(0, 10));
    return;
  }
  runReview(due.slice(0, 20));
  function runReview(list) {
    runCards(list, g, {
      label: "Ôn tập", backHref: "#/",
      onDone: (n) => {
        fanfare();
        app.innerHTML = `<div class="act"><div class="card finish"><div class="big pop">🌈</div><h1>Ôn tập xong!</h1>
          <p class="muted" style="font-weight:700">Bạn đã ôn ${n} lượt thẻ. Giỏi lắm!</p>
          <div class="row center mt"><a class="btn primary big" href="#/">Về trang chủ</a></div></div></div>`;
      }
    });
  }
}

// ================= Tiến độ =================
function viewProgress() {
  const p = P(), g = p.grade, units = unitsOf(g);
  const words = gradeWords(g);
  const learned = words.filter((w) => isLearned(w.id)).length;
  const cells = [];
  for (let k = 27; k >= 0; k--) {
    const d = new Date(); d.setDate(d.getDate() - k);
    const n = p.days[dayKey(d)] || 0;
    cells.push(`<i class="${n >= 40 ? "l3" : n >= 15 ? "l2" : n > 0 ? "l1" : ""}" title="${dayKey(d)}: ${n} lượt"></i>`);
  }
  app.innerHTML = `
    <div class="row" style="gap:1rem;margin-bottom:1rem"><span style="font-size:3.5rem">${p.avatar}</span>
      <div><h1>${esc(store.current)}</h1><div class="muted" style="font-weight:700">Đang học ${G[g].name}</div></div></div>
    <div class="stats">
      <div class="card stat"><div class="num">🔥 ${streak()}</div><div class="lbl">ngày liên tiếp</div></div>
      <div class="card stat"><div class="num">⭐ ${totalStars(g)}</div><div class="lbl">trên ${units.length * 3} sao</div></div>
      <div class="card stat"><div class="num">${learned}/${words.length}</div><div class="lbl">từ đã học</div></div>
      <div class="card stat"><div class="num">${p.stats.t ? Math.round((p.stats.c / p.stats.t) * 100) : 0}%</div><div class="lbl">trả lời đúng</div></div>
    </div>
    <div class="card mt"><h2>📅 28 ngày gần đây</h2><div class="calendar">${cells.join("")}</div>
      <p class="muted" style="margin-bottom:0">Ô càng xanh đậm là học càng nhiều. Học mỗi ngày một chút nhé!</p></div>
    <div class="card mt"><h2>📚 Kết quả từng Unit – ${G[g].name}</h2><table>
      ${units.map((u, i) => { const s = us(u.id); const done = STEPS[g].filter((st) => s.steps[st.k]).length;
        return `<tr><td>${u.icon} <a href="#/unit/${u.id}"><b>Unit ${i + 1}: ${esc(u.title)}</b></a></td><td class="muted">${done}/${STEPS[g].length} bước</td><td>${starsHtml(s.stars)}</td></tr>`; }).join("")}
    </table></div>
    <div class="card mt"><h2>💾 Sao lưu & chuyển máy</h2>
      <p class="muted">Tiến độ chỉ lưu trên trình duyệt này. Hãy tải file sao lưu để giữ an toàn, hoặc để mang sang máy khác rồi nhập lại.</p>
      <div class="row">
        <button class="btn primary" id="export">⬇ Tải file sao lưu</button>
        <label class="btn">⬆ Nhập file sao lưu<input type="file" id="import" accept=".json,application/json" hidden></label>
        <button class="btn red" id="reset">Xoá tiến độ</button>
      </div></div>`;
  $("#export").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: "english-kids", version: 2, name: store.current, data: p }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `english-kids-${store.current}-${dayKey()}.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  $("#import").onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const obj = JSON.parse(await file.text());
      if (obj.app !== "english-kids" || !obj.name || !obj.data || typeof obj.data.cards !== "object") throw new Error("bad");
      if (store.profiles[obj.name] && !confirm(`Ghi đè tiến độ hiện có của "${obj.name}"?`)) return;
      store.profiles[obj.name] = { ...newProfile("🐱", 1), ...obj.data };
      store.current = obj.name; save(); alert("Đã nhập dữ liệu!"); render();
    } catch { alert("File không hợp lệ."); }
  };
  $("#reset").onclick = () => {
    if (!confirm(`Xoá toàn bộ tiến độ của "${store.current}"? Không thể hoàn tác.`)) return;
    Object.assign(p, { cards: {}, days: {}, units: {}, exams: {}, stats: { c: 0, t: 0 } }); save(); render();
  };
}

// ================= Người học =================
function viewWho() {
  const names = Object.keys(store.profiles);
  app.innerHTML = `<div class="center" style="margin-top:1rem"><div style="font-size:4rem">🦉</div><h1>Ai đang học đấy?</h1>
    <p class="muted" style="font-weight:700">Chọn tên của bạn để tiếp tục</p></div>
    <div class="who-grid">
      ${names.map((n) => { const p = store.profiles[n]; return `<div class="who" data-use="${esc(n)}" role="button" tabindex="0">
        <button class="del" data-del="${esc(n)}" title="Xoá">✕</button>
        <span class="av">${p.avatar}</span><b>${esc(n)}</b><small>${G[p.grade]?.name || ""} · ⭐ ${Object.values(p.units || {}).reduce((a, s) => a + (s.stars || 0), 0)}</small></div>`; }).join("")}
      <a class="who add" href="#/new"><span class="av">➕</span><b>Thêm bạn mới</b></a>
    </div>`;
  $$("[data-use]").forEach((b) => (b.onclick = (e) => {
    if (e.target.closest(".del")) return;
    store.current = b.dataset.use; save(); location.hash = "#/";
  }));
  $$("[data-del]").forEach((b) => (b.onclick = () => {
    const n = b.dataset.del;
    if (!confirm(`Xoá "${n}" và toàn bộ tiến độ? Không thể hoàn tác.`)) return;
    delete store.profiles[n]; if (store.current === n) store.current = null; save(); render();
  }));
}
function viewNew() {
  const first = !Object.keys(store.profiles).length;
  app.innerHTML = `<div class="act">
    ${first ? `<div class="center"><div style="font-size:4.5rem">🦉</div><h1>Chào mừng đến English Kids!</h1>
      <p class="muted" style="font-weight:700">Học tiếng Anh vui như chơi — mỗi ngày 10 phút</p></div>` : `<a class="back" href="#/who">← Quay lại</a><h1>Thêm bạn mới</h1>`}
    <form class="card mt" id="f">
      <label class="field-label" for="nm">1. Tên của bạn là gì?</label>
      <input type="text" id="nm" name="name" maxlength="20" placeholder="Ví dụ: Bông, Minh..." required>
      <span class="field-label">2. Chọn hình đại diện</span>
      <div class="avatars">${AVATARS.map((a, i) => `<label><input type="radio" name="av" value="${a}" ${i === 0 ? "checked" : ""}><span>${a}</span></label>`).join("")}</div>
      <span class="field-label">3. Bạn học lớp mấy?</span>
      <div class="grade-pick">${Object.keys(G).map((n, i) => `<label><input type="radio" name="grade" value="${n}" ${i === 0 ? "checked" : ""}>
        <span class="g"><span class="e">${G[n].icon}</span><b>${G[n].name}</b><small>${G[n].desc}</small></span></label>`).join("")}</div>
      <button class="btn primary big block mt">Bắt đầu học 🚀</button>
    </form></div>`;
  $("#f").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get("name") || "").trim();
    if (!name || name === "__proto__") return;
    if (store.profiles[name] && !confirm(`Đã có người học tên "${name}". Chuyển sang tài khoản đó?`)) return;
    if (!store.profiles[name]) store.profiles[name] = newProfile(fd.get("av"), +fd.get("grade"));
    store.current = name; save(); location.hash = "#/";
  };
  $("#nm").focus();
}

// Chạy sau khi mọi file script (kể cả exam.js) đã tải xong
window.addEventListener("DOMContentLoaded", render);
