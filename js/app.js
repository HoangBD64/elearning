"use strict";
/* English Daily – web học tiếng Anh chạy hoàn toàn trên trình duyệt.
   Toàn bộ dữ liệu lưu trong localStorage, không cần backend. */

// ---------- Lưu trữ ----------
const KEY = "english-daily:v1";
const DAY = 86400000;
let store = loadStore();

function loadStore() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.profiles) return s;
  } catch (e) { /* dữ liệu hỏng → tạo mới */ }
  return { current: null, profiles: {} };
}
function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
function newProfile() { return { cards: {}, custom: [], days: {}, quiz: { c: 0, t: 0 }, created: Date.now() }; }
function P() { return store.profiles[store.current]; }

// ---------- Tiện ích ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function logActivity() { const k = dayKey(); P().days[k] = (P().days[k] || 0) + 1; }
function streak() {
  const days = P().days; let n = 0; const d = new Date();
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1); // hôm nay chưa học thì tính đến hôm qua
  while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- Từ vựng ----------
const wordId = (topicId, w) => topicId + "::" + w.en.toLowerCase();
function allTopics() {
  const list = [...window.TOPICS];
  if (P() && P().custom.length) list.push({ id: "custom", name: "Từ của tôi", icon: "⭐", words: P().custom });
  return list;
}
function topicWords(t) { return t.words.map((w) => ({ ...w, id: wordId(t.id, w), topicId: t.id })); }
function allWords() { return allTopics().flatMap(topicWords); }
const getTopic = (id) => allTopics().find((t) => t.id === id);

// ---------- Lặp lại ngắt quãng (SRS, giản lược từ SM-2) ----------
// r: 0 = Quên, 1 = Khó, 2 = Được, 3 = Dễ
function rateCard(id, r) {
  const c = P().cards[id] || { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: 0 };
  if (r === 0) {
    c.reps = 0; c.interval = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = Date.now() + 60000;
  } else {
    if (c.reps === 0) c.interval = [0, 1, 1, 3][r];
    else if (c.reps === 1) c.interval = [0, 2, 3, 5][r];
    else c.interval = Math.max(c.interval + 1, Math.round(c.interval * [0, 1.2, c.ease, c.ease * 1.3][r]));
    if (r === 1) c.ease = Math.max(1.3, c.ease - 0.15);
    if (r === 3) c.ease += 0.15;
    c.reps++;
    c.due = Date.now() + c.interval * DAY;
  }
  P().cards[id] = c;
  logActivity(); save();
}
function nextIntervalLabel(id, r) {
  const c = P().cards[id] || { ease: 2.5, interval: 0, reps: 0 };
  if (r === 0) return "< 1 phút";
  let iv;
  if (c.reps === 0) iv = [0, 1, 1, 3][r];
  else if (c.reps === 1) iv = [0, 2, 3, 5][r];
  else iv = Math.max(c.interval + 1, Math.round(c.interval * [0, 1.2, c.ease, c.ease * 1.3][r]));
  return iv >= 30 ? Math.round(iv / 30) + " tháng" : iv + " ngày";
}
const isLearned = (id) => (P().cards[id]?.reps || 0) > 0;
const isMastered = (id) => (P().cards[id]?.interval || 0) >= 21;
function dueWords() { const now = Date.now(); return allWords().filter((w) => P().cards[w.id] && P().cards[w.id].due <= now); }

