// Kho luyện thêm: không nằm trong lộ trình, dùng cho các phòng luyện kỹ năng.
// G2[i] là 6 câu bổ sung của bài ngữ pháp i+1. Đáp án đúng luôn viết đầu tiên.
const G2 = [
`The ------- between the two departments has improved.|communication|communicate|communicative|communicatively|Sau "The" và trước giới từ "between" là danh từ.
Mr. Dao ------- as the director of the museum.|serves|serving|service|to serve|Câu thiếu động từ chính, chủ ngữ số ít.
Our new chairs are both light and -------.|comfortable|comfort|comfortably|comforting to|Nối với tính từ "light" nên cũng là tính từ.
The speaker answered every question -------.|patiently|patient|patience|patients|Câu đủ S + V + O, cần trạng từ.
The company offers ------- to all new employees.|training|train|trained|trainable|Sau động từ "offers" cần danh từ làm tân ngữ.
The view from the top floor is -------.|impressive|impress|impressively|impression|Sau "is" cần tính từ tả "view".`,
`The store hired three new ------- for the holiday season.|cashiers|cashier|cash|cashing|Sau "three" là danh từ số nhiều, chỉ người.
Most ------- to the conference came from Japan.|visitors|visitor|visiting|visit|"Most" + danh từ số nhiều chỉ người.
We need more ------- about the delivery date.|information|informations|informed|inform|"Information" không đếm được, không có -s.
The ------- of the old bridge will begin in May.|demolition|demolish|demolished|demolishes|"The" + danh từ + "of".
Ms. Ray received an ------- to speak at the event.|invitation|invite her|invited|invitations|Sau "an" là danh từ số ít.
Your ------- at the meeting is required.|attendance|attend|attendee|attended|Sự có mặt được yêu cầu, không phải người dự.`,
`The staff responded ------- to the customer's request.|promptly|prompt|promptness|prompted|Bổ nghĩa cho động từ "responded".
This is a ------- new design.|completely|complete|completion|completing|Bổ nghĩa cho tính từ "new" nên dùng trạng từ.
The instructions are not ------- enough for beginners.|simple|simply|simplify|simplicity|Sau "are" cần tính từ.
The machine must be cleaned -------.|regularly|regular|regularity|regulate|Bổ nghĩa cho "be cleaned".
Ms. Tran has ------- finished the project.|nearly|near|nearest|nearness|"Nearly finished": gần xong. "Near" là gần về khoảng cách.
Please keep the area around the exit -------.|clear|clearly|clearance|clearing up it|Cấu trúc keep + O + tính từ.`,
`The ------- of the museum's collection is impressive.|diversity|diverse|diversify|diversely|Đuôi -ity là danh từ, trước "of".
The updated software will ------- the billing process.|simplify|simple|simplicity|simply|Sau "will" cần động từ, đuôi -ify.
The workshop was very ------- for new managers.|informative|information|inform|informatively|Very + tính từ.
Mr. Bae has shown great ------- in his new role.|leadership|leader|lead|leading to|Sau tính từ "great", không có mạo từ nên là danh từ không đếm được.
The committee will ------- the results next week.|summarize|summary|summarization|summaries|Sau "will" cần động từ, đuôi -ize.
Early ------- is recommended because seats are limited.|registration|register|registered|registers|Sau tính từ "Early" cần danh từ.`,
`Mr. Ali forgot to bring ------- laptop to the meeting.|his|he|him|himself|Trước danh từ "laptop".
The team members introduced ------- to the new client.|themselves|them|they|their|Chủ ngữ và tân ngữ là một.
Ms. Cho will lead the project by -------.|herself|her|hers|she|"By herself": một mình.
The manager asked Tom and ------- to stay late.|me|I|my|mine|Sau động từ "asked" cần tân ngữ.
That office is -------, not ours.|theirs|their|them|they|Đại từ sở hữu đứng một mình.
Anyone who ------- a question should raise a hand.|has|have|having|are|"Anyone who" + động từ số ít.`,
`The bus ------- every fifteen minutes.|runs|is running|ran|running|"Every fifteen minutes" chỉ lịch lặp lại.
Mr. Oh ------- a customer at the moment.|is helping|helps|helped|help|"At the moment" dùng hiện tại tiếp diễn.
If it ------- tomorrow, the picnic will be moved indoors.|rains|will rain|rained|raining|Vế "if" nói về tương lai vẫn dùng hiện tại đơn.
This building ------- to a local family.|belongs|is belonging|belong|belonging|"Belong" là động từ trạng thái.
We will begin as soon as everyone -------.|is seated|will be seated|was seated|seating|Sau "as soon as" dùng hiện tại đơn.
The accountants usually ------- the records each month.|review|reviews|reviewing|is reviewing|"Usually", chủ ngữ số nhiều.`,
`The factory ------- down for repairs last Tuesday.|shut|has shut|shuts|shutting|"Last Tuesday" dùng quá khứ đơn. "Shut" giữ nguyên dạng.
Ms. Le ------- already submitted her application.|has|did|was|is|"Already" + hiện tại hoàn thành.
The number of members has grown ------- 2020.|since|for|in|during|"Since" + mốc bắt đầu.
We have been partners ------- more than a decade.|for|since|ago|from|"For" + khoảng thời gian.
The team ------- the office when the alarm rang.|was leaving|has left|leaves|is leaving|Việc đang xảy ra trong quá khứ thì bị xen vào.
Mr. Gomez ------- as an engineer from 2015 to 2019.|worked|has worked|works|is working|Giai đoạn đã kết thúc trong quá khứ.`,
`The CEO ------- the new factory in two weeks.|will visit|visited|has visited|had visited|"In two weeks" chỉ tương lai.
Before the store opened, workers ------- all the shelves.|had stocked|have stocked|will stock|stock|Xảy ra trước một việc trong quá khứ.
By next July, Ms. Kang ------- here for 20 years.|will have worked|worked|works|has worked|"By next July" dùng tương lai hoàn thành.
The clients ------- at the hotel by the time our car got there.|had arrived|will arrive|arrive|have arrived|"By the time" + quá khứ đơn.
We ------- you as soon as the item is back in stock.|will notify|notified|have notified|notifying|Vế chính nói về tương lai.
The shuttle ------- soon, so please get ready.|will leave|left|has left|had left|"Soon" chỉ tương lai.`,
`The cost of raw materials ------- rising.|is|are|have|were|Chủ ngữ là "cost", số ít.
Everyone in the office ------- the new system.|likes|like|liking|are liking|"Everyone" + động từ số ít.
Either the director or her assistants ------- the guests.|greet|greets|greeting|is greeting|Chia theo "assistants", số nhiều.
Checking the figures ------- a lot of time.|takes|take|taking|have taken|V-ing làm chủ ngữ là số ít.
The chairs that arrived this morning ------- damaged.|were|was|is|has been|Chủ ngữ là "chairs", số nhiều.
One of our suppliers ------- raised its prices.|has|have|are|were|"One of + N số nhiều" là số ít.`,
`The package ------- to the wrong address.|was sent|sent|has sent|sending|Gói hàng bị gửi, không có tân ngữ.
The winners will ------- by email.|be notified|notify|notifying|have notified|Sau "will", bị động: be + V3.
The hotel ------- near the beach.|is located|locates|locating|has located|Cụm cố định "be located".
Ms. Vo ------- the contract this morning.|signed|was signed|is signed|been signed|Có tân ngữ "the contract": chủ động.
The annual festival ------- place in October.|takes|is taken|taken|is taking by|"Take place" không dùng bị động.
These forms have not ------- yet.|been processed|processed|be processed|processing|Hiện tại hoàn thành bị động: have been + V3.`,
`You ------- check the address before sending the package.|should|ought|have|need|"Should" + V nguyên mẫu, ba từ còn lại cần "to".
The client insisted that the work ------- immediately.|begin|begins|began|beginning|"Insist that" + V nguyên mẫu.
Please have the documents ------- by noon.|copied|copy|copying|to copy|Have + vật + V3.
The manager let us ------- early on Friday.|leave|to leave|leaving|left|Let + người + V nguyên mẫu.
Mr. Chu asked his team ------- the data again.|to check|check|checking|checked|Ask + người + to V.
Ms. Ito is not here, so she ------- have gone home.|must|should to|can|has|"Must have + V3": chắc hẳn đã.`,
`The store decided ------- its opening hours.|to extend|extending|extend|extended|Decide + to V.
Ms. Hall suggested ------- the meeting until Monday.|postponing|to postpone|postpone|postponed|Suggest + V-ing.
Thank you for ------- our survey.|completing|complete|to complete|completed|Sau giới từ "for" là V-ing.
------- the discount, enter the code at checkout.|To receive|Receive|Received|Receiving of|Chỉ mục đích.
Mr. Paik cannot afford ------- a new car this year.|to buy|buying|buy|bought|Afford + to V.
We are considering ------- a larger office.|renting|to rent|rent|rented|Consider + V-ing.`,
`The ------- schedule is posted on the door.|revised|revising|revise|revision of|Lịch đã được sửa: V3.
It was a ------- day for the entire team.|tiring|tired|tire|tires|Một ngày gây mệt: -ing.
Customers were ------- with the slow service.|disappointed|disappointing|disappoint|disappointment|Người cảm thấy: -ed.
Wong & Sons is a ------- manufacturer of tiles.|leading|led|lead|leads|Cụm cố định "leading manufacturer".
Please return the ------- form by Friday.|completed|completing|complete it|completes|Mẫu đơn đã được điền.
The company is looking for ------- young designers.|promising|promised|promise|promises|Cụm cố định "promising": triển vọng.`,
`The workshop begins ------- 9 A.M. sharp.|at|on|in|by means|Giờ cụ thể dùng "at".
The new branch will open ------- March.|in|on|at|until|Tháng dùng "in".
The contract was signed ------- May 3.|on|in|at|within|Ngày cụ thể dùng "on".
The bank is located ------- the library and the post office.|between|among|throughout|during|"Between" A "and" B.
We have been waiting ------- two hours.|for|since|during|by|"For" + khoảng thời gian.
Guests should arrive ------- to the ceremony to find a seat.|prior|before|early than|advance|Cụm "prior to": trước.`,
`She is familiar ------- this type of software.|with|to|of|for|Familiar with.
The team consists ------- six engineers.|of|in|with|from|Consist of.
Mr. Yang specializes ------- tax law.|in|on|at|for|Specialize in.
The rain prevented us ------- finishing the work.|from|of|to|with|Prevent + O + from + V-ing.
We replaced the old chairs ------- new ones.|with|by|to|for|Replace A with B.
Please respond ------- this email by Monday.|to|for|at|with|Respond to.`,
`Both the lobby ------- the parking lot will be cleaned.|and|or|nor|but|Cặp both ... and.
The manager is neither in her office ------- in the meeting room.|nor|or|and|but|Cặp neither ... nor.
Call us today, ------- visit our Web site for details.|or|nor|so|yet also|Hai lựa chọn: gọi hoặc vào web.
The product is expensive, ------- it sells very well.|yet|so|or|nor|Hai ý đối lập: đắt nhưng bán chạy.
Decide whether to fly ------- take the train.|or|and|but|nor|Cặp whether ... or.
The office was closed, ------- I left the package with a neighbor.|so|or|nor|either|Nguyên nhân rồi tới kết quả.`,
`------- the store was crowded, we were served quickly.|Although|Despite|Because of|During|Sau là mệnh đề, ý đối lập.
The flight was canceled ------- of the storm.|because|due|since|although|Cụm "because of".
The phone rang ------- Ms. Ngo was giving her speech.|while|during|despite|until after of|Sau là mệnh đề đang diễn ra.
------- arrival, guests receive a welcome drink.|Upon|Once|While|As soon as|Sau là danh từ "arrival": upon.
You cannot enter the lab ------- a badge.|without|unless|although|because|Sau là danh từ "a badge": without.
Bring a jacket ------- it gets cold.|in case|in case of|despite|due to|Sau là mệnh đề: in case.`,
`The hotel was full. -------, we stayed with friends.|Therefore|Nevertheless|Likewise|For instance|Khách sạn đầy nên ở nhà bạn: kết quả.
The camera is small. -------, it takes excellent pictures.|Nevertheless|Therefore|For example|As a result|Nhỏ nhưng chụp đẹp: đối lập.
Many services are free. -------, there is no charge for parking.|For example|However|Otherwise|Instead|Đưa ví dụ cho ý miễn phí.
First, fill out the form. -------, take it to the front desk.|Then|However|Otherwise|In contrast|Trình tự thời gian.
Ms. Dang is an excellent writer. -------, she speaks four languages.|Moreover|However|Otherwise|Instead|Bổ sung thêm một điểm tốt.
Sales in Asia grew. -------, sales in Europe fell.|In contrast|Therefore|For example|In addition to|Hai kết quả trái ngược.`,
`The engineer ------- designed this bridge won an award.|who|whose|which|whom|Thay cho người, làm chủ ngữ của "designed".
We visited a factory ------- produces glass bottles.|that|who|where|whose|Thay cho vật, làm chủ ngữ của "produces".
The author ------- book became a film will speak tonight.|whose|who|that|which|Sau là danh từ "book": sở hữu.
Monday is the day ------- new members are welcomed.|when|which|who|whose|Mệnh đề sau đã đủ thành phần, chỉ thời gian.
The company has six offices, two of ------- are in Asia.|which|them|that|whom|Sau "of", thay cho vật: which.
The client with ------- we met yesterday has signed.|whom|who|that|which|Sau giới từ "with", thay cho người: whom.`,
`The woman ------- next to Mr. Ha is our lawyer.|sitting|sat|sits|is sitting|Rút gọn chủ động, động từ chính là "is".
The items ------- on page 4 are out of stock.|listed|listing|list|are listed|Được liệt kê: V3.
Employees ------- in the sales office will move next week.|working|worked|work|are working|Rút gọn "who work": V-ing.
The book ------- by Ms. Trinh sold very well.|written|writing|wrote|writes|Có "by": V3.
He was the only candidate ------- all the requirements.|to meet|meets|met by|meeting of|The only + N + to V.
We received an email ------- us to a conference.|inviting|invited|invites|invitation|Có tân ngữ "us": V-ing.`,
`------- at the airport, Mr. Lam called his office.|Arriving|Arrived|Arrive|Arrival|Ông Lam chủ động đến: V-ing.
------- with last year, profits are higher.|Compared|Comparing|Compare|Comparison|Lợi nhuận được so sánh: cụm "Compared with".
Please read the terms before ------- the agreement.|signing|signed|sign|signature|Before + V-ing.
Unless otherwise -------, all meetings are held in Room 2.|noted|noting|note|notes|Cụm cố định "unless otherwise noted".
The road was closed, ------- long delays.|causing|caused|causes|cause|Chỉ kết quả ở cuối câu.
While ------- for the bus, she read the report.|waiting|waited|wait|waits|While + V-ing.`,
`This printer is ------- expensive than the other one.|less|least|little|fewer|Less + tính từ + than.
Of the three plans, this one is the -------.|cheapest|cheaper|cheap|cheaply|So sánh nhất trong ba.
The new system responds ------- than the old one.|more quickly|quickly|most quickly|quick|Bổ nghĩa cho "responds", có "than".
Our service is as ------- as that of larger hotels.|good|better|best|well|As + tính từ gốc + as, sau "is".
This is the ------- meeting we have ever had.|longest|longer|long|length|The -est + S have ever V3.
The second floor is ------- quieter than the first.|even|very|too|so|"Even" nhấn mạnh so sánh hơn.`,
`If you order today, you ------- free shipping.|will receive|received|would have received|receiving|Loại 1: hiện tại đơn, will + V.
If I ------- you, I would accept the offer.|were|am|will be|have been|Loại 2: were.
The refund will be issued ------- the item is unused.|provided that|regardless of|unless of|in spite of|"Với điều kiện là" + mệnh đề.
Had the package been labeled, it ------- on time.|would have arrived|will arrive|arrives|has arrived|Loại 3 đảo ngữ.
------- you require a receipt, please ask the cashier.|Should|Would|Had|Were|"Should you" = nếu bạn.
If the weather is bad, please ------- at home.|work|works|worked|working|Vế chính là câu mệnh lệnh.`,
`Mr. Khan announced ------- the office would be closed.|that|what|which|whom|Mệnh đề sau đủ thành phần: that.
We do not know ------- the package was sent.|where|whom|what|which|Hỏi nơi gửi đến.
------- she said at the meeting surprised everyone.|What|That|Which one|Whether|"Said" thiếu tân ngữ: what.
The question is ------- we can finish on time.|whether|what|which|who|Liệu có kịp không: whether.
Please explain ------- the order was delayed.|why|what|who|which|Hỏi lý do, mệnh đề sau đủ thành phần.
Choose ------- color you like best.|whichever|whoever|however|wherever|Bất kỳ màu nào: whichever + N.`,
`------- members may bring one guest.|All|Every|Each|Much|Danh từ số nhiều "members".
There are only a ------- seats left.|few|little|many|much|A few + N đếm được số nhiều.
We do not have ------- time before the deadline.|much|many|few|several|"Time" không đếm được.
Each ------- must wear a badge.|visitor|visitors|visiting|visits|Each + N số ít.
Some tables are reserved, but ------- are available.|others|other|another|the other|"Others" đứng một mình: những cái khác.
------- of the information on the form is incorrect.|Some|Few|Many|Several|"Information" không đếm được: some.`,
`Attached ------- the files you requested.|are|is|be|being|Chia theo "the files" phía sau.
Not only ------- late, but he also forgot the tickets.|was he|he was|he is|were he|"Not only" đầu câu nên đảo ngữ.
The suitcase is too heavy -------.|to carry|carrying|carry|carried|Too + tính từ + to V.
We have ------- chairs for everyone.|enough|too|so|such|Enough + danh từ.
This model is ------- longer available.|no|not|none|never|Cụm "no longer": không còn nữa.
I would rather walk ------- wait for the bus.|than|to|as|or than|Would rather V than V.`,
`The bank will ------- new security measures.|implement|inform|arrive|consist|Cụm "implement measures".
Ms. Uy will ------- responsibility for the project.|assume|summon|consume|presume|Cụm "assume responsibility".
Please ------- attention to the safety signs.|pay|make|do|give out|Cụm "pay attention to".
The sale will take ------- this weekend.|place|part|time off|care|Cụm "take place": diễn ra.
All visitors are invited to take ------- in the contest.|part|place|charge|effect|Cụm "take part in": tham gia.
The new rules take ------- on July 1.|effect|place of|part|turn|Cụm "take effect": có hiệu lực.`,
`Mr. Bui will ------- his hand if he has a question.|raise|rise|arise|arouse|Có tân ngữ "his hand": raise.
We can ------- you a laptop during your visit.|lend|borrow|rent from|loan to|Cho ai mượn: lend + người + vật.
The company won three ------- awards.|successive|successful|success|succeed|Ba giải liên tiếp.
Please contact the ------- department about your salary.|personnel|personal|person|personally|Phòng nhân sự.
There was a ------- increase in sales.|considerable|considerate|considering|consider|Mức tăng đáng kể.
Guests may ------- the building from the east side.|enter|enter to|enter into the|entrance|"Enter" + tân ngữ, không cần giới từ.`,
`Ms. Duong's ------- to the project was greatly appreciated.|contribution|contribute|contributing it|contributed|Sau sở hữu cách cần danh từ.
The client has not ------- to our last email.|responded|answered|informed|contacted|"Respond to". Ba từ còn lại không đi với "to".
Customers can track ------- orders online.|their|they|them|theirs|Trước danh từ "orders".
The seminar was canceled ------- low enrollment.|due to|because|although|so that|Sau là cụm danh từ.
All the rooms ------- before the guests arrived.|had been cleaned|had cleaned|have cleaned|cleaning|Phòng được dọn, trước một việc quá khứ.
The ------- of the two proposals was accepted.|better|best|good|well|So sánh giữa hai cái: the better of the two.`
];

