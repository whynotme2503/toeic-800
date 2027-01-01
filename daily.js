/* Câu luyện theo nhóm từ của từng ngày: 40 nhóm, mỗi nhóm 8 câu "câu tiếng Anh|nghĩa". Từ trong dấu * là từ phải điền. Tự soạn. */
const SENT=[
`Please *send* me the report soon.|Xin gửi cho tôi báo cáo sớm.
She likes to *watch* films in the evening.|Cô ấy thích xem phim vào buổi tối.
We take a short *break* at half past ten.|Chúng tôi nghỉ giải lao ngắn lúc mười rưỡi.
He reads the *paper* every morning.|Anh ấy đọc báo mỗi sáng.
Do you *remember* his mother's name?|Bạn có nhớ tên mẹ anh ấy không?
I usually *walk* to the office.|Tôi thường đi bộ đến văn phòng.
This shop will *sell* music and games.|Cửa hàng này sẽ bán nhạc và trò chơi.
We have to *decide* before the sale starts.|Chúng ta phải quyết định trước khi đợt giảm giá bắt đầu.`,
`Please *explain* the first step again.|Xin giải thích lại bước đầu tiên.
My father is waiting *outside* the door.|Bố tôi đang đợi bên ngoài cửa.
It is *difficult* to park on this road.|Khó đỗ xe trên con đường này.
Can you *describe* the picture?|Bạn có thể mô tả bức tranh không?
We don't have much *space* in this room.|Chúng tôi không có nhiều chỗ trong phòng này.
She has a *strong* relationship with her team.|Cô ấy có quan hệ bền chặt với nhóm của mình.
Please check the *date* on the list.|Xin kiểm tra ngày trên danh sách.
I want to *join* your organization.|Tôi muốn tham gia tổ chức của bạn.`,
`Our team will *finish* the work this evening.|Nhóm chúng tôi sẽ hoàn thành công việc tối nay.
Please don't *forget* your key.|Xin đừng quên chìa khóa.
The bank is on the next *street*.|Ngân hàng ở con phố kế tiếp.
Everyone must *enter* through the main gate.|Mọi người phải vào qua cổng chính.
We need to *prepare* for tomorrow's visit.|Chúng ta cần chuẩn bị cho chuyến thăm ngày mai.
This page *contains* important information.|Trang này chứa thông tin quan trọng.
I met the manager *yesterday*.|Tôi đã gặp người quản lý hôm qua.
The two products are very *similar*.|Hai sản phẩm rất giống nhau.`,
`The *hotel* is near the hospital.|Khách sạn ở gần bệnh viện.
I'm *sorry* about the mistake.|Tôi xin lỗi về sai sót đó.
Please *fill* the box with paper.|Xin đổ đầy giấy vào hộp.
The office is on the third *floor*.|Văn phòng ở tầng ba.
He takes the *bus* to work.|Anh ấy đi làm bằng xe buýt.
Are you *ready* for the meeting?|Bạn đã sẵn sàng cho cuộc họp chưa?
We are planning a *trip* to the village.|Chúng tôi đang lên kế hoạch cho một chuyến đi đến ngôi làng.
You need a *card* to use this machine.|Bạn cần có thẻ để dùng máy này.`,
`I *prefer* hot tea in the afternoon.|Tôi thích trà nóng hơn vào buổi chiều.
The officer asked for my *bill*.|Nhân viên hỏi hóa đơn của tôi.
She wants to *earn* more money this year.|Cô ấy muốn kiếm nhiều tiền hơn trong năm nay.
We cut the grass in the *garden* every weekend.|Chúng tôi cắt cỏ trong vườn mỗi cuối tuần.
The instructions are *unclear*.|Hướng dẫn không rõ ràng.
Is this a *safe* place to swim?|Đây có phải chỗ an toàn để bơi không?
He answered all my questions with a *smile*.|Anh ấy trả lời mọi câu hỏi của tôi với nụ cười.
Your *previous* order arrived this morning.|Đơn hàng trước của bạn đã đến sáng nay.`,
`Can you give me some *advice*?|Bạn có thể cho tôi vài lời khuyên không?
The *library* opens at eight.|Thư viện mở cửa lúc tám giờ.
This box is too *heavy* for me.|Cái hộp này quá nặng với tôi.
We had *dinner* at an excellent restaurant.|Chúng tôi đã ăn tối ở một nhà hàng tuyệt vời.
Please bring an *extra* chair.|Xin mang thêm một cái ghế.
I made a small *mistake* in the email.|Tôi mắc một lỗi nhỏ trong email.
Prices are *slightly* higher this month.|Giá tháng này cao hơn một chút.
She sent us a *sample* of the product.|Cô ấy đã gửi cho chúng tôi một mẫu sản phẩm.`,
`Our *annual* party is in December.|Tiệc hằng năm của chúng tôi vào tháng Mười hai.
The *driver* is waiting at the corner.|Tài xế đang đợi ở góc đường.
It will *rain* on the north side of the city.|Trời sẽ mưa ở phía bắc thành phố.
We want to *reform* our training program.|Chúng tôi muốn cải cách chương trình đào tạo.
He had to *repeat* the question.|Anh ấy đã phải nhắc lại câu hỏi.
The *owner* of the shop is very friendly.|Chủ cửa hàng rất thân thiện.
Please take a *photo* of the entire building.|Xin chụp một bức ảnh toàn bộ tòa nhà.
This machine can *solve* the problem quickly.|Máy này có thể giải quyết vấn đề nhanh chóng.`,
`I drink two cups of *coffee* a day.|Tôi uống hai tách cà phê mỗi ngày.
The *kitchen* is being cleaned now.|Nhà bếp đang được dọn dẹp.
It is *dangerous* to swim here.|Bơi ở đây rất nguy hiểm.
The *engineer* checked the machine twice.|Kỹ sư đã kiểm tra máy hai lần.
We had *lunch* by the pool.|Chúng tôi đã ăn trưa bên hồ bơi.
She is *afraid* of flying.|Cô ấy sợ đi máy bay.
This room is very *quiet*.|Phòng này rất yên tĩnh.
They *divided* the work into three parts.|Họ đã chia công việc thành ba phần.`,
`The *temperature* will fall tonight.|Nhiệt độ sẽ giảm tối nay.
Many *tourists* visit the west coast.|Nhiều du khách đến thăm bờ biển phía tây.
I'm *familiar* with this area.|Tôi quen thuộc với khu vực này.
We can't *afford* a new studio.|Chúng tôi không đủ tiền thuê phòng thu mới.
Please *switch* off the lights.|Xin tắt đèn.
The price seems *reasonable*.|Giá có vẻ hợp lý.
You should *relax* after the long session.|Bạn nên thư giãn sau buổi họp dài.
This hall can hold *plenty* of people.|Hội trường này chứa được rất nhiều người.`,
`Would you like some *tea*?|Bạn có muốn uống chút trà không?
My *license* ends next month.|Giấy phép của tôi hết hạn tháng sau.
The store offers a wide *selection* of fruit.|Cửa hàng có nhiều loại trái cây để lựa chọn.
She apologized and gave a short *explanation*.|Cô ấy đã xin lỗi và đưa ra lời giải thích ngắn.
He is *careful* with every document.|Anh ấy cẩn thận với mọi tài liệu.
Please sign this *sheet* before you leave.|Xin ký vào tờ này trước khi về.
The *employer* rejected his request.|Chủ lao động đã từ chối yêu cầu của anh ấy.
Our work at the farm was a *joint* effort.|Công việc của chúng tôi ở trang trại là nỗ lực chung.`,
`I like to eat *breakfast* early.|Tôi thích ăn sáng sớm.
You can book tickets *online*.|Bạn có thể đặt vé trực tuyến.
We need *multiple* copies of the chart.|Chúng tôi cần nhiều bản sao của biểu đồ.
Please *shut* the window.|Xin đóng cửa sổ lại.
He made a good first *impression*.|Anh ấy đã tạo ấn tượng đầu tiên tốt.
Workers will receive a higher *wage*.|Công nhân sẽ nhận mức lương cao hơn.
We sold a *dozen* hats today.|Hôm nay chúng tôi bán được một tá mũ.
We had a picnic by the *lake*.|Chúng tôi đã đi dã ngoại bên hồ.`,
`Put your *coat* in the closet.|Hãy để áo khoác vào tủ.
I think this painting is more *valuable*.|Tôi nghĩ bức tranh này có giá trị hơn.
The new system works *perfectly*.|Hệ thống mới hoạt động hoàn hảo.
May I *borrow* your pen?|Tôi mượn bút của bạn được không?
We are *proud* of our new website.|Chúng tôi tự hào về trang web mới.
Please *highlight* the main points.|Xin làm nổi bật các ý chính.
The sudden storm *confused* the drivers.|Cơn bão bất ngờ làm các tài xế lúng túng.
These rooms are for a *maximum* of ten guests.|Những phòng này dành cho tối đa mười khách.`,
`Please *distribute* the forms to everyone.|Xin phát mẫu đơn cho mọi người.
The cable is too *tight*.|Dây cáp quá căng.
He works for a *retail* company.|Anh ấy làm cho một công ty bán lẻ.
We are *grateful* for your help.|Chúng tôi biết ơn sự giúp đỡ của bạn.
Sales are growing *rapidly*.|Doanh số đang tăng nhanh.
The roof was damaged in the *storm*.|Mái nhà bị hỏng trong cơn bão.
Guests can enjoy free *entertainment* tonight.|Khách có thể thưởng thức giải trí miễn phí tối nay.
I am *unlikely* to finish today.|Tôi khó có thể làm xong hôm nay.`,
`The *truck* is parked near the river.|Xe tải đậu gần con sông.
He baked a *cake* for the festival.|Anh ấy đã nướng một chiếc bánh cho lễ hội.
This software *transforms* text into speech.|Phần mềm này chuyển văn bản thành giọng nói.
The system will be *restored* within an hour.|Hệ thống sẽ được khôi phục trong vòng một giờ.
We *gradually* changed the daily routine.|Chúng tôi dần dần thay đổi lịch sinh hoạt hằng ngày.
A famous *designer* made this dress.|Một nhà thiết kế nổi tiếng đã làm chiếc váy này.
The *crew* worked at a fast pace.|Cả đội đã làm việc với nhịp độ nhanh.
Talk to your *adviser* about the program.|Hãy nói chuyện với cố vấn của bạn về chương trình.`,
`I feel *confident* about the exam.|Tôi thấy tự tin về kỳ thi.
This *jacket* comes in three colors.|Chiếc áo khoác này có ba màu.
Turn left at the white *tower*.|Rẽ trái ở tòa tháp trắng.
We buy fresh *bread* every day.|Chúng tôi mua bánh mì tươi mỗi ngày.
Your *membership* ends in June.|Tư cách hội viên của bạn hết hạn vào tháng Sáu.
Our clients live *overseas*.|Khách hàng của chúng tôi sống ở nước ngoài.
Press the red *button* to stop the machine.|Nhấn nút đỏ để dừng máy.
He works *regularly* with foreign dealers.|Anh ấy thường xuyên làm việc với các đại lý nước ngoài.`,
`We hired a *consultant* last month.|Chúng tôi đã thuê một tư vấn viên tháng trước.
The quality is *acceptable*.|Chất lượng chấp nhận được.
Please *dismiss* the message on the screen.|Xin tắt thông báo trên màn hình.
We can *adapt* the plan for each client.|Chúng tôi có thể điều chỉnh kế hoạch cho từng khách hàng.
The team *successfully* launched the product.|Nhóm đã ra mắt sản phẩm thành công.
We *regret* the delay.|Chúng tôi lấy làm tiếc về sự chậm trễ.
This *electric* car is very quiet.|Chiếc xe điện này rất êm.
Employees enjoy many *privileges* here.|Nhân viên được hưởng nhiều đặc quyền ở đây.`,
`The lights turn on *automatically*.|Đèn tự động bật.
We formed a *partnership* with a local firm.|Chúng tôi đã lập quan hệ đối tác với một công ty địa phương.
Please *fold* the letter twice.|Xin gấp lá thư hai lần.
Thank you for your *participation*.|Cảm ơn sự tham gia của bạn.
The report offers useful *insight* into the market.|Báo cáo đưa ra hiểu biết hữu ích về thị trường.
Our sales rose *dramatically* this year.|Doanh số của chúng tôi tăng mạnh năm nay.
She works at an art *gallery*.|Cô ấy làm việc ở một phòng tranh.
The fee includes *compensation* for travel.|Khoản phí bao gồm tiền bù cho việc đi lại.`,
`He wrote the address on the *envelope*.|Anh ấy đã viết địa chỉ lên phong bì.
We send a *weekly* report to the director.|Chúng tôi gửi báo cáo hằng tuần cho giám đốc.
The new *catalog* looks great.|Cuốn danh mục mới trông rất đẹp.
*Tourism* is important for this region.|Du lịch rất quan trọng với vùng này.
Don't *hesitate* to ask for help.|Đừng ngần ngại nhờ giúp đỡ.
Read the *guidelines* before you start.|Hãy đọc hướng dẫn trước khi bắt đầu.
This is a *luxury* hotel by the ocean.|Đây là một khách sạn sang trọng bên bờ biển.
We value your *cooperation*.|Chúng tôi trân trọng sự hợp tác của bạn.`,
`Our working hours are *flexible*.|Giờ làm việc của chúng tôi linh hoạt.
Put these boxes in *storage*.|Hãy cất những hộp này vào kho.
You need to make a small *adjustment*.|Bạn cần điều chỉnh một chút.
We *supplement* the course with weekly tests.|Chúng tôi bổ sung cho khóa học bằng các bài kiểm tra hằng tuần.
The *monthly* meeting is on Friday.|Cuộc họp hằng tháng là vào thứ Sáu.
*Attendance* at the event was high.|Số người dự sự kiện rất đông.
Please *summarize* the main points.|Xin tóm tắt các ý chính.
They sell *organic* rice here.|Ở đây họ bán gạo hữu cơ.`,
`Please tell us about any food *allergy*.|Xin cho chúng tôi biết nếu bạn dị ứng thực phẩm.
The building is *accessible* to everyone.|Tòa nhà ai cũng vào được.
You can *accumulate* points with every purchase.|Bạn có thể tích điểm với mỗi lần mua hàng.
Fill out the form *accurately*.|Hãy điền mẫu đơn một cách chính xác.
We sent an *alert* to all passengers.|Chúng tôi đã gửi cảnh báo đến mọi hành khách.
The conference is held *annually*.|Hội nghị được tổ chức hằng năm.
The price of *airfare* went up again.|Giá vé máy bay lại tăng.
There is *ample* parking behind the store.|Có nhiều chỗ đậu xe phía sau cửa hàng.`,
`The seminar is in the main *auditorium*.|Hội thảo diễn ra ở khán phòng chính.
The *attendant* showed us to our seats.|Nhân viên phục vụ dẫn chúng tôi đến chỗ ngồi.
Business *attire* is required.|Yêu cầu mặc trang phục công sở.
Check the *availability* of the room first.|Hãy kiểm tra xem phòng còn trống không trước đã.
I bought fresh bread at the *bakery*.|Tôi đã mua bánh mì tươi ở tiệm bánh.
Visitors must wear a *badge*.|Khách phải đeo thẻ.
We show our *appreciation* with small gifts.|Chúng tôi bày tỏ sự cảm kích bằng những món quà nhỏ.
The room has a *balcony* with a lake view.|Phòng có ban công nhìn ra hồ.`,
`The phone *battery* is almost dead.|Pin điện thoại gần hết rồi.
Lunch is served in the *cafeteria*.|Bữa trưa được phục vụ ở căng tin.
Pick up a free *booklet* at the door.|Hãy lấy một cuốn sách nhỏ miễn phí ở cửa.
We get a discount on *bulk* orders.|Chúng tôi được giảm giá cho đơn hàng số lượng lớn.
I marked the date on my *calendar*.|Tôi đã đánh dấu ngày đó trên lịch.
Let's *brainstorm* some new ideas.|Chúng ta hãy cùng nghĩ vài ý tưởng mới.
The notice is on the *bulletin* board.|Thông báo ở trên bảng tin.
She spoke on *behalf* of the company.|Cô ấy phát biểu thay mặt công ty.`,
`There is a fee for late *cancellation*.|Có phí khi hủy muộn.
Please pay at the *checkout* counter.|Xin thanh toán ở quầy tính tiền.
We changed the printer *cartridge* this morning.|Chúng tôi đã thay hộp mực máy in sáng nay.
The *caterer* will bring lunch at noon.|Bên phục vụ tiệc sẽ mang bữa trưa đến lúc mười hai giờ.
Could you *clarify* the second point?|Bạn có thể làm rõ ý thứ hai không?
Brooms are kept in the *closet*.|Chổi được để trong tủ.
Friday is a *casual* dress day.|Thứ Sáu là ngày được mặc thoải mái.
The *clerk* helped me find the right size.|Nhân viên bán hàng đã giúp tôi tìm đúng cỡ.`,
`The technician fixed the *copier*.|Kỹ thuật viên đã sửa máy photocopy.
The *courier* will deliver the package today.|Người chuyển phát sẽ giao gói hàng hôm nay.
We *congratulate* you on your promotion.|Chúng tôi chúc mừng bạn được thăng chức.
This bag fits *conveniently* under the seat.|Chiếc túi này để vừa gọn dưới ghế.
He wears a *costume* for the show.|Anh ấy mặc trang phục diễn cho buổi biểu diễn.
We will *compensate* you for the damage.|Chúng tôi sẽ đền bù thiệt hại cho bạn.
We have a new event *coordinator*.|Chúng tôi có điều phối viên sự kiện mới.
Ask the *concierge* for a city map.|Hãy hỏi nhân viên lễ tân hỗ trợ để lấy bản đồ thành phố.`,
`We can *customize* the desk for your office.|Chúng tôi có thể làm chiếc bàn theo yêu cầu cho văn phòng bạn.
Please *delete* the old files.|Xin xóa các tệp cũ.
I have a *dental* appointment at two.|Tôi có lịch hẹn nha khoa lúc hai giờ.
Dessert is included in the *deluxe* menu.|Món tráng miệng có trong thực đơn cao cấp.
The car *dealership* is open on Sundays.|Đại lý ô tô mở cửa vào Chủ nhật.
Many *diners* enjoyed the new menu.|Nhiều thực khách thích thực đơn mới.
We apologize for the *disappointment*.|Chúng tôi xin lỗi vì đã làm bạn thất vọng.
There is a *discrepancy* between the two bills.|Có sự chênh lệch giữa hai hóa đơn.`,
`The café is *downstairs*.|Quán cà phê ở tầng dưới.
You can *download* the form here.|Bạn có thể tải mẫu đơn ở đây.
The office is in the *downtown* area.|Văn phòng ở khu trung tâm.
Sales dropped *drastically* last winter.|Doanh số giảm mạnh mùa đông năm ngoái.
Loud music can *distract* workers.|Nhạc to có thể làm nhân viên mất tập trung.
The *dishwasher* is broken again.|Máy rửa bát lại hỏng.
We signed a contract with a new *distributor*.|Chúng tôi đã ký hợp đồng với nhà phân phối mới.
She is *eager* to learn new skills.|Cô ấy háo hức học kỹ năng mới.`,
`I have *enclosed* a copy of my resume.|Tôi đã gửi kèm một bản sơ yếu lý lịch.
Take the *escalator* to the second floor.|Hãy đi thang cuốn lên tầng hai.
Members have *exclusive* access to the gym.|Hội viên được quyền riêng sử dụng phòng tập.
The *excursion* includes lunch.|Chuyến tham quan bao gồm bữa trưa.
Please *fasten* your seat belt.|Xin thắt dây an toàn.
We can *expedite* your order for a small fee.|Chúng tôi có thể xử lý nhanh đơn của bạn với một khoản phí nhỏ.
The *ferry* leaves every hour.|Phà khởi hành mỗi giờ một chuyến.
He returned the *faulty* lamp.|Anh ấy đã trả lại cái đèn bị lỗi.`,
`Please put the papers in this *folder*.|Xin để giấy tờ vào bìa hồ sơ này.
I parked my car in the *garage*.|Tôi đã đậu xe trong nhà để xe.
We buy *groceries* on Saturday.|Chúng tôi mua thực phẩm vào thứ Bảy.
She is *fluent* in three languages.|Cô ấy thông thạo ba thứ tiếng.
The hotel has a pool and a *gym*.|Khách sạn có hồ bơi và phòng tập.
*Fortunately*, nobody was hurt.|May mắn là không ai bị thương.
He works as a *freelance* writer.|Anh ấy làm nhà văn tự do.
The *graph* shows our monthly sales.|Biểu đồ cho thấy doanh số hằng tháng của chúng tôi.`,
`The *highway* is closed for repairs.|Đường cao tốc bị đóng để sửa chữa.
Read the employee *handbook* carefully.|Hãy đọc kỹ sổ tay nhân viên.
She bought some tools at the *hardware* store.|Cô ấy đã mua vài dụng cụ ở cửa hàng đồ kim khí.
We have *indoor* and outdoor seating.|Chúng tôi có chỗ ngồi trong nhà và ngoài trời.
He has a *headache* today.|Hôm nay anh ấy bị đau đầu.
The form is *incomplete*.|Mẫu đơn chưa điền đủ.
The company's *headquarters* is in Tokyo.|Trụ sở công ty ở Tokyo.
Cooking is my favorite *hobby*.|Nấu ăn là sở thích tôi yêu nhất.`,
`The safety *inspector* will come on Monday.|Thanh tra an toàn sẽ đến vào thứ Hai.
*Insert* the key and turn it slowly.|Cắm chìa vào và xoay từ từ.
The *internet* connection is slow today.|Kết nối internet hôm nay chậm.
Sorry to *interrupt*, but you have a call.|Xin lỗi vì cắt ngang, nhưng bạn có điện thoại.
This printer is *inexpensive* and easy to use.|Máy in này rẻ và dễ dùng.
I finished a summer *internship* at a bank.|Tôi đã hoàn thành kỳ thực tập hè ở một ngân hàng.
The website is very *informative*.|Trang web có rất nhiều thông tin.
They sell *jewelry* and watches.|Họ bán trang sức và đồng hồ.`,
`I left my *laptop* in the car.|Tôi để quên máy tính xách tay trong xe.
Keep your bags in a *locker*.|Hãy để túi của bạn trong tủ khóa.
The *mechanic* repaired the engine.|Thợ máy đã sửa động cơ.
I read the *memo* this morning.|Tôi đã đọc bản ghi nhớ sáng nay.
All the food is grown *locally*.|Toàn bộ thực phẩm được trồng tại địa phương.
Please wait in the hotel *lounge*.|Xin đợi ở phòng chờ của khách sạn.
The *logo* is printed on every bag.|Logo được in trên mỗi chiếc túi.
We went to the *mall* after lunch.|Chúng tôi đã đến trung tâm thương mại sau bữa trưa.`,
`The store closes at *midnight*.|Cửa hàng đóng cửa lúc nửa đêm.
Please speak into the *microphone*.|Xin nói vào micrô.
We made a small *modification* to the plan.|Chúng tôi đã sửa đổi nhỏ kế hoạch.
The park was *officially* opened in May.|Công viên chính thức mở cửa vào tháng Năm.
It is too *noisy* in here.|Trong này ồn quá.
She was *nominated* for an award.|Cô ấy đã được đề cử một giải thưởng.
His *occupation* is listed on the form.|Nghề nghiệp của anh ấy được ghi trên mẫu đơn.
This coupon is valid *nationwide*.|Phiếu giảm giá này có hiệu lực trên toàn quốc.`,
`I worked *overtime* last week.|Tôi đã làm thêm giờ tuần trước.
The *photographer* took pictures of the team.|Nhiếp ảnh gia đã chụp ảnh cả nhóm.
You will get your *paycheck* on Friday.|Bạn sẽ nhận lương vào thứ Sáu.
The room *overlooks* the sea.|Căn phòng nhìn ra biển.
There was a power *outage* last night.|Tối qua có một đợt mất điện.
We *partially* repaired the road.|Chúng tôi đã sửa một phần con đường.
Please take a *pamphlet* with you.|Xin mang theo một tờ gấp giới thiệu.
She is the *organizer* of the event.|Cô ấy là người tổ chức sự kiện.`,
`We had a *picnic* in the park.|Chúng tôi đã đi dã ngoại trong công viên.
I sent you a *postcard* from Rome.|Tôi đã gửi cho bạn một tấm bưu thiếp từ Rome.
The manager *previewed* the new program.|Người quản lý đã xem trước chương trình mới.
He works for a *prestigious* law firm.|Anh ấy làm cho một hãng luật danh tiếng.
Please fill out this *questionnaire*.|Xin điền vào bảng câu hỏi này.
Internet *providers* are lowering their prices.|Các nhà cung cấp internet đang hạ giá.
Always *proofread* your emails.|Luôn đọc soát lại email của bạn.
Please be *punctual* for the interview.|Xin đến đúng giờ cho buổi phỏng vấn.`,
`The *receptionist* will call you soon.|Nhân viên lễ tân sẽ gọi bạn sớm.
This ticket is not *refundable*.|Vé này không được hoàn tiền.
Thank you for the *reminder*.|Cảm ơn bạn đã nhắc.
We offer free *refreshments* at the event.|Chúng tôi phục vụ đồ ăn nhẹ miễn phí tại sự kiện.
The store will *reopen* next Monday.|Cửa hàng sẽ mở lại vào thứ Hai tới.
Please *rearrange* the chairs after class.|Xin sắp xếp lại ghế sau giờ học.
His *residence* is near the station.|Nơi ở của anh ấy gần nhà ga.
He handed in his *resignation* today.|Hôm nay anh ấy đã nộp đơn thôi việc.`,
`The *shuttle* runs every twenty minutes.|Xe đưa đón chạy hai mươi phút một chuyến.
I ordered a chicken *sandwich*.|Tôi đã gọi một chiếc bánh mì kẹp gà.
There is a *shortage* of workers this season.|Mùa này thiếu công nhân.
We visited the *showroom* yesterday.|Hôm qua chúng tôi đã đến phòng trưng bày.
She won a *scholarship* to study abroad.|Cô ấy đã giành học bổng du học.
The *salesperson* was very helpful.|Người bán hàng rất nhiệt tình.
This is a *seasonal* job.|Đây là công việc theo mùa.
The *restroom* is at the end of the hall.|Nhà vệ sinh ở cuối hành lang.`,
`We need to *simplify* the process.|Chúng ta cần đơn giản hóa quy trình.
Order more *stationery* for the office.|Hãy đặt thêm văn phòng phẩm cho văn phòng.
The numbers are in this *spreadsheet*.|Các con số nằm trong bảng tính này.
Everything went *smoothly* today.|Hôm nay mọi việc diễn ra suôn sẻ.
Thousands of fans filled the *stadium*.|Hàng nghìn người hâm mộ lấp đầy sân vận động.
Sales have *steadily* increased.|Doanh số đã tăng đều đặn.
I had *soup* and steak for dinner.|Tôi đã ăn súp và bít tết bữa tối.
I check my email on my *smartphone*.|Tôi xem email trên điện thoại thông minh.`,
`He packed his *suitcase* last night.|Tối qua anh ấy đã xếp vali.
The train *timetable* has changed.|Lịch tàu chạy đã thay đổi.
There is a new *supermarket* near my house.|Có một siêu thị mới gần nhà tôi.
Smoking is *strictly* forbidden here.|Ở đây nghiêm cấm hút thuốc.
The cake was very *tasty*.|Chiếc bánh rất ngon.
Costs have risen *substantially*.|Chi phí đã tăng đáng kể.
Please check the work *thoroughly*.|Xin kiểm tra công việc thật kỹ.
They live in a quiet *suburb*.|Họ sống ở một vùng ngoại ô yên tĩnh.`,
`The *trainee* learned very quickly.|Người học việc tiếp thu rất nhanh.
The manager is *unavailable* this morning.|Sáng nay người quản lý không rảnh.
Do not leave your bags *unattended*.|Đừng để túi của bạn không có người trông.
We need a *translator* for the meeting.|Chúng tôi cần một biên dịch viên cho cuộc họp.
Construction is *underway* on the new bridge.|Cây cầu mới đang được xây dựng.
The meeting room is *upstairs*.|Phòng họp ở tầng trên.
The delay was *unexpected*.|Sự chậm trễ này ngoài dự kiến.
Please *unplug* the machine after use.|Xin rút phích cắm máy sau khi dùng.`,
`I am on *vacation* next week.|Tuần tới tôi đi nghỉ.
The *waiter* brought us the menu.|Người phục vụ đã mang thực đơn cho chúng tôi.
This *voucher* is good for one free meal.|Phiếu này đổi được một bữa ăn miễn phí.
We *urgently* need more workers.|Chúng tôi đang cần gấp thêm công nhân.
Please *verify* your email address.|Xin xác minh địa chỉ email của bạn.
I left my *wallet* in the taxi.|Tôi để quên ví trên taxi.
The training course was *worthwhile*.|Khóa đào tạo rất đáng tham gia.
We have offices *worldwide*.|Chúng tôi có văn phòng trên toàn thế giới.`
];
