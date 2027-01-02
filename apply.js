/* Áp dụng ngữ pháp với từ của ngày: 40 bài, mỗi bài 10 câu "câu tiếng Anh|gợi ý|nghĩa". Phần trong dấu * là chỗ phải điền.
   Mỗi câu dùng từ chủ đề của ngày đó và dùng lại từ của các ngày trước. SETQ là yêu cầu khi tự đặt câu. Tự soạn. */
const APPLY=[
`The manager *is* in the office.|be|Quản lý đang ở trong văn phòng.
My colleagues *are* busy today.|be|Hôm nay các đồng nghiệp của tôi bận.
I *am* an employee in this department.|be|Tôi là nhân viên của phòng này.
The documents *are* on your desk.|be|Tài liệu ở trên bàn làm việc của bạn.
*Is* the printer available?|be|Máy in có dùng được không?
The supplies *are* in the top drawer.|be|Đồ dùng ở trong ngăn kéo trên cùng.
The assistant *isn't / is not* at her desk.|be, phủ định|Trợ lý không có ở bàn làm việc.
*Are* the files on the shelf?|be|Các tệp hồ sơ có ở trên kệ không?
We *aren't / are not* busy this morning.|be, phủ định|Sáng nay chúng tôi không bận.
This schedule *is* for all staff.|be|Lịch này dành cho toàn bộ nhân viên.`,
`The manager *is attending* a meeting now.|attend|Quản lý đang dự một cuộc họp.
We *are discussing* the schedule.|discuss|Chúng tôi đang bàn về lịch làm việc.
My assistant *is copying* the handout.|copy|Trợ lý của tôi đang photo tài liệu phát tay.
They *are participating* in a conference.|participate|Họ đang tham gia một hội nghị.
I *am preparing* a presentation for the staff.|prepare|Tôi đang chuẩn bị bài thuyết trình cho nhân viên.
*Is* she *using* the projector?|use|Cô ấy có đang dùng máy chiếu không?
The projector *isn't working / is not working*.|work, phủ định|Máy chiếu đang không hoạt động.
What *are* they *discussing* in the office?|discuss|Họ đang bàn chuyện gì trong văn phòng?
Our department *is rescheduling* the meeting.|reschedule|Phòng chúng tôi đang xếp lại lịch họp.
He *is writing* a brief summary of the agenda.|write|Anh ấy đang viết bản tóm tắt ngắn của chương trình họp.`,
`I *receive* many messages every day.|receive|Tôi nhận nhiều tin nhắn mỗi ngày.
She *replies* to every inquiry immediately.|reply|Cô ấy trả lời ngay mọi câu hỏi.
The manager *doesn't respond / does not respond* to messages on Sunday.|respond, phủ định|Quản lý không trả lời tin nhắn vào Chủ nhật.
*Do* you *attach* the agenda to the email?|attach|Bạn có đính kèm chương trình họp vào email không?
He *forwards* urgent messages to his assistant.|forward|Anh ấy chuyển tiếp tin nhắn khẩn cho trợ lý.
We *notify* all employees by email.|notify|Chúng tôi thông báo cho mọi nhân viên bằng email.
*Does* she *confirm* every meeting?|confirm|Cô ấy có xác nhận mọi cuộc họp không?
The staff *don't contact / do not contact* clients at night.|contact, phủ định|Nhân viên không liên lạc với khách vào buổi tối.
My colleague always *informs* me about the schedule.|inform|Đồng nghiệp luôn báo cho tôi về lịch.
This directory *contains* every extension in the office.|contain|Danh bạ này có mọi số máy lẻ trong văn phòng.`,
`We *are interviewing* a candidate at the moment.|interview|Lúc này chúng tôi đang phỏng vấn một ứng viên.
The company *hires* new employees every spring.|hire|Công ty tuyển nhân viên mới mỗi mùa xuân.
She *has* a degree and five years of experience.|have|Cô ấy có bằng cấp và năm năm kinh nghiệm.
*Do* you *have* a reference from your manager?|have|Bạn có thư giới thiệu từ quản lý không?
I *am applying* for a position in this department.|apply|Tôi đang nộp đơn vào một vị trí ở phòng này.
We usually *reply* to applicants within a week.|reply|Chúng tôi thường trả lời người nộp đơn trong vòng một tuần.
The applicant *doesn't have / does not have* a certificate.|have, phủ định|Người nộp đơn không có chứng chỉ.
He *is attaching* his resume to the application now.|attach|Anh ấy đang đính kèm sơ yếu lý lịch vào đơn.
We *have* two vacancies in the office.|have|Chúng tôi có hai vị trí trống trong văn phòng.
This position *requires* a degree.|require|Vị trí này yêu cầu bằng cấp.`,
`The training *was* very useful.|be, quá khứ|Buổi đào tạo rất hữu ích.
The bonuses *were* high last year.|be, quá khứ|Tiền thưởng năm ngoái cao.
My supervisor *was* busy yesterday.|be, quá khứ|Hôm qua người giám sát của tôi bận.
*Were* you at the conference?|be, quá khứ|Bạn có ở hội nghị không?
His performance *wasn't / was not* good.|be, quá khứ, phủ định|Kết quả làm việc của anh ấy không tốt.
Two dedicated employees *were* at the interview.|be, quá khứ|Hai nhân viên tận tụy đã có mặt ở buổi phỏng vấn.
*Was* the evaluation urgent?|be, quá khứ|Bản đánh giá có gấp không?
The applicants *weren't / were not* eligible for insurance.|be, quá khứ, phủ định|Người nộp đơn không đủ điều kiện hưởng bảo hiểm.
Her promotion *was* a surprise to the staff.|be, quá khứ|Việc cô ấy thăng chức là bất ngờ với nhân viên.
The personnel files *were* in the drawer.|be, quá khứ|Hồ sơ nhân sự ở trong ngăn kéo.`,
`The customer *returned* the item yesterday.|return|Hôm qua khách đã trả lại món hàng.
I *bought* an expensive printer last week.|buy|Tuần trước tôi đã mua một máy in đắt tiền.
The cashier *gave* me a receipt.|give|Thu ngân đã đưa tôi biên lai.
*Did* you *receive* a refund?|receive|Bạn đã nhận tiền hoàn lại chưa?
We *didn't get / did not get* a discount.|get, phủ định|Chúng tôi không được giảm giá.
The store *offered* a two-year warranty.|offer|Cửa hàng đã bảo hành hai năm.
My assistant *ordered* supplies for the office.|order|Trợ lý của tôi đã đặt đồ dùng cho văn phòng.
Where *did* she *purchase* the equipment?|purchase|Cô ấy đã mua thiết bị ở đâu?
The supervisor *replied* to the customer immediately.|reply|Người giám sát đã trả lời khách ngay.
They *displayed* the new brand near the entrance.|display|Họ đã trưng bày nhãn hiệu mới gần lối vào.`,
`The staff *were loading* the cartons at nine.|load|Lúc chín giờ nhân viên đang bốc các thùng hàng.
I *was tracking* the shipment when you called.|track|Khi bạn gọi, tôi đang theo dõi lô hàng.
What *were* you *doing* in the warehouse?|do|Bạn đang làm gì trong kho?
She *was labeling* packages all morning.|label|Cả buổi sáng cô ấy dán nhãn các gói hàng.
The supplier *wasn't answering / was not answering* my messages.|answer, phủ định|Nhà cung cấp lúc đó không trả lời tin nhắn của tôi.
We *were checking* the inventory when the delivery arrived.|check|Chúng tôi đang kiểm kho thì hàng đến.
A customer *was waiting* at the counter.|wait|Một khách hàng đang đợi ở quầy.
*Was* he *delivering* the order at noon?|deliver|Lúc trưa anh ấy có đang giao đơn hàng không?
The manager *was discussing* the delay with the supplier.|discuss|Quản lý đang bàn về sự chậm trễ với nhà cung cấp.
They *were packing* fragile items carefully.|pack|Họ đang đóng gói cẩn thận những món dễ vỡ.`,
`The chef *has* just *prepared* the appetizers.|prepare|Đầu bếp vừa chuẩn bị xong món khai vị.
We *have* already *made* a reservation.|make|Chúng tôi đã đặt chỗ rồi.
The server *hasn't brought / has not brought* the menu yet.|bring, phủ định|Người phục vụ vẫn chưa mang thực đơn.
*Have* you *ordered* your meal yet?|order|Bạn đã gọi món chưa?
The restaurant *has changed* its recipe.|change|Nhà hàng đã đổi công thức.
They *have* just *delivered* the ingredients.|deliver|Họ vừa giao nguyên liệu.
I *haven't tried / have not tried* this beverage yet.|try, phủ định|Tôi chưa thử đồ uống này.
The manager *has hired* a new chef.|hire|Quản lý đã thuê đầu bếp mới.
*Has* the customer *received* a receipt?|receive|Khách đã nhận biên lai chưa?
We *have* already *confirmed* the banquet.|confirm|Chúng tôi đã xác nhận bữa tiệc rồi.`,
`I have worked at this agency *for* three years.|for, since hay ago|Tôi đã làm ở công ty này được ba năm.
The flight departed twenty minutes *ago*.|for, since hay ago|Chuyến bay đã khởi hành hai mươi phút trước.
She has been abroad *since* May.|for, since hay ago|Cô ấy ở nước ngoài từ tháng Năm.
Have you *ever* lost your passport?|ever hay never|Bạn đã từng mất hộ chiếu chưa?
How long *have* you *had* this luggage?|have|Bạn có hành lý này bao lâu rồi?
I have *never* missed a connecting flight.|ever hay never|Tôi chưa bao giờ lỡ chuyến bay nối.
We booked the itinerary two weeks *ago*.|for, since hay ago|Chúng tôi đặt lịch trình hai tuần trước.
The passengers have waited *for* an hour.|for, since hay ago|Hành khách đã đợi một tiếng.
He has traveled with this airline *since* his promotion.|for, since hay ago|Anh ấy đi hãng bay này từ khi được thăng chức.
How long *has* the store *offered* this discount?|offer|Cửa hàng có mức giảm giá này bao lâu rồi?`,
`The guest *arrived* at the lobby an hour ago.|arrive|Vị khách đã đến sảnh một tiếng trước.
We *have stayed* in this hotel three times.|stay|Chúng tôi đã ở khách sạn này ba lần.
I *booked* a suite last Friday.|book|Thứ Sáu tuần trước tôi đã đặt một phòng hạng sang.
The hotel *has* just *opened* a new facility.|open|Khách sạn vừa mở một cơ sở mới.
When *did* you *call* housekeeping?|call|Bạn đã gọi bộ phận dọn phòng khi nào?
The reception *has* already *confirmed* our reservation.|confirm|Lễ tân đã xác nhận đặt phòng của chúng tôi rồi.
Our flight *was* late last night.|be|Tối qua chuyến bay của chúng tôi bị muộn.
They *haven't cleaned / have not cleaned* the vacant rooms yet.|clean, phủ định|Họ chưa dọn các phòng trống.
The chef *cooked* a complimentary meal for us yesterday.|cook|Hôm qua đầu bếp nấu cho chúng tôi một bữa miễn phí.
*Have* you ever *stayed* in a luxurious hotel?|stay|Bạn đã từng ở khách sạn sang trọng chưa?`,
`The bridge *was built* in 1998.|build|Cây cầu được xây năm 1998.
This road *is closed* every Sunday.|close|Con đường này bị đóng mỗi Chủ nhật.
The vehicles *were repaired* last week.|repair|Các xe đã được sửa tuần trước.
Packages *are delivered* to the platform each morning.|deliver|Các gói hàng được giao đến sân ga mỗi sáng.
The detour *wasn't shown / was not shown* on the map.|show, phủ định|Đường vòng không được hiện trên bản đồ.
*Was* the parking area *cleaned* yesterday?|clean|Hôm qua khu đậu xe có được dọn không?
Commuters *were informed* about the construction.|inform|Người đi làm đã được báo về việc thi công.
The flight *was delayed* by heavy traffic at the airport.|delay|Chuyến bay bị hoãn vì sân bay quá đông.
Guests *are driven* to the hotel for free.|drive|Khách được chở đến khách sạn miễn phí.
The new route *was approved* by the manager.|approve|Tuyến đường mới đã được quản lý duyệt.`,
`The landlord has *found* a new tenant.|find|Chủ nhà đã tìm được người thuê mới.
She *paid* the deposit yesterday.|pay|Hôm qua cô ấy đã trả tiền cọc.
Have you *seen* the furnished apartment?|see|Bạn đã xem căn hộ có nội thất chưa?
The lease was *written* by an assistant.|write|Hợp đồng thuê do một trợ lý viết.
We *chose* a spacious property near the bridge.|choose|Chúng tôi đã chọn một căn rộng rãi gần cầu.
The resident has *lost* his parking card.|lose|Người cư dân đã làm mất thẻ đậu xe.
The realtor *sent* me the address last night.|send|Tối qua người môi giới đã gửi tôi địa chỉ.
He has *taken* the package to his apartment.|take|Anh ấy đã mang gói hàng về căn hộ.
Did you *speak* to the landlord about the rent?|speak|Bạn đã nói với chủ nhà về tiền thuê chưa?
The apartment was *sold* to a hotel manager.|sell|Căn hộ đã được bán cho một quản lý khách sạn.`,
`I *am going to open* an account at this branch.|open, be going to|Tôi định mở tài khoản ở chi nhánh này.
We *are meeting* the teller at ten tomorrow.|meet, kế hoạch đã hẹn|Mười giờ mai chúng tôi gặp nhân viên giao dịch.
She *is going to withdraw* some cash.|withdraw, be going to|Cô ấy định rút ít tiền mặt.
*Are* you *going to pay* the fee today?|pay, be going to|Hôm nay bạn định trả phí chứ?
The bank *isn't going to approve / is not going to approve* this loan.|approve, be going to, phủ định|Ngân hàng sẽ không duyệt khoản vay này.
The landlord *is going to increase* the rent.|increase, be going to|Chủ nhà định tăng tiền thuê.
We *are flying* to Da Nang on Friday.|fly, kế hoạch đã hẹn|Thứ Sáu chúng tôi bay đi Đà Nẵng.
I *am going to check* my balance tonight.|check, be going to|Tối nay tôi sẽ kiểm tra số dư.
They *are going to replace* the credit card.|replace, be going to|Họ sẽ thay thẻ tín dụng.
What *are* you *going to do* about the overdue payment?|do, be going to|Bạn định làm gì với khoản thanh toán quá hạn?`,
`I *will send / 'll send* you the invoice tomorrow.|send|Ngày mai tôi sẽ gửi hóa đơn cho bạn.
The company *will reimburse* your travel expenses.|reimburse|Công ty sẽ hoàn chi phí đi lại của bạn.
*Will* the budget *be* ready by Friday?|be|Ngân sách có xong trước thứ Sáu không?
We *won't make / will not make* a profit this quarter.|make, phủ định|Quý này chúng ta sẽ không có lãi.
*Shall* I call the accountant?|will hay shall|Tôi gọi kế toán nhé?
I think our revenue *will increase* next year.|increase|Tôi nghĩ doanh thu của chúng ta sẽ tăng năm sau.
*Shall* we discuss the estimate at the meeting?|will hay shall|Ta bàn về bản ước tính ở cuộc họp nhé?
The accountant *will calculate* the total amount.|calculate|Kế toán sẽ tính tổng số tiền.
The bank *won't charge / will not charge* a fee.|charge, phủ định|Ngân hàng sẽ không thu phí.
I'm sure the audit *will go* well.|go|Tôi chắc là đợt kiểm toán sẽ suôn sẻ.`,
`Our client *might* change the order.|might hay can|Khách của ta có thể sẽ đổi đơn hàng.
*Can* you negotiate a better price?|might hay can|Bạn có thương lượng được giá tốt hơn không?
We *couldn't / could not* achieve our goal last year.|can, quá khứ, phủ định|Năm ngoái chúng tôi không đạt được mục tiêu.
Sales *might* increase next quarter.|might hay can|Doanh số có thể sẽ tăng quý sau.
The representative *can't / cannot / can not* attend the meeting today.|can, phủ định|Hôm nay người đại diện không dự họp được.
*Could* you send me the invoice, please?|lời nhờ lịch sự|Bạn gửi tôi hóa đơn được không?
Our competitor *might not* lower its prices.|might, phủ định|Đối thủ có thể sẽ không hạ giá.
She *could* speak to clients in English at twenty.|can, quá khứ|Hai mươi tuổi cô ấy đã nói chuyện được với khách bằng tiếng Anh.
You *can* pay by cash or credit card.|might hay can|Bạn có thể trả tiền mặt hoặc thẻ tín dụng.
The budget *might* exceed our expectations.|might hay can|Ngân sách có thể vượt dự kiến của chúng ta.`,
`We *must* finish the brochure today. It's the last day.|must hay should|Hôm nay ta phải làm xong cuốn giới thiệu. Đây là ngày cuối.
You *should* read the customer survey. It's interesting.|must hay should|Bạn nên đọc khảo sát khách hàng. Nó thú vị lắm.
She *has to* meet the client at eight.|have to|Cô ấy phải gặp khách lúc tám giờ.
You *don't have to / do not have to* print the flyer.|have to, phủ định|Bạn không cần phải in tờ rơi.
*Do* we *have to* change the slogan?|have to|Chúng ta có phải đổi khẩu hiệu không?
We *had to* delay the launch last month.|have to, quá khứ|Tháng trước chúng tôi phải hoãn buổi ra mắt.
You *shouldn't / should not* advertise without a budget.|should, phủ định|Bạn không nên quảng cáo khi chưa có ngân sách.
Visitors *mustn't / must not* enter the warehouse.|must, phủ định|Khách không được vào kho.
I think we *should* offer a discount to attract consumers.|must hay should|Tôi nghĩ ta nên giảm giá để thu hút người tiêu dùng.
The manager *doesn't have to / does not have to* approve every advertisement.|have to, phủ định|Quản lý không cần phải duyệt mọi quảng cáo.`,
`*Would* you like to see the factory?|would hay do|Bạn có muốn xem nhà máy không?
I'd *like to* order more material.|like|Tôi muốn đặt thêm nguyên liệu.
*Don't touch / Do not touch* the machinery.|touch, phủ định|Đừng chạm vào máy móc.
This plant *used to* produce furniture.|used to|Nhà máy này trước đây sản xuất đồ gỗ.
Please *check* the product for defects.|check|Xin kiểm tra lỗi của sản phẩm.
We *didn't use to / did not use to* advertise online.|used to, phủ định|Trước đây chúng tôi không quảng cáo trên mạng.
*Let's* visit the assembly line.|rủ cùng làm|Ta đi thăm dây chuyền lắp ráp đi.
Did you *use to* operate this machine?|used to|Trước đây bạn có vận hành máy này không?
Would you like *to speak* to the manufacturer?|speak|Bạn có muốn nói chuyện với nhà sản xuất không?
*Send* the defective items back to the supplier.|send|Hãy gửi trả hàng lỗi cho nhà cung cấp.`,
`*There is / There's* a helmet on the shelf.|there is hay there are|Có một cái mũ bảo hộ trên kệ.
*There are* strict safety regulations in this factory.|there is hay there are|Nhà máy này có quy định an toàn nghiêm ngặt.
*There was* an injury at the plant yesterday.|there, quá khứ|Hôm qua có một ca bị thương ở nhà máy.
*Is there* an emergency exit on this floor?|there is hay there are|Tầng này có lối thoát hiểm không?
*It is / It's* dangerous to operate this machine alone.|there is hay it is|Vận hành máy này một mình rất nguy hiểm.
*There will be* a safety meeting tomorrow.|there, tương lai|Ngày mai sẽ có một cuộc họp về an toàn.
*There aren't / There are not* any hazards in the warehouse.|there are, phủ định|Trong kho không có mối nguy nào.
*Are there* security staff in the lobby?|there is hay there are|Ở sảnh có nhân viên bảo vệ không?
*It is / It's* important to wear protective equipment.|there is hay it is|Đeo đồ bảo hộ là rất quan trọng.
*There were* two complaints about the procedure.|there, quá khứ|Đã có hai lời phàn nàn về quy trình.`,
`The software is easy to install, *isn't it*?|câu hỏi đuôi|Phần mềm này dễ cài, phải không?
You updated the password, *didn't you*?|câu hỏi đuôi|Bạn đã đổi mật khẩu rồi, phải không?
I like this device, and my colleague does *too*.|too hay either|Tôi thích thiết bị này, đồng nghiệp tôi cũng vậy.
The technician isn't here, and the manager isn't *either*.|too hay either|Kỹ thuật viên không có ở đây, quản lý cũng không.
Has the backup finished? Yes, it *has*.|trả lời ngắn|Sao lưu xong chưa? Rồi.
Do users need a new password? No, they *don't*.|trả lời ngắn|Người dùng có cần mật khẩu mới không? Không.
The system can't function without power, *can it*?|câu hỏi đuôi|Không có điện thì hệ thống không chạy được, phải không?
Our competitor will release an update, *won't they*?|câu hỏi đuôi|Đối thủ sẽ phát hành bản cập nhật, phải không?
Is there a safety procedure for this device? Yes, there *is*.|trả lời ngắn|Có quy trình an toàn cho thiết bị này không? Có.
I can't access the file. I can't *either*.|too hay either|Tôi không mở được tệp. Tôi cũng không.`,
`*Who* helped the customer yesterday?|từ để hỏi người|Hôm qua ai đã giúp khách hàng?
*Why* did they complain about the service?|từ để hỏi lý do|Sao họ phàn nàn về dịch vụ?
*When* did you apologize to the client?|từ để hỏi thời gian|Bạn đã xin lỗi khách khi nào?
*Does* this policy include a refund?|trợ động từ|Chính sách này có bao gồm hoàn tiền không?
*How long* is the guarantee?|hỏi bao lâu|Bảo hành bao lâu?
*Where* can I leave my feedback?|từ để hỏi nơi chốn|Tôi có thể để lại góp ý ở đâu?
*Are* you satisfied with the new software?|be|Bạn có hài lòng với phần mềm mới không?
Who *did* you speak to about the complaint?|trợ động từ, quá khứ|Bạn đã nói với ai về lời phàn nàn?
*Has* the technician resolved the problem?|trợ động từ, hoàn thành|Kỹ thuật viên đã giải quyết vấn đề chưa?
What *happened* to the delivery?|happen, quá khứ|Chuyện gì đã xảy ra với chuyến giao hàng?`,
`*Which* contract is valid, this one or that one?|what, which hay how|Hợp đồng nào có hiệu lực, cái này hay cái kia?
*How much* does the legal service cost?|hỏi giá|Dịch vụ pháp lý giá bao nhiêu?
Do you know when the agreement *expires*?|expire|Bạn có biết khi nào thỏa thuận hết hạn không?
*How often* do you renew the lease?|hỏi tần suất|Bao lâu bạn gia hạn hợp đồng thuê một lần?
Can you tell me where I *should sign*?|should, sign|Bạn cho tôi biết tôi nên ký ở đâu được không?
I don't know who *wrote* this clause.|write, quá khứ|Tôi không biết ai đã viết điều khoản này.
*What* is the main condition of the agreement?|what, which hay how|Điều kiện chính của thỏa thuận là gì?
*How many* signatures do we need?|hỏi số lượng|Chúng ta cần bao nhiêu chữ ký?
Do you know if the attorney *is* available?|be|Bạn có biết luật sư có rảnh không?
Could you explain what this policy *means*?|mean|Bạn giải thích chính sách này nghĩa là gì được không?`,
`She said that the project *was* on schedule.|be, lùi thì|Cô ấy nói dự án đang đúng tiến độ.
He told *me* that he had submitted the proposal.|me hay to me|Anh ấy bảo tôi là đã nộp bản đề xuất.
The manager *said* that the deadline was Friday.|said hay told|Quản lý nói hạn chót là thứ Sáu.
They *told* us that the phase was complete.|said hay told|Họ bảo chúng tôi là giai đoạn đó đã xong.
She said she *would revise* the outline.|revise, will lùi thì|Cô ấy nói sẽ sửa lại đề cương.
He said he *couldn't / could not* finish the assignment.|can, lùi thì, phủ định|Anh ấy nói không làm xong việc được giao.
The supervisor told us *to submit* the report by noon.|submit|Người giám sát bảo chúng tôi nộp báo cáo trước trưa.
She told him *not to sign* the contract.|sign, phủ định|Cô ấy bảo anh ấy đừng ký hợp đồng.
The client said he *wanted* to extend the deadline.|want, lùi thì|Khách nói muốn lùi hạn chót.
I told the technician that the device *wasn't / was not* working.|be, lùi thì, phủ định|Tôi bảo kỹ thuật viên là thiết bị không chạy.`,
`We want *to invite* all volunteers to the ceremony.|invite|Chúng tôi muốn mời mọi tình nguyện viên đến dự lễ.
She enjoys *visiting* museums.|visit|Cô ấy thích đi thăm bảo tàng.
They decided *to celebrate* the anniversary at a hotel.|celebrate|Họ đã quyết định mừng kỷ niệm ở khách sạn.
He finished *writing* the invitation.|write|Anh ấy đã viết xong thư mời.
The manager asked me *to host* the event.|host|Quản lý nhờ tôi chủ trì sự kiện.
We need *to buy* tickets in advance.|buy|Chúng ta cần mua vé trước.
Would you mind *helping* with the exhibition?|help|Bạn giúp một tay với buổi triển lãm được không?
I hope *to win* an award this year.|win|Tôi hy vọng giành giải thưởng năm nay.
He suggested *extending* the project deadline.|extend|Anh ấy gợi ý lùi hạn chót dự án.
Let me *show* you the concert venue.|show|Để tôi chỉ bạn địa điểm hòa nhạc.`,
`I need to *make* an appointment with the doctor.|go, get, do, make hay have|Tôi cần đặt lịch hẹn với bác sĩ.
She *does* exercise every morning.|go, get, do, make hay have|Cô ấy tập thể dục mỗi sáng.
The patient is *getting* better.|go, get, do, make hay have|Bệnh nhân đang khá lên.
He *had* surgery last month.|go, get, do, make hay have, quá khứ|Tháng trước anh ấy phẫu thuật.
We *went* to the clinic by taxi.|go, get, do, make hay have, quá khứ|Chúng tôi đã đi taxi đến phòng khám.
The pharmacist *made* a mistake with the prescription.|go, get, do, make hay have, quá khứ|Dược sĩ đã nhầm với đơn thuốc.
I *have* a checkup at ten.|go, get, do, make hay have|Mười giờ tôi có lịch khám tổng quát.
Did you *get* an invitation to the ceremony?|go, get, do, make hay have|Bạn có nhận được thư mời dự lễ không?
Let's *go* swimming to stay healthy.|go, get, do, make hay have|Ta đi bơi cho khỏe đi.
The physician *did* some tests yesterday.|go, get, do, make hay have, quá khứ|Hôm qua bác sĩ đã làm vài xét nghiệm.`,
`He is pouring water for *us*.|we|Anh ấy đang rót nước cho chúng tôi.
She is adjusting *her* helmet.|she|Cô ấy đang chỉnh mũ của mình.
The woman is pointing at *them*.|they|Người phụ nữ đang chỉ vào họ.
Is this cart yours or *mine*?|I|Xe đẩy này của bạn hay của tôi?
They are arranging *their* chairs in a line.|they|Họ đang xếp ghế của mình thành hàng.
The coat on the chair is *hers*.|she|Áo khoác trên ghế là của cô ấy.
I asked *him* to stack the boxes.|he|Tôi đã nhờ anh ấy xếp chồng các hộp.
*We* are setting up the projector.|us|Chúng tôi đang lắp máy chiếu.
The patient forgot *his* prescription.|he|Bệnh nhân quên đơn thuốc của mình.
Our appointment is at two. When is *yours*?|you|Lịch hẹn của chúng tôi lúc hai giờ. Của bạn khi nào?`,
`He hurt *himself* on the ladder.|he|Anh ấy bị thương trên cái thang.
The *manager's* cabinet is near the counter.|manager|Tủ của quản lý ở gần quầy.
They are helping *each other* with the cart.|lẫn nhau|Họ đang giúp nhau đẩy xe.
I repaired the fence *myself*.|I|Tôi đã tự sửa hàng rào.
Please help *yourselves* to the coffee on the counter.|you, số nhiều|Mọi người cứ tự nhiên dùng cà phê trên quầy.
The *visitors'* cars are near the curb.|visitors|Xe của khách ở gần lề đường.
She looked at *herself* in the mirror.|she|Cô ấy nhìn mình trong gương.
We met *each other* at the fountain.|lẫn nhau|Chúng tôi gặp nhau ở đài phun nước.
My *doctor's* clinic is next to the pier.|doctor|Phòng khám của bác sĩ tôi ở cạnh bến tàu.
The machine turns *itself* off at night.|it|Máy tự tắt vào ban đêm.`,
`There is *an* entrance behind the building.|a, an hay some|Có một lối vào phía sau tòa nhà.
The mayor made *an* announcement yesterday.|a, an hay some|Hôm qua thị trưởng đã đưa ra một thông báo.
You need *a* permit to park here.|a, an hay some|Bạn cần giấy phép để đậu xe ở đây.
Many *visitors* came to the community center.|visitor|Nhiều khách đã đến trung tâm cộng đồng.
We received *some* information about the closure.|a, an hay some|Chúng tôi nhận được một ít thông tin về việc đóng cửa.
Three *cities* renovated their libraries.|city|Ba thành phố đã cải tạo thư viện.
The council gave us *some* good advice.|a, an hay some|Hội đồng đã cho chúng tôi vài lời khuyên hay.
There isn't much *furniture* in the lobby.|furniture|Không có nhiều đồ nội thất ở sảnh.
Two *women* are standing near the exit.|woman|Hai người phụ nữ đang đứng gần lối ra.
She is *an* employee at the public museum.|a, an hay some|Cô ấy là nhân viên bảo tàng công cộng.`,
`We recently moved to *the* third floor.|a, an hay the|Gần đây chúng tôi chuyển lên tầng ba.
Please close *the* window quietly.|a, an hay the|Xin đóng cửa sổ nhẹ nhàng.
This is *the* most popular museum in the city.|a, an hay the|Đây là bảo tàng nổi tiếng nhất thành phố.
She is currently looking for *a* job.|a, an hay the|Hiện cô ấy đang tìm một công việc.
I bought a device yesterday. *The* device stopped working quickly.|a, an hay the|Hôm qua tôi mua một thiết bị. Thiết bị đó hỏng rất nhanh.
*The* manager of this hotel usually arrives early.|a, an hay the|Quản lý khách sạn này thường đến sớm.
He drives carefully in *the* rain.|a, an hay the|Anh ấy lái xe cẩn thận khi trời mưa.
We finally found *an* entrance to the theater.|a, an hay the|Cuối cùng chúng tôi cũng tìm được một lối vào nhà hát.
Nearly all *the* guests at the ceremony were doctors.|a, an hay the|Gần như mọi khách ở buổi lễ đều là bác sĩ.
The announcement was clearly heard by *the* whole office.|a, an hay the|Cả văn phòng đều nghe rõ thông báo.`,
`*This* result is accurate, but that one isn't.|this hay these|Kết quả này chính xác, còn cái kia thì không.
*These* experiments are reliable.|this hay these|Những thí nghiệm này đáng tin cậy.
Do you have *any* data on energy use?|some hay any|Bạn có dữ liệu nào về việc dùng năng lượng không?
We found *some* mistakes in the design.|some hay any|Chúng tôi tìm thấy vài lỗi trong thiết kế.
There are *no* researchers in the laboratory today.|no hay any|Hôm nay không có nhà nghiên cứu nào trong phòng thí nghiệm.
This prototype is old. We need a new *one*.|one hay ones|Mẫu thử này cũ rồi. Ta cần một cái mới.
*Those* documents on the far shelf are patents.|that hay those|Những tài liệu trên kệ đằng kia là bằng sáng chế.
We didn't receive *any* feedback from visitors.|some hay any|Chúng tôi không nhận được góp ý nào từ khách.
The small devices are better than the big *ones*.|one hay ones|Những thiết bị nhỏ tốt hơn những cái lớn.
Would you like *some* help with the analysis?|some hay any|Bạn có cần giúp phần phân tích không?`,
`*Every* office should recycle paper.|every hay all|Mọi văn phòng nên tái chế giấy.
*All* employees must save energy.|every hay all|Tất cả nhân viên phải tiết kiệm năng lượng.
How *much* electricity does the factory use?|much hay many|Nhà máy dùng bao nhiêu điện?
There are too *many* vehicles in the city.|much hay many|Có quá nhiều xe trong thành phố.
*Both* projects protect the environment.|both, either hay neither|Cả hai dự án đều bảo vệ môi trường.
Only a *few* companies use solar energy.|few hay little|Chỉ vài công ty dùng năng lượng mặt trời.
We have very *little* water this summer.|few hay little|Hè này chúng ta có rất ít nước.
*Most* visitors come by bus.|most hay most of|Hầu hết du khách đến bằng xe buýt.
*Neither* of the two crops needs much water.|both, either hay neither|Cả hai loại cây trồng đều không cần nhiều nước.
The laboratory produces a *lot* of waste.|lượng nhiều|Phòng thí nghiệm thải ra rất nhiều rác.`,
`The editor writes *clearly*.|clear|Biên tập viên viết rõ ràng.
This is a *careful* review.|careful|Đây là một bài đánh giá cẩn thận.
The author spoke very *quietly*.|quiet|Tác giả nói rất khẽ.
Please read the draft *carefully*.|careful|Xin đọc kỹ bản nháp.
The new publication looks *good*.|good|Ấn phẩm mới trông đẹp.
She edits articles very *well*.|good|Cô ấy biên tập bài rất giỏi.
Our subscription prices rose *quickly*.|quick|Giá đăng ký của chúng tôi tăng nhanh.
The journalist works *hard*.|hard|Nhà báo làm việc chăm chỉ.
The manuscript was *extremely* long.|extreme|Bản thảo cực kỳ dài.
The results in this article are *accurate*.|accurate|Kết quả trong bài này chính xác.`,
`This firm is *larger* than our company.|large|Hãng này lớn hơn công ty chúng ta.
The new headquarters is *more modern* than the old one.|modern|Trụ sở mới hiện đại hơn cái cũ.
She is the *youngest* director in the corporation.|young|Cô ấy là giám đốc trẻ nhất tập đoàn.
Our profits were *better* than last year.|good|Lợi nhuận của chúng ta tốt hơn năm ngoái.
This is the *most expensive* acquisition in our history.|expensive|Đây là thương vụ mua lại đắt nhất lịch sử công ty.
The second merger was not as *difficult* as the first.|difficult|Lần sáp nhập thứ hai không khó bằng lần đầu.
The president arrived *earlier* than the shareholders.|early|Chủ tịch đến sớm hơn các cổ đông.
It was the *worst* quarter for the company.|bad|Đó là quý tệ nhất của công ty.
Our office uses less electricity *than* theirs.|từ so sánh|Văn phòng chúng tôi dùng ít điện hơn của họ.
The expansion took *longer* than we expected.|long|Việc mở rộng kéo dài hơn dự kiến.`,
`The investment is *too risky* for us.|risky, quá|Khoản đầu tư quá rủi ro với chúng tôi.
We don't have *enough money* to fund the project.|money, đủ|Chúng ta không có đủ tiền để tài trợ dự án.
The economy isn't *strong enough*.|strong, đủ|Nền kinh tế chưa đủ mạnh.
Prices are *too high* to attract investors.|high, quá|Giá quá cao nên không thu hút được nhà đầu tư.
We *always check* the forecast first.|check, always|Chúng tôi luôn xem dự báo trước.
Is the industry *stable enough* for a new company?|stable, đủ|Ngành này có đủ ổn định cho một công ty mới không?
The director *has already* raised the funds.|already, has|Giám đốc đã gây quỹ xong rồi.
There aren't *enough investors* at the meeting.|investors, đủ|Cuộc họp không có đủ nhà đầu tư.
Imports are *usually* cheaper in winter.|usual|Hàng nhập khẩu thường rẻ hơn vào mùa đông.
It is *too early* to predict the result.|early, quá|Còn quá sớm để dự đoán kết quả.`,
`We consulted an expert *because* the risk was high.|because hay so|Chúng tôi đã hỏi chuyên gia vì rủi ro cao.
The risk was high, *so* we consulted an expert.|because hay so|Rủi ro cao nên chúng tôi đã hỏi chuyên gia.
I recommend this plan, *but* it is expensive.|and, but hay or|Tôi đề xuất kế hoạch này, nhưng nó tốn kém.
Please call me *when* you obtain the permit.|when hay while|Hãy gọi tôi khi bạn xin được giấy phép.
I will address the issue *after* I talk to the director.|before hay after|Tôi sẽ xử lý vấn đề sau khi nói chuyện với giám đốc.
*Although* the forecast was bad, the firm grew.|although hay because|Dù dự báo xấu, công ty vẫn tăng trưởng.
Should we rent *or* buy the equipment?|and, but hay or|Ta nên thuê hay mua thiết bị?
He read the newsletter *while* he was waiting.|while hay until|Anh ấy đọc bản tin trong lúc đợi.
Check the data *before* you implement the plan.|before hay after|Hãy kiểm tra dữ liệu trước khi thực hiện kế hoạch.
She acknowledged the mistake *and* apologized.|and, but hay or|Cô ấy thừa nhận lỗi và xin lỗi.`,
`If we have sufficient funds, we *will expand* the office.|expand|Nếu đủ vốn, chúng tôi sẽ mở rộng văn phòng.
If the location *is* suitable, we will sign the lease.|be|Nếu địa điểm phù hợp, chúng tôi sẽ ký hợp đồng thuê.
If I had more time, I *would read* the whole article.|read|Nếu có nhiều thời gian hơn, tôi đã đọc hết bài báo.
If I *were / was* the director, I would change the policy.|be|Nếu tôi là giám đốc, tôi sẽ đổi chính sách.
We *won't pay / will not pay* if the work isn't adequate.|pay, phủ định|Chúng tôi sẽ không trả tiền nếu công việc không đạt.
If you *need* specific data, ask the researcher.|need|Nếu cần dữ liệu cụ thể, hãy hỏi nhà nghiên cứu.
If the material weren't durable, customers *would complain*.|complain|Nếu chất liệu không bền, khách hàng sẽ phàn nàn.
What will you do if the supplier *doesn't respond / does not respond*?|respond, phủ định|Bạn sẽ làm gì nếu nhà cung cấp không trả lời?
If we *offered* a substantial discount, we would sell more.|offer|Nếu giảm giá mạnh, chúng ta sẽ bán được nhiều hơn.
If it rains, the upcoming event *will be* indoors.|be|Nếu trời mưa, sự kiện sắp tới sẽ ở trong nhà.`,
`The woman *who* leads this initiative is an expert.|who hay which|Người phụ nữ dẫn dắt sáng kiến này là một chuyên gia.
This is a process *which / that* saves energy.|who hay which|Đây là một quy trình tiết kiệm năng lượng.
I know a firm *that / which* offers this opportunity.|who hay that|Tôi biết một hãng có cơ hội này.
The candidate *who / that* we hired has great knowledge.|who hay which|Ứng viên chúng tôi tuyển có kiến thức rất tốt.
The products *which / that* meet the standard are durable.|who hay which|Những sản phẩm đạt tiêu chuẩn đều bền.
Is this the report you *were looking* for?|look, quá khứ tiếp diễn|Đây có phải báo cáo bạn đang tìm không?
People who *work* here have a good reputation.|work|Những người làm ở đây có tiếng tốt.
An editor is a person who *corrects* articles.|correct|Biên tập viên là người sửa bài viết.
The criteria that we use *are* clear.|be|Các tiêu chí chúng tôi dùng rất rõ ràng.
The investor *who / that* called you prefers an alternative.|who hay which|Nhà đầu tư gọi cho bạn thích phương án khác hơn.`,
`The workshop starts *at* nine o'clock.|at, on hay in|Buổi hội thảo bắt đầu lúc chín giờ.
Registration opens *on* Monday.|at, on hay in|Thứ Hai bắt đầu đăng ký.
The seminar is *in* March.|at, on hay in|Hội thảo diễn ra vào tháng Ba.
You must register *by* Friday at the latest.|by hay until|Bạn phải đăng ký chậm nhất là thứ Sáu.
The lecture lasts *from* ten to noon.|from hay since|Bài giảng kéo dài từ mười giờ đến trưa.
The instructor will be here *until* five.|by hay until|Người hướng dẫn sẽ ở đây đến năm giờ.
I met my mentor *during* the orientation.|during hay while|Tôi gặp người cố vấn trong buổi định hướng.
We have a break *after* the first lecture.|after hay while|Chúng tôi nghỉ giải lao sau bài giảng đầu tiên.
New employees have training *in* the morning.|at, on hay in|Nhân viên mới được đào tạo vào buổi sáng.
He has been a professional editor *since* 2015.|since hay for|Anh ấy là biên tập viên chuyên nghiệp từ năm 2015.`,
`The carpet is *under* the table.|under hay over|Tấm thảm ở dưới gầm bàn.
The electrician is standing *on* the ladder.|on hay in|Thợ điện đang đứng trên thang.
The tools are *in* the cabinet.|on hay in|Dụng cụ ở trong tủ.
We moved the furniture *into* the lobby.|into hay out of|Chúng tôi chuyển đồ nội thất vào sảnh.
The elevator is *next* to the entrance.|cạnh|Thang máy ở cạnh lối vào.
The plumber walked *through* the kitchen.|through hay between|Thợ sửa ống nước đi xuyên qua bếp.
Hang the lights *above / over* the counter.|above hay below|Hãy treo đèn phía trên quầy.
The lamp is *between* the sofa and the window.|between hay among|Cái đèn ở giữa ghế sofa và cửa sổ.
Water is leaking *from* the ceiling.|from hay to|Nước đang rò từ trần nhà.
The architect went *to* the workshop on Monday.|to hay at|Thứ Hai kiến trúc sư đã đến buổi hội thảo.`,
`She is good *at* dealing with customers.|giới từ sau good|Cô ấy giỏi tiếp khách.
We are interested *in* the new layout.|giới từ sau interested|Chúng tôi quan tâm đến cách bố trí mới.
He is responsible *for* the whole department.|giới từ sau responsible|Anh ấy chịu trách nhiệm cả phòng.
The staff listened *to* the instructor.|giới từ sau listen|Nhân viên lắng nghe người hướng dẫn.
I'm waiting *for* a response.|giới từ sau wait|Tôi đang đợi câu trả lời.
Thank you *for* repairing the elevator in advance.|giới từ sau thank you|Cảm ơn bạn đã sửa thang máy trước.
The flight was canceled because *of* the storm.|giới từ sau because|Chuyến bay bị hủy vì bão.
She left without *signing* the contract.|sign, sau giới từ|Cô ấy đã đi mà không ký hợp đồng.
The price depends *on* the material.|giới từ sau depend|Giá phụ thuộc vào chất liệu.
Who is in charge *of* registration?|giới từ sau in charge|Ai phụ trách việc đăng ký?`,
`Please *fill* out this application.|điền|Xin điền vào đơn này.
I will *pick* you up at the airport.|đón|Tôi sẽ đón bạn ở sân bay.
Don't forget to turn *off* the projector.|tắt|Đừng quên tắt máy chiếu.
They had to *call* off the event.|hủy|Họ đã phải hủy sự kiện.
We ran *out* of paper yesterday.|hết|Hôm qua chúng tôi hết giấy.
I'm looking *for* my passport.|tìm|Tôi đang tìm hộ chiếu của mình.
The meeting was put *off* until Friday.|hoãn|Cuộc họp bị hoãn đến thứ Sáu.
I look forward to *meeting* you.|meet|Tôi mong được gặp bạn.
The seminar will *take* place in the main hall.|diễn ra|Hội thảo sẽ diễn ra ở sảnh chính.
Let's *go* over the contract together.|xem lại|Ta cùng xem lại hợp đồng nhé.`
];
const SETQ=`câu có am, is hoặc are
câu ở hiện tại tiếp diễn (am, is, are + V-ing)
câu ở hiện tại đơn (thói quen)
câu ở hiện tại đơn hoặc hiện tại tiếp diễn
câu có was hoặc were
câu ở quá khứ đơn
câu ở quá khứ tiếp diễn (was, were + V-ing)
câu ở hiện tại hoàn thành với just, already hoặc yet
câu có for, since hoặc ago
câu ở hiện tại hoàn thành hoặc quá khứ đơn
câu bị động (be + V3)
câu có động từ bất quy tắc ở quá khứ hoặc V3
câu có be going to
câu có will hoặc won't
câu có can, could hoặc might
câu có must, should hoặc have to
câu có would like to, used to hoặc câu mệnh lệnh
câu có there is hoặc there are
câu có câu hỏi đuôi, too hoặc either
câu hỏi có từ để hỏi hoặc trợ động từ
câu hỏi gián tiếp hoặc câu hỏi với which, how much, how often
câu tường thuật với said hoặc told
câu có động từ đi với to V hoặc V-ing
câu có make, do, have, get hoặc go
câu có me, my, mine hoặc đại từ khác
câu có myself, each other hoặc sở hữu cách 's
câu có a, an, some hoặc danh từ số nhiều
câu có the
câu có this, these, some hoặc any
câu có every, all, much, many, few hoặc little
câu có một tính từ hoặc trạng từ đuôi -ly
câu so sánh hơn hoặc so sánh nhất
câu có too hoặc enough
câu có because, so, but hoặc although
câu điều kiện có if
câu có mệnh đề với who, which hoặc that
câu có giới từ thời gian (at, on, in, by, until)
câu có giới từ nơi chốn (in, on, under, next to, between)
câu có cụm giới từ như good at, interested in, wait for
câu có một cụm động từ vừa học`.split('\n');