P2.push(
{t:'Luyện thêm: câu hỏi Wh', ty:0, q:`Who's in charge of the catering?|I believe Mark is handling it.|The food was excellent.|At the banquet hall.|"In charge of": phụ trách. Đáp án nêu tên người.
What's wrong with the copier?|It keeps jamming.|Two copies, please.|The coffee is cold.|"Copier", "copies" và "coffee" là bẫy âm.
Where do we keep the spare batteries?|In the cabinet by the window.|They last for a year.|Yes, please keep it.|Hỏi nơi chốn.
When can I expect a reply?|Within two business days.|I didn't expect that.|By email, usually.|Hỏi thời gian.
Why did you leave your last job?|I wanted to work closer to home.|I left it on the table.|Last Monday.|"Left" là bẫy lặp từ.
How much will the repairs cost?|The mechanic is writing an estimate.|About three days.|In pairs, I think.|Chưa biết giá: gián tiếp. "Pairs" là bẫy âm của "repairs".
Which train goes to the city center?|All of them do.|It rained yesterday.|At the center table.|"All of them" trả lời được cho "which".
Who ordered the vegetarian meal?|The gentleman by the door.|In numerical order.|Fresh vegetables.|Chỉ người, và "order" là bẫy nghĩa.
How far is the hotel from here?|It's a ten-minute walk.|Three nights.|For here, please.|Khoảng cách tính bằng thời gian đi bộ.
What should I bring to the interview?|Just your resume and an ID.|At the head office.|She brought some cake.|Hỏi vật cần mang.`},
{t:'Luyện thêm: Yes/No, lựa chọn, câu đuôi', ty:3, q:`Do you have this shirt in a larger size?|Let me check the stockroom.|It's a large company.|I already washed it.|"Để tôi xem trong kho" là đáp án gián tiếp hay gặp.
Is the elevator working yet?|They're still waiting for a part.|She works upstairs.|Yes, I took the stairs.|Ngụ ý là chưa.
Would you mind opening the window?|Not at all.|It opens at ten.|I've changed my mind.|"Would you mind" đồng ý bằng "Not at all".
Did the samples arrive this morning?|Yes, they're on your desk.|A simple design.|He left this morning.|"Samples" và "simple" là bẫy âm.
Should I print the tickets or just show my phone?|Your phone is fine.|Yes, you should.|Two tickets, please.|Câu "or" phải chọn một phương án.
You're coming to the picnic, aren't you?|I wouldn't miss it.|Sandwiches and fruit.|He came by bus.|"Nhất định sẽ đến".
Has the contract been signed?|The lawyers are still reviewing it.|A road sign.|Yes, I called them.|Ngụ ý là chưa.
Would you like to sit inside or on the terrace?|Wherever there's space.|The site is under construction.|Yes, I like it.|Chỗ nào cũng được.
Can we move the meeting to three o'clock?|I have another appointment then.|The movers are here.|Three people.|Từ chối gián tiếp.
Haven't we met before?|Yes, at the conference in Busan.|Before five o'clock.|The meeting was short.|Câu hỏi phủ định trả lời như câu thường.`},
{t:'Luyện thêm: trần thuật và gián tiếp', ty:5, q:`The client wants to see the plans by noon.|I'll finish them in an hour.|The plane is on time.|It's sunny at noon.|"Plans" và "plane" là bẫy âm.
I'm having trouble opening this file.|Try updating the program.|It opens onto the garden.|A filing cabinet.|Gợi ý cách giải quyết.
The train to Boston has been delayed.|Maybe we should rent a car.|The training was helpful.|I've been to Boston.|Đưa phương án khác.
We're almost out of printer paper.|I ordered more yesterday.|The newspaper is here.|He went out.|Đã xử lý rồi.
Where should I put these boxes?|Didn't Ms. Lane leave instructions?|They're very heavy.|About a dozen.|Hỏi ngược lại, ngụ ý có hướng dẫn sẵn.
This restaurant gets very busy on weekends.|We'd better make a reservation.|The rest is for you.|My weekend was relaxing.|"Restaurant" và "rest" là bẫy âm.
When does the new manager start?|I haven't been told.|She's a great manager.|The car won't start.|"Tôi chưa được báo" gần như luôn hợp lệ.
Who's going to translate the brochure?|We've hired an agency.|It's a late train.|In three languages.|Không ai trong nhóm, đã thuê công ty.
I think we should repaint the lobby.|Do we have the budget for that?|My hobby is painting.|It was painful.|Hỏi lại điều kiện. "Lobby" và "hobby" là bẫy âm.
Why don't you ask Kevin for a ride?|He already left for the day.|Because it's raining.|I ride a bicycle.|Lời gợi ý, và từ chối vì Kevin về rồi.`}
);
[0,1,2,3,4,5].forEach(i=>P2[i].ty=i);

