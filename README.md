# English Kids – Tiếng Anh Lớp 1 & Lớp 5 (không cần backend)

Web tĩnh thuần HTML/CSS/JS: không cần server, không cần database, không cần build.
Tiến độ của từng bạn nhỏ lưu trong `localStorage` của trình duyệt.

Bản trực tuyến: https://hoangbd64.github.io/elearning/

## Nội dung
| Lớp | Số bài | Từ vựng | Hoạt động trong mỗi bài |
|---|---|---|---|
| **Lớp 1** | 12 bài (Hello, Đồ dùng học tập, Màu sắc, Số đếm, Con vật, Đồ ăn, Gia đình, Cơ thể, Đồ chơi, Quần áo, Phương tiện, Thiên nhiên) | 86 từ, mỗi từ có hình | 👀 Xem & nghe → 👂 Nghe chọn hình → 🗣️ Nói theo → 💬 Mẫu câu → 🏆 Thử thách |
| **Lớp 5** | 12 bài (Bản thân, Một ngày, Kỳ nghỉ, Nghề nghiệp, Môn học, Sức khoẻ, Thời tiết, Chỉ đường, Ăn uống, Thời gian rảnh, Lễ hội, Bạn bè quốc tế) | 96 từ có phiên âm + ví dụ, 36 mẫu câu, 36 câu ngữ pháp | 📖 Học từ → 💬 Mẫu câu → 🧩 Sắp xếp câu → 🗣️ Luyện nói → 🏆 Kiểm tra |

Lớp 1 dùng hình ảnh và âm thanh là chính, hầu như không cần đọc chữ. Lớp 5 có thêm phiên âm, câu ví dụ, ghép câu và ngữ pháp.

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
- Phiên bản này dùng kho lưu trữ mới (`english-kids:v2`), nên dữ liệu thử của bản cũ không còn hiện.
