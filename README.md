# English Kids – Tiếng Anh 1 & 5 Global Success (không cần backend)

Web tĩnh thuần HTML/CSS/JS: không cần server, không cần database, không cần build.
Tiến độ của từng bạn nhỏ lưu trong `localStorage` của trình duyệt.

Bản trực tuyến: https://hoangbd64.github.io/elearning/

## Nội dung — theo sách Tiếng Anh Global Success (Kết nối tri thức)
| Lớp | Unit | Từ vựng | Các bước trong mỗi Unit |
|---|---|---|---|
| **Lớp 1** | 16 Unit (In the school playground → At home), mỗi Unit một chữ cái: B, C, A, D, I, E, G, H, O, M, U, L, N, T, F, W | 87 từ, mỗi từ có hình | 👀 Xem & nghe → 👂 Nghe chọn hình → 🗣️ Nói theo → 💬 Mẫu câu → 🏆 Thử thách |
| **Lớp 5** | 20 Unit (All about me → Our summer holiday) | 167 từ/cụm từ có phiên âm, 60 mẫu câu, 60 câu ngữ pháp | 📖 Học từ → 💬 Mẫu câu → 🧩 Sắp xếp câu → 🗣️ Luyện nói → 🏆 Kiểm tra |

Tên Unit và từ vựng lấy theo sách. **Câu mẫu và câu hỏi ngữ pháp do chúng tôi tự soạn** theo chủ đề và cấu trúc của từng Unit, không chép nguyên văn sách. Chữ cái của mỗi Unit Lớp 1 được suy ra từ từ vựng của Unit đó.

## Đề kiểm tra định kì (mục 📝 Kiểm tra)
| Lớp | Các kì | Cấu trúc mỗi đề | Thời gian |
|---|---|---|---|
| **Lớp 1** | Giữa HK I (Unit 1–4) · Cuối HK I (Unit 1–8) · Giữa HK II (Unit 9–12) · Cuối HK II (Unit 9–16) · Ôn tập cả năm. Mỗi kì có 20 đề | **Nghe** 8 câu – 4đ (Listen and tick A or B, Listen and circle) · **Đọc–Viết** 8 câu – 4đ (Look and circle the correct word, Look and write the missing letter) · **Nói** 4 câu – 2đ (Point and say) | 35 phút |
| **Lớp 5** | Giữa HK I (Unit 1–5) · Cuối HK I (Unit 1–10) · Giữa HK II (Unit 11–15) · Cuối HK II (Unit 11–20) · Ôn tập cả năm. Mỗi kì có 20 đề | **Nghe** 10 câu (Listen and circle the correct word, Listen and choose the correct picture, Listen and choose the correct answer) · **Đọc** 8 câu (Choose the correct answer, Read and choose True/False) · **Viết** 10 câu (Fill in the blanks, Rearrange the words, Look and write) · **Nói** 4 câu (Read aloud). Mỗi kỹ năng 2,5đ | 40 phút |

- Dạng bài tham khảo theo các đề kiểm tra định kì Tiếng Anh Global Success hiện hành. Điểm tính theo thang 10, làm tròn thành số nguyên, không cho điểm 0 (Thông tư 27/2020/TT-BGDĐT).
- Có đồng hồ đếm ngược, hết giờ thì tự nộp. Mỗi câu nghe được nghe tối đa 3 lần. Phần Nói do máy chấm qua micro, hoặc bố mẹ/thầy cô bấm Đạt / Chưa đạt.
- Sau khi nộp: xem điểm từng kỹ năng, xem lại từng câu kèm đáp án và giải thích. Các từ làm sai được tự thêm vào Ôn tập. Lịch sử điểm được lưu lại.
- Câu hỏi lấy từ ngân hàng từ vựng, mẫu câu và ngữ pháp của các Unit trong phạm vi kiểm tra. Mỗi số đề luôn cố định câu hỏi. Bài đọc và bài điền từ Lớp 5 (6 bài đọc + 6 bài điền từ mỗi kì, ghép thành 20 cặp không trùng) là nội dung tự soạn, nằm trong `js/exams.js`.

## Tính năng
- **Chọn người học** bằng hình đại diện, nhiều bạn dùng chung một máy được. Mỗi bạn chọn lớp riêng và đổi lớp bất cứ lúc nào.
- **Sao ⭐ cho mỗi bài**: kiểm tra đúng từ 50% được 1 sao, từ 80% được 2 sao, 100% được 3 sao.
- **Ôn tập thông minh**: từ nào bạn bấm "chưa nhớ" hoặc làm sai sẽ được tự nhắc lại đúng lúc, theo kiểu Anki.
- **Phát âm**: máy đọc mẫu (có chế độ đọc chậm) và chấm giọng nói. Phần chấm cần Chrome/Edge và trang phải mở qua https hoặc localhost.
- **Tiến độ**: chuỗi ngày học, lịch 28 ngày, kết quả từng bài, sao lưu và nhập lại bằng file JSON.
- Có âm báo đúng/sai và pháo giấy khi được nhiều sao. Dùng tốt trên điện thoại, có thanh menu ở dưới.

## Chạy trên máy
```bash
python3 -m http.server 1111
```
Rồi mở http://localhost:1111

## Sửa / thêm bài học
Toàn bộ nội dung nằm trong `js/data.js`, cấu trúc được giải thích ngay ở đầu file.
- Thêm bài: thêm một object vào `units` của lớp tương ứng, với `id` mới không trùng bài nào.
- **Không đổi `id` của bài đã có người học**, vì tiến độ được gắn với `id`.
- Muốn thêm lớp khác (ví dụ Lớp 2): thêm khoá `2: { name, desc, icon, units }` vào `GRADES` và thêm danh sách bước cho lớp đó trong `STEPS` ở `js/app.js`.

Sửa xong thì `git push`, khoảng 1–2 phút sau GitHub Pages sẽ tự cập nhật.

## Lưu ý
- Tiến độ nằm riêng trên từng trình duyệt/thiết bị. Thỉnh thoảng hãy vào **Tiến độ → Tải file sao lưu**.
- Emoji dùng font Noto Color Emoji (Google Fonts), nên hình trên mọi máy đều giống nhau, kể cả Windows 10.