P3.push(
{t:'Luyện thêm: gia hạn thẻ thư viện', s:`M: Hi, I'd like to borrow these two books, but the machine says my card has expired.
W: Let me take a look. Yes, it expired last week. I can renew it for you right now. I just need to see something with your current address.
M: Is a phone bill all right? I have one on my phone.
W: That's fine. By the way, this travel guide is a reference book, so it can't leave the building. But you're welcome to copy a few pages.
M: Oh, I see. Where's the copy machine?
W: It's upstairs, next to the magazines.`,
q:`Where are the speakers?|At a library|At a bookstore|At a post office|At a travel agency|"Borrow these two books", "my card".
What does the woman ask the man to show her?|Proof of his address|A credit card|A receipt|A travel document|"Something with your current address".
What does the woman say about the travel guide?|It must stay in the building|It is out of date|It is very expensive|It has missing pages|"It can't leave the building".`},
{t:'Luyện thêm: sắp xếp tiệc', s:`W: Hi, this is Denise from Alder Accounting. I ordered lunch for thirty people for Thursday, but it looks like forty are coming.
M: That's not a problem, as long as we know by tomorrow. Would you like more of the same dishes?
W: Yes, but could you add some vegetarian options? Several of our new employees don't eat meat.
M: Sure. Our vegetable pasta is very popular. I'll send you a new price by email this afternoon.
W: Great. And please use the side entrance on Thursday. The front steps are being repaired.`,
q:`Why is the woman calling?|To change an order|To complain about a meal|To apply for a job|To cancel an event|Tăng từ 30 lên 40 suất.
What does the woman request?|Meals without meat|A lower price|An earlier delivery|A larger room|"Vegetarian options" = meals without meat.
What does the woman say about the front steps?|They are being repaired|They are slippery|They are too narrow|They are for guests only|"The front steps are being repaired".`},
{t:'Luyện thêm: phản hồi ứng dụng', s:`M: We've received the first reviews of our fitness app. Overall, people like it, but many say it takes too long to sign up.
W: I'm not surprised. We ask for a lot of information at the beginning.
M: Right. What if we only ask for a name and an email address, and collect the rest later?
W: I like that. How soon could your team make the change?
M: It's Tuesday, so... by the end of the week?
W: Perfect. Then I can mention it in Monday's newsletter.`,
q:`What complaint have users made?|Registration is slow|The app is expensive|The exercises are difficult|The app uses too much power|"It takes too long to sign up".
What does the man suggest?|Asking for less information|Lowering the price|Hiring more staff|Adding new exercises|"Only ask for a name and an email address".
What will the woman do on Monday?|Announce a change|Interview customers|Test the app|Meet the man's team|"Mention it in Monday's newsletter".`},
{t:'Luyện thêm: câu ngụ ý ở hiệu ảnh', s:`W: Hello, I'd like to have this photograph framed. It's a gift for my parents.
M: It's lovely. We have wooden and metal frames. For a picture this size, wood starts at sixty dollars.
W: The dark wood would look nice. Could I pick it up on Friday?
M: Well, it's the week before the holidays.
W: Oh, of course. You must have a lot of orders.
M: We do. But if you choose one of the ready-made frames on that wall, you could take it home today.
W: Then let me have a look at those.`,
q:`What does the woman want to buy?|A frame|A camera|A painting|A table|"Have this photograph framed".
What does the man mean when he says, "it's the week before the holidays"?|The order cannot be finished by Friday|The store will be closed|Prices are higher than usual|A sale will begin soon|Bận nhiều đơn nên không kịp thứ sáu.
What will the woman most likely do next?|Look at some products|Call her parents|Pay a deposit|Go to another store|"Let me have a look at those".`},
{t:'Luyện thêm: có bảng, chọn phòng họp', g:`Birch Room — 8 people — no screen
Cedar Room — 12 people — screen
Maple Room — 20 people — screen
Oak Room — 40 people — stage`, s:`M: Rina, have you booked a room for Wednesday's training?
W: Not yet. There will be ten of us, plus the trainer, so eleven.
M: We'll need to show slides, too.
W: Then the smallest room won't work. I'd rather not take one of the big ones, because other teams may need them.
M: Good thinking. Could you also ask the kitchen for some coffee and water?
W: Already done. They'll bring it at half past nine.`,
q:`Look at the graphic. Which room will the woman most likely book?|Cedar Room|Birch Room|Maple Room|Oak Room|11 người, cần màn hình, không lấy phòng lớn: Cedar.
What will take place on Wednesday?|A training session|A job interview|A stage show|A client dinner|"Wednesday's training".
What has the woman already done?|Arranged for drinks|Printed the slides|Contacted the trainer|Cleaned the room|Hỏi bếp cà phê và nước: "Already done".`}
);

