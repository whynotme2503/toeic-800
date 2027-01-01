# TOEIC 800 trong 60 ngày

Web tự học TOEIC Listening và Reading bằng tiếng Việt, mỗi ngày 2 đến 3 giờ, mục tiêu trên 800 điểm.

## Có gì

- Lộ trình 60 ngày: mỗi ngày ghi rõ từ vựng, ngữ pháp, part cần luyện và số phút. Dời lịch được khi bận, chừa sẵn 5 ngày Tết 2027.
- 4.163 từ có phiên âm: 840 từ học kỹ theo 42 chủ đề, 2.316 từ nền và 1.007 từ hay gặp trong TOEIC để lọc nhanh. Ôn lặp lại ngắt quãng.
- Rê chuột (hoặc chạm trên điện thoại) vào từ tiếng Anh để xem phiên âm và nghĩa, bấm lưu để ôn.
- 29 bài ngữ pháp, 348 câu dạng Part 5.
- Bài luyện Part 1, 2, 3, 4, 6, 7 và chép chính tả, có lời giải.
- Bốn phòng luyện riêng: từ vựng, ngữ pháp, nghe, đọc. Web tự ghi lại dạng hay sai và tạo bài đúng chỗ yếu.
- Sổ lỗi, bảng điểm thi thử theo từng part, sao lưu và khôi phục tiến độ.

## Chạy trên máy

Tải về rồi mở `index.html` bằng Chrome, Edge hoặc Safari. Không cần cài gì.

Tiến độ lưu trong trình duyệt. Muốn chuyển sang máy khác, dùng mục Sao lưu ở cuối trang Lộ trình.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Khung trang và giao diện |
| `app.js` | Toàn bộ chức năng |
| `plan.js` | Lộ trình 60 ngày |
| `vocab.js` | 840 từ theo chủ đề |
| `dict.js` | Từ nền, từ TOEIC và từ điển tra nhanh |
| `ipa.js` | Phiên âm |
| `grammar.js` | Bài ngữ pháp |
| `practice.js` | Bài luyện theo part |
| `more.js` | Câu hỏi luyện thêm cho các phòng kỹ năng |
| `check.js` | Kiểm tra dữ liệu: `node check.js` |

## Ghi chú

Câu hỏi được soạn theo dạng đề, không lấy từ đề của ETS. TOEIC là nhãn hiệu của ETS, dự án này không liên kết với ETS. Danh sách từ trong `dict.js` dựa trên New General Service List 1.2 và TOEIC Service List 1.2 (Browne, C., Culligan, B., Phillips, J., newgeneralservicelist.com), giấy phép CC BY-SA 4.0; tệp này dùng cùng giấy phép. Nghĩa tiếng Việt soạn riêng.

Lộ trình do Claude thiết kế, không theo một giáo trình in sẵn. Mốc điểm chỉ để tham khảo.

Phiên âm sinh từ CMU Pronouncing Dictionary và đã chỉnh tay.
