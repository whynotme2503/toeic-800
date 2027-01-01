/* Bản dịch và ngữ pháp cho phần nghe. Thứ tự khớp với practice.js và more.js. Tự soạn. */
/* Part 1: mẫu ngữ pháp của từng câu */
const P1G=[
`is pouring: hiện tại tiếp diễn, người đang làm. into = vào trong
is leaning against: hiện tại tiếp diễn. against = tựa vào
are shaking: chủ ngữ They đi với are + V-ing
is trying on: cụm động từ try on, đang ở giữa hành động thử
are unloading A from B: dỡ A khỏi B
is kneeling to plant: to + động từ chỉ mục đích (để trồng)`,
`have been stacked: hiện tại hoàn thành bị động, việc đã xong
are parked: bị động hiện tại, tả trạng thái của đồ vật
There is + danh từ số ít: có một cái gì ở đâu
have been set out: hiện tại hoàn thành bị động, đồ đã bày xong
leads to: hiện tại đơn, tả vị trí cố định, chủ ngữ số ít thêm -s
is being cleaned: bị động tiếp diễn, đang có người làm`,
`is putting away: cụm động từ put away = cất đi
are boarding: Some people là số nhiều nên dùng are
is reaching for: reach for + vật = với tay lấy vật đó
are facing: face ở đây là động từ, nghĩa là quay mặt về
is walking past: past là giới từ, đi ngang qua
are casting: Trees là số nhiều nên dùng are + V-ing`];
/* Part 2: câu hỏi | đáp án đúng | câu sai 1 | câu sai 2 | ngữ pháp */
const P2V=[
`Ai phụ trách buổi đào tạo?|Cô Carter ở phòng Nhân sự.|Nó rất hữu ích.|Ở phòng họp B.|Who làm chủ ngữ thì không cần trợ động từ: Who is leading...?
Cửa hàng đóng cửa lúc mấy giờ?|Chín giờ vào ngày thường.|Nó gần ngân hàng.|Vâng, tôi đã mua ít quần áo.|What time + does + chủ ngữ + động từ nguyên mẫu
Tôi nên đưa mẫu đơn này cho ai?|Nhân viên lễ tân ở tầng dưới.|Tôi đã phát biểu rồi.|Từ chín giờ đến năm giờ.|give something to someone, nên to đứng cuối câu hỏi
Chúng ta nên đặt máy in nào?|Cái có giá thấp nhất.|Theo thứ tự bảng chữ cái.|Không, tôi không in nó.|the lowest: so sánh nhất. one thay cho printer để khỏi lặp
Cách nhanh nhất để ra sân bay là gì?|Tôi thì sẽ đi tàu nhanh.|Nó khởi hành lúc trưa.|Một vé khứ hồi.|I'd = I would, dùng để khuyên nhẹ nhàng
Ai đã duyệt đơn xin đi công tác?|Trưởng phòng đã duyệt.|Một chuyến công tác đến Seoul.|Vâng, nó được duyệt rồi.|did trong câu đáp thay cho approved
Bạn nghĩ gì về logo mới?|Nó trông hiện đại hơn.|Lát nữa tôi sẽ đăng nhập.|Ở công ty thiết kế.|look + tính từ. more modern: so sánh hơn của tính từ dài
Máy tính xách tay trên bàn này của ai?|Tôi nghĩ là của Daniel.|Một cái bàn gỗ.|Nó được sạc đầy rồi.|Whose + danh từ hỏi của ai, đáp bằng tên + 's
Phòng kế toán ở tầng mấy?|Hãy đi thang máy lên tầng năm.|Anh ấy là kế toán.|Sàn đã được lau hôm qua.|the fifth = the fifth floor. Số thứ tự đi với the
Bạn thích mẫu nào trong số này hơn?|Mẫu nào cũng được với tôi.|Cô ấy là nhà thiết kế giỏi.|Vâng, tôi có.|either one: một trong hai, cái nào cũng được`,
`Khi nào lô hàng đến?|Khoảng sáng mai.|Ở khu bốc dỡ hàng.|Bằng tàu và xe tải.|When will + chủ ngữ + động từ nguyên mẫu: hỏi tương lai
Bạn để báo cáo bán hàng ở đâu rồi?|Nó ở ngăn kéo trên cùng.|Khoảng ba mươi trang.|Thứ Năm tuần trước.|Where did you put: quá khứ đơn, đã có did thì put giữ nguyên mẫu
Khi nào bảo tàng mở cửa?|Chủ nhật thì phải đến mười giờ.|Nó ở Đại lộ Park.|Vâng, nó mở rồi.|not until + giờ: phải đến giờ đó mới
Tôi lấy thẻ khách ở đâu?|Hãy hỏi bàn an ninh.|Trong hai tiếng.|Tôi đã đến thăm tuần trước.|Câu mệnh lệnh: bắt đầu bằng động từ nguyên mẫu Check
Công ty chuyển đến đây khi nào?|Khoảng năm năm trước.|Đến một tòa nhà lớn hơn.|Bằng xe tải chuyển nhà.|khoảng thời gian + ago đi với quá khứ đơn
Chúng ta nên tổ chức buổi dã ngoại của công ty ở đâu?|Công viên Riverside thì sao?|Vào đầu tháng Sáu.|Bánh mì kẹp và salad.|How about + danh từ: đề xuất
Khi nào đến hạn nộp bản đề xuất?|Tôi tưởng bạn nộp rồi.|Đó là một bản đề xuất tốt.|Ở trụ sở chính.|I thought + quá khứ: tôi cứ tưởng là
Hiệu thuốc gần nhất ở đâu?|Có một cái ở bên kia đường.|Một đơn thuốc của bác sĩ.|Đến tám giờ tối nay.|There's one: one thay cho pharmacy. the nearest: so sánh nhất
Khi nào chúng ta phỏng vấn các ứng viên?|Bạn chưa nhận được lịch à?|Buổi phỏng vấn diễn ra tốt.|Ba ứng viên.|are interviewing: hiện tại tiếp diễn cho kế hoạch đã xếp. Didn't you...? = bạn chưa... à?
Hội chợ thương mại năm nay sẽ tổ chức ở đâu?|Họ chưa công bố.|Vào tháng Mười một.|Chúng tôi đã bán hết.|will be held: bị động tương lai. haven't + V3 + yet: chưa`,
`Sao hôm nay căng tin đóng cửa?|Vì họ đang sơn tường.|Nó mở lúc mười một giờ.|Cà phê ngon.|Because + chủ ngữ + động từ
Bạn biết đến vị trí này bằng cách nào?|Qua một người bạn làm ở đây.|Tôi nghe rõ bạn nói.|Đó là công việc toàn thời gian.|a friend who works here: who nối để tả người bạn
Chuyến bay mất bao lâu?|Hơn ba tiếng một chút.|Khoảng 500 ki lô mét.|Hãy mang hộ chiếu.|How long does it take: hỏi mất bao lâu
Sao mình không nghỉ một lát nhỉ?|Ý hay đấy, tôi cần chút cà phê.|Vì nó bị hỏng.|Nó mất một tiếng.|Why don't we + động từ nguyên mẫu: rủ cùng làm
Bao nhiêu người đã đăng ký hội thảo?|Ít nhất hai mươi người.|Biển báo ở đằng kia.|Trong xưởng.|How many + danh từ đếm được số nhiều. sign up for = đăng ký
Sao cuộc họp bị dời sang thứ Sáu?|Quản lý đi công tác đến lúc đó.|Dời nó sang trái.|Ở phòng họp số ba.|was moved: bị động quá khứ
Bao lâu bạn sao lưu tệp một lần?|Mỗi tuần một lần.|Ở văn phòng phía sau.|Khoảng mười tệp.|How often hỏi tần suất, đáp once a week, twice a month
Tôi đặt lại mật khẩu thế nào?|Bấm vào đường dẫn ở trang đăng nhập.|Xin hãy dọn bàn.|Lâu rồi đấy.|How do I + động từ nguyên mẫu: hỏi cách làm
Bữa tối với khách hàng tối qua thế nào?|Mọi người có vẻ thích.|Ở một nhà hàng Pháp.|Khoảng bảy người.|seem to + động từ nguyên mẫu: có vẻ
Sao hóa đơn vẫn chưa được thanh toán?|Để tôi hỏi phòng kế toán.|Nó hai trăm đô la.|Vâng, tôi trả tiền mặt.|hasn't been paid: hiện tại hoàn thành bị động. Let me + nguyên mẫu`,
`Bạn làm xong báo cáo ngân sách chưa?|Tôi gần xong rồi.|Một ngân sách lớn.|Vâng, cô ấy đã báo cáo.|be done with = làm xong cái gì
Gần đây có chỗ đậu xe không?|Có một nhà để xe ở ngay góc đường.|Công viên rất đẹp.|Không, tôi đã lái xe.|Is there...? / There's + danh từ số ít
Bạn giúp tôi chuyển cái bàn này được không?|Được, đợi tôi một chút.|Nó làm bằng gỗ.|Tôi chuyển đến đây năm ngoái.|help + người + động từ nguyên mẫu
Cô Wong đến chưa?|Tàu của cô ấy bị trễ.|Cổng đến.|Vâng, họ đến rồi.|Has + V3 + yet?: đã... chưa
Bạn có muốn tôi in cho bạn một bản không?|Cảm ơn, thế thì tốt quá.|Máy photocopy còn mới.|Anh ấy cũng thích nó.|would like + người + to + động từ: muốn ai làm gì
Bạn có biết tủ đồ dùng ở đâu không?|Nó cạnh phòng nghỉ.|Chúng tôi cung cấp cho nhiều cửa hàng.|Xin đóng nó lại.|Câu hỏi gián tiếp không đảo: where the closet is
Tôi mượn cái dập ghim của bạn được không?|Tôi cho Paul mượn rồi.|Vâng, vào buổi sáng.|Một hộp ghim.|borrow = mượn về, lend (lent) = cho mượn
Tuần sau bạn có đi hội chợ thương mại không?|Quản lý của tôi cử tôi đi.|Giá vé là mười đô la.|Nó công bằng.|be going to và hiện tại tiếp diễn đều nói kế hoạch
Tôi có nên gửi email cho khách bây giờ không?|Có, cô ấy đang đợi tin của chúng ta.|Thư đến sớm.|Anh ấy là khách hàng mới.|Should I + nguyên mẫu: xin lời khuyên. hear from = nhận tin của
Bạn thử nhà hàng Thái mới chưa?|Chưa, có ngon không?|Tôi tự buộc nó.|Thái Lan rất đẹp.|Have you + V3: hỏi kinh nghiệm đã từng hay chưa`,
`Bạn thích ghế cạnh cửa sổ hay cạnh lối đi?|Cho tôi ghế cạnh lối đi.|Vâng, tôi muốn.|Cửa sổ bị vỡ.|Would you prefer A or B?: chọn một trong hai
Chúng ta nên gặp hôm nay hay ngày mai?|Ngày nào cũng được với tôi.|Rất vui được gặp bạn.|Vâng, chúng ta đã gặp.|either + danh từ số ít. work for me = hợp với tôi
Máy in chạy được rồi phải không?|Vâng, kỹ thuật viên đã sửa.|Cô ấy làm ở trung tâm.|In nó bằng màu.|Câu đuôi: vế đầu khẳng định (is) thì đuôi phủ định (isn't it)
Bạn đã gặp giám đốc mới rồi chứ?|Chưa, hôm nay cô ấy có ở đây không?|Theo hướng đó.|Cuộc họp dài.|You've met = You have met, nên đuôi là haven't you
Bạn muốn lái xe hay đi tàu?|Tôi không muốn lái xe lắm.|Buổi đào tạo bắt đầu lúc mười giờ.|Đó là một chuyến lái dài.|would rather (not) + nguyên mẫu: thích (không) làm gì hơn
Đây là cuốn giới thiệu cuối cùng phải không?|Còn nữa ở trong kho.|Nó kéo dài hai tiếng.|Cho tôi cà phê.|last ở đây là tính từ "cuối cùng", còn lasted là động từ "kéo dài"
Bạn trả bằng tiền mặt hay thẻ tín dụng?|Ở đây có nhận thanh toán qua điện thoại không?|Vâng, tôi đang trả.|Tấm thiệp dành cho sinh nhật cô ấy.|pay by cash or card: by + phương tiện
Hội thảo ba giờ mới bắt đầu phải không?|Đúng vậy, ta còn nhiều thời gian.|Anh ấy bắt đầu tháng trước.|Nó ba đô la.|Vế đầu phủ định (doesn't) thì đuôi khẳng định (does it)
Báo cáo này cho ông Hill hay cô Park?|Cả hai đều cần nó.|Nó ở trên đồi.|Vâng, đúng thế.|both = cả hai, đi với động từ số nhiều
Mình ăn ở đây hay gọi đồ về?|Hôm nay đổi không khí, ra ngoài ăn đi.|Theo thứ tự kích cỡ.|Vâng, chúng tôi đã ăn.|Shall we / Let's + nguyên mẫu: rủ rê`,
`Tôi không tìm thấy chìa khóa phòng họp.|Bạn hỏi quầy lễ tân chưa?|Một cuộc họp rất quan trọng.|Các ý chính rất rõ.|Have you asked...?: hiện tại hoàn thành để gợi ý đã thử chưa
Máy lạnh đang kêu lạ quá.|Tôi sẽ gọi đội bảo trì.|Bọn trẻ ở bên ngoài.|Dầu gội này tốt.|I'll + nguyên mẫu: quyết định ngay lúc nói
Chúng ta cần thêm ghế cho buổi thuyết trình.|Phòng bên có vài cái.|Ông ấy chủ trì ủy ban.|Cảm ơn vì món quà.|some đứng một mình thay cho some chairs
Tôi nghe nói văn phòng Chicago đang tuyển người.|Bạn định nộp đơn à?|Trần nhà cao hơn.|Tôi không nghe bạn nói.|think of + V-ing: định làm gì. Sau giới từ dùng V-ing
Ai sẽ đón khách ở sân bay?|Xe tôi đang ở tiệm sửa.|Ở nhà ga số 2.|Họ đã chọn cái màu xanh.|Who's going to + nguyên mẫu. pick up = đón
Bản cập nhật phần mềm này lâu quá.|Có lẽ ta nên khởi động lại máy.|Ngày là 3 tháng 3.|Tôi hay mặc nó.|take forever = lâu vô tận. Maybe we should + nguyên mẫu: gợi ý
Ta xem lại các trang trình chiếu trước bữa trưa nhé.|Tôi rảnh lúc mười một giờ.|Phong cảnh thật tuyệt.|Bánh mì kẹp là được rồi.|Let's + nguyên mẫu: rủ làm
Khi nào in cuốn danh mục mới?|Chúng tôi vẫn đang chọn ảnh.|Cho in màu.|Con mèo đang ngủ.|be printed: bị động. still đứng sau be: vẫn còn đang
Tôi nghĩ khách hàng muốn cỡ lớn hơn.|Khảo sát cũng nói vậy.|Nó giá mười hai đô la.|Anh ấy ở văn phòng hải quan.|a larger size: so sánh hơn. That's what... = đó cũng là điều...
Ông Gupta không đến ăn tối à?|Ông ấy phải đi chuyến bay sớm.|Cho tôi món gà.|Nó kèm súp.|had to + nguyên mẫu: đã phải làm gì`,
`Ai phụ trách phần đồ ăn?|Tôi nghĩ Mark đang lo việc đó.|Đồ ăn rất ngon.|Ở sảnh tiệc.|in charge of + danh từ
Máy photocopy bị sao thế?|Nó cứ bị kẹt giấy.|Cho hai bản.|Cà phê nguội rồi.|keep + V-ing: cứ liên tục bị hoặc làm
Chúng ta để pin dự phòng ở đâu?|Trong tủ cạnh cửa sổ.|Chúng dùng được một năm.|Vâng, hãy giữ nó.|in + chỗ chứa, by = bên cạnh
Khi nào tôi nhận được phản hồi?|Trong vòng hai ngày làm việc.|Tôi không ngờ điều đó.|Thường là qua email.|within + khoảng thời gian = trong vòng
Sao bạn nghỉ việc cũ?|Tôi muốn làm gần nhà hơn.|Tôi để nó trên bàn.|Thứ Hai tuần trước.|want to + nguyên mẫu. closer = so sánh hơn của close
Sửa hết bao nhiêu tiền?|Thợ máy đang viết báo giá.|Khoảng ba ngày.|Theo cặp, tôi nghĩ vậy.|How much will... cost: hỏi giá trong tương lai
Chuyến tàu nào đi vào trung tâm?|Chuyến nào cũng đi.|Hôm qua trời mưa.|Ở cái bàn giữa.|All of them do: do thay cho go to the city center
Ai đã gọi món chay?|Người đàn ông cạnh cửa.|Theo thứ tự số.|Rau tươi.|Who + động từ quá khứ: who là chủ ngữ nên không dùng did
Khách sạn cách đây bao xa?|Đi bộ mười phút.|Ba đêm.|Cho tôi dùng tại đây.|a ten-minute walk: minute không thêm -s khi đứng trước danh từ
Tôi nên mang gì đến buổi phỏng vấn?|Chỉ cần sơ yếu lý lịch và giấy tờ tùy thân.|Ở trụ sở chính.|Cô ấy mang ít bánh.|What should I + nguyên mẫu. brought là quá khứ của bring`,
`Áo này có cỡ lớn hơn không?|Để tôi xem trong kho.|Đó là một công ty lớn.|Tôi đã giặt nó rồi.|Let me + nguyên mẫu: để tôi
Thang máy chạy lại chưa?|Họ vẫn đang đợi một linh kiện.|Cô ấy làm ở tầng trên.|Vâng, tôi đã đi thang bộ.|still + V-ing: vẫn còn đang, ngụ ý chưa xong
Bạn mở giúp cửa sổ được không?|Được chứ.|Nó mở lúc mười giờ.|Tôi đổi ý rồi.|Would you mind + V-ing? Đồng ý thì đáp Not at all
Các mẫu hàng đến sáng nay chưa?|Rồi, chúng ở trên bàn bạn.|Một thiết kế đơn giản.|Anh ấy đi sáng nay.|Did + chủ ngữ + nguyên mẫu. they're thay cho samples
Tôi nên in vé hay chỉ cần đưa điện thoại?|Điện thoại là được.|Vâng, bạn nên.|Cho hai vé.|should I A or B: hai động từ đều nguyên mẫu
Bạn sẽ đến buổi dã ngoại chứ?|Nhất định tôi sẽ đến.|Bánh mì kẹp và trái cây.|Anh ấy đến bằng xe buýt.|I wouldn't miss it: would not, nghĩa là không đời nào bỏ lỡ
Hợp đồng ký chưa?|Các luật sư vẫn đang xem lại.|Một biển báo giao thông.|Vâng, tôi đã gọi họ.|Has been signed: hiện tại hoàn thành bị động
Bạn muốn ngồi trong nhà hay ngoài sân?|Chỗ nào còn trống cũng được.|Khu đất đang thi công.|Vâng, tôi thích nó.|wherever = bất cứ đâu, theo sau là một câu
Dời cuộc họp sang ba giờ được không?|Lúc đó tôi có hẹn khác.|Thợ chuyển nhà đến rồi.|Ba người.|then = vào lúc đó, thay cho three o'clock
Chúng ta gặp nhau trước đây rồi phải không?|Vâng, ở hội nghị tại Busan.|Trước năm giờ.|Cuộc họp ngắn.|Haven't we + V3: câu hỏi phủ định, người nói tin là rồi`,
`Khách hàng muốn xem bản kế hoạch trước buổi trưa.|Một tiếng nữa tôi làm xong.|Máy bay đúng giờ.|Buổi trưa trời nắng.|by noon = chậm nhất là trưa. in an hour = một tiếng nữa
Tôi không mở được tệp này.|Thử cập nhật chương trình xem.|Nó mở ra vườn.|Một tủ hồ sơ.|have trouble + V-ing: gặp khó khi. try + V-ing: làm thử xem sao
Chuyến tàu đi Boston bị trễ.|Có lẽ ta nên thuê xe.|Buổi đào tạo hữu ích.|Tôi từng đến Boston.|has been delayed: bị động. have been to = đã từng đến
Chúng ta sắp hết giấy in rồi.|Hôm qua tôi đã đặt thêm.|Báo ở đây này.|Anh ấy ra ngoài rồi.|be out of = hết. yesterday đi với quá khứ đơn
Tôi để mấy hộp này ở đâu?|Cô Lane không để lại hướng dẫn à?|Chúng rất nặng.|Khoảng một tá.|Didn't + chủ ngữ + nguyên mẫu: hỏi khi thấy ngạc nhiên
Nhà hàng này cuối tuần rất đông.|Ta nên đặt chỗ trước.|Phần còn lại là của bạn.|Cuối tuần của tôi thật thư giãn.|had better ('d better) + nguyên mẫu: nên làm
Khi nào quản lý mới bắt đầu làm?|Tôi chưa được báo.|Cô ấy là quản lý giỏi.|Xe không nổ máy.|haven't been told: bị động hoàn thành, chưa được ai báo
Ai sẽ dịch cuốn giới thiệu?|Chúng ta đã thuê một công ty.|Đó là chuyến tàu muộn.|Bằng ba thứ tiếng.|We've hired: hiện tại hoàn thành, việc đã xong và còn liên quan
Tôi nghĩ ta nên sơn lại sảnh.|Ta có ngân sách cho việc đó không?|Sở thích của tôi là vẽ.|Nó đau lắm.|should + nguyên mẫu. re- = làm lại: repaint, rewrite
Sao bạn không nhờ Kevin chở?|Anh ấy về rồi.|Vì trời đang mưa.|Tôi đi xe đạp.|Why don't you + nguyên mẫu: gợi ý cho người nghe`];
/* Part 3 và 4: v = bản dịch lời thoại, q = câu hỏi|đáp án, n = cụm trong bài|ngữ pháp */
const P3V=[
{v:`Chào anh, tôi là Laura ở phòng Marketing. Máy in tầng chúng tôi lại hỏng nữa rồi.
Xin lỗi chị. Có thông báo lỗi trên màn hình không?
Có, nó ghi "kẹt giấy", nhưng tôi đã kiểm tra rồi và không có tờ giấy nào kẹt bên trong.
Tôi hiểu rồi. Tôi đang làm nốt việc ở tầng hai, nhưng khoảng hai mươi phút nữa tôi có thể đến. Trong lúc chờ, chị có thể dùng máy in ở phòng kinh doanh.`,q:`Vì sao người phụ nữ gọi?|Để báo máy hỏng
Người đàn ông nhiều khả năng là ai?|Kỹ thuật viên
Người đàn ông gợi ý người phụ nữ làm gì?|Dùng thiết bị ở phòng khác`,n:`has stopped working|stop + V-ing: ngừng làm gì. Hiện tại hoàn thành vì bây giờ máy vẫn hỏng
there's no paper stuck inside|stuck là V3 của stick, đứng sau danh từ: giấy bị kẹt
in about twenty minutes|in + khoảng thời gian: sau bao lâu nữa`},
{v:`Chào chị. Tôi có đặt phòng ba đêm bắt đầu từ thứ Năm, nhưng tôi muốn thêm một đêm nữa.
Vâng ạ. Cho tôi xin tên anh?
Tôi là Robert Mills.
Cảm ơn anh Mills. Tiếc là phòng hiện tại của anh đã có người đặt vào Chủ nhật, nhưng tôi có thể chuyển anh sang một phòng ở tầng năm cho đêm cuối. Phòng đó nhìn ra hồ.
Nghe được đấy. Phòng có cảnh đẹp có phải trả thêm không?
Bình thường thì có, nhưng tôi sẽ miễn phí đó vì sự bất tiện này.`,q:`Người đàn ông muốn làm gì?|Ở thêm
Người phụ nữ nói đến vấn đề gì?|Một phòng không trống trong một đêm
Người phụ nữ đề nghị làm gì?|Bỏ khoản phụ phí`,n:`I'd like to add|would like to + nguyên mẫu: muốn, lịch sự hơn want
is booked on Sunday|is + V3: bị động, phòng đã được đặt
Normally there is|câu rút gọn của there is an extra charge`},
{v:`Ken, trung tâm hội nghị đã trả lời về hội nghị tháng Tư của chúng ta chưa?
Rồi, sáng nay họ gọi. Sảnh chính còn trống, nhưng chỉ chứa được hai trăm người.
Ừm, đã có hai trăm ba mươi người đăng ký rồi.
Họ còn có khu vườn cạnh sảnh. Ta có thể đặt màn hình ở đó để ai cũng xem được các bài phát biểu.
Nhưng nếu trời mưa thì sao? Thời tiết tháng Tư khó đoán lắm.
Đúng vậy. Tôi sẽ hỏi họ thuê một cái lều lớn hết bao nhiêu.`,q:`Họ đang bàn về việc gì?|Địa điểm cho một sự kiện
Sảnh chính có vấn đề gì?|Nó quá nhỏ
Người đàn ông sẽ hỏi về điều gì?|Giá thuê lều`,n:`have you heard back from|hear back from: nhận được trả lời từ ai. Hiện tại hoàn thành hỏi đã... chưa
so everyone can watch|so (that) + câu có can: để ai đó có thể
ask them how much it would cost|câu hỏi gián tiếp: không đảo, how much + it + would cost`},
{v:`Chào chị, tuần trước tôi mua máy pha cà phê này ở đây, và lần nào dùng nó cũng rò nước.
Rất tiếc về chuyện đó. Anh có biên lai không?
Có, nhưng tôi không muốn lấy lại tiền. Tôi rất thích mẫu này.
Không sao, tôi có thể đổi cho anh cái mới. Để tôi xem còn hàng không. À, hôm qua chúng tôi bán cái cuối cùng rồi, nhưng cửa hàng ở phố Oak còn vài cái.
Phố Oak nằm trên đường tôi về nhà, nên tôi sẽ ghé qua.
Tốt quá. Tôi sẽ gọi nhờ họ để riêng một cái cho anh.`,q:`Máy pha cà phê bị gì?|Nó bị rò nước
Người đàn ông muốn gì?|Một cái thay thế
Người phụ nữ sẽ làm gì tiếp theo?|Liên hệ cửa hàng khác`,n:`every time I use it|every time + câu: lần nào... cũng
I'd prefer not to get|would prefer (not) to + nguyên mẫu
ask them to set one aside|ask + người + to + nguyên mẫu. set aside = để riêng`},
{v:`Anh đã có dịp xem các đơn ứng tuyển vị trí trợ lý chưa?
Rồi. Tôi nghĩ Julia Ferris là ứng viên mạnh nhất. Cô ấy từng làm ở hai hãng luật.
Tôi đồng ý, nhưng phải tháng sau cô ấy mới bắt đầu được. Chúng ta cần người giúp vụ Henderson ngay.
Hay là thuê người tạm thời đến khi cô ấy vào làm được?
Cách đó được đấy. Chiều nay tôi sẽ gọi công ty cung ứng nhân sự.
Còn tôi sẽ báo Julia là chúng ta muốn gặp cô ấy trực tiếp.`,q:`Họ nhiều khả năng làm ở đâu?|Ở một hãng luật
Người phụ nữ lo điều gì về Julia Ferris?|Cô ấy chưa thể vào làm ngay
Người đàn ông gợi ý gì?|Thuê nhân viên tạm thời`,n:`the strongest candidate|so sánh nhất: the + tính từ ngắn + -est
can't start until next month|not... until: phải đến khi đó mới
What about hiring|What about + V-ing: gợi ý`},
{v:`Cảm ơn mọi người đã đến họp. Như các bạn biết, cuối tháng này chúng ta chuyển sang tòa nhà Grant.
Nhóm của tôi có đủ chỗ để hàng mẫu không?
Có, có một phòng kho ngay cạnh khu của nhóm bạn. Ana, kế hoạch đóng gói đến đâu rồi?
Tôi đã đặt thùng, thứ Tư sẽ giao tới. Tôi cũng sẽ phát nhãn để mọi người đánh dấu đồ của mình.
Tuyệt. Bên chuyển đồ yêu cầu chúng ta đóng gói xong hết trước ngày 27.
Vậy thì hôm nay tôi sẽ gửi email nhắc nhân viên.`,q:`Cuộc nói chuyện chủ yếu về gì?|Việc dời văn phòng
Cái gì sẽ đến vào thứ Tư?|Các thùng hàng
Hôm nay sẽ làm việc gì?|Gửi lời nhắc`,n:`we're moving|hiện tại tiếp diễn nói kế hoạch đã chốt
have everything packed|have + vật + V3: cho việc gì được làm xong
by the 27th|by + mốc: chậm nhất là`},
{v:`Mei, bốn giờ chị có đến buổi trình diễn sản phẩm không?
Tôi cũng muốn, nhưng anh đã thấy hàng khách dưới tầng chưa?
Ồ, đông thế à? Tôi tưởng đợt giảm giá kết thúc hôm qua rồi.
Họ kéo dài đến hết cuối tuần. Tôi đã nói với ông Davis là tôi sẽ đứng quầy thu ngân đến sáu giờ.
Tôi hiểu rồi. Nếu chị muốn, tôi quay lại buổi trình diễn cho chị.
Thế thì tốt quá. Tôi cần nắm các tính năng mới trước thứ Hai.`,q:`Người phụ nữ ngụ ý gì khi nói "anh đã thấy hàng khách dưới tầng chưa"?|Cô ấy quá bận nên không dự được
Người phụ nữ nói gì về đợt giảm giá?|Nó được kéo dài
Người đàn ông đề nghị làm gì?|Quay lại buổi trình diễn`,n:`are you coming|hiện tại tiếp diễn hỏi kế hoạch gần
I told Mr. Davis I'd stay|câu tường thuật: will lùi thành would ('d)
if you'd like|nếu bạn muốn, cách đề nghị lịch sự`},
{v:`Cuộc họp với khách bắt đầu lúc mười một rưỡi, vậy ta nên đi chuyến nào?
Đi mất khoảng một tiếng rưỡi. Chuyến 9:50 thì rủi ro quá.
Còn chuyến 8:15 thì hơi sớm với tôi. Tám rưỡi tôi phải đưa con trai đến trường.
Vậy chỉ còn một lựa chọn. Để tôi mua vé trên mạng luôn.
Cảm ơn anh. Anh lấy giúp biên lai nhé? Ta cần nó để làm báo cáo chi phí.`,q:`Nhìn bảng. Họ sẽ ra sân ga nào?|Sân ga 4
Vì sao người phụ nữ không đi được chuyến sớm nhất?|Cô ấy phải đưa con đến trường
Người phụ nữ nhờ người đàn ông lấy gì?|Biên lai`,n:`would be too risky|would + nguyên mẫu: phỏng đoán. too + tính từ: quá mức
have to drop my son off|have to: phải. drop off = đưa đến rồi thả xuống
Could you also get|Could you + nguyên mẫu: nhờ lịch sự`},
{v:`Chào Tom. Tôi đã xem bản đầu tiên của trang web mới, màu sắc trông rất đẹp.
Cảm ơn chị. Chị có muốn tôi đổi gì không?
À, trang có thực đơn bữa trưa khó đọc trên điện thoại. Đa số khách của chúng tôi xem bằng điện thoại.
Tôi có thể làm chữ to hơn và bỏ bớt ảnh.
Nhưng giữ ảnh các món tráng miệng nhé. Mọi người thích lắm.
Vâng. Tôi sẽ gửi chị bản đã sửa trước thứ Năm.`,q:`Người phụ nữ nhiều khả năng làm ở đâu?|Ở một nhà hàng
Người phụ nữ nói đến vấn đề gì?|Một trang khó đọc
Trước thứ Năm người đàn ông sẽ làm gì?|Gửi bản thiết kế đã cập nhật`,n:`anything you'd like me to change|would like + người + to + nguyên mẫu. Lược that trước you
is hard to read|be + tính từ + to + nguyên mẫu: khó để đọc
make the text larger|make + vật + tính từ: làm cho cái gì thế nào`},
{v:`Sandra, tôi vừa nói chuyện điện thoại với nhà cung cấp xong. Gạch cho sảnh khách sạn phải đến ngày mười lăm mới tới.
Trễ một tuần rồi. Khách sạn muốn mở lại vào ngày hai mươi.
Tôi biết. Ta có thể hỏi nhà cung cấp khác, nhưng gạch của họ màu hơi khác.
Chủ khách sạn yêu cầu rất rõ về màu. Đừng mạo hiểm.
Vậy ta nên làm xong phòng khách trước rồi làm sảnh sau cùng.
Hợp lý đấy. Chiều nay tôi sẽ sửa lịch làm việc và gửi cho cả đội.`,q:`Họ nhiều khả năng làm trong ngành nào?|Xây dựng
Vì sao người phụ nữ không muốn dùng nhà cung cấp khác?|Màu sẽ không khớp
Chiều nay người phụ nữ sẽ làm gì?|Cập nhật lịch`,n:`I just got off the phone|just + quá khứ: vừa mới. get off the phone = nói chuyện xong
won't get here until|won't... until: phải đến... mới
Let's not risk it|Let's not + nguyên mẫu: đừng làm gì`},
{v:`Chào chị, tôi muốn mượn hai cuốn này, nhưng máy báo thẻ của tôi hết hạn.
Để tôi xem. Đúng rồi, hết hạn tuần trước. Tôi gia hạn cho anh ngay được. Tôi chỉ cần xem giấy tờ có địa chỉ hiện tại của anh.
Hóa đơn điện thoại được không? Tôi có một cái trong điện thoại.
Được ạ. À, cuốn cẩm nang du lịch này là sách tra cứu nên không được mang ra khỏi tòa nhà. Nhưng anh cứ tự nhiên chép vài trang.
Ồ, tôi hiểu rồi. Máy photocopy ở đâu ạ?
Ở tầng trên, cạnh chỗ tạp chí.`,q:`Họ đang ở đâu?|Ở thư viện
Người phụ nữ yêu cầu người đàn ông cho xem gì?|Giấy tờ chứng minh địa chỉ
Người phụ nữ nói gì về cuốn cẩm nang du lịch?|Nó phải ở lại trong tòa nhà`,n:`my card has expired|hiện tại hoàn thành: đã hết hạn, giờ không dùng được. Có last week thì đổi sang expired
so it can't leave|so + câu: chỉ kết quả
you're welcome to copy|be welcome to + nguyên mẫu: cứ tự nhiên làm gì`},
{v:`Chào anh, tôi là Denise ở công ty kế toán Alder. Tôi đã đặt bữa trưa cho ba mươi người vào thứ Năm, nhưng có vẻ sẽ có bốn mươi người đến.
Không vấn đề gì, miễn là chúng tôi biết trước ngày mai. Chị muốn thêm các món như cũ chứ?
Vâng, nhưng anh thêm vài món chay được không? Một số nhân viên mới của chúng tôi không ăn thịt.
Được ạ. Mì rau củ của chúng tôi rất được ưa chuộng. Chiều nay tôi sẽ gửi chị giá mới qua email.
Tốt quá. Và thứ Năm xin dùng lối vào bên hông. Bậc thềm phía trước đang được sửa.`,q:`Vì sao người phụ nữ gọi?|Để thay đổi đơn đặt
Người phụ nữ yêu cầu gì?|Các món không có thịt
Người phụ nữ nói gì về bậc thềm phía trước?|Chúng đang được sửa`,n:`it looks like forty are coming|it looks like + câu: có vẻ như
as long as we know|as long as + hiện tại đơn: miễn là
are being repaired|are being + V3: bị động tiếp diễn, đang được sửa`},
{v:`Chúng ta đã nhận được những đánh giá đầu tiên về ứng dụng tập thể dục. Nhìn chung mọi người thích, nhưng nhiều người nói đăng ký mất quá nhiều thời gian.
Tôi không ngạc nhiên. Ngay từ đầu ta hỏi quá nhiều thông tin.
Đúng. Hay là ta chỉ hỏi tên và địa chỉ email, phần còn lại thu thập sau?
Tôi thích cách đó. Bao lâu thì nhóm anh sửa xong?
Hôm nay là thứ Ba, vậy... cuối tuần này nhé?
Tuyệt. Vậy tôi có thể nhắc đến nó trong bản tin thứ Hai.`,q:`Người dùng phàn nàn điều gì?|Đăng ký chậm
Người đàn ông gợi ý gì?|Hỏi ít thông tin hơn
Thứ Hai người phụ nữ sẽ làm gì?|Thông báo một thay đổi`,n:`it takes too long to sign up|it takes + thời gian + to + nguyên mẫu: mất bao lâu để
What if we only ask|What if + câu: hay là, nếu... thì sao
How soon could|How soon: bao lâu nữa thì, hỏi việc tương lai`},
{v:`Chào anh, tôi muốn đóng khung bức ảnh này. Đây là quà cho bố mẹ tôi.
Ảnh đẹp quá. Chúng tôi có khung gỗ và khung kim loại. Với cỡ ảnh này, khung gỗ có giá từ sáu mươi đô la.
Gỗ sẫm màu chắc sẽ đẹp. Thứ Sáu tôi đến lấy được không?
À, tuần này là tuần trước kỳ nghỉ lễ.
Ồ, đúng rồi. Chắc anh có nhiều đơn lắm.
Vâng. Nhưng nếu chị chọn một khung làm sẵn trên tường kia thì hôm nay chị mang về được luôn.
Vậy để tôi xem mấy cái đó.`,q:`Người phụ nữ muốn mua gì?|Một cái khung
Người đàn ông ngụ ý gì khi nói "tuần này là tuần trước kỳ nghỉ lễ"?|Không thể làm xong đơn trước thứ Sáu
Người phụ nữ nhiều khả năng sẽ làm gì tiếp theo?|Xem vài sản phẩm`,n:`have this photograph framed|have + vật + V3: nhờ người khác làm
You must have a lot of orders|must + nguyên mẫu: chắc hẳn là
if you choose..., you could take|điều kiện: if + hiện tại, could + nguyên mẫu`},
{v:`Rina, chị đặt phòng cho buổi đào tạo thứ Tư chưa?
Chưa. Chúng ta có mười người, cộng thêm người hướng dẫn, vậy là mười một.
Ta cũng cần chiếu slide nữa.
Vậy thì phòng nhỏ nhất không dùng được. Tôi không muốn lấy phòng lớn, vì các nhóm khác có thể cần.
Nghĩ chu đáo đấy. Chị nhờ bếp chuẩn bị ít cà phê và nước nhé?
Xong rồi. Họ sẽ mang lên lúc chín rưỡi.`,q:`Nhìn bảng. Người phụ nữ nhiều khả năng đặt phòng nào?|Phòng Cedar
Thứ Tư có việc gì?|Một buổi đào tạo
Người phụ nữ đã làm việc gì rồi?|Sắp xếp đồ uống`,n:`There will be ten of us|there will be: sẽ có. ten of us = mười người chúng ta
I'd rather not take|would rather not + nguyên mẫu: không muốn lắm
may need them|may + nguyên mẫu: có thể, chưa chắc`}];
const P4V=[
{v:`Chào ông Ramos.|Đây là phòng nha khoa của bác sĩ Patel, gọi để nhắc ông về lịch hẹn lúc hai giờ ngày mai.|Xin đến sớm mười lăm phút để điền mẫu bệnh nhân mới.|Ngoài ra, bãi đậu xe thường ngày của chúng tôi tuần này đóng để sửa, nên xin dùng nhà để xe ở phố Elm.|Nếu ông cần đổi lịch, hãy gọi cho chúng tôi trước năm giờ chiều nay.`,q:`Mục đích của tin nhắn là gì?|Để xác nhận lịch hẹn
Vì sao người nghe nên đến sớm?|Để điền giấy tờ
Người nói cho biết gì về bãi đậu xe?|Nó tạm thời đóng cửa`,n:`to remind you of|remind + người + of + việc: nhắc ai về việc gì
fifteen minutes early to fill out|to + nguyên mẫu chỉ mục đích
If you need to reschedule, call us|if + hiện tại đơn, vế sau là mệnh lệnh`},
{v:`Quý khách chú ý.|Cảm ơn quý khách đã đến siêu thị Greenway.|Trong hai tiếng tới, mọi loại trái cây tươi giảm ba mươi phần trăm.|Và đừng quên đăng ký thẻ hội viên miễn phí tại quầy dịch vụ khách hàng.|Hội viên được giảm giá đặc biệt mỗi tuần và nhận phiếu năm đô la vào ngày sinh nhật.|Cửa hàng sẽ đóng cửa lúc chín giờ tối nay, sớm hơn thường lệ một tiếng, vì đợt kiểm kê hàng hằng năm.`,q:`Mặt hàng nào đang giảm giá?|Trái cây
Người nghe có thể làm gì ở quầy dịch vụ khách hàng?|Đăng ký hội viên
Vì sao cửa hàng đóng cửa sớm?|Nhân viên sẽ kiểm kê hàng`,n:`Thank you for visiting|thank you for + V-ing
don't forget to sign up|forget to + nguyên mẫu: quên phải làm
one hour earlier than usual|so sánh hơn earlier than, đặt khoảng chênh lệch ở trước`},
{v:`Chào buổi tối mọi người, chào mừng đến với bữa tối thường niên của Hiệp hội Doanh nghiệp nhỏ.|Tôi rất hân hạnh giới thiệu diễn giả tối nay, Marcus Bell.|Ông Bell mở tiệm bánh đầu tiên mười lăm năm trước với chỉ hai nhân viên.|Ngày nay ông sở hữu mười hai cửa hàng trên khắp cả nước.|Tối nay ông sẽ nói về cách giữ chân nhân viên giỏi, một thách thức với nhiều người chúng ta.|Sau bài nói, ông sẽ ký tặng cuốn sách mới ở gần lối vào.|Xin cùng tôi chào đón Marcus Bell.`,q:`Buổi nói chuyện diễn ra ở đâu?|Ở bữa tối của một hiệp hội
Ông Bell sẽ nói về điều gì?|Giữ chân nhân viên
Sau bài nói sẽ có gì?|Buổi ký tặng sách`,n:`opened his first bakery fifteen years ago|ago đi với quá khứ đơn
which is a challenge|which thay cho cả ý phía trước
he'll be signing|will be + V-ing: lúc đó sẽ đang làm`},
{v:`Chào buổi sáng, đây là bản tin giao thông bảy giờ trên Radio 88.|Tài xế đi vào trung tâm có thể gặp chậm trễ trên Quốc lộ 6, nơi hai làn đường bị đóng để làm đường.|Công việc dự kiến kéo dài đến thứ Sáu.|Nếu được, hãy đi Đại lộ Lincoln.|Và nếu bạn đi xem trận bóng tối nay, thành phố có thêm các chuyến tàu từ ga Trung tâm, nên hãy cân nhắc để xe ở nhà.|Hãy tiếp tục nghe bản tin thời tiết sau quãng nghỉ ngắn này.`,q:`Điều gì gây chậm trễ?|Việc làm đường
Người đi xem trận bóng được khuyên làm gì?|Đi phương tiện công cộng
Người nghe sẽ nghe gì tiếp theo?|Quảng cáo`,n:`Drivers heading downtown|V-ing rút gọn của who are heading
is expected to continue|be expected to + nguyên mẫu: dự kiến sẽ
consider leaving|consider + V-ing: cân nhắc làm gì`},
{v:`Chào mừng đến với nhà máy sô cô la Harbor.|Tôi tên là Nina, hôm nay tôi sẽ hướng dẫn các bạn.|Chuyến tham quan kéo dài khoảng bốn mươi lăm phút.|Trước tiên, chúng ta xem một phim ngắn về lịch sử công ty.|Sau đó chúng ta đi qua khu sản xuất, ở đó các bạn phải đội mũ trùm tóc mà tôi đang phát đây.|Xin đừng chụp ảnh ở đó, vì máy móc được thiết kế riêng cho chúng tôi.|Cuối buổi, các bạn có thể tự làm một thanh sô cô la để mang về.`,q:`Người nghe sẽ làm gì trước tiên?|Xem phim
Người nói đang phát gì cho người nghe?|Mũ trùm tóc
Điều gì không được phép trong khu sản xuất?|Chụp ảnh`,n:`the hair covers I'm handing out|lược which/that trước I'm. hand out = phát
as our machines are|as + câu: vì
make your own chocolate bar to take home|to + nguyên mẫu: để mang về`},
{v:`Cảm ơn mọi người đã đến dù báo gấp.|Tôi có tin vui.|Ứng dụng giao hàng của chúng ta đã giành giải thưởng đổi mới của khu vực.|Tôi muốn cảm ơn tất cả những người đã làm muộn để sửa các lỗi phút chót.|Nhờ giải thưởng, nhiều người đang tải ứng dụng, và nhóm hỗ trợ khách hàng nhận số cuộc gọi gấp đôi.|Vì vậy, trong hai tuần tới, tôi cần người tình nguyện từ các phòng khác giúp trả lời câu hỏi qua chat.|Nếu bạn quan tâm, hãy gặp Priya sau cuộc họp.|Cô ấy đã soạn sẵn một bản hướng dẫn ngắn.`,q:`Tin vui là gì?|Một sản phẩm được giải thưởng
Người nói nhắc đến vấn đề gì?|Có quá nhiều cuộc gọi của khách
Người nghe quan tâm thì nên làm gì?|Nói chuyện với Priya`,n:`everyone who worked late|who nối để tả everyone
twice as many calls|twice as many + danh từ số nhiều: nhiều gấp đôi
because of the award|because of + danh từ, because + câu`},
{v:`Khu vườn của bạn chưa được chăm sóc xứng đáng?|Hãy để Bright Leaf giúp.|Suốt hai mươi năm, Bright Leaf Gardening đã thiết kế và chăm sóc vườn khắp vùng Dayton.|Điều gì làm chúng tôi khác biệt?|Chúng tôi đến tận nhà và lập kế hoạch hợp với đất, ngân sách và thời gian rảnh của bạn.|Và chỉ trong tháng này, lần đến đầu tiên được miễn phí.|Hãy vào trang web để xem ảnh công việc của chúng tôi và đọc ý kiến khách hàng.`,q:`Loại hình kinh doanh nào được quảng cáo?|Dịch vụ làm vườn
Công ty này có gì đặc biệt?|Lập kế hoạch riêng cho từng khách
Tháng này có ưu đãi gì?|Miễn phí lần đến đầu tiên`,n:`Let Bright Leaf help|let + người + nguyên mẫu: để ai làm gì
For twenty years, ... has designed|for + khoảng thời gian đi với hiện tại hoàn thành
what our customers are saying|what + câu: điều mà, làm tân ngữ của read`},
{v:`Hành khách chuyến bay 407 của Skyline Airways đi Denver xin chú ý.|Do trục trặc kỹ thuật, chuyến bay này sẽ khởi hành từ cổng 22 thay vì cổng 9.|Chúng tôi sẽ dùng một máy bay khác, hơi nhỏ hơn.|Vì vậy chúng tôi cần ba hành khách sẵn lòng đi chuyến sau.|Đổi lại, quý khách sẽ nhận phiếu du lịch hai trăm đô la.|Nếu quan tâm, xin gặp nhân viên ở cổng 22.|Khoảng ba mươi phút nữa sẽ bắt đầu lên máy bay.`,q:`Chuyến bay có gì thay đổi?|Cổng ra máy bay
Vì sao hãng bay tìm người tình nguyện?|Máy bay mới có ít ghế hơn
Người tình nguyện nhận được gì?|Phiếu du lịch`,n:`Due to a mechanical issue|due to + danh từ: do
instead of Gate 9|instead of + danh từ hoặc V-ing: thay vì
who are willing to take|be willing to + nguyên mẫu: sẵn lòng`},
{v:`Trước khi kết thúc, ta nói về cuốn danh mục mùa xuân.|Ảnh rất đẹp và bố cục dễ theo dõi.|Nhưng hãy nhìn trang mười hai.|Bạn có biết chiếc áo khoác giá bao nhiêu không?|Tôi đếm được sáu trang có cùng vấn đề này.|Nhà in cần tệp cuối cùng vào thứ Tư, nên ta không có nhiều thời gian.|Leo, tối nay anh xem hết từng trang và lập danh sách được không?|Rồi sáng mai tất cả chúng ta cùng sửa.`,q:`Người nói ngụ ý gì khi nói "Bạn có biết chiếc áo khoác giá bao nhiêu không"?|Thiếu giá tiền
Thứ Tư sẽ có việc gì?|Gửi tệp cho nhà in
Leo được nhờ làm gì?|Kiểm tra từng trang`,n:`Before we finish|before + hiện tại đơn, kể cả khi nói tương lai
know how much the jacket costs|câu hỏi gián tiếp: không đảo, động từ thêm -s
I've counted six pages|hiện tại hoàn thành: kết quả tính đến bây giờ`},
{v:`Chào buổi sáng, chào mừng đến với Hội nghị Kỹ năng nghề nghiệp.|Trước khi các buổi hội thảo bắt đầu, tôi có hai thông báo.|Thứ nhất, hôm nay Ruth Adler không khỏe nên buổi của cô đã bị hủy.|Nếu bạn định dự buổi đó, bạn cứ tham gia bất kỳ buổi nào khác.|Thứ hai, buổi Quản lý thời gian rất đông người dự nên sẽ chuyển sang khán phòng chính.|Bữa trưa phục vụ lúc mười hai giờ trong vườn.|Xin luôn đeo bảng tên, vì bạn cần nó để vào khu ăn trưa.`,q:`Nhìn bảng. Buổi nào đã bị hủy?|Nói trước công chúng
Vì sao một buổi bị chuyển chỗ?|Nhiều người muốn dự
Người nghe cần gì để ăn trưa?|Bảng tên`,n:`has been canceled|hiện tại hoàn thành bị động: đã bị hủy
If you were planning to attend|were planning to: đã định làm
will be served|will be + V3: bị động tương lai`},
{v:`Cảm ơn quý khách đã gọi đến Điện lực Westfield.|Văn phòng chúng tôi nghỉ lễ quốc gia và sẽ mở lại vào thứ Ba lúc tám giờ sáng. Nếu nhà hoặc cơ sở của quý khách mất điện, hãy bấm phím một để nói chuyện với đội khẩn cấp.|Để xem số dư hoặc thanh toán, hãy bấm phím hai, hoặc vào trang web của chúng tôi bất cứ lúc nào.|Xin lưu ý địa chỉ thanh toán của chúng tôi đã thay đổi.|Địa chỉ mới được in ở mặt sau hóa đơn tháng này.`,q:`Vì sao văn phòng đóng cửa?|Vì là ngày lễ
Vì sao người nghe nên bấm phím một?|Để báo mất điện
Cái gì đã thay đổi?|Địa chỉ thanh toán`,n:`If you have lost power|if + hiện tại hoàn thành, vế sau là câu mệnh lệnh (press one)
To check your account balance|to + nguyên mẫu đứng đầu câu: để làm gì
is printed on the back|is + V3: bị động hiện tại`},
{v:`Chào buổi sáng cả đội.|Trước khi bắt đầu, tôi nhắc vài việc.|Mười giờ có chuyến giao thép, nên xin giữ trống cổng phía bắc.|Thứ hai, sáng mai thanh tra thành phố sẽ đến đây.|Cô ấy sẽ kiểm tra xem mọi thang và dây điện có còn tốt không, nên hãy xem lại thiết bị của mình trước khi về nhà hôm nay.|Cuối cùng, chiều nay trời sẽ rất nóng.|Tôi đã để thêm nước trong xe moóc, và tôi muốn mọi người nghỉ mười phút mỗi giờ.`,q:`Người nghe nhiều khả năng là ai?|Công nhân xây dựng
Người nghe được yêu cầu làm gì trước khi về?|Kiểm tra thiết bị của mình
Người nói cho biết gì về buổi chiều?|Trời sẽ nóng`,n:`keep the north gate clear|keep + vật + tính từ: giữ cho thế nào
it's going to be very hot|be going to: dự đoán có căn cứ
I want everyone to take|want + người + to + nguyên mẫu`},
{v:`Chào mừng trở lại với Smart Steps, podcast dành cho những người tự kinh doanh.|Hôm nay chúng ta nói về đánh giá của khách hàng.|Bạn có biết đa số người mua đọc đánh giá trước khi đến một cửa hàng mới không?|Khách mời của tôi là Alan Pierce, chủ ba cửa hàng đồ chơi.|Năm ngoái, Alan bắt đầu trả lời từng đánh giá trên mạng, dù tốt hay xấu, và doanh số của anh tăng một phần tư.|Lát nữa, anh sẽ kể làm sao anh có thời gian.|Nhưng trước hết, vài lời về chương trình tuần sau, sẽ được ghi trực tiếp ở Portland.|Vé có bán trên trang web của chúng tôi.`,q:`Podcast này dành cho ai?|Chủ doanh nghiệp
Năm ngoái Alan Pierce bắt đầu làm gì?|Trả lời đánh giá trên mạng
Chương trình tuần sau có gì đặc biệt?|Có khán giả trực tiếp`,n:`people who run their own business|who nối để tả people. run = điều hành
started answering|start + V-ing hoặc to + nguyên mẫu đều được
went up by a quarter|go up by: tăng thêm bao nhiêu`},
{v:`Chào Carla.|Ben ở cửa hàng trung tâm đây.|Tôi đang xem lịch làm việc tuần sau, và thấy tối thứ Bảy chị chỉ xếp hai người.|Carla, thứ Bảy có lễ hội đường phố.|Năm ngoái, khách xếp hàng ngoài cửa đến mười giờ đêm.|Tôi biết Jin và Maria đã xin làm thêm giờ, nên chị có thể bắt đầu từ hai người đó.|Xin gửi tôi lịch mới trước khi chị về tối nay, vì ngày mai tôi phải dán lên.`,q:`Tin nhắn chủ yếu về gì?|Lịch làm việc
Vì sao người nói bảo "thứ Bảy có lễ hội đường phố"?|Để gợi ý rằng cần thêm nhân viên
Người nói nhờ người nghe làm gì hôm nay?|Gửi lịch đã sửa`,n:`people were waiting|quá khứ tiếp diễn: lúc đó đang xếp hàng đợi
asked for extra hours|ask for + danh từ: xin cái gì
before you leave tonight|before + hiện tại đơn, không dùng will`},
{v:`Tôi là Tara Boyle với tin tức địa phương buổi trưa.|Hội chợ Vườn Xuân, vốn dự kiến vào thứ Năm, đã được dời vì thời tiết.|Hội chợ giờ sẽ tổ chức vào ngày ấm nhất trong tuần, nên bạn cứ để ô ở nhà.|Hơn năm mươi người làm vườn sẽ bán cây và tư vấn.|Chỗ đậu xe gần công viên có hạn, nên thành phố có xe đưa đón miễn phí từ sân vận động.|Hãy ở lại với chúng tôi, vì sau tin thể thao tôi sẽ nói chuyện với người tổ chức hội chợ năm nay.`,q:`Nhìn bảng. Hội chợ sẽ diễn ra khi nào?|Vào thứ Bảy
Thành phố cung cấp gì?|Phương tiện đi lại miễn phí
Người nói sẽ làm gì sau tin thể thao?|Thực hiện một cuộc phỏng vấn`,n:`which was planned for Thursday|which... giữa hai dấu phẩy: bổ sung thông tin
the warmest day of the week|so sánh nhất: the + -est
will now be held|will be + V3: bị động. held là V3 của hold`}];
/* Chép chính tả: bản dịch từng câu */
const DICTV=[
`Cuộc họp bắt đầu lúc chín giờ.|Xin ký vào mẫu đơn.|Tôi để quên chìa khóa trên bàn.|Cô ấy làm ở phòng kinh doanh.|Bạn gửi tệp cho tôi được không?|Cửa hàng đóng cửa vào Chủ nhật.|Anh ấy lỡ chuyến bay sáng nay.|Chúng tôi cần thêm ghế trong phòng này.`,
`Bạn sẽ làm gì với chuyện đó?|Đáng lẽ tôi nên gọi bạn sớm hơn.|Để tôi kiểm tra giúp bạn.|Bạn đã có dịp xem nó chưa?|Giờ này xe cộ đông lắm.|Anh ấy phụ trách tất cả tài khoản của chúng tôi.|Bạn lấy nó trên đường về nhà được không?|Kết quả tốt hơn tôi nghĩ rất nhiều.`,
`Tàu khởi hành lúc tám giờ mười lăm.|Tổng cộng của bạn là bốn mươi đô la.|Văn phòng ở tầng mười ba.|Tuần trước chúng tôi nhận được ba mươi đơn ứng tuyển.|Đợt giảm giá kết thúc ngày hai mươi mốt tháng Năm.|Hội nghị sẽ kéo dài ba ngày rưỡi.|Gọi số máy lẻ 402 để được giúp đỡ.|Giá đã tăng mười lăm phần trăm.`,
`Khi nào có cuốn danh mục mới?|Ai chịu trách nhiệm đặt đồ dùng?|Sao ta không đi taxi nhỉ?|Bạn vẫn chưa xong báo cáo à?|Bạn có muốn gặp vào buổi sáng hơn không?|Bao lâu có một chuyến xe buýt?|Bạn đã đặt phòng rồi phải không?|Tôi không chắc giấy dự trữ được để ở đâu.`,
`Tôi gọi để xác nhận chỗ đã đặt tối thứ Sáu.|Nhà cung cấp báo rằng linh kiện sẽ trễ một tuần.|Tôi rất sẵn lòng dẫn bạn đi xem tòa nhà.|Có thể chúng ta phải thuê vài nhân viên tạm thời.|Hãy hỏi khách hàng xem màu này có được không.|Chiều nay tôi sẽ gửi email nhắc mọi người.|Máy chiếu trong phòng họp không hoạt động.|Có thể lùi hạn chót lại được không?`,
`Cảm ơn bạn đã gọi đến Trung tâm Y tế Northside.|Hành khách xin ra cổng mười hai để lên máy bay.|Thư viện sẽ đóng cửa để sửa chữa cho đến khi có thông báo mới.|Hội viên được giảm giá đặc biệt quanh năm.|Trước khi bắt đầu tham quan, xin đội mũ bảo hộ.|Nếu bạn muốn làm tình nguyện, xin gặp tôi sau cuộc họp.|Tài xế có thể gặp chậm trễ do làm đường.|Tôi rất hân hạnh giới thiệu diễn giả khách mời của chúng ta.`];
