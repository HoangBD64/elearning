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

## Kiểm tra định kì (mục 📝 Kiểm tra)
Mỗi lớp có 5 kì (Giữa HK I, Cuối HK I, Giữa HK II, Cuối HK II, Ôn tập cả năm), **mỗi kì 20 đề**. Đề dùng đúng hình thức đề thật: hướng dẫn bằng tiếng Anh, không gợi ý tiếng Việt, không gợi ý chữ cái.

| Lớp | Cấu trúc đề | Thời gian |
|---|---|---|
| **Lớp 1** (20 câu) | **Listening** 4đ: Listen and tick A or B · Listen and circle — **Reading & Writing** 4đ: Look and match · Look and write the missing letter — **Speaking** 2đ: giáo viên hỏi, học sinh trả lời | 35 phút |
| **Lớp 5** (37 câu) | **Listening** 2,5đ: Listen to the sounds and circle · Listen and tick the correct picture · Listen and complete · Listen and tick True/False — **Reading** 2,5đ: Odd one out · Choose the correct answer · Read and match · Read the passage and tick True/False — **Writing** 2,5đ: Read and complete (thừa 1 từ) · Look and write · Reorder the words — **Speaking** 2,5đ: Getting to know each other · Talking about the topic | 40 phút |

- **Nghe**: hội thoại hai người, mỗi người một giọng (giọng nữ hỏi, giọng nam trả lời). Mỗi câu nghe tối đa 3 lần.
- **Nói**: giáo viên (giọng máy) hỏi, học sinh trả lời qua micro. Người lớn có thể mở mục "Người chấm" để xem câu hỏi, câu trả lời mẫu và chấm Đạt/Chưa đạt.
- **Điểm**: thang 10, làm tròn số nguyên, không cho điểm 0 (Thông tư 27/2020/TT-BGDĐT). Sau khi nộp được xem lại từng câu kèm đáp án. Từ làm sai được đưa vào Ôn tập.
- **Luyện từng dạng bài** (🎯): mỗi dạng bài ở trên đều luyện riêng được, ôn từ Unit 1 đến Unit tự chọn, mỗi lần ra bộ câu hỏi mới, có giải thích bằng tiếng Việt.
- **Đề tham khảo trên mạng**: trang Kiểm tra có danh sách link tới các bộ đề trên VietJack, VUS, LoiGiaiHay, HoaTieu, Onthi.app… (mở trang gốc).

Nguồn cấu trúc: các đề mẫu Global Success đang lưu hành và ma trận đề trên các trang tài liệu. Bộ GD&ĐT không ban hành đề chung cho tiểu học, mỗi trường tự ra đề theo ma trận riêng, và hiện chưa tìm thấy đề công khai của các trường tiểu học Hà Nội. Câu hỏi, bài đọc và hội thoại trong web đều là nội dung tự soạn từ từ vựng và mẫu câu của sách, không sao chép từ đề có sẵn.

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
