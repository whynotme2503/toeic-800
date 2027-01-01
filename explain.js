// Phần giảng kỹ và bản dịch cho bài tập ngữ pháp.
// DEEP[i]: s = làm bài từng bước; e = ví dụ Anh|Việt; w = lỗi hay gặp: sai|đúng|vì sao
const DEEP = [
{s:`Tìm chủ ngữ: ai, cái gì?|Chủ ngữ là I thì chọn am. Một người, một vật thì is. You hoặc từ hai trở lên thì are.|Có not thì thêm sau be. Là câu hỏi thì đưa be ra trước chủ ngữ.`,
e:`I am a new employee.|Tôi là nhân viên mới.
The meeting room is on the third floor.|Phòng họp ở tầng ba.
My parents are at home.|Bố mẹ tôi đang ở nhà.
The printer isn't new.|Máy in không mới.
Are you from Vietnam?|Bạn đến từ Việt Nam à?`,
w:`I tired.|I am tired.|Tiếng Việt nói "tôi mệt", nhưng tiếng Anh trước tính từ phải có be.
She is work here.|She works here.|Đã có động từ work thì không thêm is.
My friends is here.|My friends are here.|Friends là số nhiều nên dùng are.`},
{s:`Tìm dấu hiệu "đang": now, at the moment, right now, today.|Chọn am, is hoặc are theo chủ ngữ.|Thêm -ing vào động từ, nhớ luật chính tả.`,
e:`She is talking to a customer.|Cô ấy đang nói chuyện với một khách hàng.
We are not using this room now.|Bây giờ chúng tôi không dùng phòng này.
Is it raining?|Trời đang mưa à?
What are you looking for?|Bạn đang tìm gì vậy?
They are having lunch.|Họ đang ăn trưa.`,
w:`She talking on the phone.|She is talking on the phone.|Thiếu is. V-ing một mình không làm động từ chính được.
I am write an email.|I am writing an email.|Sau am phải là V-ing.
Are they waits?|Are they waiting?|Câu hỏi vẫn giữ V-ing.`},
{s:`Việc này xảy ra thường xuyên hoặc luôn đúng? Tìm every, usually, often, always.|Chủ ngữ là he, she, it hoặc một người, một vật: thêm -s hoặc -es.|Phủ định và câu hỏi: dùng do hoặc does, động từ trở về nguyên mẫu.`,
e:`The shop opens at nine.|Cửa hàng mở cửa lúc chín giờ.
He doesn't drive to work.|Anh ấy không lái xe đi làm.
Do you speak Chinese?|Bạn có nói tiếng Trung không?
My sister works in a hospital.|Chị tôi làm việc ở bệnh viện.
They don't work on Sundays.|Họ không làm việc vào chủ nhật.`,
w:`He work in a bank.|He works in a bank.|He, she, it phải thêm -s.
She doesn't works here.|She doesn't work here.|Doesn't đã mang -s rồi, động từ để nguyên mẫu.
You like coffee?|Do you like coffee?|Câu hỏi cần trợ động từ do.`},
{s:`Việc thường làm: hiện tại đơn. Việc đang làm, chỉ tạm lúc này: tiếp diễn.|Nếu động từ là know, want, need, like, understand, have (có) thì luôn dùng hiện tại đơn.|Nói "có": have với I, you, we, they; has với he, she, it.`,
e:`I work in an office, but today I am working at home.|Tôi làm ở văn phòng, nhưng hôm nay tôi đang làm ở nhà.
She wants a new phone.|Cô ấy muốn một chiếc điện thoại mới.
We have two meeting rooms.|Chúng tôi có hai phòng họp.
He hasn't got a car.|Anh ấy không có xe hơi.
Do you have any questions?|Bạn có câu hỏi nào không?`,
w:`I am needing help.|I need help.|Need là trạng thái, không dùng tiếp diễn.
She have a car.|She has a car.|Với she thì have đổi thành has.
I am usually get up at six.|I usually get up at six.|Đã có động từ get up thì không thêm am.`},
{s:`Thấy yesterday, last night, last week, in 2020 là quá khứ.|I, he, she, it và một vật: was. You, we, they và số nhiều: were.|Phủ định thêm not: wasn't, weren't. Câu hỏi đưa was, were ra trước.`,
e:`I was tired last night.|Tối qua tôi mệt.
The rooms were very clean.|Các phòng rất sạch.
He wasn't at work on Monday.|Thứ hai anh ấy không đi làm.
Were you busy yesterday?|Hôm qua bạn có bận không?
The tickets were cheap.|Vé rẻ.`,
w:`We was late.|We were late.|We đi với were.
I am at home yesterday.|I was at home yesterday.|Có yesterday thì phải dùng was.
I born in 1999.|I was born in 1999.|Sinh ra là be born, luôn cần was hoặc were.`},
{s:`Có thời điểm đã qua: dùng quá khứ đơn.|Câu khẳng định: thêm -ed, hoặc dùng dạng bất quy tắc.|Có didn't hoặc did thì động từ trở về nguyên mẫu.`,
e:`We visited the factory last week.|Tuần trước chúng tôi đã thăm nhà máy.
She went home early.|Cô ấy về nhà sớm.
I didn't see the email.|Tôi đã không thấy email.
Did they sign the contract?|Họ đã ký hợp đồng chưa?
Where did you park the car?|Bạn đã đỗ xe ở đâu?`,
w:`I didn't went there.|I didn't go there.|Didn't đã là quá khứ, động từ để nguyên mẫu.
Did you called her?|Did you call her?|Có did thì bỏ -ed.
He buyed a book.|He bought a book.|Buy là động từ bất quy tắc.`},
{s:`Hỏi: lúc đó việc này đang diễn ra dở dang phải không? Nếu đúng dùng was, were + V-ing.|Việc ngắn xen vào thì dùng quá khứ đơn.|Sau while thường là việc đang diễn ra. Sau when thường là việc ngắn.`,
e:`I was working at ten last night.|Mười giờ tối qua tôi đang làm việc.
She was driving when I called.|Cô ấy đang lái xe thì tôi gọi.
They weren't listening.|Họ không lắng nghe.
What were you doing at noon?|Lúc trưa bạn đang làm gì?
While he was cooking, the phone rang.|Trong lúc anh ấy đang nấu ăn thì điện thoại reo.`,
w:`I working when you called.|I was working when you called.|Thiếu was.
When I arrived, they had dinner at that moment.|When I arrived, they were having dinner.|Đang ăn dở nên dùng tiếp diễn.
While she drove, she was hearing a noise.|While she was driving, she heard a noise.|Việc dài tiếp diễn, việc ngắn quá khứ đơn.`},
{s:`Câu không nói lúc nào, chỉ quan tâm kết quả bây giờ: dùng have hoặc has + V3.|He, she, it dùng has. Còn lại dùng have.|Just và already đứng giữa have và V3. Yet đứng cuối câu phủ định, câu hỏi.`,
e:`I have finished my work.|Tôi đã làm xong việc.
She has just arrived.|Cô ấy vừa mới đến.
We have already paid.|Chúng tôi đã trả tiền rồi.
He hasn't read the report yet.|Anh ấy chưa đọc báo cáo.
Have you sent the invoice yet?|Bạn đã gửi hóa đơn chưa?`,
w:`She have left.|She has left.|She đi với has.
I have went there.|I have gone there.|Sau have phải là V3: gone, không phải went.
I have not finished already.|I have not finished yet.|Câu phủ định dùng yet.`},
{s:`Sau chỗ trống là khoảng thời gian (two years, a week): chọn for.|Sau chỗ trống là mốc bắt đầu (Monday, 2019, I was a child): chọn since.|Thấy ago thì động từ phải ở quá khứ đơn.`,
e:`I have lived here for five years.|Tôi đã sống ở đây được năm năm.
She has been ill since Sunday.|Cô ấy ốm từ chủ nhật.
How long have you known him?|Bạn quen anh ấy bao lâu rồi?
Have you ever worked abroad?|Bạn đã từng làm việc ở nước ngoài chưa?
We met three years ago.|Chúng tôi gặp nhau ba năm trước.`,
w:`I work here since 2020.|I have worked here since 2020.|Bắt đầu từ trước và còn đến nay: dùng hoàn thành.
I have lived here since two years.|I have lived here for two years.|Two years là khoảng thời gian: for.
I have seen him two days ago.|I saw him two days ago.|Ago luôn đi với quá khứ đơn.`},
{s:`Tìm từ chỉ thời gian trong câu.|Thời gian đã hết (yesterday, last week, in 2015, hoặc hỏi When): quá khứ đơn.|Không nói lúc nào, hoặc thời gian chưa hết (today, this week), hoặc có ever, already, yet: hoàn thành.`,
e:`I have lost my key.|Tôi làm mất chìa khóa rồi (giờ vẫn chưa thấy).
I lost my key yesterday.|Hôm qua tôi làm mất chìa khóa.
She has called twice today.|Hôm nay cô ấy đã gọi hai lần.
When did you buy it?|Bạn mua nó khi nào?
They moved here in 2018.|Họ chuyển đến đây năm 2018.`,
w:`I have met him last week.|I met him last week.|Last week là thời điểm đã qua.
When have you arrived?|When did you arrive?|Hỏi When thì dùng quá khứ đơn.
Did you ever been to Hue?|Have you ever been to Hue?|Ever đi với hiện tại hoàn thành.`},
{s:`Chủ ngữ tự làm việc đó hay bị, được làm? Bị, được thì dùng bị động.|Xác định thì để chia be: is, was, has been, is being, will be.|Động từ chính luôn ở V3. Nêu người làm thì thêm by.`,
e:`The doors are locked at six.|Cửa được khóa lúc sáu giờ.
The window was broken last night.|Cửa sổ bị vỡ tối qua.
The road is being repaired.|Con đường đang được sửa.
The order has been shipped.|Đơn hàng đã được gửi đi.
The photo was taken by my brother.|Bức ảnh được chụp bởi anh tôi.`,
w:`The letter sent yesterday.|The letter was sent yesterday.|Lá thư không tự gửi, phải có was.
The car was repair.|The car was repaired.|Sau be phải là V3.
The accident was happened at night.|The accident happened at night.|Happen không có dạng bị động.`},
{s:`Nhìn từ đứng ngay trước chỗ trống.|Sau have, has, had hoặc be (nghĩa bị, được): dùng V3.|Không có trợ động từ mà câu ở quá khứ: dùng V2. Sau do, does, did, will, can: nguyên mẫu.`,
e:`He wrote the letter. The letter was written in 2010.|Anh ấy đã viết lá thư. Lá thư được viết năm 2010.
I have spoken to her.|Tôi đã nói chuyện với cô ấy.
She took a taxi.|Cô ấy đã đi taxi.
Has he eaten?|Anh ấy đã ăn chưa?
It cost a lot of money.|Nó tốn nhiều tiền.`,
w:`I have wrote it.|I have written it.|Sau have cần V3: written.
She broken the glass.|She broke the glass.|Không có trợ động từ thì dùng V2: broke.
He bringed his laptop.|He brought his laptop.|Bring là động từ bất quy tắc.`},
{s:`Đã hẹn, đã sắp xếp với người khác: be + V-ing.|Mới là dự định, hoặc thấy rõ dấu hiệu sắp xảy ra: be going to + V.|Lịch tàu xe, giờ chiếu phim: hiện tại đơn.`,
e:`I am seeing the doctor on Friday.|Thứ sáu tôi đi khám bác sĩ (đã hẹn).
We are going to move next year.|Năm sau chúng tôi định chuyển nhà.
Are you going to buy it?|Bạn có định mua nó không?
The film starts at eight.|Phim bắt đầu lúc tám giờ.
He isn't coming tonight.|Tối nay anh ấy không đến.`,
w:`I going to buy a car.|I am going to buy a car.|Thiếu am.
She is going to buys it.|She is going to buy it.|Sau going to là nguyên mẫu.
I will meeting him tomorrow.|I am meeting him tomorrow.|Sau will là nguyên mẫu; kế hoạch đã hẹn dùng be + V-ing.`},
{s:`Quyết định ngay lúc nói, hứa, đề nghị giúp, hoặc đoán: dùng will.|Sau will và won't luôn là động từ nguyên mẫu, không to.|Rủ cùng làm hoặc xin phép làm giúp: Shall we, Shall I.`,
e:`I'm cold. I'll close the window.|Tôi lạnh. Tôi sẽ đóng cửa sổ.
She will probably be late.|Có lẽ cô ấy sẽ đến muộn.
I won't tell anyone.|Tôi sẽ không kể cho ai.
Shall we have lunch?|Chúng ta ăn trưa nhé?
Will you be at home tomorrow?|Ngày mai bạn có ở nhà không?`,
w:`He will comes tomorrow.|He will come tomorrow.|Sau will không thêm -s.
I will to call you.|I will call you.|Sau will không có to.
She not will agree.|She will not agree.|Not đứng sau will.`},
{s:`Không chắc: might hoặc may. Khả năng, được phép: can. Quá khứ của can: could.|Sau các từ này là nguyên mẫu, không to, không -s.|Nhờ vả lịch sự: Could you ...?`,
e:`He might be in the meeting room.|Có thể anh ấy đang ở phòng họp.
Can you swim?|Bạn biết bơi không?
I couldn't open the file.|Tôi đã không mở được tệp.
Could you speak more slowly?|Bạn có thể nói chậm hơn không?
We might not go.|Có thể chúng tôi sẽ không đi.`,
w:`She can speaks English.|She can speak English.|Sau can là nguyên mẫu.
It might rains.|It might rain.|Sau might không thêm -s.
I can't find it yesterday.|I couldn't find it yesterday.|Yesterday là quá khứ nên dùng couldn't.`},
{s:`Bắt buộc: must hoặc have to. Khuyên: should. Cấm: mustn't. Không cần: don't have to.|Must, should + nguyên mẫu. Have to chia theo chủ ngữ và thì: has to, had to.|Phủ định và câu hỏi của have to dùng do, does, did.`,
e:`You must stop at a red light.|Bạn phải dừng khi đèn đỏ.
She has to get up early.|Cô ấy phải dậy sớm.
We had to wait an hour.|Chúng tôi đã phải đợi một tiếng.
You don't have to pay.|Bạn không cần trả tiền.
You shouldn't work so late.|Bạn không nên làm việc muộn như vậy.`,
w:`She must to go now.|She must go now.|Sau must không có to.
He have to work today.|He has to work today.|Với he thì dùng has to.
You mustn't come if you are busy.|You don't have to come if you are busy.|Mustn't là cấm; không cần thì dùng don't have to.`},
{s:`Muốn, mời lịch sự: would like + to V hoặc danh từ.|Bảo ai làm gì: bắt đầu bằng động từ nguyên mẫu, phủ định thêm Don't.|Trước đây từng, giờ không còn: used to + nguyên mẫu.`,
e:`I would like to make a reservation.|Tôi muốn đặt chỗ.
Would you like a seat?|Bạn có muốn ngồi không?
Please wait here.|Xin hãy đợi ở đây.
Let's go home.|Chúng ta về nhà thôi.
I used to play tennis.|Trước đây tôi từng chơi quần vợt.`,
w:`I would like drink water.|I would like to drink water.|Would like + to V.
Don't to touch it.|Don't touch it.|Sau Don't là nguyên mẫu.
He used to working here.|He used to work here.|Used to (đã từng) + nguyên mẫu.`},
{s:`Muốn nói "có cái gì ở đâu": there is, there are.|Nhìn danh từ ngay sau: số ít hoặc không đếm được dùng is, was; số nhiều dùng are, were.|Giờ giấc, thời tiết, khoảng cách: dùng it.`,
e:`There is a problem with the printer.|Có vấn đề với máy in.
There are five people in my team.|Nhóm tôi có năm người.
There wasn't any milk.|Không có sữa.
It is far from here.|Ở đây đến đó xa.
It is important to check the date.|Kiểm tra ngày là việc quan trọng.`,
w:`In my office have ten people.|There are ten people in my office.|Nói "có" ở một nơi thì dùng there are.
There is many cars.|There are many cars.|Cars là số nhiều.
Is very hot today.|It is very hot today.|Câu tiếng Anh phải có chủ ngữ it.`},
{s:`Tìm động từ của câu trước: be, can, will, have hay động từ thường.|Be, can, will, have thì lặp lại chính nó. Động từ thường thì dùng do, does, did.|Câu hỏi đuôi luôn ngược: khẳng định thì đuôi phủ định và ngược lại.`,
e:`Is she a doctor? No, she isn't.|Cô ấy là bác sĩ à? Không.
You speak French, don't you?|Bạn nói tiếng Pháp, phải không?
He hasn't left, has he?|Anh ấy chưa đi, phải không?
I like jazz. So do I.|Tôi thích nhạc jazz. Tôi cũng vậy.
I can't cook. I can't either.|Tôi không biết nấu ăn. Tôi cũng không.`,
w:`Do you work here? Yes, I work.|Yes, I do.|Trả lời ngắn lặp lại trợ động từ.
She is nice, is she?|She is nice, isn't she?|Câu khẳng định thì đuôi phủ định.
I don't like it too.|I don't like it either.|Câu phủ định dùng either.`},
{s:`Chỗ cần hỏi là chủ ngữ (ai làm, cái gì xảy ra)? Nếu đúng: Who, What + động từ luôn, không do, did.|Nếu không: từ hỏi + do, does, did hoặc be, can, will + chủ ngữ + động từ.|Giới từ của động từ để ở cuối câu.`,
e:`Who works here?|Ai làm việc ở đây?
What did you say?|Bạn đã nói gì?
Why are they laughing?|Tại sao họ cười?
Who is she waiting for?|Cô ấy đang đợi ai?
When does the class start?|Khi nào lớp học bắt đầu?`,
w:`Where you live?|Where do you live?|Thiếu trợ động từ do.
What did happen?|What happened?|What là chủ ngữ nên không dùng did.
Who you are talking to?|Who are you talking to?|Câu hỏi phải đảo are ra trước you.`},
{s:`Chọn trong vài cái cho sẵn: which. Hỏi chung: what.|Mất bao lâu: How long does it take to + V. Trả lời: It takes + thời gian.|Sau Do you know, Can you tell me: viết lại trật tự thường, chủ ngữ trước động từ.`,
e:`Which bus goes to the airport?|Xe buýt nào đi sân bay?
How long does the flight take?|Chuyến bay mất bao lâu?
It takes two hours to drive there.|Lái xe đến đó mất hai tiếng.
Do you know what this means?|Bạn có biết cái này nghĩa là gì không?
I don't know if she is free.|Tôi không biết cô ấy có rảnh không.`,
w:`Do you know where is the station?|Do you know where the station is?|Câu hỏi gián tiếp không đảo is.
How long it takes?|How long does it take?|Câu hỏi trực tiếp cần does.
I don't know does he like it.|I don't know if he likes it.|Không có từ hỏi thì thêm if.`},
{s:`Sau chỗ trống có người nghe (me, him, us)? Có thì tell, không có thì say.|Lùi thì: am, is thành was; do thành did; will thành would; can thành could.|Đổi I, my thành người nói: he, his hoặc she, her.`,
e:`She said she was hungry.|Cô ấy nói cô ấy đói.
He told us he had a problem.|Anh ấy nói với chúng tôi anh ấy có vấn đề.
They said they would come.|Họ nói họ sẽ đến.
I told her I couldn't help.|Tôi nói với cô ấy tôi không thể giúp.
He said the shop was closed.|Anh ấy nói cửa hàng đã đóng cửa.`,
w:`He said me that he was busy.|He told me that he was busy.|Có me thì dùng tell.
She told that she was tired.|She said that she was tired.|Không có người nghe thì dùng say.
He said he will call.|He said he would call.|Said ở quá khứ nên will lùi thành would.`},
{s:`Nhìn động từ đứng trước chỗ trống rồi nhớ nó thuộc nhóm nào.|Want, decide, hope, plan, need, forget: to V. Enjoy, finish, mind, avoid, suggest: V-ing.|Nếu muốn nói "để làm gì" thì dùng to V. Sau let, make + người thì nguyên mẫu.`,
e:`I hope to see you soon.|Tôi hy vọng sớm gặp bạn.
She finished cleaning the room.|Cô ấy đã dọn xong phòng.
He asked me to wait.|Anh ấy bảo tôi đợi.
I went to the bank to get some money.|Tôi đến ngân hàng để lấy tiền.
They made us wait.|Họ bắt chúng tôi chờ.`,
w:`I want that you help me.|I want you to help me.|Want + người + to V.
I enjoy to read.|I enjoy reading.|Enjoy + V-ing.
I went out for buy bread.|I went out to buy bread.|Chỉ mục đích dùng to V, không dùng for + V.`},
{s:`Đọc danh từ phía sau để biết cụm nào.|Quyết định, lỗi, cuộc hẹn, cuộc gọi: make. Công việc, bài tập, giúp đỡ: do. Bữa ăn, cuộc họp, giờ nghỉ: have.|Go và get: chú ý có to hay không. Home, abroad, shopping không có to.`,
e:`I have to make a phone call.|Tôi phải gọi một cuộc điện thoại.
She is doing her homework.|Cô ấy đang làm bài tập về nhà.
We had a long meeting.|Chúng tôi đã có một cuộc họp dài.
He got home at nine.|Anh ấy về đến nhà lúc chín giờ.
They went on a business trip.|Họ đã đi công tác.`,
w:`I did a mistake.|I made a mistake.|Mắc lỗi là make a mistake.
I go to home now.|I am going home now.|Home không có to.
We went to shopping.|We went shopping.|Go + V-ing, không có to.`},
{s:`Đứng trước động từ, làm chủ ngữ: I, he, she, we, they.|Đứng sau động từ hoặc giới từ: me, him, her, us, them.|Có danh từ ngay sau: my, his, her, our, their. Không có danh từ: mine, his, hers, ours, theirs.`,
e:`She helped me with my bags.|Cô ấy giúp tôi xách túi.
This desk is mine.|Cái bàn này là của tôi.
We like our new office.|Chúng tôi thích văn phòng mới của mình.
Give it to him.|Đưa nó cho anh ấy.
Their car is bigger than ours.|Xe của họ to hơn xe của chúng tôi.`,
w:`Him is my boss.|He is my boss.|Làm chủ ngữ thì dùng he.
This is mine book.|This is my book.|Trước danh từ dùng my.
The dog hurt it's leg.|The dog hurt its leg.|Its là của nó; it's là it is.`},
{s:`Người làm và người nhận là một: dùng -self, -selves.|Hai người làm cho nhau: each other.|Của người: thêm 's. Số nhiều đã có s thì chỉ thêm dấu phẩy trên. Của vật: of.`,
e:`Be careful. Don't cut yourself.|Cẩn thận. Đừng tự làm đứt tay.
We have known each other for years.|Chúng tôi quen nhau nhiều năm rồi.
This is my brother's room.|Đây là phòng của anh tôi.
The employees' parking area is full.|Bãi đỗ xe của nhân viên đã đầy.
The end of the film was sad.|Đoạn cuối phim rất buồn.`,
w:`I did it by me.|I did it by myself.|Tự làm một mình: by myself.
They love themselves. (yêu nhau)|They love each other.|Yêu nhau là each other.
The car of my father is new.|My father's car is new.|Của người thì dùng 's.`},
{s:`Danh từ này đếm được không? Information, advice, furniture, money, work, news thì không.|Đếm được số ít phải có a hoặc an. Nghe âm đầu: nguyên âm thì an.|Từ hai trở lên thì số nhiều: thêm -s, -es, hoặc dạng đặc biệt như people, children.`,
e:`She is a nurse.|Cô ấy là y tá.
He ate an apple.|Anh ấy ăn một quả táo.
We need some new furniture.|Chúng tôi cần ít đồ nội thất mới.
There were a lot of people.|Có rất nhiều người.
Can I have two cups of coffee?|Cho tôi hai cốc cà phê được không?`,
w:`He is engineer.|He is an engineer.|Nói nghề nghiệp phải có a hoặc an.
I need an advice.|I need some advice.|Advice không đếm được.
Many peoples came.|Many people came.|People đã là số nhiều.`},
{s:`Người nghe biết là cái nào chưa? Biết rồi, hoặc chỉ có một: the. Chưa: a, an.|Nói chung về cả loại (số nhiều hoặc không đếm được): không có the.|Các cụm cố định không the: go to work, go home, at home, have lunch, next week.`,
e:`I have a dog and a cat. The dog is old.|Tôi có một con chó và một con mèo. Con chó già rồi.
The sun is very hot today.|Hôm nay mặt trời rất gắt.
Children like games.|Trẻ em thích trò chơi.
She went to work at eight.|Cô ấy đi làm lúc tám giờ.
We live on the top floor.|Chúng tôi sống ở tầng trên cùng.`,
w:`I go to the work by bus.|I go to work by bus.|Go to work không có the.
I like the music. (nói chung)|I like music.|Nói chung thì bỏ the.
He is best player.|He is the best player.|So sánh nhất phải có the.`},
{s:`This, that + số ít; these, those + số nhiều.|Câu khẳng định: some. Câu phủ định và câu hỏi: any. Mời hoặc xin: some.|Trong câu đã có not thì dùng any-; không có not mà nghĩa phủ định thì dùng no-.`,
e:`These chairs are new.|Những cái ghế này mới.
I need a pen. Do you have one?|Tôi cần một cây bút. Bạn có không?
There isn't any paper.|Không có giấy.
Somebody left a message for you.|Có người để lại tin nhắn cho bạn.
Nothing happened.|Không có gì xảy ra.`,
w:`This boxes are heavy.|These boxes are heavy.|Boxes là số nhiều.
I don't have some money.|I don't have any money.|Câu phủ định dùng any.
I didn't see nobody.|I didn't see anybody.|Đã có didn't thì không dùng nobody nữa.`},
{s:`Nhìn danh từ sau chỗ trống: đếm được số nhiều dùng many, few; không đếm được dùng much, little.|Every, each + danh từ số ít và động từ số ít.|Có the, my, these phía sau thì thêm of: most of the, some of my.`,
e:`How much sugar do you want?|Bạn muốn bao nhiêu đường?
There were only a few customers.|Chỉ có vài khách hàng.
Every student has a book.|Mỗi học sinh có một cuốn sách.
Most of my friends live here.|Hầu hết bạn tôi sống ở đây.
Both answers are correct.|Cả hai câu trả lời đều đúng.`,
w:`I don't have many time.|I don't have much time.|Time không đếm được.
Every employees have a card.|Every employee has a card.|Every + số ít.
Most of people like it.|Most people like it.|Nói chung thì không có of.`},
{s:`Từ cần điền tả danh từ hay tả hành động? Tả danh từ: tính từ. Tả hành động: trạng từ.|Sau be, look, feel, sound, smell, taste, get: tính từ.|Nhớ dạng đặc biệt: good thành well; hard, fast, late giữ nguyên.`,
e:`He is a quick learner.|Anh ấy học nhanh.
He learns quickly.|Anh ấy học nhanh.
The food tastes good.|Thức ăn ngon.
She works hard.|Cô ấy làm việc chăm chỉ.
I don't feel well.|Tôi cảm thấy không khỏe.`,
w:`She speaks English good.|She speaks English well.|Tả động từ speaks thì dùng well.
You look sadly.|You look sad.|Sau look là tính từ.
He works hardly.|He works hard.|Hardly nghĩa là hầu như không.`},
{s:`Thấy than: so sánh hơn. Thấy the ... in, of: so sánh nhất. Thấy as ... as: dạng gốc.|Từ ngắn: -er, -est. Từ dài (từ hai âm tiết trở lên, trừ đuôi -y): more, most.|Kiểm tra từ đặc biệt: good, bad, far.`,
e:`This room is bigger than that one.|Phòng này to hơn phòng kia.
English is easier than Chinese.|Tiếng Anh dễ hơn tiếng Trung.
It was the worst day of my life.|Đó là ngày tệ nhất đời tôi.
She is as tall as me.|Cô ấy cao bằng tôi.
This phone is much more expensive.|Chiếc điện thoại này đắt hơn nhiều.`,
w:`It is more cheap.|It is cheaper.|Cheap là từ ngắn: thêm -er.
She is taller that me.|She is taller than me.|So sánh hơn đi với than.
This is the most good book.|This is the best book.|Good có dạng riêng: better, best.`},
{s:`Enough đứng sau tính từ nhưng đứng trước danh từ.|Too nghĩa là quá mức, không tốt. Very chỉ là rất.|Always, often, never: trước động từ thường, sau be. Nơi chốn trước, thời gian sau.`,
e:`The box is light enough to carry.|Cái hộp đủ nhẹ để mang.
I have enough money.|Tôi có đủ tiền.
It is too cold to swim.|Trời quá lạnh để bơi.
He is always friendly.|Anh ấy luôn thân thiện.
She gave me a ticket.|Cô ấy đưa tôi một cái vé.`,
w:`He is enough tall.|He is tall enough.|Enough đứng sau tính từ.
I speak very well English.|I speak English very well.|Không chen gì giữa động từ và tân ngữ.
She always is late.|She is always late.|Always đứng sau be.`},
{s:`Hai ý cùng chiều: and. Ngược chiều: but. Nguyên nhân dẫn đến kết quả: so. Kết quả trước, nguyên nhân sau: because.|Sau chỗ trống là câu thì because; là danh từ thì because of.|Sau when, before, after, until nói về tương lai thì dùng hiện tại đơn.`,
e:`I was tired, but I finished the work.|Tôi mệt, nhưng tôi đã làm xong việc.
She was sick, so she stayed home.|Cô ấy ốm nên ở nhà.
We left early because of the rain.|Chúng tôi về sớm vì mưa.
I'll tell him when I see him.|Tôi sẽ nói với anh ấy khi gặp.
Wash your hands before you eat.|Rửa tay trước khi ăn.`,
w:`Because I was late, so I ran.|Because I was late, I ran.|Chỉ dùng một trong hai từ because, so.
I'll call you when I will arrive.|I'll call you when I arrive.|Sau when không dùng will.
Although it was cheap, but it was good.|Although it was cheap, it was good.|Đã có although thì không thêm but.`},
{s:`Việc có thể xảy ra: if + hiện tại đơn, vế kia will hoặc câu mệnh lệnh.|Việc tưởng tượng, không thật: if + quá khứ đơn, vế kia would.|Không bao giờ để will hoặc would ngay trong vế if.`,
e:`If I see her, I will tell her.|Nếu gặp cô ấy, tôi sẽ nói.
If you are tired, go to bed.|Nếu mệt thì đi ngủ đi.
If I had a car, I would drive to work.|Nếu có xe, tôi sẽ lái xe đi làm (thật ra không có).
What would you do if you won the prize?|Bạn sẽ làm gì nếu trúng giải?
We won't go if it rains.|Chúng tôi sẽ không đi nếu trời mưa.`,
w:`If it will rain, we will stay home.|If it rains, we will stay home.|Vế if không dùng will.
If I would have time, I would help.|If I had time, I would help.|Vế if không dùng would.
If I am you, I would accept.|If I were you, I would accept.|Tưởng tượng mình là người khác: were.`},
{s:`Từ đứng trước chỗ trống là người hay vật? Người: who. Vật: which. That dùng được cho cả hai.|Sau chỗ trống là động từ: bắt buộc có who, which, that.|Sau chỗ trống là chủ ngữ khác (I, she, the company): có thể bỏ.`,
e:`The man who sold me the car was honest.|Người đàn ông bán xe cho tôi rất trung thực.
The train that goes to Hue leaves at six.|Chuyến tàu đi Huế khởi hành lúc sáu giờ.
The hotel we stayed at was small.|Khách sạn chúng tôi ở nhỏ.
I know someone who can help.|Tôi biết một người có thể giúp.
Is this the key you lost?|Đây có phải chìa khóa bạn làm mất không?`,
w:`The man which called is here.|The man who called is here.|Người thì dùng who.
The book that I bought it is good.|The book that I bought is good.|That đã thay cho book, không lặp lại it.
The woman lives here is a doctor.|The woman who lives here is a doctor.|Who làm chủ ngữ thì không bỏ được.`},
{s:`Giờ: at. Ngày, thứ: on. Tháng, năm, mùa, buổi: in.|Khoảng thời gian: for. Mốc bắt đầu đến nay: since. Đến khi: until.|Sau chỗ trống là danh từ thì during, là câu thì while. Trước next, last, this, every không có giới từ.`,
e:`The class starts at seven.|Lớp học bắt đầu lúc bảy giờ.
I'm free on Friday.|Thứ sáu tôi rảnh.
It is cold in winter.|Mùa đông trời lạnh.
We waited until midnight.|Chúng tôi đợi đến nửa đêm.
She called me during lunch.|Cô ấy gọi tôi trong bữa trưa.`,
w:`I was born on 1998.|I was born in 1998.|Năm dùng in.
See you on next Monday.|See you next Monday.|Trước next không có giới từ.
During I was sleeping, he left.|While I was sleeping, he left.|Trước câu thì dùng while.`},
{s:`Ở bên trong: in. Trên bề mặt, tầng: on. Tại một điểm, một sự kiện: at.|Có sự di chuyển đến nơi: to. Riêng arrive: in thành phố, at nơi nhỏ.|Phương tiện: by. Dụng cụ cầm tay: with.`,
e:`The files are in the cabinet.|Hồ sơ ở trong tủ.
There is a clock on the wall.|Có một cái đồng hồ trên tường.
She is at work.|Cô ấy đang ở chỗ làm.
Go along this street and turn left.|Đi dọc con phố này rồi rẽ trái.
The shop is opposite the bank.|Cửa hàng đối diện ngân hàng.`,
w:`I arrived to Hanoi.|I arrived in Hanoi.|Arrive không đi với to.
He is in home.|He is at home.|Ở nhà là at home.
I go to work by my car.|I go to work by car.|By car, by bus không có my hay the.`},
{s:`Nhìn tính từ hoặc động từ đứng trước chỗ trống.|Nhớ cả cụm như một từ: good at, interested in, wait for, listen to, depend on.|Sau giới từ mà cần động từ thì thêm -ing.`,
e:`He is afraid of dogs.|Anh ấy sợ chó.
I am listening to the radio.|Tôi đang nghe đài.
Thank you for helping me.|Cảm ơn bạn đã giúp tôi.
What are you thinking about?|Bạn đang nghĩ gì?
She looks after two children.|Cô ấy chăm sóc hai đứa trẻ.`,
w:`I am waiting you.|I am waiting for you.|Wait phải có for.
She is good in cooking.|She is good at cooking.|Giỏi về: good at.
We discussed about the plan.|We discussed the plan.|Discuss không có giới từ.`},
{s:`Dịch nghĩa câu để biết cần cụm nào: bật, tắt, điền, trả lại, đón.|Ghép động từ với on, off, out, back, up, away, down.|Nếu có it, them, me thì đặt vào giữa hai phần.`,
e:`Turn off the computer.|Tắt máy tính đi.
Turn it off.|Tắt nó đi.
Please take off your shoes.|Xin hãy cởi giày.
I get up at six.|Tôi thức dậy lúc sáu giờ.
I'll call you back.|Tôi sẽ gọi lại cho bạn.`,
w:`Turn off it.|Turn it off.|Đại từ phải đứng giữa.
I pick up you at six.|I'll pick you up at six.|You là đại từ nên đứng giữa.
Please fill this form.|Please fill out this form.|Điền đơn là fill out hoặc fill in.`}
];