// ---------- Phát âm (Web Speech API) ----------
let enVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  enVoice = vs.find((v) => v.lang === "en-US" && /Google|Samantha|Aria|Jenny/i.test(v.name)) || vs.find((v) => v.lang === "en-US") || vs.find((v) => v.lang.startsWith("en")) || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate = 0.9) {
  if (!("speechSynthesis" in window)) return alert("Trình duyệt không hỗ trợ đọc văn bản.");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; if (enVoice) u.voice = enVoice;
  speechSynthesis.speak(u);
}
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// ---------- Router ----------
let keyHandler = null;
function setKeys(fn) { keyHandler = fn; }
document.addEventListener("keydown", (e) => {
  if (!keyHandler || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
  if (e.target.tagName === "BUTTON" && (e.key === "Enter" || e.code === "Space")) return; // nút tự xử lý
  keyHandler(e);
});

function render() {
  setKeys(null);
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [page = "", arg] = location.hash.replace(/^#\/?/, "").split("/");
  if (!P() && page !== "profiles") { location.hash = "#/profiles"; return; }
  $$(".topbar nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + page));
  $("#profileBtn").textContent = P() ? "👤 " + store.current : "👤 Chọn người học";
  const views = { "": viewHome, learn: viewLearn, review: viewReview, quiz: viewQuiz, speak: viewSpeak, grammar: viewGrammar, mywords: viewMyWords, progress: viewProgress, profiles: viewProfiles };
  (views[page] || viewHome)(decodeURIComponent(arg || ""));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
$("#profileBtn").onclick = () => (location.hash = "#/profiles");

// ---------- Trang chủ ----------
function viewHome() {
  const words = allWords();
  const learned = words.filter((w) => isLearned(w.id)).length;
  const due = dueWords().length;
  const today = P().days[dayKey()] || 0;
  app.innerHTML = `
    <h1>Chào ${esc(store.current)} 👋</h1>
    <p class="muted">Mỗi ngày 10–15 phút là đủ. Hãy ôn các thẻ đến hạn trước, sau đó học từ mới.</p>
    <div class="stats">
      <div class="card stat"><div class="num">🔥 ${streak()}</div><div class="lbl">ngày liên tiếp</div></div>
      <div class="card stat"><div class="num">${learned}/${words.length}</div><div class="lbl">từ đã học</div></div>
      <div class="card stat"><div class="num">${due}</div><div class="lbl">thẻ cần ôn</div></div>
      <div class="card stat"><div class="num">${today}</div><div class="lbl">lượt luyện hôm nay</div></div>
    </div>
    ${due ? `<div class="card row space"><div><b>Có ${due} từ đến hạn ôn tập</b><div class="muted">Ôn đúng lúc giúp nhớ lâu hơn.</div></div><a class="btn primary" href="#/review">Ôn ngay</a></div>` : ""}
    <h2 class="section">Chủ đề</h2>
    <div class="grid">
      ${allTopics().map((t) => {
        const tw = topicWords(t); const l = tw.filter((w) => isLearned(w.id)).length;
        return `<div class="card topic">
          <div class="icon">${t.icon}</div><h3>${esc(t.name)}</h3>
          <div class="muted">${l}/${tw.length} từ đã học</div>
          <div class="bar"><i style="width:${tw.length ? (l / tw.length) * 100 : 0}%"></i></div>
          <div class="row">
            <a class="btn sm primary" href="#/learn/${t.id}">Học thẻ</a>
            <a class="btn sm" href="#/quiz/${t.id}">Kiểm tra</a>
            <a class="btn sm" href="#/speak/${t.id}">Phát âm</a>
          </div></div>`;
      }).join("")}
    </div>
    <div class="row section">
      <a class="btn" href="#/quiz/all">🎯 Kiểm tra tổng hợp</a>
      <a class="btn" href="#/grammar">📝 Luyện ngữ pháp</a>
      <a class="btn" href="#/mywords">➕ Thêm từ của bạn</a>
    </div>`;
}

// ---------- Thẻ ghi nhớ ----------
function viewLearn(topicId) {
  const t = getTopic(topicId);
  if (!t) return (location.hash = "#/");
  const words = topicWords(t);
  const now = Date.now();
  const due = words.filter((w) => P().cards[w.id] && P().cards[w.id].due <= now);
  const fresh = words.filter((w) => !P().cards[w.id]).slice(0, 10);
  const queue = [...shuffle(due), ...fresh];
  if (!queue.length) {
    app.innerHTML = `<div class="card center"><h2>${t.icon} ${esc(t.name)}</h2>
      <p>🎉 Bạn đã học hết từ trong chủ đề này và chưa có từ nào đến hạn ôn.</p>
      <div class="row" style="justify-content:center">
        <button class="btn primary" id="again">Luyện lại toàn bộ</button>
        <a class="btn" href="#/quiz/${t.id}">Làm bài kiểm tra</a>
      </div></div>`;
    $("#again").onclick = () => runFlashcards(shuffle(words), `${t.icon} ${t.name} – luyện thêm`);
    return;
  }
  runFlashcards(queue, `${t.icon} ${t.name}`);
}
function viewReview() {
  const q = shuffle(dueWords());
  if (!q.length) {
    app.innerHTML = `<div class="card center"><h2>✅ Không có thẻ nào cần ôn</h2>
      <p class="muted">Quay lại sau hoặc học thêm từ mới nhé.</p><a class="btn primary" href="#/">Về trang chủ</a></div>`;
    return;
  }
  runFlashcards(q, "🔁 Ôn tập");
}

function runFlashcards(queue, title) {
  queue = [...queue];
  let done = 0, flipped = false;
  const total = queue.length;
  function draw() {
    if (!queue.length) {
      app.innerHTML = `<div class="card center"><h2>🎉 Hoàn thành!</h2><p>Bạn đã luyện ${done} lượt thẻ.</p>
        <div class="row" style="justify-content:center"><a class="btn primary" href="#/">Về trang chủ</a><a class="btn" href="#/review">Ôn tập</a></div></div>`;
      setKeys(null); return;
    }
    const w = queue[0]; flipped = false;
    app.innerHTML = `
      <div class="row space"><h2>${esc(title)}</h2><span class="muted">Còn ${queue.length} thẻ</span></div>
      <div class="bar"><i style="width:${Math.min(100, (done / Math.max(total, done + queue.length)) * 100)}%"></i></div>
      <div class="flash" id="flash"><div class="flash-inner">
        <div class="face front">
          <div class="word">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || "")}</div>
          <button class="speaker" data-say title="Nghe">🔊</button>
          <div class="muted">Bấm vào thẻ hoặc phím Space để lật</div>
        </div>
        <div class="face back">
          <div class="word" style="font-size:1.4rem">${esc(w.en)}</div>
          <div class="meaning">${esc(w.vi)}</div>
          ${w.ex ? `<div class="example">"${esc(w.ex)}" <button class="btn sm" data-ex>🔊</button></div>` : ""}
        </div>
      </div></div>
      <div class="rate" id="rate" style="visibility:hidden">
        ${["Quên", "Khó", "Được", "Dễ"].map((l, i) => `<button class="btn ${i === 0 ? "again" : i === 2 ? "good" : ""}" data-r="${i}">${i + 1}. ${l}<small>${nextIntervalLabel(w.id, i)}</small></button>`).join("")}
      </div>`;
    const flash = $("#flash");
    const flip = () => { flipped = !flipped; flash.classList.toggle("flipped", flipped); $("#rate").style.visibility = "visible"; };
    flash.onclick = (e) => { if (!e.target.closest("button")) flip(); };
    $("[data-say]").onclick = () => speak(w.en);
    if ($("[data-ex]")) $("[data-ex]").onclick = () => speak(w.ex);
    $$("[data-r]").forEach((b) => (b.onclick = () => rate(+b.dataset.r)));
    setKeys((e) => {
      if (e.code === "Space") { e.preventDefault(); flip(); }
      else if (/^[1-4]$/.test(e.key) && $("#rate").style.visibility === "visible") rate(+e.key - 1);
      else if (e.key === "s") speak(w.en);
    });
    setTimeout(() => speak(w.en), 250);
  }
  function rate(r) {
    const w = queue.shift();
    rateCard(w.id, r); done++;
    if (r === 0) queue.splice(Math.min(queue.length, 3), 0, w); // quên → gặp lại sau vài thẻ
    draw();
  }
  draw();
}

// ---------- Kiểm tra từ vựng ----------
function viewQuiz(topicId) {
  const pool = topicId === "all" ? allWords() : (getTopic(topicId) ? topicWords(getTopic(topicId)) : null);
  if (!pool) return (location.hash = "#/");
  const title = topicId === "all" ? "🎯 Kiểm tra tổng hợp" : `${getTopic(topicId).icon} ${getTopic(topicId).name} – Kiểm tra`;
  const everything = allWords();
  const types = ["en2vi", "vi2en", "listen", "type"];
  const qs = shuffle(pool).slice(0, 10).map((w, i) => ({ w, type: types[i % 4] }));
  const shuffledQs = shuffle(qs);
  let i = 0, score = 0; const wrong = [];

  function choicesFor(w, field) {
    const others = shuffle(everything.filter((x) => x[field].toLowerCase() !== w[field].toLowerCase()));
    const seen = new Set([w[field].toLowerCase()]); const picks = [];
    for (const o of others) { if (!seen.has(o[field].toLowerCase())) { seen.add(o[field].toLowerCase()); picks.push(o[field]); } if (picks.length === 3) break; }
    return shuffle([w[field], ...picks]);
  }

  function draw() {
    if (i >= shuffledQs.length) return finish();
    const { w, type } = shuffledQs[i];
    let body = "";
    if (type === "en2vi") body = `<p class="muted">Chọn nghĩa đúng của từ:</p><div class="big-q">${esc(w.en)} <span class="ipa">${esc(w.ipa || "")}</span></div>${optionsHtml(choicesFor(w, "vi"))}`;
    if (type === "vi2en") body = `<p class="muted">Từ tiếng Anh nào có nghĩa là:</p><div class="big-q">${esc(w.vi)}</div>${optionsHtml(choicesFor(w, "en"))}`;
    if (type === "listen") body = `<p class="muted">Nghe và chọn từ đúng:</p><div class="center"><button class="speaker" id="play">🔊</button><div><button class="btn sm" id="slow">🐢 Nghe chậm</button></div></div>${optionsHtml(choicesFor(w, "en"))}`;
    if (type === "type") body = `<p class="muted">Viết từ tiếng Anh có nghĩa:</p><div class="big-q">${esc(w.vi)}</div>
      <p class="muted">Gợi ý: bắt đầu bằng "<b>${esc(w.en[0])}</b>", ${w.en.length} ký tự</p>
      <div class="row"><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn primary" id="submit">Kiểm tra</button></div>`;
    app.innerHTML = `<div class="row space"><h2>${esc(title)}</h2><span class="muted">Câu ${i + 1}/${shuffledQs.length} · Đúng ${score}</span></div>
      <div class="bar"><i style="width:${(i / shuffledQs.length) * 100}%"></i></div>
      <div class="card">${body}<div id="fb"></div></div>`;

    const correctVal = type === "en2vi" ? w.vi : w.en;
    if (type === "listen") { $("#play").onclick = () => speak(w.en); $("#slow").onclick = () => speak(w.en, 0.55); setTimeout(() => speak(w.en), 250); }
    if (type === "type") {
      const input = $("#ans"); input.focus();
      const submit = () => { if (input.disabled) return; input.disabled = true; $("#submit").disabled = true; answer(norm(input.value) === norm(w.en)); };
      $("#submit").onclick = submit;
      input.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } };
    } else {
      $$(".opt").forEach((b) => (b.onclick = () => {
        if ($(".opt.correct")) return;
        $$(".opt").forEach((o) => { o.disabled = true; if (o.dataset.v === correctVal) o.classList.add("correct"); });
        const ok = b.dataset.v === correctVal; if (!ok) b.classList.add("wrong");
        answer(ok);
      }));
      setKeys((e) => { const n = +e.key; if (n >= 1 && n <= 4 && !$(".opt.correct")) $$(".opt")[n - 1]?.click(); });
    }

    function answer(ok) {
      P().quiz.t++; if (ok) { P().quiz.c++; score++; } else wrong.push(w);
      logActivity(); save();
      $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✅ Chính xác!" : "❌ Chưa đúng."}
        <b>${esc(w.en)}</b> ${esc(w.ipa || "")} = ${esc(w.vi)}${w.ex ? `<div class="example">${esc(w.ex)}</div>` : ""}
        <div style="margin-top:.6rem"><button class="btn primary" id="next">Câu tiếp ➜</button></div></div>`;
      $("#next").onclick = next; $("#next").focus();
      speak(w.en);
      setKeys((e) => { if (e.key === "Enter") next(); });
    }
  }
  function next() { i++; draw(); }
  function finish() {
    setKeys(null);
    const pct = Math.round((score / shuffledQs.length) * 100);
    app.innerHTML = `<div class="card center"><h2>${pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"} Kết quả: ${score}/${shuffledQs.length} (${pct}%)</h2>
      ${wrong.length ? `<p>Các từ cần ôn thêm:</p><table>${wrong.map((w) => `<tr><td><b>${esc(w.en)}</b> <span class="muted">${esc(w.ipa || "")}</span></td><td>${esc(w.vi)}</td></tr>`).join("")}</table>
        <p class="muted">Các từ sai đã được đưa vào danh sách ôn tập.</p>` : "<p>Tuyệt vời, không sai câu nào!</p>"}
      <div class="row" style="justify-content:center;margin-top:1rem"><button class="btn primary" id="retry">Làm lại</button><a class="btn" href="#/">Trang chủ</a></div></div>`;
    // từ sai → đặt lịch ôn ngay
    wrong.forEach((w) => { const c = P().cards[w.id]; if (c) { c.due = Date.now(); } else P().cards[w.id] = { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: Date.now() }; });
    save();
    $("#retry").onclick = () => viewQuiz(topicId);
  }
  draw();
}
function optionsHtml(opts) {
  return `<div class="options">${opts.map((o, k) => `<button class="btn opt" data-v="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join("")}</div>`;
}

// ---------- Luyện phát âm ----------
function viewSpeak(topicId) {
  const t = getTopic(topicId);
  if (!t) return (location.hash = "#/");
  const words = shuffle(topicWords(t));
  let i = 0;
  function draw() {
    const w = words[i];
    app.innerHTML = `<div class="row space"><h2>${t.icon} ${esc(t.name)} – Phát âm</h2><span class="muted">${i + 1}/${words.length}</span></div>
      <div class="card center">
        <div class="word">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || "")}</div><div class="muted">${esc(w.vi)}</div>
        <div class="row" style="justify-content:center;margin:1rem 0">
          <button class="btn" id="listen">🔊 Nghe mẫu</button>
          <button class="btn" id="slow">🐢 Nghe chậm</button>
          <button class="btn primary" id="mic" ${Recognition ? "" : "disabled"}>🎤 Nói thử</button>
        </div>
        <div id="result">${Recognition ? `<p class="muted">Bấm "Nói thử" rồi đọc to từ trên.</p>` : `<p class="muted">Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge (máy tính / Android). Bạn vẫn có thể nghe mẫu và đọc theo.</p>`}</div>
        ${w.ex ? `<p class="example">"${esc(w.ex)}" <button class="btn sm" id="ex">🔊</button></p>` : ""}
      </div>
      <div class="row space" style="margin-top:1rem">
        <button class="btn" id="prev" ${i === 0 ? "disabled" : ""}>⬅ Trước</button>
        <button class="btn" id="nextw">${i === words.length - 1 ? "Xong ✔" : "Tiếp ➜"}</button>
      </div>`;
    $("#listen").onclick = () => speak(w.en);
    $("#slow").onclick = () => speak(w.en, 0.55);
    if ($("#ex")) $("#ex").onclick = () => speak(w.ex);
    $("#prev").onclick = () => { i--; draw(); };
    $("#nextw").onclick = () => { if (i === words.length - 1) location.hash = "#/"; else { i++; draw(); } };
    $("#mic").onclick = () => listen(w);
  }
  function listen(w) {
    const rec = new Recognition();
    rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
    const res = $("#result"), mic = $("#mic");
    mic.disabled = true; res.innerHTML = `<p>🎙️ Đang nghe... hãy nói "<b>${esc(w.en)}</b>"</p>`;
    rec.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      const target = norm(w.en);
      const ok = alts.some((a) => norm(a) === target || norm(a).split(" ").includes(target) || norm(a).includes(target));
      logActivity(); save();
      res.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✅ Phát âm tốt!" : "🤔 Chưa giống lắm, thử lại nhé."}
        <div class="muted">Máy nghe được: "${esc(alts[0])}"</div></div>`;
    };
    rec.onerror = (e) => { res.innerHTML = `<div class="feedback bad">Lỗi micro: ${esc(e.error)}. Hãy cho phép quyền micro và thử lại.</div>`; };
    rec.onend = () => { mic.disabled = false; };
    rec.start();
  }
  draw();
}

// ---------- Ngữ pháp ----------
function viewGrammar() {
  const qs = shuffle(window.GRAMMAR).slice(0, 10);
  let i = 0, score = 0;
  function draw() {
    if (i >= qs.length) {
      setKeys(null);
      app.innerHTML = `<div class="card center"><h2>📝 Kết quả ngữ pháp: ${score}/${qs.length}</h2>
        <div class="row" style="justify-content:center"><button class="btn primary" id="retry">Làm bộ khác</button><a class="btn" href="#/">Trang chủ</a></div></div>`;
      $("#retry").onclick = viewGrammar; return;
    }
    const q = qs[i];
    const order = shuffle(q.options.map((o, k) => k));
    app.innerHTML = `<div class="row space"><h2>📝 Ngữ pháp</h2><span class="muted">Câu ${i + 1}/${qs.length} · Đúng ${score}</span></div>
      <div class="bar"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <div class="card"><p class="muted">Chọn đáp án đúng điền vào chỗ trống:</p>
        <div class="big-q">${esc(q.q).replace("___", "<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>")}</div>
        <div class="options">${order.map((k, n) => `<button class="btn opt" data-k="${k}">${n + 1}. ${esc(q.options[k])}</button>`).join("")}</div>
        <div id="fb"></div></div>`;
    $$(".opt").forEach((b) => (b.onclick = () => {
      if ($(".opt.correct")) return;
      $$(".opt").forEach((o) => { o.disabled = true; if (+o.dataset.k === q.answer) o.classList.add("correct"); });
      const ok = +b.dataset.k === q.answer; if (ok) score++; else b.classList.add("wrong");
      P().quiz.t++; if (ok) P().quiz.c++; logActivity(); save();
      const full = q.q.replace("___", q.options[q.answer]);
      $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✅ Chính xác!" : "❌ Chưa đúng."} ${esc(q.explain)}
        <div class="example">${esc(full)} <button class="btn sm" id="say">🔊</button></div>
        <div style="margin-top:.6rem"><button class="btn primary" id="next">Câu tiếp ➜</button></div></div>`;
      $("#say").onclick = () => speak(full);
      $("#next").onclick = () => { i++; draw(); }; $("#next").focus();
      setKeys((e) => { if (e.key === "Enter") { i++; draw(); } });
    }));
    setKeys((e) => { const n = +e.key; if (n >= 1 && n <= 4 && !$(".opt.correct")) $$(".opt")[n - 1]?.click(); });
  }
  draw();
}

// ---------- Từ của tôi ----------
function viewMyWords() {
  const list = P().custom;
  app.innerHTML = `<h1>⭐ Từ của tôi</h1>
    <p class="muted">Thêm từ bạn gặp hằng ngày. Chúng sẽ xuất hiện thành chủ đề "Từ của tôi" để học thẻ, kiểm tra và luyện phát âm.</p>
    <form class="card" id="addForm">
      <div class="form-grid">
        <input type="text" name="en" placeholder="Từ tiếng Anh *" required>
        <input type="text" name="vi" placeholder="Nghĩa tiếng Việt *" required>
        <input type="text" name="ipa" placeholder="Phiên âm (không bắt buộc), vd /ˈwɜːrd/">
        <input type="text" name="ex" placeholder="Câu ví dụ (không bắt buộc)">
      </div>
      <div class="row" style="margin-top:.8rem"><button class="btn primary">Thêm từ</button></div>
    </form>
    <details class="card" style="margin-top:1rem"><summary><b>Nhập nhiều từ cùng lúc</b></summary>
      <p class="muted">Mỗi dòng một từ, theo dạng: <code>từ | nghĩa | phiên âm | ví dụ</code> (2 cột sau không bắt buộc)</p>
      <textarea id="bulk" rows="6" style="width:100%;font:inherit;padding:.6rem;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text)" placeholder="apple | quả táo&#10;improve | cải thiện | /ɪmˈpruːv/ | I want to improve my English."></textarea>
      <button class="btn" id="bulkBtn" style="margin-top:.5rem">Nhập</button>
    </details>
    <h2 class="section">Danh sách (${list.length})</h2>
    ${list.length ? `<div class="card"><table>${list.map((w, k) => `<tr>
        <td><b>${esc(w.en)}</b> <span class="muted">${esc(w.ipa || "")}</span><div class="muted">${esc(w.ex || "")}</div></td>
        <td>${esc(w.vi)}</td>
        <td style="white-space:nowrap"><button class="btn sm" data-say="${k}">🔊</button> <button class="btn sm" data-del="${k}">Xoá</button></td></tr>`).join("")}</table></div>
      <div class="row section"><a class="btn primary" href="#/learn/custom">Học thẻ</a><a class="btn" href="#/quiz/custom">Kiểm tra</a><a class="btn" href="#/speak/custom">Phát âm</a></div>`
      : `<p class="muted">Chưa có từ nào.</p>`}`;

  function add(w) {
    w = { en: w.en.trim(), vi: w.vi.trim(), ipa: (w.ipa || "").trim(), ex: (w.ex || "").trim() };
    if (!w.en || !w.vi) return false;
    if (list.some((x) => x.en.toLowerCase() === w.en.toLowerCase())) return false;
    list.push(w); return true;
  }
  $("#addForm").onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!add(f)) return alert("Từ bị trống hoặc đã tồn tại.");
    save(); viewMyWords(); $("#addForm input").focus();
  };
  $("#bulkBtn").onclick = () => {
    let n = 0;
    $("#bulk").value.split("\n").forEach((line) => {
      const [en = "", vi = "", ipa = "", ex = ""] = line.split("|");
      if (add({ en, vi, ipa, ex })) n++;
    });
    save(); alert(`Đã thêm ${n} từ.`); viewMyWords();
  };
  $$("[data-say]").forEach((b) => (b.onclick = () => speak(list[+b.dataset.say].en)));
  $$("[data-del]").forEach((b) => (b.onclick = () => {
    const w = list[+b.dataset.del];
    if (!confirm(`Xoá từ "${w.en}"?`)) return;
    delete P().cards[wordId("custom", w)];
    list.splice(+b.dataset.del, 1); save(); viewMyWords();
  }));
}

// ---------- Tiến độ & sao lưu ----------
function viewProgress() {
  const words = allWords();
  const learned = words.filter((w) => isLearned(w.id)).length;
  const mastered = words.filter((w) => isMastered(w.id)).length;
  const q = P().quiz;
  const cells = [];
  for (let k = 27; k >= 0; k--) {
    const d = new Date(); d.setDate(d.getDate() - k);
    const n = P().days[dayKey(d)] || 0;
    cells.push(`<i class="${n >= 30 ? "l3" : n >= 10 ? "l2" : n > 0 ? "l1" : ""}" title="${dayKey(d)}: ${n} lượt"></i>`);
  }
  // Dự báo số thẻ đến hạn 7 ngày tới
  const now = Date.now();
  const forecast = Array.from({ length: 7 }, (_, k) => Object.values(P().cards).filter((c) => c.due > now + (k - 1) * DAY && c.due <= now + k * DAY).length);
  forecast[0] = Object.values(P().cards).filter((c) => c.due <= now).length;

  app.innerHTML = `<h1>📊 Tiến độ của ${esc(store.current)}</h1>
    <div class="stats">
      <div class="card stat"><div class="num">🔥 ${streak()}</div><div class="lbl">ngày liên tiếp</div></div>
      <div class="card stat"><div class="num">${learned}</div><div class="lbl">từ đã học</div></div>
      <div class="card stat"><div class="num">${mastered}</div><div class="lbl">từ đã thuộc (≥ 21 ngày)</div></div>
      <div class="card stat"><div class="num">${q.t ? Math.round((q.c / q.t) * 100) : 0}%</div><div class="lbl">trả lời đúng (${q.c}/${q.t})</div></div>
    </div>
    <div class="card"><h3>28 ngày gần đây</h3><div class="calendar">${cells.join("")}</div>
      <p class="muted" style="margin-bottom:0">Ô càng xanh đậm = luyện càng nhiều.</p></div>
    <div class="card" style="margin-top:1rem"><h3>Thẻ đến hạn 7 ngày tới</h3>
      <table><tr>${forecast.map((_, k) => `<th>${k === 0 ? "Hôm nay" : "+" + k}</th>`).join("")}</tr><tr>${forecast.map((n) => `<td>${n}</td>`).join("")}</tr></table></div>
    <div class="card" style="margin-top:1rem"><h3>Theo chủ đề</h3><table>
      ${allTopics().map((t) => { const tw = topicWords(t); const l = tw.filter((w) => isLearned(w.id)).length; const m = tw.filter((w) => isMastered(w.id)).length;
        return `<tr><td>${t.icon} ${esc(t.name)}</td><td style="width:45%"><div class="bar"><i style="width:${(l / tw.length) * 100}%"></i></div></td><td>${l}/${tw.length} học · ${m} thuộc</td></tr>`; }).join("")}
    </table></div>
    <div class="card" style="margin-top:1rem"><h3>💾 Sao lưu & chuyển máy</h3>
      <p class="muted">Dữ liệu chỉ nằm trên trình duyệt này. Xuất file để sao lưu hoặc mang sang máy/điện thoại khác rồi nhập lại.</p>
      <div class="row">
        <button class="btn primary" id="export">Xuất dữ liệu (.json)</button>
        <label class="btn">Nhập dữ liệu<input type="file" id="import" accept=".json,application/json" hidden></label>
        <button class="btn" id="reset" style="color:var(--bad)">Xoá tiến độ</button>
      </div></div>`;

  $("#export").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: "english-daily", version: 1, name: store.current, data: P() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `english-daily-${store.current}-${dayKey()}.json`; a.click();
    URL.revokeObjectURL(a.href);
  };
  $("#import").onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const obj = JSON.parse(await file.text());
      if (obj.app !== "english-daily" || !obj.name || !obj.data?.cards) throw new Error("bad");
      if (store.profiles[obj.name] && !confirm(`Ghi đè dữ liệu hiện có của "${obj.name}"?`)) return;
      store.profiles[obj.name] = { ...newProfile(), ...obj.data };
      store.current = obj.name; save(); alert("Đã nhập dữ liệu!"); render();
    } catch { alert("File không hợp lệ."); }
  };
  $("#reset").onclick = () => {
    if (!confirm("Xoá toàn bộ tiến độ học (giữ lại danh sách 'Từ của tôi')?")) return;
    Object.assign(P(), { cards: {}, days: {}, quiz: { c: 0, t: 0 } }); save(); render();
  };
}