P4.push(
{t:'Luyện thêm: tổng đài tự động', s:`W: Thank you for calling Westfield Electric. Our offices are closed for the national holiday and will reopen on Tuesday at eight A.M. If you have lost power at your home or business, press one to speak with our emergency team. To check your account balance or make a payment, press two, or visit our Web site at any time. Please note that our payment address has changed. The new address is printed on the back of this month's bill.`,
q:`Why are the offices closed?|It is a holiday|It is late at night|The power is out|The company is moving|"Closed for the national holiday".
Why should a listener press one?|To report a loss of power|To pay a bill|To change an address|To hear business hours|"If you have lost power ... press one".
What has changed?|A payment address|A phone number|A Web site|A monthly price|"Our payment address has changed".`},
{t:'Luyện thêm: thông báo ở công trường', s:`M: Good morning, team. Before we start, a few reminders. A delivery of steel is coming at ten, so please keep the north gate clear. Second, the city inspector will be here tomorrow morning. She'll check that all ladders and electrical cords are in good condition, so look over your equipment before you go home today. Finally, it's going to be very hot this afternoon. I've put extra water in the trailer, and I want everyone to take a ten-minute break every hour.`,
q:`Who most likely are the listeners?|Construction workers|City inspectors|Truck drivers|Store clerks|Thép, thang, công trường.
What are listeners asked to do before going home?|Check their equipment|Lock the north gate|Load a truck|Sign a form|"Look over your equipment before you go home".
What does the speaker say about the afternoon?|The weather will be hot|A visitor will arrive|Work will end early|The water will be turned off|"It's going to be very hot this afternoon".`},
{t:'Luyện thêm: podcast kinh doanh', s:`W: Welcome back to Smart Steps, the podcast for people who run their own business. Today we're talking about customer reviews. Did you know that most shoppers read reviews before they visit a new store? My guest is Alan Pierce, who owns three toy shops. Last year, Alan started answering every single online review, good or bad, and his sales went up by a quarter. In a moment, he'll tell us how he finds the time. But first, a word about next week's show, which will be recorded live in Portland. Tickets are available on our Web site.`,
q:`Who is the podcast intended for?|Business owners|Parents|Travelers|Web designers|"People who run their own business".
What did Alan Pierce begin doing last year?|Replying to online reviews|Selling toys online|Recording a show|Opening a third shop|"Answering every single online review".
What is special about next week's show?|It will have a live audience|It will be shorter|It will be free|It will have two hosts|Ghi hình trực tiếp và có bán vé.`},
{t:'Luyện thêm: câu ngụ ý của quản lý', s:`M: Hi, Carla. It's Ben at the downtown store. I'm looking at next week's work schedule, and I see that you have only two people on Saturday evening. Carla, the street festival is on Saturday. Last year, people were waiting outside the door until ten o'clock. I know that Jin and Maria asked for extra hours, so you could start with them. Please send me a new schedule before you leave tonight, because I have to post it tomorrow.`,
q:`What is the message mainly about?|A work schedule|A festival ticket|A job opening|A store opening|"Next week's work schedule".
Why does the speaker say, "the street festival is on Saturday"?|To suggest that more staff are needed|To invite the listener to an event|To explain a store closure|To ask for a day off|Lễ hội sẽ đông khách, hai người không đủ.
What does the speaker ask the listener to do today?|Send a revised schedule|Call a customer|Visit the festival|Lock the front door|"Send me a new schedule before you leave tonight".`},
{t:'Luyện thêm: có bảng, dự báo thời tiết', g:`Thursday — Rain — 14°C
Friday — Cloudy — 16°C
Saturday — Sunny — 21°C
Sunday — Windy — 18°C`, s:`W: This is Tara Boyle with your local news at noon. The Spring Garden Fair, which was planned for Thursday, has been moved because of the weather. The fair will now be held on the warmest day of the week, so leave your umbrella at home. More than fifty gardeners will be selling plants and giving advice. Parking near the park is limited, so the city is offering a free shuttle bus from the stadium. And stay with us, because after the sports report, I'll be talking with this year's fair organizer.`,
q:`Look at the graphic. When will the fair be held?|On Saturday|On Thursday|On Friday|On Sunday|Ngày ấm nhất là thứ bảy, 21 độ.
What is the city providing?|Free transportation|Umbrellas|Free plants|Extra parking spaces|"A free shuttle bus from the stadium".
What will the speaker do after the sports report?|Conduct an interview|Read a letter|Give gardening advice|Visit the stadium|"Talking with this year's fair organizer" = phỏng vấn.`}
);