// Dịch 8 câu điền của mỗi bài cơ bản, đúng thứ tự trong basic.js
const BVN = [
`Hôm nay quản lý của tôi rất bận.|Các báo cáo ở trên bàn của bạn.|Tôi là kế toán viên.|Linda và Mark đang ở phòng họp.|Văn phòng không mở cửa vào chủ nhật.|Bạn sẵn sàng phỏng vấn chưa?|Chìa khóa của tôi đâu rồi?|Chúng tôi không đến muộn. Tàu đã đúng giờ.`,
`Kỹ thuật viên đang sửa máy in.|Chúng tôi đang đợi xe buýt.|Lúc này tôi đang viết báo cáo.|Trời đang mưa, nên hãy mang ô theo.|Hôm nay ông Park không làm việc. Ông ấy bị ốm.|Họ đang làm gì vậy?|Hai người đàn ông đang ngồi trên ghế dài.|Cô ấy đang dùng máy tính à?`,
`Ngân hàng đóng cửa lúc bốn giờ mỗi ngày.|Đồng nghiệp của tôi ăn trưa lúc mười hai giờ.|Cô Chen nói được ba thứ tiếng.|Anh ấy không ăn thịt. Anh ấy ăn chay.|Cửa hàng có mở cửa vào thứ hai không?|Bao lâu bạn kiểm tra email một lần?|Cô ấy đi làm bằng tàu.|Chúng tôi không làm việc vào cuối tuần.`,
`Tôi thường uống trà, nhưng hôm nay tôi đang uống cà phê.|Xin giữ yên lặng. Tôi đang nói chuyện điện thoại.|Tôi hiểu ý bạn.|Tuần này cô ấy đang làm ở chi nhánh trung tâm.|Bây giờ chúng tôi cần thêm ghế.|Anh ấy có hai người con.|Công ty không có bãi đỗ xe.|Nước sôi ở 100 độ.`,
`Khách sạn rất thoải mái.|Lúc sáu giờ chúng tôi ở sân bay.|Vé không đắt. Chỉ có mười đô la.|Chiều hôm qua bạn ở đâu?|Tôi sinh ra ở Đà Nẵng.|Cuộc họp có dài không?|Tuần trước ông Lee không ở văn phòng. Ông ấy đi nghỉ.|Tối qua các cửa hàng đóng cửa.`,
`Chúng tôi đã ký hợp đồng thứ sáu tuần trước.|Hôm qua cô ấy đã mua một máy tính xách tay mới.|Tôi đã không nhận được email của bạn.|Bạn có đi dự hội nghị không?|Tàu đã rời đi lúc mấy giờ?|Anh ấy đã gửi gói hàng hai ngày trước.|Họ đã đi Seoul vào tháng năm.|Tối qua cửa hàng đóng cửa lúc chín giờ.`,
`Lúc 8 giờ tối qua, tôi đang xem ti vi.|Họ đang ăn tối khi tôi đến.|Trong lúc cô ấy đang lái xe thì điện thoại reo.|Lúc trưa bạn đang làm gì?|Lúc chúng tôi rời đi, trời không mưa.|Anh ấy bị gãy tay khi đang chơi quần vợt.|Chúng tôi đang nói chuyện thì quản lý bước vào.|Đèn tắt trong lúc tôi đang đọc.`,
`Tôi làm mất chìa khóa rồi. Tôi không mở cửa được.|Tàu vừa mới rời đi.|Cô ấy chưa làm xong báo cáo.|Chúng tôi đã đặt đồ dùng rồi, nên đừng đặt thêm.|Bạn đã xem lịch mới chưa?|Ông Kim đã về nhà. Ông ấy không có ở đây.|Họ chưa gửi hóa đơn.|Gói hàng đã đến chưa?`,
`Bạn đã từng đến Nhật Bản chưa?|Cô ấy đã làm việc ở đây từ năm 2018.|Chúng tôi quen nhau được mười năm rồi.|Công ty mở cửa năm năm trước.|Bạn đã sống ở thành phố này bao lâu rồi?|Tôi chưa bao giờ ăn món Hàn. Đây là lần đầu.|Anh ấy ở đây từ thứ hai.|Họ kết hôn ba năm trước.`,
`Tôi đã gặp anh ấy hôm qua.|Tuần này chúng tôi đã họp ba lần, mà mới thứ tư.|Bạn bắt đầu công việc này khi nào?|Cô ấy đã sống ở Paris từ 2010 đến 2015.|Bạn đã từng dùng phần mềm này chưa?|Nhà máy đóng cửa tháng trước.|Tôi làm mất ví rồi! Bạn giúp tôi tìm được không?|Sáng nay anh ấy đến chỗ làm bằng xe buýt. Bây giờ là 6 giờ chiều.`,
`Cây cầu này được xây năm 1990.|Các văn phòng được dọn mỗi tối.|Những lá thư đã được gửi hôm qua.|Xe của tôi đang được sửa.|Cuộc họp đã bị hủy.|Cuốn sách được viết bởi một bác sĩ.|Tiếng Anh được nói ở nhiều nước.|Vé vẫn chưa được bán.`,
`Anh ấy đã tìm được việc mới.|Hôm qua cô ấy làm vỡ cửa sổ.|Báo cáo được viết bởi cô Ito.|Tôi đã quen anh ấy nhiều năm.|Hôm qua họ đã mang bữa trưa đến văn phòng.|Năm ngoái nó giá năm mươi đô la.|Phim đã bắt đầu rồi.|Cuối cùng chúng tôi đã chọn cái màu xanh.`,
`Ngày mai lúc mười giờ tôi đi khám nha sĩ.|Chúng tôi định tuyển hai người mới.|Cô ấy không định nộp đơn xin việc đó.|Ngày mai chuyến bay khởi hành lúc mấy giờ?|Nhìn những đám mây kìa. Trời sắp mưa.|Thứ bảy bạn có đến bữa tiệc không?|Họ định chuyển nhà vào tháng tới.|Thứ hai tới anh ấy bay đi Tokyo.`,
`Tôi nghĩ ngày mai trời sẽ lạnh.|Đừng lo. Tối nay tôi sẽ gọi cho bạn.|Ngày mai cô ấy sẽ không ở đây. Cô ấy đi nghỉ.|Chúng ta bắt đầu họp bây giờ nhé?|Điện thoại đang reo. Để tôi nghe.|Khi nào sẽ có kết quả?|Có thể họ sẽ đến muộn.|Cái hộp này nặng. Để tôi giúp bạn nhé?`,
`Tôi không chắc, nhưng có thể chúng ta sẽ muộn.|Cô ấy nói được ba thứ tiếng.|Tối qua tôi không tìm được kính. Tôi đã tìm khắp nơi.|Bạn giúp tôi mang mấy cái hộp này được không?|Có thể anh ấy sẽ nhận công việc đó.|Xin lỗi, ngày mai tôi không đến được. Tôi bận.|Hồi trẻ anh ấy chạy rất nhanh.|Có thể trời sẽ không mưa, nên để ô ở nhà đi.`,
`Bạn không được hút thuốc ở đây. Trái quy định đấy.|Mai là ngày nghỉ nên tôi không phải làm việc.|Hôm qua cô ấy phải làm việc muộn.|Trông bạn mệt. Bạn nên nghỉ ngơi.|Mọi khách tham quan phải đeo thẻ.|Ngày nào anh ấy cũng phải dậy lúc năm giờ.|Bạn phải có mặt ở đó lúc mấy giờ?|Tôi không nghĩ bạn nên mua nó. Đắt quá.`,
`Tôi muốn đặt bàn cho hai người.|Bạn muốn uống trà không?|Xin hãy tắt điện thoại trong cuộc họp.|Đừng mở cánh cửa đó. Chuông báo sẽ kêu.|Chúng ta nghỉ một lát đi.|Trước đây tôi sống gần văn phòng, nhưng năm ngoái tôi đã chuyển đi.|Tòa nhà này trước đây là khách sạn.|Trước đây anh ấy không thích cá, nhưng giờ thì thích.`,
`Gần đây có ngân hàng nào không?|Có vài lá thư cho bạn.|Sáng nay giao thông đông lắm. Giờ thì ổn rồi.|Đến nhà ga là hai cây số.|Ngày mai sẽ có một cuộc họp.|Ban đêm khó tìm taxi.|Không còn cái ghế nào.|Ở đây tháng bảy hay mưa.`,
`Bạn làm việc ở đây à? Vâng.|Cửa hàng có mở không? Không.|Văn phòng đẹp nhỉ?|Bạn không ăn thịt, phải không?|Tôi thích thành phố này. Tôi cũng vậy.|Anh ấy không biết bơi. Tôi cũng không.|Tôi đói. Tôi cũng vậy.|Cô ấy đã gửi email rồi, phải không?`,
`Cô ấy sống ở đâu?|Ai đã viết tin nhắn này?|Bạn đã đi với ai?|Bạn đang chờ gì vậy?|Sao hôm qua bạn không gọi cho tôi?|Tối qua đã xảy ra chuyện gì?|Bạn đến từ đâu? Tôi đến từ Brazil.|Nó tốn bao nhiêu tiền?`,
`Bạn thích cái nào hơn, cái đỏ hay cái xanh?|Mất bao lâu để đến sân bay?|Bao lâu bạn đi tập một lần? Hai lần một tuần.|Đến nhà ga bao xa? Hai cây số.|Bạn có biết mấy giờ rồi không?|Bạn cho tôi biết văn phòng ở đâu được không?|Tôi không biết anh ấy có đến hay không.|Hôm qua tôi mất một tiếng để làm xong.`,
`"Tôi mệt." Cô ấy nói cô ấy mệt.|"Tôi sẽ giúp bạn." Anh ấy nói anh ấy sẽ giúp tôi.|Anh ấy bảo tôi rằng cửa hàng đóng cửa.|Cô ấy nói rằng cô ấy bận.|"Tôi không đến được." Tom nói anh ấy không đến được.|"Chúng tôi cần thêm thời gian." Họ nói họ cần thêm thời gian.|"Tôi không biết." Cô ấy nói cô ấy không biết.|Cô ấy đã nói gì với bạn?`,
`Chúng tôi đã quyết định hủy cuộc họp.|Bạn đọc xong báo cáo chưa?|Tôi muốn bạn đọc kỹ cái này.|Cô ấy gọi để đặt chỗ.|Phiền bạn đóng cửa được không?|Anh ấy cho tôi dùng điện thoại của anh ấy.|Tôi thích làm việc với nhóm này.|Đừng quên tắt đèn.`,
`Tôi đã mắc lỗi trong báo cáo. Xin lỗi!|Bạn giúp tôi một việc được không?|Thứ bảy tuần trước chúng tôi đi mua sắm.|Tôi mệt. Giờ tôi về nhà đây.|Bạn đến văn phòng lúc mấy giờ?|Cô ấy đã hẹn gặp bác sĩ.|Mùa đông trời tối rất sớm.|Chúng ta nghỉ một lát đi.`,
`Cô Lam là người mới. Xin hãy giúp cô ấy.|Năm ngoái công ty đã đổi tên.|Đây không phải ô của tôi. Cái của tôi màu đen.|Chúng tôi đã gửi quà cho khách hàng của mình.|Ông Tran đã gọi. Ông ấy muốn nói chuyện với bạn.|Đây là chỗ của chúng tôi. Kia là chỗ của họ.|Đây là bút của bạn à? Vâng, của tôi.|Bạn gửi các tệp cho chúng tôi được không? Hôm nay chúng tôi cần.`,
`Cô ấy tự học nấu ăn.|Tôi đi xem phim một mình.|Đây là văn phòng của ông Cho.|Họ gọi cho nhau mỗi ngày.|Chúng tôi đã rất vui ở bữa tiệc.|Bố mẹ tôi tên là Hoa và Nam.|Anh ấy bị đứt tay khi nấu ăn.|Con phố này tên gì?`,
`Cô ấy là kiến trúc sư.|Tôi đã đợi một tiếng.|Có hai con dao trong bếp.|Tôi cần ít thông tin về khóa học.|Nhiều người làm việc trong tòa nhà này.|Hôm nay tin tức tốt lành.|Tôi cho bạn một lời khuyên được không?|Anh ấy học ở một trường đại học tại Canada.`,
`Tôi mua một cuốn sách và một cây bút. Cuốn sách rẻ.|Văn phòng chúng tôi ở tầng hai.|Anh ấy đi làm bằng xe đạp.|Nói chung tôi rất thích cà phê.|Họ sống ở Hoa Kỳ.|Ai là ứng viên tốt nhất?|Chúng tôi ăn trưa lúc mười hai giờ.|Gần đây có ngân hàng nào không?`,
`Đôi giày này chật quá. Tôi sẽ cởi ra.|Tôi không có câu hỏi nào.|Bạn uống nước không?|Máy in này cũ rồi. Chúng ta cần cái mới.|Không có ai trong văn phòng. Mọi người về hết rồi.|Lúc tôi ra ngoài có ai gọi cho tôi không?|Tôi có điều quan trọng muốn nói với bạn.|Không còn vé. Đã bán hết.`,
`Có bao nhiêu người đến sự kiện?|Chúng ta không có nhiều thời gian.|Phòng nào cũng có điện thoại.|Hầu hết nhân viên sống gần đây.|Có hai khách sạn. Cả hai đều kín phòng.|Tôi có vài câu hỏi, nếu bạn không phiền.|Còn rất ít sữa, nên chúng ta cần mua thêm.|Cả bố và mẹ tôi đều không nói tiếng Anh. Họ chỉ nói tiếng Việt.`,
`Anh ấy lái xe rất cẩn thận.|Trông bạn mệt. Bạn ổn chứ?|Cô ấy nói tiếng Anh rất tốt.|Đây là một bài tập dễ.|Xin nói khẽ. Em bé đang ngủ.|Họ làm việc chăm chỉ cả ngày.|Món súp có mùi thơm.|Máy in đột nhiên dừng lại.`,
`Khách sạn này rẻ hơn khách sạn trước.|Hệ thống mới tốt hơn hệ thống cũ.|Đó là tòa nhà cao nhất thành phố.|Ở đây tàu hỏa đắt hơn xe buýt.|Văn phòng của tôi không to bằng của bạn.|Đây là phần quan trọng nhất của công việc.|Hôm nay nóng hơn hôm qua.|Túi của bạn giống túi của tôi.`,
`Phòng không đủ rộng cho ba mươi người.|Cà phê này quá nóng để uống.|Chúng ta có đủ ghế cho mọi người không?|Cô ấy không bao giờ đến muộn. Ngày nào cô ấy cũng đến sớm.|Tôi không bao giờ uống cà phê vào buổi tối.|Xin hãy gửi hóa đơn cho cô Hall.|Anh ấy chưa đủ tuổi lái xe.|Bạn cho tôi xem báo cáo được không?`,
`Khách sạn rẻ nhưng thoải mái.|Đã muộn nên chúng tôi đi taxi.|Tôi không ra ngoài vì trời đang mưa.|Chuyến bay trễ vì cơn bão.|Tôi sẽ gọi cho bạn khi về đến nhà.|Đợi ở đây cho đến khi quản lý tới.|Đóng cửa sổ trước khi bạn rời đi.|Bạn muốn uống trà hay cà phê?`,
`Nếu ngày mai trời mưa, chúng ta sẽ hủy buổi dã ngoại.|Nếu cần giúp, hãy gọi cho tôi.|Nếu tôi là bạn, tôi sẽ nhận công việc đó.|Cô ấy sẽ đến nếu có thời gian, nhưng cô ấy bận.|Nếu tôi biết số của anh ấy, tôi sẽ gọi. Tôi không biết.|Chúng ta sẽ muộn nếu không đi ngay.|Nếu học chăm, anh ấy sẽ đậu bài kiểm tra.|Bạn sẽ làm gì nếu mất việc?`,
`Người phụ nữ sống bên cạnh là bác sĩ.|Tôi có chiếc điện thoại chụp ảnh rất đẹp.|Những người tôi làm cùng rất thân thiện.|Đây có phải cuốn sách bạn muốn không?|Mọi người đi dự tiệc đều thấy vui.|Người đàn ông tôi nói chuyện cùng rất nhiệt tình.|Cái máy bị hỏng hôm qua đã chạy lại rồi.|Bạn có biết ai muốn mua xe không?`,
`Cuộc họp vào sáng thứ hai.|Tôi sinh năm 1998.|Xe buýt rời đi lúc 7:45.|Chúng tôi ở đó một tuần.|Cửa hàng mở từ chín giờ đến năm giờ.|Tôi ngủ quên trong lúc xem phim.|Anh ấy gọi khi tôi đang lái xe.|Khóa cửa sau khi rời tòa nhà.`,
`Áo khoác của tôi ở sau cánh cửa.|Tôi sẽ gặp bạn ở trạm xe buýt.|Không có ai trong phòng họp.|Chúng tôi đến khách sạn lúc nửa đêm.|Ngân hàng ở giữa quán cà phê và khách sạn.|Anh ấy băng qua đường đến cửa hàng.|Tôi thường đi làm bằng xe buýt.|Cô ấy cắt giấy bằng kéo.`,
`Cô ấy rất giỏi toán.|Tôi quan tâm đến vị trí này.|Còn tùy vào thời tiết.|Anh ấy đang tìm chìa khóa. Anh ấy không thấy chúng.|Ai đã trả tiền bữa trưa?|Bạn có sợ đi máy bay không?|Xin hãy nghe hướng dẫn.|Cái túi này là của cô Yoon.`,
`Trời tối. Xin hãy bật đèn.|Tôi không nghe thấy bạn nói. Bạn tắt nhạc được không?|Xe tôi bị hỏng trên đường đi làm.|Xin hãy điền vào mẫu đơn này.|Bút của bạn đây. Cảm ơn. Tôi quên trả lại.|Đừng vứt những giấy tờ đó đi. Tôi cần chúng.|Sáu giờ tôi sẽ đón bạn ở nhà ga.|Áo khoác của bạn ướt rồi. Cởi nó ra đi.`
];

