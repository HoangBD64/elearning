"use strict";
/* Tài liệu của riêng bạn – chỉ lưu trên trình duyệt này (IndexedDB), không bao giờ đưa lên GitHub.
   A. File nghe gốc của sách theo từng Unit.
   B. "Đề của tôi": đề thật (PDF/ảnh) + file nghe MP3 + đáp án → làm bài có giờ, tự chấm. */

// ================= IndexedDB =================
const MDB_NAME = "english-kids-media";
let mdbP = null;
function mdb() {
  if (mdbP) return mdbP;
  mdbP = new Promise((res, rej) => {
    const rq = indexedDB.open(MDB_NAME, 1);
    rq.onupgradeneeded = () => {
      const db = rq.result;
      db.createObjectStore("blobs");   // id → Blob
      db.createObjectStore("unitAudio"); // unitId → [{ id, name }]
      db.createObjectStore("tests");   // testId → test
    };
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => rej(rq.error);
  });
  return mdbP;
}
async function idb(store, mode, fn) {
  const db = await mdb();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, mode); const st = tx.objectStore(store);
    let out; const rq = fn(st); if (rq) rq.onsuccess = () => { out = rq.result; };
    tx.oncomplete = () => res(out); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
  });
}
const idbGet = (s, k) => idb(s, "readonly", (st) => st.get(k));
const idbPut = (s, k, v) => idb(s, "readwrite", (st) => st.put(v, k));
const idbDel = (s, k) => idb(s, "readwrite", (st) => st.delete(k));
const idbAll = (s) => idb(s, "readonly", (st) => st.getAll());
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
async function putBlob(blob) { const id = newId(); await idbPut("blobs", id, blob); return id; }
const blobUrls = new Map();
async function blobUrl(id) {
  if (blobUrls.has(id)) return blobUrls.get(id);
  const b = await idbGet("blobs", id); if (!b) return "";
  const u = URL.createObjectURL(b); blobUrls.set(id, u); return u;
}
const blobToDataUrl = (b) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
const dataUrlToBlob = async (d) => (await fetch(d)).blob();