P6.push(
{t:'Luyện thêm: thư mời khảo sát', s:`Dear Valued Customer,

Thank you for your recent stay at the Linden Hotel. We are always looking for ways to improve, and your opinion is [1] to us. Please take a few minutes to complete the online survey [2] the link below. [3]. As a token of our appreciation, everyone who responds by April 30 [4] a voucher for a free breakfast.`,
q:`[1]|important|importance|importantly|import|Sau "is" cần tính từ.
[2]|by using|used|use|to be used|"By" + V-ing: bằng cách dùng.
[3]|It contains only ten questions.|The hotel was sold last year.|Breakfast is served until 10 A.M.|Your reservation has been canceled.|"It" thay cho "the online survey" ở câu trước.
[4]|will receive|received|has received|receiving|Trả lời khảo sát trong tương lai mới nhận.`},
{t:'Luyện thêm: thông báo cắt nước', s:`Notice to residents of Park Lane: Water service will be [1] on Wednesday, May 12, from 9 A.M. to 1 P.M. City workers will be replacing a pipe [2] was damaged during the recent storm. We recommend that you [3] enough water for the morning in advance. [4]. If you still have no water after 2 P.M., please call 555-0177.`,
q:`[1]|interrupted|interrupting|interrupt|interruption|Bị động: will be + V3.
[2]|that|who|whose|where|Thay cho vật "a pipe", làm chủ ngữ của "was damaged".
[3]|store|stores|stored|storing|"Recommend that" + S + V nguyên mẫu.
[4]|The work may finish earlier than planned.|Park Lane is a quiet street.|The storm is expected tomorrow.|Your water bill was paid.|Nối với giờ sửa chữa, và hợp với câu sau về "after 2 P.M.".`},
{t:'Luyện thêm: giới thiệu nhân viên mới', s:`To: All staff
Subject: Welcome, Priya!

I am happy to announce that Priya Nair will be [1] our finance team next Monday. Ms. Nair has more than eight years of experience in accounting. [2], she worked at Holt Industries, where she managed a team of five. [3]. Please stop by the staff lounge at 10 A.M. on Monday [4] her to the company.`,
q:`[1]|joining|joined|join|joins|"Will be" + V-ing.
[2]|Previously|Nevertheless|Otherwise|Instead|Công việc trước đây.
[3]|Her knowledge will be a great help to us.|The finance team has moved to Holt Industries.|We are still looking for an accountant.|The lounge is being painted.|Nối tiếp kinh nghiệm của cô ấy.
[4]|to welcome|welcomed|welcomes|welcoming to|Chỉ mục đích: để chào đón.`}
);