// ---------- Người học ----------
function viewProfiles() {
  const names = Object.keys(store.profiles);
  app.innerHTML = `<h1>👤 Người học</h1>
    <p class="muted">Mỗi người có tiến độ riêng. Nhiều người có thể dùng chung một máy.</p>
    ${names.length ? `<div class="grid">${names.map((n) => `<div class="card row space">
        <b>${esc(n)}${n === store.current ? " ✓" : ""}</b>
        <div class="row"><button class="btn sm primary" data-use="${esc(n)}">Chọn</button><button class="btn sm" data-del="${esc(n)}">Xoá</button></div></div>`).join("")}</div>` : ""}
    <form class="card row" id="newP" style="margin-top:1rem">
      <input type="text" name="name" placeholder="Tên của bạn" required maxlength="30" style="flex:1">
      <button class="btn primary">Thêm người học</button>
    </form>`;
  $("#newP").onsubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    if (!name) return;
    if (!store.profiles[name]) store.profiles[name] = newProfile();
    store.current = name; save(); location.hash = "#/";
  };
  $$("[data-use]").forEach((b) => (b.onclick = () => { store.current = b.dataset.use; save(); location.hash = "#/"; }));
  $$("[data-del]").forEach((b) => (b.onclick = () => {
    const n = b.dataset.del;
    if (!confirm(`Xoá người học "${n}" và toàn bộ tiến độ?`)) return;
    delete store.profiles[n];
    if (store.current === n) store.current = Object.keys(store.profiles)[0] || null;
    save(); render();
  }));
  $("#newP input").focus();
}

render();