// Dịch 12 câu Part 5 của mỗi bài trong grammar.js (6 câu) và more.js (6 câu), đúng thứ tự
const GVN = [
`Lễ khai trương chi nhánh mới sẽ diễn ra vào thứ hai.|Cô Park nộp báo cáo bán hàng mỗi thứ sáu.|Hướng dẫn trong sách rất rõ ràng.|Kỹ thuật viên đã sửa máy photocopy nhanh chóng.|Khách hàng phải xuất trình bằng chứng mua hàng để được hoàn tiền.|Khách sạn vẫn được khách công tác ưa chuộng.|Sự giao tiếp giữa hai phòng ban đã được cải thiện.|Ông Dao là giám đốc bảo tàng.|Ghế mới của chúng tôi vừa nhẹ vừa thoải mái.|Diễn giả kiên nhẫn trả lời mọi câu hỏi.|Công ty đào tạo cho tất cả nhân viên mới.|Khung cảnh từ tầng trên cùng rất ấn tượng.`,
`Mọi ứng viên phải mang giấy tờ tùy thân có ảnh đến buổi phỏng vấn.|Công ty đã mua thiết bị mới cho phòng thí nghiệm.|Xin cho chúng tôi biết quyết định của bạn trước thứ năm.|Việc cài đặt phần mềm chỉ mất mười phút.|Cô Lee đã cho chúng tôi lời khuyên hữu ích về hợp đồng.|Bảo trì máy móc thường xuyên giúp tránh sửa chữa tốn kém.|Cửa hàng đã tuyển ba thu ngân mới cho mùa lễ.|Hầu hết khách dự hội nghị đến từ Nhật Bản.|Chúng tôi cần thêm thông tin về ngày giao hàng.|Việc phá dỡ cây cầu cũ sẽ bắt đầu vào tháng năm.|Cô Ray nhận được lời mời phát biểu tại sự kiện.|Bạn cần có mặt tại cuộc họp.`,
`Khách sạn nằm ở vị trí thuận tiện gần sân bay.|Chúng tôi có thực đơn giá hợp lý cho gia đình.|Ông Tan đã phản hồi kịp thời lời phàn nàn.|Kết quả đã cải thiện rõ rệt từ tháng ba.|Nhiều khách hàng thấy trang web mới hữu ích.|Tàu đến muộn đến mức cô ấy lỡ cuộc họp.|Nhân viên đã phản hồi nhanh chóng yêu cầu của khách hàng.|Đây là một thiết kế hoàn toàn mới.|Hướng dẫn chưa đủ đơn giản cho người mới bắt đầu.|Máy phải được vệ sinh thường xuyên.|Cô Tran gần như đã hoàn thành dự án.|Xin giữ khu vực quanh lối ra thông thoáng.`,
`Quản lý cần chốt lịch trình trước buổi trưa.|Chúng tôi đang chờ hội đồng thành phố phê duyệt.|Chính sách mới rất hiệu quả.|Quan hệ hợp tác của họ với các nông trại địa phương bắt đầu từ mười năm trước.|Công nhân sẽ mở rộng con đường vào tháng tới.|Đại diện công ty sẽ liên hệ với bạn ngày mai.|Sự đa dạng của bộ sưu tập bảo tàng rất ấn tượng.|Phần mềm cập nhật sẽ đơn giản hóa quy trình lập hóa đơn.|Buổi hội thảo cung cấp rất nhiều thông tin cho quản lý mới.|Ông Bae đã thể hiện khả năng lãnh đạo tuyệt vời trong vai trò mới.|Ủy ban sẽ tóm tắt kết quả vào tuần tới.|Nên đăng ký sớm vì số chỗ có hạn.`,
`Ngày mai cô Ortiz sẽ trình bày đề xuất của mình.|Giám đốc đã tự mình xem lại các hợp đồng.|Những ai muốn tham dự nên đăng ký trên mạng.|Giá của chúng tôi thấp hơn giá của họ.|Ông Kim đã tự mình hoàn thành báo cáo.|Xin gửi cho chúng tôi nhận xét của bạn trước thứ sáu.|Ông Ali quên mang máy tính xách tay đến cuộc họp.|Các thành viên trong nhóm đã tự giới thiệu với khách hàng mới.|Cô Cho sẽ một mình dẫn dắt dự án.|Quản lý bảo Tom và tôi ở lại muộn.|Văn phòng đó là của họ, không phải của chúng ta.|Ai có câu hỏi thì giơ tay.`,
`Nhà ăn thường mở cửa lúc 7:30 sáng.|Hiện chúng tôi đang cải tạo sảnh.|Khi lô hàng đến, chúng tôi sẽ gọi cho bạn.|Gói này chứa ba cuốn hướng dẫn sử dụng.|Tuần này nhóm marketing đang làm một chiến dịch mới.|Xin tắt đèn trước khi bạn rời đi.|Xe buýt chạy mười lăm phút một chuyến.|Lúc này ông Oh đang giúp một khách hàng.|Nếu ngày mai trời mưa, buổi dã ngoại sẽ chuyển vào trong nhà.|Tòa nhà này thuộc về một gia đình địa phương.|Chúng ta sẽ bắt đầu ngay khi mọi người ngồi vào chỗ.|Các kế toán thường xem lại sổ sách mỗi tháng.`,
`Năm ngoái công ty đã chuyển trụ sở chính.|Lợi nhuận đã tăng đều đặn trong năm năm qua.|Cô Diaz đã làm ở đây từ khi tốt nghiệp đại học.|Chúng tôi vẫn chưa nhận được khoản thanh toán của bạn.|Ông Sato đã ký hợp đồng hai ngày trước.|Đến nay bảo tàng đã thu hút hơn 10.000 khách.|Thứ ba tuần trước nhà máy ngừng hoạt động để sửa chữa.|Cô Le đã nộp đơn rồi.|Số thành viên đã tăng kể từ năm 2020.|Chúng tôi đã là đối tác hơn một thập kỷ.|Nhóm đang rời văn phòng thì chuông báo kêu.|Ông Gomez làm kỹ sư từ năm 2015 đến 2019.`,
`Đến cuối tháng tới, đội thi công sẽ hoàn thành cây cầu.|Lúc chúng tôi đến, bài thuyết trình đã bắt đầu rồi.|Chi nhánh mới sẽ mở cửa vào thứ hai tới.|Kết quả sẽ sớm được công bố.|Ông Cho đã làm bán hàng mười năm trước khi trở thành giám đốc.|Đến lúc cửa hàng đóng cửa tối nay, chúng tôi sẽ bán được hơn 500 sản phẩm.|Hai tuần nữa giám đốc điều hành sẽ thăm nhà máy mới.|Trước khi cửa hàng mở cửa, nhân viên đã xếp đầy các kệ.|Đến tháng bảy tới, cô Kang sẽ làm ở đây tròn 20 năm.|Khách hàng đã đến khách sạn trước khi xe của chúng tôi tới.|Chúng tôi sẽ báo cho bạn ngay khi có hàng trở lại.|Xe đưa đón sắp rời đi, nên xin hãy chuẩn bị.`,
`Chất lượng sản phẩm của chúng tôi đã cải thiện nhiều.|Mỗi phòng có ban công riêng.|Một số nhân viên đã xin làm giờ linh hoạt.|Số lượng khách tăng lên mỗi năm.|Hôm nay cả quản lý lẫn các trợ lý đều không rảnh.|Các hộp trong phòng kho cần được dán nhãn.|Chi phí nguyên liệu thô đang tăng.|Mọi người trong văn phòng đều thích hệ thống mới.|Giám đốc hoặc các trợ lý của bà sẽ đón khách.|Kiểm tra số liệu mất nhiều thời gian.|Những cái ghế đến sáng nay bị hỏng.|Một trong các nhà cung cấp của chúng tôi đã tăng giá.`,
`Cuộc họp đã được hoãn đến thứ ba tới.|Mọi đơn hàng được gửi trong vòng 24 giờ.|Vụ tai nạn xảy ra sáng sớm nay.|Mũ bảo hộ phải được đội mọi lúc.|Thư viện mới được thiết kế bởi một kiến trúc sư nổi tiếng.|Một nhà ăn mới đang được xây ở tầng hai.|Gói hàng đã bị gửi sai địa chỉ.|Người thắng giải sẽ được báo qua email.|Khách sạn nằm gần bãi biển.|Sáng nay cô Vo đã ký hợp đồng.|Lễ hội thường niên diễn ra vào tháng mười.|Những mẫu đơn này chưa được xử lý.`,
`Mọi khách tham quan phải trả lại thẻ tại quầy lễ tân.|Giám đốc yêu cầu báo cáo được nộp trước thứ sáu.|Hôm qua ông Hall đã đem xe đi sửa.|Chính sách cho phép nhân viên làm việc ở nhà.|Điều cần thiết là mỗi khách phải đeo thẻ tên.|Phần mềm mới giúp nhân viên quản lý thời gian.|Bạn nên kiểm tra địa chỉ trước khi gửi gói hàng.|Khách hàng khăng khăng rằng công việc phải bắt đầu ngay.|Xin cho sao chép các tài liệu trước buổi trưa.|Quản lý cho chúng tôi về sớm vào thứ sáu.|Ông Chu yêu cầu nhóm kiểm tra lại dữ liệu.|Cô Ito không có ở đây, chắc cô ấy về nhà rồi.`,
`Chúng tôi định mở văn phòng mới ở Đà Nẵng.|Xin tránh gửi tệp lớn qua email.|Tôi mong nhận được tin từ bạn.|Để nâng cao sự hài lòng của khách hàng, chúng tôi đã kéo dài giờ mở cửa.|Nhân viên được khuyến khích tham dự buổi hội thảo.|Ông Yoon cam kết mang đến dịch vụ xuất sắc.|Cửa hàng quyết định kéo dài giờ mở cửa.|Cô Hall đề nghị hoãn cuộc họp đến thứ hai.|Cảm ơn bạn đã hoàn thành khảo sát của chúng tôi.|Để được giảm giá, hãy nhập mã khi thanh toán.|Năm nay ông Paik không đủ tiền mua xe mới.|Chúng tôi đang cân nhắc thuê văn phòng lớn hơn.`,
`Khán giả bị ấn tượng bởi bài phát biểu.|Xin đọc hướng dẫn gửi kèm trước khi sử dụng.|Làm việc ở nước ngoài là một trải nghiệm bổ ích.|Chúng tôi cần một kế toán có kinh nghiệm cho vị trí này.|Kết quả khảo sát gây ngạc nhiên.|Ưu đãi này chỉ dành cho khách hàng hiện có.|Lịch đã sửa được dán trên cửa.|Đó là một ngày mệt mỏi cho cả đội.|Khách hàng thất vọng vì dịch vụ chậm.|Wong & Sons là nhà sản xuất gạch hàng đầu.|Xin nộp lại mẫu đơn đã điền trước thứ sáu.|Công ty đang tìm những nhà thiết kế trẻ triển vọng.`,
`Xin nộp lại mẫu đơn chậm nhất là thứ sáu.|Cửa hàng sẽ mở cửa đến 10 giờ tối.|Tiền được hoàn trong vòng 30 ngày kể từ khi mua.|Phòng hội nghị ở tầng ba.|Xin để điện thoại im lặng trong buổi biểu diễn.|Công ty có văn phòng khắp châu Á.|Buổi hội thảo bắt đầu đúng 9 giờ sáng.|Chi nhánh mới sẽ mở vào tháng ba.|Hợp đồng được ký vào ngày 3 tháng năm.|Ngân hàng nằm giữa thư viện và bưu điện.|Chúng tôi đã đợi hai tiếng rồi.|Khách nên đến trước buổi lễ để tìm chỗ ngồi.`,
`Mọi nhân viên phải tuân thủ quy định trang phục.|Cô Reed chịu trách nhiệm đào tạo nhân viên mới.|Chúng tôi cung cấp internet miễn phí cho khách.|Nhu cầu về xe điện đã tăng.|Chỉ quản lý mới được truy cập các tệp này.|Giá có thể thay đổi mà không báo trước.|Cô ấy quen dùng loại phần mềm này.|Nhóm gồm sáu kỹ sư.|Ông Yang chuyên về luật thuế.|Mưa khiến chúng tôi không hoàn thành được công việc.|Chúng tôi đã thay ghế cũ bằng ghế mới.|Xin trả lời email này trước thứ hai.`,
`Chuyến tham quan bao gồm cả bữa sáng và bữa tối.|Bạn có thể trả bằng tiền mặt hoặc thẻ tín dụng.|Cả máy in lẫn máy quét đều không hoạt động.|Chiếc ghế không chỉ thoải mái mà còn có giá phải chăng.|Chuyến bay bị trễ nên chúng tôi lỡ cuộc họp.|Căn hộ nhỏ nhưng rất sáng.|Cả sảnh và bãi đỗ xe đều sẽ được dọn dẹp.|Quản lý không ở văn phòng cũng không ở phòng họp.|Hãy gọi cho chúng tôi hôm nay, hoặc vào trang web để biết chi tiết.|Sản phẩm đắt, vậy mà bán rất chạy.|Hãy quyết định đi máy bay hay đi tàu.|Văn phòng đóng cửa nên tôi để gói hàng ở nhà hàng xóm.`,
`Dù mưa to, sự kiện vẫn thành công.|Vì hệ thống sưởi bị hỏng, văn phòng đóng cửa sớm.|Xin đợi ở đây cho đến khi tên bạn được gọi.|Tàu trễ do sự cố tín hiệu.|Nếu bạn không có hóa đơn, chúng tôi không thể hoàn tiền.|Hãy đến sớm để tìm được chỗ tốt.|Dù cửa hàng đông, chúng tôi vẫn được phục vụ nhanh.|Chuyến bay bị hủy vì bão.|Điện thoại reo khi cô Ngo đang phát biểu.|Khi đến nơi, khách được mời một ly đồ uống chào mừng.|Bạn không thể vào phòng thí nghiệm nếu không có thẻ.|Mang áo khoác theo phòng khi trời lạnh.`,
`Món hàng đã hết. Tuy nhiên, chúng tôi có thể đặt cho bạn.|Chi phí tăng mạnh. Do đó, giá đã được nâng lên.|Xin thanh toán trước ngày 1 tháng sáu. Nếu không, sẽ tính thêm phí trễ hạn.|Phòng tập có hồ bơi. Ngoài ra, còn có lớp yoga miễn phí.|Năm nay chúng tôi sẽ không tổ chức tiệc. Thay vào đó, mỗi nhân viên sẽ được tặng một thẻ quà.|Việc cải tạo kết thúc vào tháng năm. Trong lúc đó, xin dùng lối vào bên hông.|Khách sạn kín phòng. Vì vậy, chúng tôi ở nhà bạn bè.|Máy ảnh nhỏ. Dù vậy, nó chụp ảnh rất đẹp.|Nhiều dịch vụ miễn phí. Ví dụ, đỗ xe không mất tiền.|Trước tiên, hãy điền vào mẫu đơn. Sau đó, mang đến quầy lễ tân.|Cô Dang viết rất giỏi. Hơn nữa, cô ấy nói được bốn thứ tiếng.|Doanh số ở châu Á tăng. Ngược lại, doanh số ở châu Âu giảm.`,
`Người phụ nữ gọi điện sáng nay là khách hàng mới của chúng tôi.|Khách hàng có đơn bị trễ sẽ nhận phiếu giảm giá.|Khách sạn nơi chúng tôi ở gần bãi biển.|Bản báo cáo, được công bố hôm thứ hai, có trên mạng.|Chúng tôi đã tuyển mười người, hầu hết họ nói tiếng Nhật.|Chiếc máy tính tôi mua tuần trước bị lỗi.|Kỹ sư thiết kế cây cầu này đã đoạt giải thưởng.|Chúng tôi đã thăm một nhà máy sản xuất chai thủy tinh.|Tác giả có cuốn sách được dựng thành phim sẽ phát biểu tối nay.|Thứ hai là ngày đón thành viên mới.|Công ty có sáu văn phòng, hai trong số đó ở châu Á.|Khách hàng chúng ta gặp hôm qua đã ký.`,
`Các tài liệu được giao hôm qua ở trên bàn bạn.|Ai muốn tham gia hãy gửi email cho cô Choi.|Công ty nhận được một lá thư giải thích sự chậm trễ.|Sản phẩm làm ở nhà máy này được bán trên toàn thế giới.|Cô ấy là nhân viên đầu tiên nhận giải thưởng.|Con đường dẫn ra sân bay bị đóng.|Người phụ nữ ngồi cạnh ông Ha là luật sư của chúng tôi.|Các món liệt kê ở trang 4 đã hết hàng.|Nhân viên làm ở phòng bán hàng sẽ chuyển chỗ vào tuần tới.|Cuốn sách do cô Trinh viết bán rất chạy.|Anh ấy là ứng viên duy nhất đáp ứng mọi yêu cầu.|Chúng tôi nhận được email mời dự hội nghị.`,
`Được thành lập năm 1950, tiệm bánh này lâu đời nhất thị trấn.|Khi vận hành thiết bị, hãy đeo găng tay bảo hộ.|Như đã nêu trong hợp đồng, hạn thanh toán là 30 ngày.|Sau khi ký hợp đồng, hai bên bắt tay.|Nhà máy nâng cấp máy móc, nhờ đó tăng năng suất.|Được khích lệ bởi kết quả, giám đốc đã phê duyệt kế hoạch.|Khi đến sân bay, ông Lam gọi về văn phòng.|So với năm ngoái, lợi nhuận cao hơn.|Xin đọc các điều khoản trước khi ký thỏa thuận.|Trừ khi có ghi chú khác, mọi cuộc họp đều ở Phòng 2.|Con đường bị đóng, gây chậm trễ kéo dài.|Trong lúc đợi xe buýt, cô ấy đọc báo cáo.`,
`Mẫu mới nhẹ hơn mẫu cũ.|Đây là nhà hàng được ưa chuộng nhất thành phố.|Bài kiểm tra thứ hai khó bằng bài đầu.|Doanh số cao hơn nhiều so với dự kiến.|Máy chạy hiệu quả đúng như chúng tôi hy vọng.|Đặt càng sớm, giá càng thấp.|Máy in này ít tốn kém hơn cái kia.|Trong ba phương án, phương án này rẻ nhất.|Hệ thống mới phản hồi nhanh hơn hệ thống cũ.|Dịch vụ của chúng tôi tốt ngang các khách sạn lớn hơn.|Đây là cuộc họp dài nhất chúng tôi từng có.|Tầng hai còn yên tĩnh hơn tầng một.`,
`Nếu có vấn đề gì, xin liên hệ với chúng tôi.|Nếu giá thấp hơn, chúng tôi sẽ đặt nhiều hơn.|Nếu cần hỗ trợ, xin gọi quầy lễ tân.|Nếu đi sớm hơn thì chúng tôi đã kịp tàu.|Bạn có thể đỗ xe ở đây miễn là có dán giấy phép.|Nếu cô Lin biết về sự chậm trễ, cô ấy đã gọi rồi.|Nếu đặt hôm nay, bạn sẽ được giao hàng miễn phí.|Nếu tôi là bạn, tôi sẽ nhận lời đề nghị.|Tiền sẽ được hoàn với điều kiện món hàng chưa sử dụng.|Nếu gói hàng được dán nhãn thì nó đã đến đúng hạn.|Nếu cần hóa đơn, xin hỏi thu ngân.|Nếu thời tiết xấu, xin hãy làm việc ở nhà.`,
`Khảo sát cho thấy hầu hết khách hàng hài lòng.|Điều khách hàng muốn là giao hàng nhanh hơn.|Chúng tôi chưa quyết định có nhận lời đề nghị hay không.|Xin cho tôi biết khi nào bạn đến.|Sách hướng dẫn giải thích cách thay pin.|Ai đến đầu tiên thì bật đèn lên.|Ông Khan thông báo rằng văn phòng sẽ đóng cửa.|Chúng tôi không biết gói hàng đã được gửi đi đâu.|Điều cô ấy nói tại cuộc họp làm mọi người ngạc nhiên.|Vấn đề là liệu chúng ta có xong đúng hạn không.|Xin giải thích vì sao đơn hàng bị trễ.|Hãy chọn màu nào bạn thích nhất.`,
`Mọi nhân viên đều phải hoàn thành khóa đào tạo.|Chúng tôi nhận được vài lời phàn nàn về thiết kế mới.|Có rất ít thông tin về vụ tai nạn.|Cô Gray mua thêm một vé cho em trai.|Hầu hết người tham gia đều hài lòng.|Hai quản lý thường giúp đỡ lẫn nhau.|Mọi thành viên có thể dẫn theo một khách.|Chỉ còn vài chỗ trống.|Chúng ta không có nhiều thời gian trước hạn chót.|Mỗi khách tham quan phải đeo thẻ.|Một số bàn đã được đặt, nhưng những bàn khác còn trống.|Một số thông tin trên mẫu đơn không đúng.`,
`Kèm theo đây là một bản sao hợp đồng của bạn.|Hiếm khi chúng tôi nhận được đánh giá tích cực như vậy.|Cái hộp nặng đến mức không ai nhấc nổi.|Phòng đủ rộng để chứa 200 người.|Đơn phải được nhận chậm nhất là ngày 10 tháng năm.|Sự kiện thành công đến mức chúng tôi sẽ tổ chức lại.|Đính kèm là các tệp bạn yêu cầu.|Anh ấy không chỉ đến muộn mà còn quên vé.|Va li quá nặng để mang.|Chúng ta có đủ ghế cho mọi người.|Mẫu này không còn bán nữa.|Tôi thà đi bộ còn hơn đợi xe buýt.`,
`Chúng ta phải làm nhanh để kịp hạn chót.|Tối qua hai công ty đã đạt được thỏa thuận.|Nhóm sẽ tiến hành khảo sát người mua sắm địa phương.|Gọi số này để đặt hàng.|Sự kiện từ thiện đã giúp gây quỹ cho bệnh viện.|Chúng tôi cần người vào vị trí đang trống.|Ngân hàng sẽ triển khai các biện pháp an ninh mới.|Cô Uy sẽ đảm nhận trách nhiệm về dự án.|Xin chú ý đến các biển báo an toàn.|Đợt giảm giá sẽ diễn ra cuối tuần này.|Mọi khách đều được mời tham gia cuộc thi.|Quy định mới có hiệu lực từ ngày 1 tháng bảy.`,
`Thuế mới sẽ ảnh hưởng đến doanh nghiệp nhỏ.|Xin giữ các tệp này tuyệt đối bảo mật.|Chiếc xe này rất tiết kiệm và ít tốn xăng.|Chúng ta sẽ thảo luận đề xuất ở cuộc họp tới.|Cô Hong thông báo với chúng tôi rằng văn phòng sẽ đóng cửa.|Tháng trước lãi suất tăng một phần trăm.|Ông Bui sẽ giơ tay nếu có câu hỏi.|Chúng tôi có thể cho bạn mượn máy tính trong thời gian bạn ở đây.|Công ty đã giành ba giải thưởng liên tiếp.|Xin liên hệ phòng nhân sự về lương của bạn.|Doanh số đã tăng đáng kể.|Khách có thể vào tòa nhà từ phía đông.`,
`Lịch cập nhật sẽ được đăng trên trang web của chúng tôi.|Ông Novak sẽ nhận vị trí đó nếu lương được tăng.|Dù nhỏ, chiếc máy ảnh chụp ảnh rất đẹp.|Số liệu bán hàng nên được kiểm tra kỹ trước cuộc họp.|Buổi hội thảo mở cho tất cả những ai quan tâm đến nhiếp ảnh.|Bài thuyết trình của cô Abe vừa bổ ích vừa thú vị.|Sự đóng góp của cô Duong cho dự án được đánh giá rất cao.|Khách hàng chưa trả lời email gần nhất của chúng tôi.|Khách hàng có thể theo dõi đơn của mình trên mạng.|Buổi hội thảo bị hủy vì ít người đăng ký.|Mọi phòng đã được dọn trước khi khách đến.|Đề xuất tốt hơn trong hai đề xuất đã được chấp nhận.`
];