P7.push(
{t:'Luyện thêm: nhãn hướng dẫn sử dụng', s:`CLEARVIEW GLASS CLEANER
Directions: Shake well before use. Spray onto the surface from a distance of 20 centimeters and wipe with a dry cloth. For best results, do not use in direct sunlight, as the liquid may dry too quickly and leave marks.

Caution: Keep out of reach of children. Do not use on painted or wooden surfaces. If the product gets into your eyes, rinse with water for ten minutes and contact a doctor.

Questions? Visit www.clearviewclean.example or call our helpline, Monday to Friday, 9 A.M. to 5 P.M.`,
q:`What should users do first?|Shake the bottle|Wet the cloth|Wash the surface|Open a window|"Shake well before use".
Why should the product not be used in direct sunlight?|It may leave marks|It may catch fire|It may change color|It may smell bad|"May dry too quickly and leave marks".
On what surface can the product be used?|A window|A wooden table|A painted wall|A bookshelf made of wood|Nước lau kính, không dùng cho gỗ và bề mặt sơn.`},
{t:'Luyện thêm: thư xin nghỉ phép', s:`From: Omar Haddad
To: Linda Cheng
Date: September 3
Subject: Time off in October

Hi Linda,

I would like to take five days off, from October 11 to October 15. My sister is getting married in Morocco, and I would like to spend some time with my family.

I know that the Barton report is due on October 14. I plan to finish my section by October 8, and Yuki has agreed to answer any questions while I am away. I have already entered the dates in the online calendar, but the system shows that your approval is needed.

Could you let me know by the end of this week? Flights are getting more expensive every day.

Thanks,
Omar`,
q:`Why does Mr. Haddad want time off?|To attend a wedding|To move to Morocco|To finish a report|To take a course|"My sister is getting married".
What will Yuki do?|Help while Mr. Haddad is away|Approve the request|Write the entire report|Book a flight|"Agreed to answer any questions while I am away".
Why does Mr. Haddad want a quick answer?|Ticket prices are rising|The report is late|The calendar will close|His manager is leaving|"Flights are getting more expensive".
What is suggested about Ms. Cheng?|She is Mr. Haddad's supervisor|She is from Morocco|She works with Yuki's sister|She designed the calendar|Cần sự phê duyệt của bà.`},
{t:'Luyện thêm: bài báo về nông trại', s:`From Parking Lot to Farm

NEWBURY (August 20) — Five years ago, the roof of the Harmon Shopping Center was an empty parking area. Today, it produces nearly 20 tons of vegetables a year.

The rooftop farm is the idea of former engineer Sofia Brandt. "I noticed that nobody parked up there in summer because it was too hot," she says. "But sunlight is exactly what tomatoes need."

Ms. Brandt now employs eleven people and sells most of her vegetables to restaurants within three kilometers. Because the food travels such a short distance, it is usually on a plate within a day of being picked.

Not everything has gone smoothly. Strong winds destroyed much of the first year's crop, and Ms. Brandt had to borrow money to put up glass walls. The loan was paid off last spring, and she is now planning a second farm on the roof of the Newbury train station.`,
q:`What is the article mainly about?|An unusual business|A new shopping center|A parking problem|A restaurant opening|Nông trại trên mái nhà.
What did Ms. Brandt do before starting the farm?|She worked as an engineer|She managed a restaurant|She sold cars|She taught farming|"Former engineer Sofia Brandt".
What is an advantage of the farm's location?|Food reaches customers quickly|The rent is free|There is no wind|Shoppers help pick vegetables|"On a plate within a day of being picked".
Why did Ms. Brandt borrow money?|To protect her plants from the wind|To buy a restaurant|To pay her employees|To build a train station|Gió phá vụ đầu, cô vay tiền dựng tường kính.
What does Ms. Brandt plan to do?|Open another farm|Return to engineering|Sell the business|Repair a parking area|"Planning a second farm".`},
{t:'Luyện thêm: trò chuyện hỗ trợ khách', s:`Support (2:03 P.M.)  Welcome to Lumo Lighting. How can I help?
Greta Falk (2:04 P.M.)  I bought a desk lamp from your online store, and the light goes off after a few minutes.
Support (2:05 P.M.)  I'm sorry to hear that. Is it the Lumo Mini?
Greta Falk (2:05 P.M.)  Yes, in white.
Support (2:07 P.M.)  That model has an energy-saving timer. If you press the button for three seconds, the timer turns off.
Greta Falk (2:09 P.M.)  That did it! I feel silly. There was nothing about this in the box.
Support (2:10 P.M.)  You're not the first. I'll pass that on to our team. Is there anything else?
Greta Falk (2:11 P.M.)  No, that's all. Thanks.`,
q:`What problem does Ms. Falk report?|A lamp turns off by itself|A lamp is the wrong color|A package did not arrive|A button is missing|"The light goes off after a few minutes".
At 2:09 P.M., what does Ms. Falk mean when she writes, "That did it"?|The solution worked|The lamp broke|She has finished her order|She pressed the wrong button|Làm theo hướng dẫn thì đèn hết tắt.
What will the support agent most likely tell the team?|Instructions should be included|The timer should be removed|The lamp is too bright|The price is too high|"There was nothing about this in the box".`},
{t:'Luyện thêm: đoạn kép, quảng cáo và email', s:`[Text 1: Advertisement]
HILLTOP MOVERS — Spring Offer
Moving in April? Book by March 20 and save!
• Studio or one bedroom: $280
• Two bedrooms: $420
• Three bedrooms or more: $600
Weekend moves cost an additional $50. Packing boxes are free with any booking. We serve Hilltop and all towns within 40 kilometers.

[Text 2: Email]
To: bookings@hilltopmovers.example
From: Peter Novak
Date: March 18

Hello,
I would like to book a move from my two-bedroom apartment in Hilltop to a house in Ferndale, about 25 kilometers away. My lease ends on Friday, April 30, but I have to work that day, so Saturday, May 1, would be better if your offer still applies. If not, I will take the Friday off.
I also have a piano. Do your workers have experience with large instruments?
Peter Novak`,
q:`What is indicated about Hilltop Movers?|It provides boxes at no cost|It is closed on weekends|It moves only apartments|It opened this spring|"Packing boxes are free with any booking".
How much will Mr. Novak pay if he moves on Friday, April 30?|$420|$280|$470|$600|Căn hộ hai phòng ngủ, ngày thường: 420 đô la.
Why might Mr. Novak not receive the offer on May 1?|The offer is for moves in April|He wrote too late|Ferndale is too far|He has a piano|"Moving in April?" nên ngày 1 tháng 5 nằm ngoài ưu đãi.
What does Mr. Novak ask about?|The workers' experience|The size of the truck|The cost of insurance|The color of the boxes|"Do your workers have experience with large instruments?"
The word "applies" in the email is closest in meaning to|is valid|requests|puts on|asks for|Ưu đãi còn hiệu lực.`},
{t:'Luyện thêm: đoạn ba, khóa học và đánh giá', s:`[Text 1: Web page]
DALTON COMMUNITY COLLEGE — Evening Courses, Fall Term
C101  Basic Photography — Mondays — Instructor: R. Simms — $150
C204  Business Writing — Tuesdays — Instructor: A. Okafor — $180
C118  Spanish for Travelers — Wednesdays — Instructor: L. Vega — $160
C230  Web Design — Thursdays — Instructor: P. Lindgren — $220
Residents of Dalton receive $20 off any course. Classes begin the week of September 13.

[Text 2: Email]
To: Registration Office     From: Mina Sato     Date: September 2
I signed up for the Monday course, but my work schedule has changed, and I am now free only on Tuesdays and Thursdays. Could I switch to the course taught by Mr. Okafor instead? As I live in Dalton, I believe the discount will still apply.

[Text 3: Review, December 15]
I took this course because I write reports every day at work. Mr. Okafor gives clear, practical advice and returns homework within two days. The classroom was often cold, though, so bring a sweater. I have already signed up for his advanced course in January. — Mina S.`,
q:`Which course did Ms. Sato first sign up for?|Basic Photography|Business Writing|Spanish for Travelers|Web Design|Khóa thứ hai là Basic Photography.
Why did Ms. Sato write to the Registration Office?|To change courses|To request a refund|To complain about a teacher|To ask about parking|"Could I switch to the course taught by Mr. Okafor".
How much did Ms. Sato most likely pay for the Tuesday course?|$160|$180|$150|$200|180 đô la trừ 20 đô la cho cư dân Dalton.
What did Ms. Sato dislike?|The temperature of the room|The amount of homework|The price|The teacher's voice|"The classroom was often cold".
What will Ms. Sato do in January?|Take another course|Start a new job|Move to Dalton|Teach a class|"Signed up for his advanced course in January".`}
);

