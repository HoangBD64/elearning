# English Daily – Web học tiếng Anh không cần backend

Web tĩnh thuần HTML/CSS/JS: không cần server, không cần database, không cần build.
Tiến độ của mỗi người lưu trong `localStorage` của trình duyệt.

## Tính năng
- **Thẻ ghi nhớ** với lặp lại ngắt quãng (giống Anki): Quên / Khó / Được / Dễ → tự lên lịch ôn.
- **Ôn tập**: gom mọi thẻ đến hạn ở tất cả chủ đề.
- **Kiểm tra**: trộn 4 dạng câu hỏi – Anh→Việt, Việt→Anh, nghe chọn từ, gõ chính tả. Từ sai được đưa vào danh sách ôn.
- **Luyện phát âm**: nghe mẫu (thường/chậm) và nói thử, máy chấm bằng nhận diện giọng nói (Chrome/Edge).
- **Ngữ pháp**: câu trắc nghiệm có giải thích.
- **Từ của tôi**: tự thêm từ (từng từ hoặc nhập nhiều dòng một lúc).
- **Tiến độ**: chuỗi ngày học, lịch 28 ngày, dự báo thẻ đến hạn, thống kê theo chủ đề.
- **Nhiều người học** trên cùng một máy; **xuất/nhập file JSON** để sao lưu hoặc chuyển máy.
- Phím tắt: `Space` lật thẻ, `1–4` chấm điểm/chọn đáp án, `Enter` câu tiếp, `s` nghe lại.

## Chạy thử trên máy
Mở thẳng `index.html` bằng trình duyệt là dùng được. Riêng **micro (luyện phát âm)** cần chạy qua `http://localhost` hoặc `https`:

```bash
python3 -m http.server 8000
```

rồi mở http://localhost:8000

## Đưa lên mạng miễn phí (cho bạn bè dùng)
Chọn một trong các cách:

- **GitHub Pages**: đẩy thư mục này lên một repo GitHub → Settings → Pages → Source: `main` / root. Link dạng `https://<user>.github.io/<repo>/`.
- **Netlify Drop**: kéo thả cả thư mục vào https://app.netlify.com/drop.
- **Cloudflare Pages / Vercel**: tạo project từ repo, không cần lệnh build, thư mục output là `/`.

## Thêm bài học
Sửa `js/data.js`:
- Thêm chủ đề vào `TOPICS` (mỗi từ gồm `en`, `ipa`, `vi`, `ex`).
- Thêm câu vào `GRAMMAR` (`q` có `___`, `options`, `answer` là vị trí đáp án đúng tính từ 0, `explain`).

Đẩy lại lên host là mọi người thấy bài mới, tiến độ cũ vẫn giữ nguyên.

## Lưu ý
- Dữ liệu nằm riêng trên từng trình duyệt/thiết bị. Xoá dữ liệu trình duyệt hoặc dùng tab ẩn danh sẽ mất tiến độ, nên thỉnh thoảng bấm **Tiến độ → Xuất dữ liệu**.
- Không có tài khoản, nên không thể so điểm giữa các người học trên máy khác nhau. Nếu sau này cần, có thể thêm một dịch vụ miễn phí như Firebase hoặc Supabase mà vẫn không phải tự viết backend.
