// Luyện dịch theo 42 chủ đề từ vựng (cùng thứ tự với vocab.js). s: tiếng Anh (/ cách khác)|tiếng Việt. p: đoạn văn [Anh, Việt]
const TRANS = [
{s:`The printer is out of paper.|Máy in hết giấy rồi.
My colleague is busy this morning.|Đồng nghiệp của tôi bận sáng nay.
Please put the documents in the top drawer.|Xin hãy để tài liệu vào ngăn kéo trên cùng.
The manager is available this afternoon.|Quản lý rảnh chiều nay.
We need to order office supplies.|Chúng ta cần đặt đồ dùng văn phòng.`,
p:[`The office is busy today. An assistant is copying documents, and two employees are installing new equipment. The manager checks the schedule on her desk. Every task must be completed before lunch.`,`Văn phòng hôm nay bận rộn. Một trợ lý đang sao chép tài liệu, và hai nhân viên đang lắp đặt thiết bị mới. Người quản lý xem lịch trình trên bàn của mình. Mọi nhiệm vụ phải được hoàn thành trước bữa trưa.`]},
{s:`The meeting was postponed until Friday.|Cuộc họp bị hoãn đến thứ sáu.
Please remind me of the deadline.|Xin hãy nhắc tôi về hạn chót.
We discussed the budget yesterday.|Hôm qua chúng tôi đã thảo luận về ngân sách.
She will give a presentation at the conference.|Cô ấy sẽ thuyết trình tại hội nghị.
I agree with your decision.|Tôi đồng ý với quyết định của bạn.`,
p:[`The weekly meeting has been rescheduled. It will now begin at ten o'clock on Thursday. The first item on the agenda is the new project. Each attendee will receive a handout, so please do not print your own copy.`,`Cuộc họp hằng tuần đã được dời lịch. Bây giờ nó sẽ bắt đầu lúc mười giờ thứ năm. Mục đầu tiên trong chương trình họp là dự án mới. Mỗi người tham dự sẽ nhận một tài liệu phát tay, vì vậy xin đừng tự in bản của mình.`]},
{s:`Please reply to this email immediately.|Xin hãy trả lời email này ngay lập tức.
I forgot to attach the file.|Tôi quên đính kèm tệp.
Could you forward the message to me?|Bạn có thể chuyển tiếp tin nhắn cho tôi không?
We informed the customers of the change.|Chúng tôi đã thông báo cho khách hàng về sự thay đổi.
I am still waiting for a response.|Tôi vẫn đang chờ câu trả lời.`,
p:[`Thank you for your inquiry regarding our prices. I have attached a list of our products. If you would like to place an order, please contact me by phone or reply to this email. You will receive a confirmation within one day.`,`Cảm ơn bạn đã hỏi thông tin về giá của chúng tôi. Tôi đã đính kèm danh sách sản phẩm. Nếu bạn muốn đặt hàng, xin hãy liên hệ với tôi qua điện thoại hoặc trả lời email này. Bạn sẽ nhận được xác nhận trong vòng một ngày.`]},
{s:`She applied for the position last week.|Cô ấy đã nộp đơn cho vị trí đó tuần trước.
The job requires five years of experience.|Công việc đòi hỏi năm năm kinh nghiệm.
We will interview three candidates tomorrow.|Ngày mai chúng tôi sẽ phỏng vấn ba ứng viên.
Please send your resume before Friday.|Xin hãy gửi sơ yếu lý lịch trước thứ sáu.
He is eligible for the position.|Anh ấy đủ điều kiện cho vị trí này.`,
p:[`Our company is hiring a sales assistant. Applicants must have a college degree and two years of experience. The salary is competitive. To apply, please submit your application and a letter of reference. Qualified candidates will be contacted for an interview.`,`Công ty chúng tôi đang tuyển một trợ lý bán hàng. Người nộp đơn phải có bằng đại học và hai năm kinh nghiệm. Mức lương cạnh tranh. Để ứng tuyển, xin hãy nộp đơn và một thư giới thiệu. Các ứng viên đủ năng lực sẽ được liên hệ để phỏng vấn.`]},
{s:`He was promoted to manager last year.|Anh ấy được thăng chức lên quản lý năm ngoái.
The company offers health insurance.|Công ty cung cấp bảo hiểm y tế.
She will retire next month.|Cô ấy sẽ nghỉ hưu tháng tới.
We need to find a replacement soon.|Chúng ta cần sớm tìm người thay thế.
Employees are evaluated every year.|Nhân viên được đánh giá mỗi năm.`,
p:[`Ms. Lane will retire in June after thirty years with the company. Her replacement is Mr. Cho, who was transferred from the Busan branch. During his training, he will work with the personnel department. We encourage everyone to welcome him.`,`Bà Lane sẽ nghỉ hưu vào tháng sáu sau ba mươi năm làm việc với công ty. Người thay thế bà là ông Cho, người được chuyển từ chi nhánh Busan. Trong thời gian đào tạo, ông sẽ làm việc với phòng nhân sự. Chúng tôi khuyến khích mọi người chào đón ông.`]},
{s:`I would like to return this item.|Tôi muốn trả lại món hàng này.
Please keep your receipt.|Xin hãy giữ hóa đơn.
Customers can request a full refund.|Khách hàng có thể yêu cầu hoàn tiền đầy đủ.
This brand is too expensive for me.|Thương hiệu này quá đắt đối với tôi.
The store offers a discount on all merchandise.|Cửa hàng giảm giá cho tất cả hàng hóa.`,
p:[`Yesterday I purchased a jacket at a department store. The price was low because I had a coupon. When I got home, I found that it was the wrong size. The cashier was very kind. She let me exchange it, and I did not need to pay more.`,`Hôm qua tôi đã mua một chiếc áo khoác ở một cửa hàng bách hóa. Giá thấp vì tôi có phiếu giảm giá. Khi về đến nhà, tôi phát hiện nó sai cỡ. Nhân viên thu ngân rất tử tế. Cô ấy cho tôi đổi nó, và tôi không cần trả thêm tiền.`]},
{s:`Your package will be delivered tomorrow.|Gói hàng của bạn sẽ được giao ngày mai.
This product is out of stock.|Sản phẩm này hết hàng.
You can track your order online.|Bạn có thể theo dõi đơn hàng trên mạng.
We apologize for the delay.|Chúng tôi xin lỗi vì sự chậm trễ.
The boxes are stored in the warehouse.|Các thùng hàng được cất trong nhà kho.`,
p:[`Thank you for your order. Your shipment left our warehouse this morning. Delivery usually takes two days, but there may be a short delay because of the weather. Some of the items are fragile, so please open the package carefully.`,`Cảm ơn đơn hàng của bạn. Lô hàng của bạn đã rời nhà kho sáng nay. Việc giao hàng thường mất hai ngày, nhưng có thể chậm một chút vì thời tiết. Một số món hàng dễ vỡ, vì vậy xin hãy mở gói hàng cẩn thận.`]},
{s:`I would like to make a reservation for two.|Tôi muốn đặt chỗ cho hai người.
The chef uses fresh ingredients.|Đầu bếp dùng nguyên liệu tươi.
Do you have any vegetarian meals?|Bạn có món chay nào không?
Breakfast is served until ten.|Bữa sáng được phục vụ đến mười giờ.
We hired a catering company for the banquet.|Chúng tôi đã thuê một công ty cung cấp tiệc cho bữa tiệc lớn.`,
p:[`The new restaurant on Park Street serves Italian cuisine. The menu is short, but every meal is delicious. My favorite appetizer is the tomato soup. The servers are friendly, and beverages are free before six. You should reserve a table because it is always full.`,`Nhà hàng mới trên đường Park phục vụ ẩm thực Ý. Thực đơn ngắn, nhưng món nào cũng ngon. Món khai vị tôi thích nhất là súp cà chua. Nhân viên phục vụ thân thiện, và đồ uống miễn phí trước sáu giờ. Bạn nên đặt bàn trước vì nhà hàng luôn kín chỗ.`]},
{s:`The flight to Seoul departs from gate 12.|Chuyến bay đến Seoul khởi hành từ cổng 12.
Passengers must show their passports.|Hành khách phải xuất trình hộ chiếu.
My luggage did not arrive.|Hành lý của tôi không đến.
I would like an aisle seat.|Tôi muốn một ghế cạnh lối đi.
She travels abroad on business.|Cô ấy đi nước ngoài công tác.`,
p:[`Attention, passengers on flight 208 to Tokyo. The departure time has changed. Boarding will now begin at three o'clock at gate 9. Please have your passport and boarding pass ready. If you have a connecting flight, speak to an agent at the gate.`,`Xin quý khách trên chuyến bay 208 đến Tokyo chú ý. Giờ khởi hành đã thay đổi. Việc lên máy bay bây giờ sẽ bắt đầu lúc ba giờ tại cổng 9. Xin chuẩn bị sẵn hộ chiếu và thẻ lên máy bay. Nếu quý khách có chuyến bay nối chuyến, hãy nói chuyện với nhân viên tại cổng.`]},
{s:`The hotel is located near the station.|Khách sạn nằm gần nhà ga.
All the seats are occupied.|Tất cả chỗ ngồi đều có người.
Guests receive a complimentary breakfast.|Khách được tặng bữa sáng miễn phí.
Let's meet in the lobby at eight.|Chúng ta gặp nhau ở sảnh lúc tám giờ nhé.
The conference room can accommodate fifty people.|Phòng hội nghị có thể chứa năm mươi người.`,
p:[`The Grand Lake Hotel is a comfortable place to stay overnight. It is conveniently located next to the lake. Each suite has a large bed and a view of the water. Guests can use the fitness facility for free. For clean towels, call housekeeping.`,`Khách sạn Grand Lake là một nơi thoải mái để nghỉ qua đêm. Nó nằm ở vị trí thuận tiện cạnh hồ. Mỗi phòng hạng sang có một chiếc giường lớn và tầm nhìn ra mặt nước. Khách có thể dùng phòng thể dục miễn phí. Để có khăn sạch, hãy gọi bộ phận buồng phòng.`]},
{s:`I was stuck in traffic for an hour.|Tôi bị kẹt xe một tiếng.
She commutes by train every day.|Cô ấy đi làm bằng tàu mỗi ngày.
The bridge is under construction.|Cây cầu đang được xây dựng.
Turn left at the next intersection.|Rẽ trái ở giao lộ tiếp theo.
There is no parking in front of the building.|Không được đỗ xe trước tòa nhà.`,
p:[`The Main Street bridge will be closed for repairs this weekend. Drivers should take an alternate route to avoid delays. Public transportation will be free on both days. Pedestrians can still cross the river by the old bridge, which is within walking distance.`,`Cây cầu đường Main sẽ đóng cửa để sửa chữa cuối tuần này. Người lái xe nên đi tuyến đường khác để tránh chậm trễ. Phương tiện công cộng sẽ miễn phí trong cả hai ngày. Người đi bộ vẫn có thể qua sông bằng cây cầu cũ, cách đó một quãng đi bộ.`]},
{s:`The apartment is fully furnished.|Căn hộ có đầy đủ nội thất.
You must pay a deposit before you move in.|Bạn phải trả tiền cọc trước khi chuyển vào.
The lease ends in August.|Hợp đồng thuê kết thúc vào tháng tám.
It is a quiet residential area.|Đó là một khu dân cư yên tĩnh.
Our company will relocate to Da Nang.|Công ty chúng tôi sẽ chuyển đến Đà Nẵng.`,
p:[`We have a spacious apartment for rent in a quiet neighborhood. The kitchen is new, and the property is adjacent to a park. The monthly rent is 800 dollars, and utility bills are not included. Tenants must sign a one-year lease and pay a security deposit.`,`Chúng tôi có một căn hộ rộng rãi cho thuê trong một khu dân cư yên tĩnh. Nhà bếp còn mới, và khu nhà nằm cạnh công viên. Tiền thuê hằng tháng là 800 đô la, chưa bao gồm hóa đơn điện nước. Người thuê phải ký hợp đồng một năm và trả tiền đặt cọc.`]},
{s:`I would like to open a savings account.|Tôi muốn mở một tài khoản tiết kiệm.
The payment is due on Friday.|Khoản thanh toán đến hạn vào thứ sáu.
The bank approved her loan.|Ngân hàng đã phê duyệt khoản vay của cô ấy.
There is a small fee for this transaction.|Có một khoản phí nhỏ cho giao dịch này.
Can I pay in cash?|Tôi có thể trả bằng tiền mặt không?`,
p:[`Your January credit card statement is now available. The balance on your account is 350 dollars, and the payment is due on February 10. If your payment is overdue, the bank will charge a fee. You can pay online or at any branch.`,`Bản sao kê thẻ tín dụng tháng một của bạn hiện đã có. Số dư trong tài khoản của bạn là 350 đô la, và khoản thanh toán đến hạn vào ngày 10 tháng hai. Nếu bạn thanh toán quá hạn, ngân hàng sẽ tính phí. Bạn có thể thanh toán trên mạng hoặc tại bất kỳ chi nhánh nào.`]},
{s:`We must stay within the budget.|Chúng ta phải giữ trong mức ngân sách.
The company made a profit last quarter.|Công ty đã có lợi nhuận quý trước.
Please send the invoice to our accountant.|Xin hãy gửi hóa đơn cho kế toán của chúng tôi.
We need to reduce travel expenses.|Chúng ta cần giảm chi phí đi lại.
The total amount is 500 dollars.|Tổng số tiền là 500 đô la.`,
p:[`The accounting department has finished the report for the third quarter. Revenue increased by ten percent, but expenses were also higher. To stay profitable, we must reduce costs. Employees who travel should submit their receipts within a week to be reimbursed.`,`Phòng kế toán đã hoàn thành báo cáo cho quý ba. Doanh thu tăng mười phần trăm, nhưng chi phí cũng cao hơn. Để tiếp tục có lãi, chúng ta phải giảm chi phí. Nhân viên đi công tác nên nộp hóa đơn trong vòng một tuần để được hoàn tiền.`]},
{s:`Sales increased by ten percent.|Doanh số tăng mười phần trăm.
We achieved our goal this month.|Chúng tôi đã đạt mục tiêu tháng này.
They want to enter a new market.|Họ muốn vào một thị trường mới.
Our competitor lowered its prices.|Đối thủ của chúng tôi đã hạ giá.
He is negotiating with an important client.|Anh ấy đang đàm phán với một khách hàng quan trọng.`,
p:[`Our sales representatives had an excellent year. Demand for our products was steady, and sales exceeded expectations. We closed deals with twelve new clients. Next year, we will compete with larger companies, so we must keep our prices competitive.`,`Các đại diện bán hàng của chúng tôi đã có một năm xuất sắc. Nhu cầu đối với sản phẩm ổn định, và doanh số vượt mong đợi. Chúng tôi đã chốt thỏa thuận với mười hai khách hàng mới. Năm tới, chúng tôi sẽ cạnh tranh với các công ty lớn hơn, nên phải giữ giá cạnh tranh.`]},
{s:`We will launch the product in May.|Chúng tôi sẽ ra mắt sản phẩm vào tháng năm.
The campaign attracted many customers.|Chiến dịch đã thu hút nhiều khách hàng.
We conducted a survey last week.|Chúng tôi đã tiến hành một khảo sát tuần trước.
This phone has many useful features.|Chiếc điện thoại này có nhiều tính năng hữu ích.
The brand is popular with young people.|Thương hiệu này phổ biến với người trẻ.`,
p:[`The marketing team is planning a new campaign. According to a recent survey, consumers like short and simple advertisements. Therefore, we will use an attractive slogan and a clear picture. The advertisement will be released online first, and flyers will be handed out at the event.`,`Nhóm marketing đang lên kế hoạch cho một chiến dịch mới. Theo một khảo sát gần đây, người tiêu dùng thích quảng cáo ngắn và đơn giản. Vì vậy, chúng tôi sẽ dùng một khẩu hiệu hấp dẫn và một hình ảnh rõ ràng. Quảng cáo sẽ được tung ra trên mạng trước, và tờ rơi sẽ được phát tại sự kiện.`]},
{s:`This factory produces furniture.|Nhà máy này sản xuất đồ nội thất.
The machine is not working because of a defect.|Cái máy không hoạt động vì một lỗi.
Workers maintain the equipment every week.|Công nhân bảo dưỡng thiết bị mỗi tuần.
The new system is more efficient.|Hệ thống mới hiệu quả hơn.
We need to increase production.|Chúng ta cần tăng sản xuất.`,
p:[`The plant manufactures parts for cars. Every morning, workers check the machinery before production begins. If a part is defective, it is removed from the assembly line. Thanks to regular maintenance, the factory now operates at full capacity.`,`Nhà máy sản xuất phụ tùng cho xe hơi. Mỗi sáng, công nhân kiểm tra máy móc trước khi việc sản xuất bắt đầu. Nếu một bộ phận bị lỗi, nó được lấy ra khỏi dây chuyền lắp ráp. Nhờ bảo trì đều đặn, nhà máy hiện hoạt động hết công suất.`]},
{s:`Visitors must wear a helmet.|Khách tham quan phải đội mũ bảo hộ.
Please follow the safety procedure.|Xin hãy làm theo quy trình an toàn.
Smoking is prohibited in this building.|Cấm hút thuốc trong tòa nhà này.
Use the stairs in an emergency.|Hãy dùng cầu thang bộ trong trường hợp khẩn cấp.
All employees must comply with the rules.|Mọi nhân viên phải tuân thủ các quy định.`,
p:[`Safety is our first priority. Only authorized personnel may enter the laboratory, and everyone must wear protective clothing. If there is a fire, evacuate the building immediately. Report any injury or hazard to the security office. These regulations protect all of us.`,`An toàn là ưu tiên hàng đầu của chúng tôi. Chỉ nhân viên được phép mới có thể vào phòng thí nghiệm, và mọi người phải mặc quần áo bảo hộ. Nếu có cháy, hãy sơ tán khỏi tòa nhà ngay lập tức. Hãy báo cáo mọi chấn thương hoặc mối nguy cho văn phòng an ninh. Các quy định này bảo vệ tất cả chúng ta.`]},
{s:`Please update the software.|Xin hãy cập nhật phần mềm.
I forgot my password.|Tôi quên mật khẩu.
The website is temporarily unavailable.|Trang web tạm thời không hoạt động.
A technician will install the new device.|Một kỹ thuật viên sẽ lắp thiết bị mới.
The printer is not working properly.|Máy in không hoạt động đúng cách.`,
p:[`The computer system will be upgraded on Saturday night. During the installation, users will not have access to their files, so please make a backup. On Monday, you will need to create a new password. If a malfunction occurs, contact technical support.`,`Hệ thống máy tính sẽ được nâng cấp vào tối thứ bảy. Trong khi cài đặt, người dùng sẽ không truy cập được vào tệp của mình, vì vậy xin hãy tạo bản sao lưu. Vào thứ hai, bạn sẽ cần tạo một mật khẩu mới. Nếu xảy ra trục trặc, hãy liên hệ bộ phận hỗ trợ kỹ thuật.`]},
{s:`We are sorry for the inconvenience.|Chúng tôi xin lỗi vì sự bất tiện.
Thank you for your patience.|Cảm ơn sự kiên nhẫn của bạn.
The customer complained about the service.|Khách hàng đã phàn nàn về dịch vụ.
We will resolve the problem today.|Chúng tôi sẽ giải quyết vấn đề hôm nay.
Our return policy is very simple.|Chính sách trả hàng của chúng tôi rất đơn giản.`,
p:[`Thank you for your feedback. We apologize for the poor service you received last week. Customer satisfaction is important to us, and we have found a solution to the problem. If you need further assistance, please call me directly. We appreciate your patience.`,`Cảm ơn ý kiến phản hồi của bạn. Chúng tôi xin lỗi vì dịch vụ kém mà bạn nhận được tuần trước. Sự hài lòng của khách hàng rất quan trọng với chúng tôi, và chúng tôi đã tìm ra giải pháp cho vấn đề. Nếu bạn cần hỗ trợ thêm, xin hãy gọi trực tiếp cho tôi. Chúng tôi trân trọng sự kiên nhẫn của bạn.`]},
{s:`Both parties signed the contract.|Cả hai bên đã ký hợp đồng.
The agreement expires next month.|Thỏa thuận hết hạn tháng tới.
Please read the terms carefully.|Xin hãy đọc kỹ các điều khoản.
This information is confidential.|Thông tin này là bảo mật.
We would like to renew the contract.|Chúng tôi muốn gia hạn hợp đồng.`,
p:[`The contract between the two companies is valid for one year. It may be renewed if both parties agree. All information about prices is confidential. If one party violates the terms, the other may terminate the agreement. An attorney has checked every clause.`,`Hợp đồng giữa hai công ty có hiệu lực trong một năm. Nó có thể được gia hạn nếu cả hai bên đồng ý. Mọi thông tin về giá đều bảo mật. Nếu một bên vi phạm các điều khoản, bên kia có thể chấm dứt thỏa thuận. Một luật sư đã kiểm tra từng điều khoản.`]},
{s:`We must meet the deadline.|Chúng ta phải kịp hạn chót.
She is responsible for the project.|Cô ấy chịu trách nhiệm về dự án.
Please submit your proposal by Monday.|Xin hãy nộp đề xuất trước thứ hai.
He assigned the task to me.|Anh ấy giao nhiệm vụ cho tôi.
The report needs to be revised.|Bản báo cáo cần được chỉnh sửa.`,
p:[`The first phase of the project is complete. We are making good progress, but the next phase will be harder. Mr. Dao is responsible for coordinating the teams. Please submit your revisions by Friday, because the deadline cannot be extended.`,`Giai đoạn đầu của dự án đã hoàn thành. Chúng ta đang tiến triển tốt, nhưng giai đoạn tiếp theo sẽ khó hơn. Ông Dao chịu trách nhiệm phối hợp các nhóm. Xin hãy nộp bản chỉnh sửa trước thứ sáu, vì không thể gia hạn.`]},
{s:`Admission is free for children.|Trẻ em được vào cửa miễn phí.
We need more volunteers for the event.|Chúng tôi cần thêm tình nguyện viên cho sự kiện.
He won an award at the ceremony.|Anh ấy đã thắng một giải thưởng tại buổi lễ.
Tickets are available online.|Vé có bán trên mạng.
Thank you for the invitation.|Cảm ơn lời mời của bạn.`,
p:[`The city museum will celebrate its fiftieth anniversary in May. A special exhibition will open on the first of the month, and there will be a concert in the garden. Admission is free, but donations are welcome. Volunteers are invited to help at the event.`,`Bảo tàng thành phố sẽ kỷ niệm năm mươi năm thành lập vào tháng năm. Một triển lãm đặc biệt sẽ mở cửa vào ngày đầu tháng, và sẽ có một buổi hòa nhạc trong vườn. Vào cửa miễn phí, nhưng hoan nghênh quyên góp. Mời các tình nguyện viên đến giúp tại sự kiện.`]},
{s:`I have a dental appointment at three.|Tôi có cuộc hẹn nha khoa lúc ba giờ.
Take this medicine twice a day.|Uống thuốc này hai lần một ngày.
The patient is recovering from surgery.|Bệnh nhân đang hồi phục sau phẫu thuật.
Regular exercise is good for you.|Tập thể dục đều đặn tốt cho bạn.
The doctor wrote a prescription.|Bác sĩ đã viết một đơn thuốc.`,
p:[`Mr. Ito had an appointment at the clinic this morning. The physician examined him and asked about his symptoms. She gave him a prescription, which he took to the pharmacy next door. She also told him to eat healthy food and get more exercise.`,`Ông Ito có cuộc hẹn tại phòng khám sáng nay. Bác sĩ khám cho ông và hỏi về các triệu chứng. Bà đưa cho ông một đơn thuốc, và ông mang đến hiệu thuốc bên cạnh. Bà cũng bảo ông ăn thực phẩm lành mạnh và tập thể dục nhiều hơn.`]},
{s:`A man is leaning against the wall.|Một người đàn ông đang dựa vào tường.
She is watering the plants.|Cô ấy đang tưới cây.
They are crossing the street.|Họ đang băng qua đường.
He is sweeping the floor.|Anh ấy đang quét sàn.
The chairs are stacked in the corner.|Ghế được xếp chồng ở góc.`,
p:[`In the picture, a woman is arranging flowers on a table. Behind her, a man is reaching for a box on a high shelf. Another worker is wiping the counter. Two customers are browsing near the door, and one of them is trying on a hat.`,`Trong tranh, một người phụ nữ đang sắp xếp hoa trên bàn. Phía sau cô ấy, một người đàn ông đang với lấy một cái hộp trên kệ cao. Một nhân viên khác đang lau quầy. Hai khách hàng đang xem hàng gần cửa, và một người đang đội thử mũ.`]},
{s:`A bicycle is parked along the curb.|Một chiếc xe đạp được đậu dọc lề đường.
He is standing behind the counter.|Anh ấy đang đứng sau quầy.
She is pushing a cart.|Cô ấy đang đẩy một chiếc xe đẩy.
The speaker is standing at the podium.|Diễn giả đang đứng ở bục phát biểu.
Some boats are tied to the dock.|Vài chiếc thuyền được buộc vào bến tàu.`,
p:[`The photograph shows a quiet street. There is a fountain in the middle of the square, and a wooden fence runs along the sidewalk. A worker on a ladder is painting a canopy. Near the staircase, a musician is playing an instrument.`,`Bức ảnh cho thấy một con phố yên tĩnh. Có một đài phun nước ở giữa quảng trường, và một hàng rào gỗ chạy dọc vỉa hè. Một công nhân trên thang đang sơn mái che. Gần cầu thang, một nhạc công đang chơi nhạc cụ.`]},
{s:`The library is closed for renovation.|Thư viện đóng cửa để cải tạo.
Please use the main entrance.|Xin hãy dùng lối vào chính.
You need a permit to park here.|Bạn cần giấy phép để đỗ xe ở đây.
The change will affect all residents.|Sự thay đổi sẽ ảnh hưởng đến mọi cư dân.
The new rules take effect on Monday.|Quy định mới có hiệu lực từ thứ hai.`,
p:[`The city council has announced the closure of the community center. Renovation will begin on May 2 and take three months. Visitors may use the public library during this time. The parking area will remain open. We will post another notice when the center reopens.`,`Hội đồng thành phố đã thông báo đóng cửa trung tâm cộng đồng. Việc cải tạo sẽ bắt đầu vào ngày 2 tháng năm và mất ba tháng. Khách có thể dùng thư viện công cộng trong thời gian này. Bãi đỗ xe sẽ vẫn mở. Chúng tôi sẽ đăng thông báo khác khi trung tâm mở cửa lại.`]},
{s:`The store is currently closed.|Cửa hàng hiện đang đóng cửa.
Please read the contract carefully.|Xin hãy đọc kỹ hợp đồng.
The project is nearly finished.|Dự án gần như đã xong.
The meeting will begin shortly.|Cuộc họp sẽ sớm bắt đầu.
He rarely arrives late.|Anh ấy hiếm khi đến muộn.`,
p:[`The company has recently moved to a larger building. It is easily reached by bus, and approximately two hundred people work there. Employees usually arrive before nine. Previously, they had to park on the street, but now there is a parking area exclusively for staff.`,`Công ty gần đây đã chuyển đến một tòa nhà lớn hơn. Có thể dễ dàng đến đó bằng xe buýt, và khoảng hai trăm người làm việc ở đó. Nhân viên thường đến trước chín giờ. Trước đây, họ phải đỗ xe trên đường, nhưng bây giờ có bãi đỗ xe dành riêng cho nhân viên.`]},
{s:`The researchers analyzed the data.|Các nhà nghiên cứu đã phân tích dữ liệu.
We are developing a new product.|Chúng tôi đang phát triển một sản phẩm mới.
The results are not accurate.|Kết quả không chính xác.
This method is more reliable.|Phương pháp này đáng tin cậy hơn.
She works in a laboratory.|Cô ấy làm việc trong phòng thí nghiệm.`,
p:[`Our research team has developed a new type of battery. The first prototype was tested in the laboratory last month, and the results were better than expected. The design is simple and reliable. After a few improvements, the company will apply for a patent.`,`Nhóm nghiên cứu của chúng tôi đã phát triển một loại pin mới. Mẫu thử đầu tiên được kiểm tra trong phòng thí nghiệm tháng trước, và kết quả tốt hơn mong đợi. Thiết kế đơn giản và đáng tin cậy. Sau vài cải tiến, công ty sẽ nộp đơn xin bằng sáng chế.`]},
{s:`We should recycle paper and glass.|Chúng ta nên tái chế giấy và thủy tinh.
The factory reduced its energy consumption.|Nhà máy đã giảm mức tiêu thụ năng lượng.
Solar panels save electricity.|Tấm pin mặt trời tiết kiệm điện.
These chemicals are harmful to the environment.|Những hóa chất này có hại cho môi trường.
We must conserve water.|Chúng ta phải tiết kiệm nước.`,
p:[`Many companies now care about the environment. Our office uses solar energy and recycles all its paper. Last year, we reduced waste by twenty percent. These small changes have a positive impact. They also help us save money on electricity.`,`Nhiều công ty hiện nay quan tâm đến môi trường. Văn phòng chúng tôi dùng năng lượng mặt trời và tái chế toàn bộ giấy. Năm ngoái, chúng tôi đã giảm hai mươi phần trăm rác thải. Những thay đổi nhỏ này có tác động tích cực. Chúng cũng giúp chúng tôi tiết kiệm tiền điện.`]},
{s:`She subscribes to a weekly newsletter.|Cô ấy đăng ký nhận một bản tin hằng tuần.
The editor corrected the article.|Biên tập viên đã sửa bài báo.
The book received positive reviews.|Cuốn sách nhận được những đánh giá tích cực.
The author is working on a new draft.|Tác giả đang viết một bản nháp mới.
The magazine is published every month.|Tạp chí được xuất bản mỗi tháng.`,
p:[`The June issue of our magazine is now available. It contains an interview with a well-known journalist and a review of three new books. Subscribers will receive their copy by mail this week. To renew your subscription, please visit our website.`,`Số tháng sáu của tạp chí chúng tôi hiện đã có. Nó có một bài phỏng vấn với một nhà báo nổi tiếng và bài đánh giá ba cuốn sách mới. Người đăng ký sẽ nhận được bản của mình qua đường bưu điện trong tuần này. Để gia hạn đăng ký, xin hãy vào trang web của chúng tôi.`]},
{s:`The company was founded in 1998.|Công ty được thành lập năm 1998.
They plan to expand into Asia.|Họ dự định mở rộng sang châu Á.
The two firms will merge next year.|Hai công ty sẽ sáp nhập vào năm tới.
She was appointed director last month.|Cô ấy được bổ nhiệm làm giám đốc tháng trước.
Our headquarters are in Hanoi.|Trụ sở chính của chúng tôi ở Hà Nội.`,
p:[`Two family companies have announced a merger. The new corporation will have its headquarters in Singapore. The founder of the larger firm will become president, and five executives will be appointed next week. Shareholders welcomed the news, because the expansion will create new jobs.`,`Hai công ty gia đình đã công bố việc sáp nhập. Tập đoàn mới sẽ có trụ sở chính ở Singapore. Người sáng lập của công ty lớn hơn sẽ trở thành chủ tịch, và năm giám đốc điều hành sẽ được bổ nhiệm tuần tới. Các cổ đông hoan nghênh tin này, vì việc mở rộng sẽ tạo ra việc làm mới.`]},
{s:`Prices will rise next year.|Giá sẽ tăng vào năm tới.
They invested in a small company.|Họ đã đầu tư vào một công ty nhỏ.
The economy is growing steadily.|Nền kinh tế đang tăng trưởng đều đặn.
Experts predict a decline in exports.|Các chuyên gia dự đoán xuất khẩu sẽ giảm.
He did not want to take the risk.|Anh ấy không muốn chấp nhận rủi ro.`,
p:[`The tourism industry is growing again. According to the latest forecast, the number of visitors will rise by eight percent this year. Foreign investors are looking for potential partners, and several hotels have raised funds to build new rooms. Still, every investment has some risk.`,`Ngành du lịch đang tăng trưởng trở lại. Theo dự báo mới nhất, số lượng khách sẽ tăng tám phần trăm trong năm nay. Các nhà đầu tư nước ngoài đang tìm đối tác tiềm năng, và vài khách sạn đã gọi vốn để xây phòng mới. Tuy vậy, khoản đầu tư nào cũng có rủi ro.`]},
{s:`I recommend this hotel.|Tôi giới thiệu khách sạn này.
We provide free breakfast.|Chúng tôi cung cấp bữa sáng miễn phí.
Please consult the user manual.|Xin hãy tham khảo sách hướng dẫn sử dụng.
The results indicate a serious problem.|Kết quả cho thấy một vấn đề nghiêm trọng.
He oversees the construction team.|Anh ấy giám sát đội xây dựng.`,
p:[`The company will implement a new safety policy in March. Managers must ensure that all employees attend the training. An expert will demonstrate how to use the equipment. We have also considered your recommendations, and many of them have been included in the plan.`,`Công ty sẽ triển khai một chính sách an toàn mới vào tháng ba. Các quản lý phải bảo đảm rằng mọi nhân viên đều tham dự buổi đào tạo. Một chuyên gia sẽ trình diễn cách dùng thiết bị. Chúng tôi cũng đã cân nhắc các đề xuất của bạn, và nhiều đề xuất đã được đưa vào kế hoạch.`]},
{s:`She has extensive experience in sales.|Cô ấy có nhiều kinh nghiệm bán hàng.
This course is suitable for beginners.|Khóa học này phù hợp với người mới bắt đầu.
We received numerous complaints.|Chúng tôi đã nhận được rất nhiều lời phàn nàn.
The material is strong and durable.|Vật liệu này chắc và bền.
He is a former employee of the company.|Anh ấy là cựu nhân viên của công ty.`,
p:[`Ms. Silva is an exceptional teacher with extensive experience. Her upcoming course is suitable for adults who need English at work. Students learn essential words and practice specific situations. Most of them make considerable progress in only two months.`,`Cô Silva là một giáo viên xuất sắc với nhiều kinh nghiệm. Khóa học sắp tới của cô phù hợp với người lớn cần tiếng Anh trong công việc. Học viên học các từ thiết yếu và luyện những tình huống cụ thể. Hầu hết họ tiến bộ đáng kể chỉ trong hai tháng.`]},
{s:`This is a great opportunity for you.|Đây là một cơ hội tuyệt vời cho bạn.
The store sells a wide variety of products.|Cửa hàng bán rất nhiều loại sản phẩm.
Our main objective is quality.|Mục tiêu chính của chúng tôi là chất lượng.
The firm has an excellent reputation.|Công ty có danh tiếng rất tốt.
We need to find an alternative.|Chúng ta cần tìm một phương án khác.`,
p:[`The bank is known for its commitment to customers. It offers a wide range of services and has the expertise to help small businesses. The application process is simple. Clients who meet the criteria can take advantage of a low interest rate.`,`Ngân hàng này nổi tiếng vì sự cam kết với khách hàng. Nó cung cấp nhiều loại dịch vụ và có chuyên môn để giúp các doanh nghiệp nhỏ. Quy trình nộp đơn đơn giản. Khách hàng đáp ứng các tiêu chí có thể tận dụng mức lãi suất thấp.`]},
{s:`Registration begins on Monday.|Việc đăng ký bắt đầu vào thứ hai.
I want to improve my communication skills.|Tôi muốn cải thiện kỹ năng giao tiếp.
The instructor is very knowledgeable.|Người hướng dẫn rất am hiểu.
Attendance at the workshop is optional.|Việc tham dự buổi hội thảo là tùy chọn.
She enrolled in an evening course.|Cô ấy đã ghi danh vào một khóa học buổi tối.`,
p:[`All new employees must attend an orientation on their first day. It is mandatory and lasts two hours. After that, participants may register for optional workshops, such as public speaking. Each new worker will also have a mentor, who will give advice about career development.`,`Mọi nhân viên mới phải tham dự buổi định hướng vào ngày đầu tiên. Buổi này bắt buộc và kéo dài hai tiếng. Sau đó, người tham gia có thể đăng ký các hội thảo tùy chọn, như nói trước công chúng. Mỗi nhân viên mới cũng sẽ có một người cố vấn, người sẽ cho lời khuyên về phát triển nghề nghiệp.`]},
{s:`The elevator is out of order.|Thang máy bị hỏng.
A plumber came to fix the leak.|Một thợ sửa nước đã đến sửa chỗ rò rỉ.
We are remodeling the kitchen.|Chúng tôi đang tu sửa nhà bếp.
The goods were damaged during shipping.|Hàng hóa bị hư hại trong lúc vận chuyển.
Please measure the window.|Xin hãy đo cửa sổ.`,
p:[`Last week, water came through the ceiling of our office. A plumber found the leak and fixed it in an hour. However, the carpet was badly damaged, and some furniture had to be removed. An architect will change the layout and improve the lighting next month.`,`Tuần trước, nước chảy qua trần nhà văn phòng chúng tôi. Một thợ sửa nước đã tìm ra chỗ rò rỉ và sửa trong một tiếng. Tuy nhiên, tấm thảm bị hỏng nặng, và phải dọn một số đồ nội thất đi. Một kiến trúc sư sẽ thay đổi cách bố trí và cải thiện ánh sáng vào tháng tới.`]},
{s:`The flight was canceled due to bad weather.|Chuyến bay bị hủy vì thời tiết xấu.
She is in charge of marketing.|Cô ấy phụ trách marketing.
Please book your tickets in advance.|Xin hãy đặt vé trước.
According to the report, sales are rising.|Theo báo cáo, doanh số đang tăng.
I drink tea instead of coffee.|Tôi uống trà thay vì cà phê.`,
p:[`On behalf of the company, I would like to thank you for your letter. In response to your question, the store will be open on Sunday regardless of the weather. In addition to books, we sell items such as cards and pens. In case of changes, we will call you.`,`Thay mặt công ty, tôi xin cảm ơn lá thư của bạn. Để trả lời câu hỏi của bạn, cửa hàng sẽ mở cửa vào chủ nhật bất kể thời tiết. Ngoài sách, chúng tôi bán các món như thiệp và bút. Trong trường hợp có thay đổi, chúng tôi sẽ gọi cho bạn.`]},
{s:`Please fill out this form.|Xin hãy điền vào mẫu đơn này.
I look forward to meeting you.|Tôi mong được gặp bạn.
The event will take place in June.|Sự kiện sẽ diễn ra vào tháng sáu.
We have run out of paper.|Chúng tôi đã hết giấy.
She turned down the offer.|Cô ấy đã từ chối lời đề nghị.`,
p:[`I signed up for a photography class last month. The first lesson was put off because the teacher was ill. When it finally took place, we learned how to take care of a camera. Next week, we have to hand in three pictures. I am looking forward to it.`,`Tôi đã đăng ký một lớp nhiếp ảnh tháng trước. Buổi học đầu tiên bị hoãn vì giáo viên bị ốm. Khi lớp cuối cùng cũng diễn ra, chúng tôi học cách chăm sóc máy ảnh. Tuần tới, chúng tôi phải nộp ba bức ảnh. Tôi rất mong chờ điều đó.`]},
{s:`The tickets are sold out.|Vé đã bán hết.
The project is behind schedule.|Dự án bị trễ tiến độ.
Delivery is free of charge.|Giao hàng miễn phí.
Please apply in person.|Xin hãy nộp đơn trực tiếp.
The manager is out of town this week.|Quản lý đi vắng tuần này.`,
p:[`We are short-staffed this week because two coworkers are out of town. Could you give me a hand with the paperwork? The project is already behind schedule. If we finish it today, I will buy you dinner at the nearby restaurant. Shoes are also on sale at the mall next to it.`,`Tuần này chúng tôi thiếu người vì hai đồng nghiệp đi vắng. Bạn có thể giúp tôi một tay với đống giấy tờ không? Dự án đã trễ tiến độ rồi. Nếu hôm nay chúng ta làm xong, tôi sẽ mời bạn ăn tối ở nhà hàng gần đây. Giày cũng đang giảm giá ở trung tâm thương mại bên cạnh.`]},
{s:`The schedule is still tentative.|Lịch trình vẫn chưa chắc chắn.
The bank waived the fee.|Ngân hàng đã miễn phí.
He was reluctant to sign the contract.|Anh ấy miễn cưỡng ký hợp đồng.
Please proceed to gate 5.|Xin hãy đi tới cổng 5.
The company discontinued this product.|Công ty đã ngừng sản xuất sản phẩm này.`,
p:[`The preliminary results of the inspection are good. The building needs a few repairs, but the structure is safe. Prospective buyers like its proximity to the airport. Prices in this area fluctuate, so the owner hopes to sell it soon. A more thorough report will follow.`,`Kết quả sơ bộ của cuộc kiểm tra là tốt. Tòa nhà cần vài sửa chữa, nhưng kết cấu an toàn. Những người mua tiềm năng thích việc nó gần sân bay. Giá ở khu vực này dao động, nên chủ nhà hy vọng bán được sớm. Một báo cáo kỹ lưỡng hơn sẽ được gửi sau.`]}
];
