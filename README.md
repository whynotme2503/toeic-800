# TOEIC 800 trong 60 ngày

Web tự học TOEIC Listening và Reading bằng tiếng Việt, mỗi ngày 2 đến 3 giờ, mục tiêu trên 800 điểm.

## Có gì

- Lộ trình 60 ngày: mỗi ngày ghi rõ từ vựng, ngữ pháp, part cần luyện và số phút. Dời lịch được khi bận, chừa sẵn 5 ngày Tết 2027.
- 4.163 từ có phiên âm: 840 từ học kỹ theo 42 chủ đề, 2.316 từ nền và 1.007 từ hay gặp trong TOEIC để lọc nhanh. Ôn lặp lại ngắt quãng.
- Rê chuột (hoặc chạm trên điện thoại) vào từ tiếng Anh để xem phiên âm và nghĩa, bấm lưu để ôn.
- Học chắc từ vựng: học hết từ của ngày (ngày 1 là 126 từ), từ đã biết chỉ gõ kiểm tra, mỗi từ phải qua 5 kiểu (nhìn chọn nghĩa, nghe chọn từ, nghe chọn nghĩa, nhìn nghĩa gõ từ, nghe gõ từ). Sai thì gặp lại tới khi đúng.
- 42 bộ dịch câu và dịch đoạn theo đúng chủ đề từ trong ngày.
- 40 bài ngữ pháp cơ bản theo thứ tự chủ điểm của Essential Grammar in Use (bản 4, 115 unit), 480 câu điền và dịch. Lời giảng và bài tập tự soạn.
- 29 bài ngữ pháp Part 5, 348 câu.
- Bài luyện Part 1, 2, 3, 4, 6, 7 và chép chính tả, có lời giải.
- Bốn phòng luyện riêng: từ vựng, ngữ pháp, nghe, đọc. Web tự ghi lại dạng hay sai và tạo bài đúng chỗ yếu.
- Bài tập với từ từng ngày: nối mọi từ của ngày trên một bảng ô trống (đầu buổi và cuối buổi), điền từ, xếp câu, dịch câu, gõ từ.
- Phần nghe có lời thoại song ngữ từng câu và ngữ pháp trong bài.
- Sổ lỗi, bảng điểm thi thử theo từng part, sao lưu và khôi phục tiến độ.

## Chạy trên máy

Tải về rồi mở `index.html` bằng Chrome, Edge hoặc Safari. Không cần cài gì.

Tiến độ lưu trong trình duyệt. Muốn chuyển sang máy khác, dùng mục Sao lưu ở cuối trang Lộ trình.

Nút nhờ Claude chấm câu dịch, nói thay gõ và lưu tiến độ theo tài khoản chỉ có ở bản trên Claude.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Khung trang và giao diện |
| `app.js` | Toàn bộ chức năng |
| `plan.js` | Lộ trình 60 ngày |
| `vocab.js` | 840 từ theo chủ đề |
| `dict.js` | Từ nền, từ TOEIC và từ điển tra nhanh |
| `ipa.js` | Phiên âm |
| `basic.js` | 40 bài ngữ pháp cơ bản |
| `trans.js` | Dịch câu và dịch đoạn |
| `apply.js` | 400 câu áp dụng ngữ pháp từng ngày với từ của ngày đó và các ngày trước |
| `daily.js` | 320 câu luyện theo nhóm từ của từng ngày |
| `listen.js` | Bản dịch và ngữ pháp của Part 1 đến 4, bản dịch câu chép chính tả |
| `explain.js` | Phần giảng kỹ, lỗi hay mắc và nghĩa tiếng Việt của câu ngữ pháp |
| `grammar.js` | Ngữ pháp Part 5 |
| `practice.js` | Bài luyện theo part |
| `more.js` | Câu hỏi luyện thêm cho các phòng kỹ năng |
| `check.js` | Kiểm tra dữ liệu: `node check.js` |

## Ghi chú

Câu hỏi được soạn theo dạng đề, không lấy từ đề của ETS. TOEIC là nhãn hiệu của ETS, dự án này không liên kết với ETS. Danh sách từ trong `dict.js` dựa trên New General Service List 1.2 và TOEIC Service List 1.2 (Browne, C., Culligan, B., Phillips, J., newgeneralservicelist.com), giấy phép CC BY-SA 4.0; tệp này dùng cùng giấy phép. Nghĩa tiếng Việt soạn riêng.

Ngữ pháp đi theo thứ tự của Essential Grammar in Use (Raymond Murphy, Cambridge University Press); dự án không liên kết với tác giả hay nhà xuất bản. Phần còn lại của lộ trình do Claude thiết kế. Mốc điểm chỉ để tham khảo.

Phiên âm sinh từ CMU Pronouncing Dictionary và đã chỉnh tay.