// Cặp diễn đạt lại: cụm trong bài|cụm trong đáp án
const PARA = `repair the copier|fix a machine
buy a ticket|make a purchase
a 20 percent discount|a reduced price
postpone the meeting|hold an event at a later time
fill out a form|complete some paperwork
free of charge|at no cost
call the supplier|contact a vendor
a coworker|a colleague
the restaurant is fully booked|no tables are available
he is out of town|he is traveling
sign up for a class|register for a course
we are short-staffed|there are not enough workers
send the invoice by email|deliver a bill electronically
the road is closed|a street is not accessible
give a presentation|speak to a group
work overtime|stay late at the office
move to a bigger office|relocate to a larger space
the item is out of stock|a product is unavailable
she was promoted|she received a higher position
look over the report|review a document
take the bus or the train|use public transportation
a receipt or an invoice|proof of purchase
hire an assistant|employ a helper
the shipment is late|a delivery has been delayed
meet face to face|talk in person
extend the deadline|allow more time
lower the cost|reduce expenses
a survey of customers|a request for feedback
open a branch in Seoul|expand to a new location
turn in the proposal|submit a plan
the lights went out|there was a power failure
bring a sandwich and a drink|provide your own lunch
a well-known author|a famous writer
pick up a visitor at the airport|provide transportation for a guest
set up chairs and tables|arrange some furniture
a yearly event|something held annually
take a picture of the room|photograph an area
try a sample of the cake|taste some food
change the password|update login information
every other week|twice a month`;

// Cặp âm dễ nhầm trong Part 1 và 2
const PAIRS = `copy|coffee
walk|work
fair|fear
price|prize
lunch|launch
bill|bell
light|right
file|pile
ship|sheep
cup|cap
seat|sit
fill|feel
contract|contact
collect|correct
glass|grass
long|wrong
fifteen|fifty
thirteen|thirty
fourteen|forty
sixteen|sixty
cart|card
late|rate
plan|plane
hair|air
cost|coast
desk|disk
staff|stuff
bath|bus
train|rain
boat|both
van|ban
vest|best
three|tree
thin|tin
where|when
track|truck
suite|suit
quiet|quite
letter|ladder
lock|rock`;