// ================= A. File nghe gốc của sách theo Unit =================
// Trình nghe chính thức của NXB trên hoclieu.vn (miễn phí, cần đăng nhập), chọn Unit trong trang đó
const OFFICIAL_AUDIO = { 1: "https://hoclieu.vn/hop-phan-bo-tro/audio-bank/1", 5: "https://hoclieu.vn/hop-phan-bo-tro/audio-bank/192" };
const OFFICIAL_SOURCES = [
  { t: "Hoclieu.vn – học liệu điện tử bộ sách Tiếng Anh Global Success", u: "https://hoclieu.vn/" },
  { t: "Hành trang số – NXB Giáo dục Việt Nam", u: "https://hanhtrangso.nxbgd.vn/" }
];
async function renderUnitAudio(u, box) {
  if (!box) return;
  let list = [];
  try { list = (await idbGet("unitAudio", u.id)) || []; } catch (e) { box.innerHTML = ""; return; }
  const items = await Promise.all(list.map(async (a) => ({ ...a, url: await blobUrl(a.id) })));
  const f = findUnit(u.id); const unitNo = f.idx + 1; const off = OFFICIAL_AUDIO[f.g];
  box.innerHTML = `<div class="card audio-card">
    <div class="row between"><h2>🎧 Bài nghe gốc của sách</h2>
      <div class="row">${off ? `<a class="btn primary sm" href="${off}" target="_blank" rel="noopener">▶ Nghe bản chính thức (chọn Unit ${unitNo})</a>` : ""}
      <label class="btn sm">➕ Thêm file nghe<input type="file" accept="audio/*" multiple hidden id="ua-add"></label></div></div>
    ${off ? `<p class="muted" style="margin:.3rem 0 0">Trình nghe chính thức của NXB Giáo dục (hoclieu.vn, miễn phí, cần đăng nhập). Chọn <b>Unit ${unitNo}</b> ở góc trên rồi bấm từng Track.</p>
      <details class="embed" ${P().embedAudio ? "open" : ""}><summary>▶ Nghe ngay trong trang này</summary>
        <iframe src="${off}" title="Audio chính thức Unit ${unitNo}" loading="lazy" allow="autoplay"></iframe>
        <p class="muted" style="font-size:.85rem">Lần đầu, khung sẽ báo "Tài khoản chưa đăng nhập": bấm <b>Đăng nhập</b> ngay trong khung và đăng nhập tài khoản hoclieu.vn (chỉ cần làm một lần trên máy này). Nếu không đăng nhập được trong khung, dùng nút "Nghe bản chính thức" để mở ở tab mới.</p></details>` : ""}
    ${items.length ? `<div class="tracks">${items.map((a, i) => `<div class="track"><span class="tname">${esc(a.name)}</span>
        <audio controls preload="none" src="${a.url}"></audio>
        <select data-rate="${i}" title="Tốc độ"><option value="1">1×</option><option value="0.85">0,85×</option><option value="0.7">0,7×</option></select>
        <button class="btn sm" data-del="${i}" title="Xoá">✕</button></div>`).join("")}</div>`
      : `<p class="muted" style="margin:.2rem 0">Chưa có file nghe nào cho Unit này.</p>`}
    <details class="howto"><summary>Lấy file nghe chính thức của sách ở đâu?</summary>
      <ol>
        <li>File nghe chính thức của sách Global Success có trên các trang dưới đây. Đăng nhập rồi <b>kích hoạt bằng mã cào in ở bìa sau sách giáo khoa</b> của bé (mỗi cuốn một mã, miễn phí).
          <ul>${OFFICIAL_SOURCES.map((s) => `<li><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join("")}</ul></li>
        <li>Tải file nghe của <b>Unit ${esc(String(unitsOf(findUnit(u.id).g).indexOf(u) + 1))}</b> về máy (nếu trang chỉ cho nghe trực tuyến thì cứ nghe trên trang đó).</li>
        <li>Bấm <b>➕ Thêm file nghe</b> ở trên và chọn các file đó. File chỉ lưu trên trình duyệt này, không đưa lên mạng.</li>
      </ol></details>
  </div>`;
  $("#ua-add", box).onchange = async (ev) => {
    const files = [...ev.target.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    for (const f of files) list.push({ id: await putBlob(f), name: f.name.replace(/\.[^.]+$/, "") });
    await idbPut("unitAudio", u.id, list); renderUnitAudio(u, box);
  };
  $$("[data-del]", box).forEach((b) => (b.onclick = async () => {
    const a = list[+b.dataset.del]; if (!confirm(`Xoá file "${a.name}"?`)) return;
    list.splice(+b.dataset.del, 1); await idbPut("unitAudio", u.id, list); await idbDel("blobs", a.id); renderUnitAudio(u, box);
  }));
  $$("[data-rate]", box).forEach((s) => (s.onchange = () => { $$("audio", box)[+s.dataset.rate].playbackRate = +s.value; }));
}

async function exportAudioPack(grade) {
  const units = {}; let tracks = 0;
  for (const u of unitsOf(grade)) {
    const list = (await idbGet("unitAudio", u.id)) || [];
    if (!list.length) continue;
    units[u.id] = [];
    for (const a of list) {
      const b = await idbGet("blobs", a.id);
      if (b) { units[u.id].push({ name: a.name, data: await blobToDataUrl(b) }); tracks++; }
    }
  }
  if (!tracks) return alert(`Chưa có file nghe nào của ${G[grade].name} để xuất.`);
  const pack = { app: "english-kids-audio", version: 1, grade, units };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(pack)], { type: "application/json" }));
  a.download = `bai-nghe-lop-${grade}.json`; a.click(); URL.revokeObjectURL(a.href);
}

async function importAudioPack(file) {
  const pack = JSON.parse(await file.text());
  if (pack.app !== "english-kids-audio" || !pack.units || typeof pack.units !== "object") throw new Error("bad");
  const entries = Object.entries(pack.units).filter(([uid, arr]) => findUnit(uid) && Array.isArray(arr) && arr.length);
  if (!entries.length) throw new Error("empty");
  let hasExisting = false;
  for (const [uid] of entries) { if (((await idbGet("unitAudio", uid)) || []).length) { hasExisting = true; break; } }
  if (hasExisting && !confirm("Một số Unit đã có file nghe. Ghi đè file nghe của các Unit có trong gói này?")) return null;
  let tracks = 0;
  for (const [uid, arr] of entries) {
    const prev = (await idbGet("unitAudio", uid)) || [];
    const next = [];
    for (const a of arr) {
      if (!a || !a.data) continue;
      next.push({ id: await putBlob(await dataUrlToBlob(a.data)), name: String(a.name || "Audio") });
      tracks++;
    }
    await idbPut("unitAudio", uid, next);
    for (const old of prev) { await idbDel("blobs", old.id); blobUrls.delete(old.id); }
  }
  return { units: entries.length, tracks };
}

function renderAudioPackBar(box, grade) {
  if (!box) return;
  box.innerHTML = `<label class="btn sm">⬆ Nhập gói bài nghe<input type="file" id="ua-imp" accept=".json,application/json" hidden></label>
    <button class="btn sm" id="ua-exp">⬇ Xuất gói bài nghe (${esc(G[grade].name)})</button>
    <span class="muted" id="ua-st" style="font-size:.85rem"></span>`;
  $("#ua-imp", box).onchange = async (ev) => {
    const f = ev.target.files[0]; ev.target.value = ""; if (!f) return;
    const st = $("#ua-st", box); st.textContent = "Đang nhập gói bài nghe...";
    try {
      const r = await importAudioPack(f);
      st.textContent = r ? `Đã nhập ${r.tracks} file nghe cho ${r.units} Unit.` : "";
      if (r) alert(`Đã nhập xong ${r.tracks} file nghe cho ${r.units} Unit!`);
    } catch { st.textContent = ""; alert("File không phải gói bài nghe hợp lệ."); }
  };
  $("#ua-exp", box).onclick = async (ev) => {
    const b = ev.currentTarget; b.disabled = true; $("#ua-st", box).textContent = "Đang đóng gói...";
    try { await exportAudioPack(grade); } finally { b.disabled = false; $("#ua-st", box).textContent = ""; }
  };
}

// ================= B. Đề của tôi =================
// Đáp án: mỗi dòng "1. B" / "2) True" / "3 - flat / flats" (nhiều đáp án đúng cách nhau bằng " / ")
// hoặc gọn trên một dòng: "1B 2C 3A 4T 5F".
function parseKey(text) {
  const out = []; const lines = String(text).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  for (const line of lines) {
    const compact = [...line.matchAll(/(\d{1,3})\s*[.):\-]?\s*([A-Ha-h]|T|F|True|False)(?=[\s,;]|$)/g)];
    const whole = line.match(/^(\d{1,3})\s*[.):\-]?\s*(.+)$/);
    if (compact.length > 1) compact.forEach((m) => out.push({ n: +m[1], a: m[2] }));
    else if (whole) out.push({ n: +whole[1], a: whole[2].trim() });
  }
  const seen = new Set();
  return out.filter((x) => (seen.has(x.n) ? false : seen.add(x.n))).sort((a, b) => a.n - b.n).map((x) => {
    const a = x.a.trim();
    const bare = a.replace(/[.;,]+$/, "");
    const quoted = bare.match(/^["“'](.*)["”']$/); // "b" → ô điền chữ (vd viết chữ cái còn thiếu), không phải lựa chọn A/B
    if (quoted) return { n: x.n, kind: "text", ans: quoted[1].split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean) };
    // T/F hiểu là True/False (đề thật hiếm khi có lựa chọn tới chữ F)
    if (/^(T|True)$/i.test(bare)) return { n: x.n, kind: "tf", ans: ["True"] };
    if (/^(F|False)$/i.test(bare)) return { n: x.n, kind: "tf", ans: ["False"] };
    if (/^[A-H]$/i.test(bare)) return { n: x.n, kind: "letter", ans: [bare.toUpperCase()] };
    return { n: x.n, kind: "text", ans: a.split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean) };
  });
}
const keyCorrect = (k, val) => !!val && k.ans.some((a) => norm(a) === norm(val));

let pdfjsP = null;
function loadPdfJs() {
  if (pdfjsP) return pdfjsP;
  pdfjsP = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; res(window.pdfjsLib); };
    s.onerror = () => rej(new Error("Không tải được thư viện đọc PDF (cần kết nối mạng)."));
    document.head.appendChild(s);
  });
  return pdfjsP;
}
async function pdfToImages(file, onProgress) {
  const lib = await loadPdfJs();
  const pdf = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
  const out = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    onProgress && onProgress(i, pdf.numPages);
    const page = await pdf.getPage(i); const vp = page.getViewport({ scale: 1.8 });
    const cv = document.createElement("canvas"); cv.width = vp.width; cv.height = vp.height;
    await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
    out.push(await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.85)));
  }
  return out;
}

async function viewMyTests() {
  let tests = [];
  try { tests = (await idbAll("tests")).sort((a, b) => b.created - a.created); } catch (e) { /* IndexedDB không dùng được */ }
  const hist = P().mytests || {};
  app.innerHTML = `<a class="back" href="#/exams">← Đề kiểm tra</a>
    <div class="row between"><h1>📂 Đề của tôi</h1><div class="row"><a class="btn primary" href="#/mytest-edit">➕ Thêm đề</a>
      <label class="btn">⬆ Nhập gói đề<input type="file" id="imp" accept=".json,application/json" hidden></label></div></div>
    <div class="card info-card">
      <div><b>Làm đúng đề thật trên máy:</b> tải đề (PDF hoặc ảnh chụp), file nghe MP3 và đáp án từ trang bạn hay dùng, hoặc đề cô giáo phát, rồi thêm vào đây. Bé làm bài trên đúng tờ đề gốc, nghe đúng file gốc, máy tự chấm theo đáp án và cho điểm thang 10.</div>
      <div class="muted">Đề và file nghe chỉ lưu trên trình duyệt của máy này, không được đưa lên GitHub hay chia sẻ đi đâu. Muốn chuyển sang máy khác, dùng nút "Xuất gói đề".</div>
    </div>
    ${tests.length ? `<div class="exam-list">${tests.map((t) => {
      const h = hist[t.id] || []; const last = h[h.length - 1];
      return `<div class="card exam-card"><div class="row between"><div><h2>${esc(t.title)}</h2>
        <div class="muted" style="font-weight:700">${G[t.grade] ? G[t.grade].name + " · " : ""}${t.pages.length} trang · ${t.audios.length} file nghe · ${t.key.length} câu · ${t.time} phút</div></div>
        ${last ? `<div class="score-badge s${last.score >= 9 ? 3 : last.score >= 5 ? 2 : 1}"><b>${last.score}</b><small>lần cuối</small></div>` : ""}</div>
        <div class="row mt"><a class="btn primary" href="#/mytest/${t.id}">▶ Làm bài</a><a class="btn" href="#/mytest-edit/${t.id}">✎ Sửa</a>
          <button class="btn" data-exp="${t.id}">⬇ Xuất gói đề</button><button class="btn red" data-rm="${t.id}">Xoá</button></div>
        ${h.length ? `<div class="muted hist">Các lần làm: ${h.slice(-5).reverse().map((x) => `<b>${x.score}đ</b> (${new Date(x.at).toLocaleDateString("vi-VN")})`).join(" · ")}</div>` : ""}
      </div>`; }).join("")}</div>`
    : `<div class="card empty"><div class="big">📂</div><h2>Chưa có đề nào</h2><p class="muted">Bấm "Thêm đề" để đưa đề thật vào luyện.</p></div>`}`;
  $$("[data-rm]").forEach((b) => (b.onclick = async () => {
    const t = tests.find((x) => x.id === b.dataset.rm);
    if (!confirm(`Xoá đề "${t.title}" cùng file nghe và ảnh của đề?`)) return;
    for (const id of [...t.pages, ...t.audios.map((a) => a.id)]) await idbDel("blobs", id);
    await idbDel("tests", t.id); viewMyTests();
  }));
  $$("[data-exp]").forEach((b) => (b.onclick = async () => {
    const t = tests.find((x) => x.id === b.dataset.exp); b.disabled = true; b.textContent = "Đang đóng gói...";
    const pack = { app: "english-kids-test", version: 1, test: { ...t,
      pages: await Promise.all(t.pages.map(async (id) => blobToDataUrl(await idbGet("blobs", id)))),
      audios: await Promise.all(t.audios.map(async (a) => ({ name: a.name, data: await blobToDataUrl(await idbGet("blobs", a.id)) }))) } };
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(pack)], { type: "application/json" }));
    a.download = `de-${t.title.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 40)}.json`; a.click(); URL.revokeObjectURL(a.href);
    b.disabled = false; b.textContent = "⬇ Xuất gói đề";
  }));
  $("#imp").onchange = async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const pack = JSON.parse(await f.text()); if (pack.app !== "english-kids-test") throw new Error();
      const t = pack.test; const id = newId();
      const pages = []; for (const d of t.pages) pages.push(await putBlob(await dataUrlToBlob(d)));
      const audios = []; for (const a of t.audios) audios.push({ id: await putBlob(await dataUrlToBlob(a.data)), name: a.name });
      await idbPut("tests", id, { ...t, id, pages, audios, created: Date.now() }); alert("Đã nhập đề!"); viewMyTests();
    } catch { alert("File không phải gói đề hợp lệ."); }
  };
}

async function viewMyTestEdit(id) {
  const t = id ? await idbGet("tests", id) : null;
  const draft = t ? { ...t, pages: [...t.pages], audios: [...t.audios] } : { title: "", grade: P().grade, time: P().grade === 1 ? 35 : 40, pages: [], audios: [], keyText: "", key: [] };
  const removed = [];
  async function draw() {
    const pageUrls = await Promise.all(draft.pages.map(blobUrl));
    app.innerHTML = `<a class="back" href="#/mytests">← Đề của tôi</a><h1>${t ? "Sửa đề" : "Thêm đề"}</h1>
      <div class="card"><div class="form-grid2">
        <label>Tên đề<input type="text" id="f-title" value="${esc(draft.title)}" placeholder="VD: Đề KT cuối HK I – Trường TH ... (2024-2025)"></label>
        <label>Lớp<select id="f-grade">${Object.keys(G).map((n) => `<option value="${n}" ${+n === +draft.grade ? "selected" : ""}>${G[n].name}</option>`).join("")}</select></label>
        <label>Thời gian (phút)<input type="text" id="f-time" inputmode="numeric" value="${draft.time}"></label>
      </div></div>
      <div class="card mt"><h2>1. Tờ đề</h2><p class="muted">Chọn file <b>PDF</b> hoặc <b>ảnh chụp</b> các trang đề (JPG, PNG), theo đúng thứ tự trang. File Word thì mở bằng Word rồi lưu thành PDF.</p>
        <label class="btn primary">➕ Thêm PDF / ảnh<input type="file" id="f-pages" accept="application/pdf,image/*" multiple hidden></label>
        <span class="muted" id="pg-status"></span>
        <div class="page-thumbs mt">${pageUrls.map((u, i) => `<div class="thumb"><img src="${u}" alt="Trang ${i + 1}"><div class="row center"><small>Trang ${i + 1}</small>
          <button class="btn sm" data-up="${i}" ${i ? "" : "disabled"}>↑</button><button class="btn sm" data-pdel="${i}">✕</button></div></div>`).join("")}</div></div>
      <div class="card mt"><h2>2. File nghe</h2><p class="muted">Chọn các file MP3 của phần nghe. Nếu có nhiều file (Part 1, Part 2…), đặt tên theo thứ tự để dễ chọn khi làm bài.</p>
        <label class="btn primary">➕ Thêm file nghe<input type="file" id="f-audio" accept="audio/*" multiple hidden></label>
        <div class="tracks mt">${draft.audios.map((a, i) => `<div class="track"><span class="tname">${esc(a.name)}</span><button class="btn sm" data-adel="${i}">✕</button></div>`).join("")}</div></div>
      <div class="card mt"><h2>3. Đáp án</h2>
        <p class="muted">Mỗi dòng một câu theo số thứ tự trong đề: <code>1. B</code>, <code>2. True</code>, <code>3. flat</code>, <code>4. I like cats.</code> Nhiều đáp án đúng thì cách nhau bằng " / ", ví dụ <code>5. flat / apartment</code>. Có thể gõ gọn trên một dòng: <code>1B 2C 3A 4T 5F</code>. Câu cần <b>viết</b> một chữ cái (không phải chọn A/B/C) thì để trong ngoặc kép: <code>6. "b"</code>. Câu phần Nói (giáo viên chấm trực tiếp) thì không cần nhập.</p>
        <textarea id="f-key" rows="10" placeholder="1. B&#10;2. C&#10;3. True&#10;4. flat">${esc(draft.keyText || "")}</textarea>
        <div id="key-preview" class="muted"></div></div>
      <div class="row center mt"><button class="btn green big" id="f-save">💾 Lưu đề</button></div>`;
    const preview = () => {
      const k = parseKey($("#f-key").value);
      $("#key-preview").innerHTML = k.length ? `Nhận được <b>${k.length}</b> câu: ${k.map((x) => `${x.n}→${esc(x.ans.join(" / "))}`).join(", ")}` : "Chưa nhận được câu nào.";
    };
    $("#f-key").oninput = preview; preview();
    const keep = () => { draft.title = $("#f-title").value; draft.grade = +$("#f-grade").value; draft.time = +$("#f-time").value || 40; draft.keyText = $("#f-key").value; };
    $("#f-pages").onchange = async (ev) => {
      keep(); const st = $("#pg-status");
      try {
        for (const f of ev.target.files) {
          if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
            const imgs = await pdfToImages(f, (i, n) => { st.textContent = `Đang đọc PDF: trang ${i}/${n}...`; });
            for (const im of imgs) draft.pages.push(await putBlob(im));
          } else draft.pages.push(await putBlob(f));
        }
      } catch (e) { alert(e.message || "Không đọc được file."); }
      draw();
    };
    $("#f-audio").onchange = async (ev) => {
      keep();
      const files = [...ev.target.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      for (const f of files) draft.audios.push({ id: await putBlob(f), name: f.name.replace(/\.[^.]+$/, "") });
      draw();
    };
    $$("[data-pdel]").forEach((b) => (b.onclick = () => { keep(); removed.push(...draft.pages.splice(+b.dataset.pdel, 1)); draw(); }));
    $$("[data-up]").forEach((b) => (b.onclick = () => { keep(); const i = +b.dataset.up; [draft.pages[i - 1], draft.pages[i]] = [draft.pages[i], draft.pages[i - 1]]; draw(); }));
    $$("[data-adel]").forEach((b) => (b.onclick = () => { keep(); removed.push(draft.audios.splice(+b.dataset.adel, 1)[0].id); draw(); }));
    $("#f-save").onclick = async () => {
      keep(); draft.key = parseKey(draft.keyText);
      if (!draft.title.trim()) return alert("Hãy đặt tên cho đề.");
      if (!draft.pages.length) return alert("Hãy thêm tờ đề (PDF hoặc ảnh).");
      if (!draft.key.length) return alert("Hãy nhập đáp án để máy chấm điểm.");
      const tid = t ? t.id : newId();
      await idbPut("tests", tid, { ...draft, id: tid, created: t ? t.created : Date.now() });
      for (const bid of removed) await idbDel("blobs", bid);
      location.hash = "#/mytests";
    };
  }
  draw();
}

async function viewMyTest(id) {
  const t = await idbGet("tests", id);
  if (!t) return (location.hash = "#/mytests");
  const pageUrls = await Promise.all(t.pages.map(blobUrl));
  const audioUrls = await Promise.all(t.audios.map((a) => blobUrl(a.id)));
  app.innerHTML = `<div class="act"><a class="back" href="#/mytests">← Đề của tôi</a>
    <div class="card finish"><div class="big">📄</div><h1>${esc(t.title)}</h1>
      <p class="muted" style="font-weight:700">${t.key.length} câu chấm tự động · ${t.time} phút · ${t.audios.length} file nghe</p>
      <p class="muted">Bé đọc đề ở bên trái, nghe file ở thanh phía trên, điền đáp án vào phiếu trả lời. Phần Nói (nếu có) do người lớn hỏi và chấm riêng.</p>
      <button class="btn primary big mt" id="start">Bắt đầu làm bài ▶</button></div></div>`;
  $("#start").onclick = () => {
    const ans = {}; const started = Date.now(); const deadline = started + (t.time || 40) * 60000; let done = false;
    app.innerHTML = `<div class="exam-bar"><a class="x" href="#/mytests">✕</a><b>${esc(t.title)}</b><span class="spacer"></span>
        <span class="pill" id="answered">0/${t.key.length}</span><span class="pill timer" id="timer">⏱</span><button class="btn green sm" id="submit">Nộp bài</button></div>
      ${t.audios.length ? `<div class="card audio-bar">${t.audios.map((a, i) => `<div class="track"><span class="tname">🎧 ${esc(a.name)}</span><audio controls preload="metadata" src="${audioUrls[i]}"></audio></div>`).join("")}</div>` : ""}
      <div class="mt-layout">
        <div class="mt-paper">${pageUrls.map((u, i) => `<img src="${u}" alt="Trang ${i + 1}">`).join("")}</div>
        <div class="card mt-sheet"><h3>Phiếu trả lời</h3>${t.key.map((k) => `<div class="sheet-row" id="row${k.n}"><span class="qn">${k.n}.</span>
          ${k.kind === "letter" ? `<div class="ex-opts inline letters">${"ABCD".split("").concat(k.ans[0] > "D" ? ABC.slice(4, ABC.indexOf(k.ans[0]) + 1).split("") : []).map((L) => `<button class="ex-opt" data-n="${k.n}" data-v="${L}"><span class="ltr">${L}</span></button>`).join("")}</div>`
          : k.kind === "tf" ? `<div class="ex-opts inline tf">${["True", "False"].map((L) => `<button class="ex-opt" data-n="${k.n}" data-v="${L}">${L}</button>`).join("")}</div>`
          : `<input type="text" data-t="${k.n}" autocomplete="off" autocapitalize="off" spellcheck="false">`}</div>`).join("")}</div>
      </div>`;
    const count = () => { $("#answered").textContent = `${Object.values(ans).filter(Boolean).length}/${t.key.length}`; };
    $$("[data-n]").forEach((b) => (b.onclick = () => { ans[b.dataset.n] = b.dataset.v; $$(`[data-n="${b.dataset.n}"]`).forEach((x) => x.classList.toggle("sel", x === b)); count(); }));
    $$("[data-t]").forEach((i) => (i.oninput = () => { ans[i.dataset.t] = i.value.trim(); count(); }));
    // chỉ cho phát một file nghe tại một thời điểm
    $$("audio").forEach((a) => a.addEventListener("play", () => $$("audio").forEach((o) => o !== a && o.pause())));
    const tick = () => {
      const left = Math.max(0, deadline - Date.now()); const el = $("#timer"); if (!el) return stopExamTimer();
      el.textContent = `⏱ ${String(Math.floor(left / 60000)).padStart(2, "0")}:${String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}`;
      el.classList.toggle("warn", left < 300000);
      if (left <= 0) { alert("Hết giờ! Bài làm sẽ được nộp."); submit(true); }
    };
    stopExamTimer(); examTimer = setInterval(tick, 1000); tick();
    function submit(force) {
      if (done) return;
      const n = Object.values(ans).filter(Boolean).length;
      if (!force && n < t.key.length && !confirm(`Bạn mới làm ${n}/${t.key.length} câu. Vẫn nộp bài?`)) return;
      done = true; stopExamTimer(); $$("audio").forEach((a) => a.pause());
      const ok = t.key.filter((k) => keyCorrect(k, ans[k.n])).length;
      const raw = (10 * ok) / t.key.length; const score = Math.min(10, Math.max(1, Math.round(raw)));
      P().mytests = P().mytests || {}; (P().mytests[t.id] = P().mytests[t.id] || []).push({ score, ok, total: t.key.length, at: Date.now() });
      P().stats.t += t.key.length; P().stats.c += ok; logActivity(); save();
      if (score >= 9) { confetti(); fanfare(); } else if (score >= 5) fanfare();
      $(".exam-bar").remove();
      $$(".sheet-row").forEach((r) => {
        const k = t.key.find((x) => "row" + x.n === r.id); const good = keyCorrect(k, ans[k.n]);
        r.classList.add(good ? "r-ok" : "r-bad");
        r.insertAdjacentHTML("beforeend", `<span class="mark">${good ? "✅" : `❌ <b>${esc(k.ans.join(" / "))}</b>`}</span>`);
        $$("button, input", r).forEach((x) => (x.disabled = true));
      });
      document.querySelector(".mt-layout").insertAdjacentHTML("beforebegin", `<div class="card finish">
        <div class="score-big s${score >= 9 ? 3 : score >= 5 ? 2 : 1}">${score}<small>/10</small></div><h2>${ratingOf(score)}</h2>
        <p class="muted" style="font-weight:700">Đúng ${ok}/${t.key.length} câu · điểm chi tiết ${fmtPts(raw)} · ${Math.max(1, Math.round((Date.now() - started) / 60000))} phút</p>
        <div class="row center"><a class="btn primary big" href="#/mytests">Đề của tôi</a><button class="btn big" id="again">↻ Làm lại</button></div>
        <p class="muted">Xem các câu sai ở phiếu trả lời bên dưới (đáp án đúng in đậm).</p></div>`);
      $("#again").onclick = () => viewMyTest(id);
      window.scrollTo(0, 0);
    }
    $("#submit").onclick = () => submit(false);
  };
}
