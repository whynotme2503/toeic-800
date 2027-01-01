// Nội dung tự soạn, không chép từ đề ETS. Đáp án đúng luôn viết đầu tiên, web tự xáo trộn khi hiện.
const P1 = [
{t:'Người đang làm gì', q:`A woman is pouring coffee into a cup.|Một phụ nữ đang rót cà phê vào cốc|Một phụ nữ đang uống cà phê|Một phụ nữ đang rửa cốc|Một phụ nữ đang mua cà phê|pour = rót
The man is leaning against a railing.|Người đàn ông đang tựa vào lan can|Người đàn ông đang sơn lan can|Người đàn ông đang leo qua lan can|Người đàn ông đang sửa lan can|lean against = tựa vào
They are shaking hands.|Họ đang bắt tay|Họ đang rửa tay|Họ đang giơ tay|Họ đang vỗ tay|shake hands = bắt tay
A customer is trying on a jacket.|Một khách hàng đang mặc thử áo khoác|Một khách hàng đang gấp áo khoác|Một khách hàng đang trả tiền áo khoác|Một khách hàng đang treo áo khoác|try on = mặc thử; wear là trạng thái đã mặc sẵn
Some workers are unloading boxes from a truck.|Vài công nhân đang dỡ thùng khỏi xe tải|Vài công nhân đang chất thùng lên xe tải|Vài công nhân đang mở thùng hàng|Vài công nhân đang lái xe tải|unload = dỡ xuống, load = chất lên
She is kneeling to plant some flowers.|Cô ấy đang quỳ để trồng hoa|Cô ấy đang đứng ngắm hoa|Cô ấy đang cắm hoa vào bình|Cô ấy đang tưới hoa|kneel phát âm /niːl/, chữ k câm`},
{t:'Đồ vật ở đâu', q:`The chairs have been stacked against the wall.|Ghế đã được xếp chồng sát tường|Ghế đang được sơn|Ghế được kê quanh bàn|Ghế đang được chất lên xe|have been + V3: kết quả đã xong, không cần có người trong ảnh
Some bicycles are parked along the curb.|Vài xe đạp được đậu dọc lề đường|Vài người đang đạp xe trên đường|Vài xe đạp đang được sửa|Vài xe đạp được treo trên tường|curb = lề đường
There is a lamp on top of the cabinet.|Có một cái đèn trên nóc tủ|Có một cái đèn trong tủ|Có một cái đèn cạnh tủ|Có một cái tủ dưới gầm bàn|on top of = trên nóc
Plates have been set out on the table.|Đĩa đã được bày ra bàn|Đĩa đang được rửa|Đĩa được cất trong tủ|Đĩa đang được dọn đi|set out = bày ra
The path leads to a building.|Lối đi dẫn tới một tòa nhà|Lối đi đang được lát gạch|Tòa nhà đang được xây|Lối đi bị chặn bởi hàng rào|lead to = dẫn tới
A staircase is being cleaned.|Cầu thang đang được lau dọn|Cầu thang đã được sơn xong|Có người đang đi lên cầu thang|Cầu thang đang được xây|is being + V3: phải có người đang làm việc đó trong ảnh`},
{t:'Câu dễ nghe nhầm', q:`He is putting away some files.|Anh ấy đang cất hồ sơ đi|Anh ấy đang chất đống gạch|Anh ấy đang đọc hồ sơ|Anh ấy đang in hồ sơ|files và piles nghe rất giống nhau
Some people are boarding a bus.|Vài người đang lên xe buýt|Vài người đang xuống xe buýt|Vài người đang đứng trước tấm bảng|Vài người đang rửa xe buýt|board = lên xe, không liên quan tới "tấm bảng"
The woman is reaching for an item on a shelf.|Người phụ nữ đang với lấy món đồ trên kệ|Người phụ nữ đang lắp kệ|Người phụ nữ đang lau kệ|Người phụ nữ đang dán nhãn lên kệ|reach for = với lấy
They are facing a screen.|Họ đang hướng mặt về màn hình|Họ đang lắp màn hình|Họ đang đứng quay lưng vào màn hình|Họ đang rửa mặt|face (v) = hướng về
A man is walking past a fountain.|Người đàn ông đang đi ngang qua đài phun nước|Người đàn ông đang ngồi bên đài phun nước|Người đàn ông đang trèo lên núi|Người đàn ông đang sửa đài phun nước|fountain dễ nhầm với mountain
Trees are casting shadows on the ground.|Cây đổ bóng xuống mặt đất|Cây đang bị đốn|Cây đang được trồng|Lá cây rơi đầy mặt đất|cast a shadow = đổ bóng, rất hay thi`}
];

const P2 = [
{t:'Who, What, Which', q:`Who is leading the training session?|Ms. Carter from Human Resources.|It was very useful.|In conference room B.|Hỏi ai: nghe tên người, chức danh hoặc phòng ban.
What time does the store close?|At nine on weekdays.|It's close to the bank.|Yes, I bought some clothes.|"Close" trong câu sai nghĩa là "gần", và "clothes" là bẫy âm.
Who should I give this form to?|The receptionist downstairs.|I already gave a speech.|From nine to five.|Chức danh là câu trả lời cho "who".
Which printer should we order?|The one with the lowest price.|In alphabetical order.|No, I didn't print it.|Câu hỏi "which" rất hay được đáp bằng "the one ...".
What's the fastest way to the airport?|I'd take the express train.|It departs at noon.|A round-trip ticket.|Trả lời bằng lời khuyên về phương tiện.
Who approved the travel request?|The department head did.|A business trip to Seoul.|Yes, it's approved.|Câu hỏi Wh không trả lời bằng Yes hoặc No.
What did you think of the new logo?|It looks more modern.|I'll log in later.|At the design firm.|"Log in" là bẫy âm của "logo".
Whose laptop is this on the table?|I think it's Daniel's.|A wooden table.|It's fully charged.|"Whose" hỏi của ai.
What floor is the accounting office on?|Take the elevator to the fifth.|He's an accountant.|The floor was cleaned yesterday.|Trả lời gián tiếp nhưng vẫn cho biết tầng.
Which of these designs do you prefer?|Either one is fine with me.|She's a great designer.|Yes, I do.|"Either one is fine" là đáp án đúng quen thuộc.`},
{t:'When, Where', q:`When will the shipment arrive?|Sometime tomorrow morning.|At the loading dock.|By ship and truck.|"At the loading dock" trả lời cho where.
Where did you put the sales report?|It's in the top drawer.|About thirty pages.|Last Thursday.|Hỏi nơi chốn.
When does the museum open?|Not until ten on Sundays.|It's on Park Avenue.|Yes, it's open.|"Not until" là cách trả lời thời gian hay gặp.
Where can I get a visitor's badge?|Check with the security desk.|For two hours.|I visited last week.|Chỉ người hỏi tới nơi khác.
When did the company move here?|About five years ago.|To a larger building.|By moving truck.|Hỏi mốc quá khứ.
Where should we hold the company picnic?|How about Riverside Park?|In early June.|Sandwiches and salad.|Trả lời bằng một câu đề xuất.
When is the proposal due?|I thought you already submitted it.|It was a good proposal.|At the head office.|Trả lời gián tiếp: tưởng bạn nộp rồi.
Where's the nearest pharmacy?|There's one across the street.|A prescription from my doctor.|Until eight tonight.|Hỏi nơi chốn.
When are we interviewing the candidates?|Didn't you get the schedule?|The interview went well.|Three candidates.|Hỏi ngược lại, ngụ ý lịch đã được gửi.
Where will the trade show be held this year?|They haven't announced it yet.|In November.|We sold everything.|"Chưa công bố" gần như luôn hợp lệ với câu hỏi Wh.`},
{t:'Why, How', q:`Why is the cafeteria closed today?|Because they're painting the walls.|It opens at eleven.|The coffee is good.|Hỏi lý do.
How did you hear about this position?|Through a friend who works here.|I can hear you clearly.|It's a full-time job.|"Hear" lặp lại là bẫy.
How long does the flight take?|Just over three hours.|About 500 kilometers.|Take your passport.|Hỏi thời lượng.
Why don't we take a short break?|Good idea, I need some coffee.|Because it was broken.|It took an hour.|"Why don't we" là lời rủ, không hỏi lý do.
How many people signed up for the workshop?|At least twenty.|The sign is over there.|In the workshop.|Hỏi số lượng.
Why was the meeting moved to Friday?|The manager is traveling until then.|Move it to the left.|In meeting room three.|Lý do không nhất thiết có "because".
How often do you back up the files?|Once a week.|In the back office.|About ten files.|Hỏi tần suất.
How do I reset my password?|Click the link on the login page.|Please set the table.|It's been a long time.|Hỏi cách làm.
How was the client dinner last night?|Everyone seemed to enjoy it.|At a French restaurant.|Around seven people.|"How was" hỏi cảm nhận.
Why hasn't the invoice been paid?|Let me check with accounting.|It's two hundred dollars.|Yes, I paid in cash.|"Để tôi hỏi lại" là đáp án an toàn.`},
{t:'Yes/No và câu nhờ vả', q:`Did you finish the budget report?|I'm almost done with it.|A large budget.|Yes, she reported it.|Trả lời không cần Yes/No.
Is there a parking area near here?|There's a garage around the corner.|The park is beautiful.|No, I drove.|"Park" là bẫy âm.
Could you help me move this desk?|Sure, just give me a second.|It's made of wood.|I moved here last year.|Câu nhờ vả: đồng ý.
Has Ms. Wong arrived yet?|Her train was delayed.|The arrival gate.|Yes, they have.|Ngụ ý là chưa. "They" sai chủ ngữ.
Would you like me to print a copy for you?|Thanks, that would be great.|The copier is new.|He likes it too.|Lời đề nghị giúp: cảm ơn và nhận.
Do you know where the supply closet is?|It's next to the break room.|We supply many stores.|Please close it.|Câu hỏi gián tiếp: ý chính nằm ở "where".
Can I borrow your stapler?|I lent it to Paul.|Yes, in the morning.|A box of staples.|Từ chối gián tiếp: đã cho Paul mượn.
Are you going to the trade fair next week?|My manager is sending me.|The fare is ten dollars.|It was fair.|"Fair" và "fare" đồng âm.
Should I email the client now?|Yes, she's waiting to hear from us.|The mail came early.|He is a new client.|Hỏi ý kiến.
Have you tried the new Thai restaurant?|No, is it any good?|I tied it myself.|Thailand is lovely.|"Tried" và "tied" là bẫy âm.`},
{t:'Câu lựa chọn và câu hỏi đuôi', q:`Would you prefer a window or an aisle seat?|An aisle seat, please.|Yes, I would.|The window is broken.|Câu hỏi "or" không trả lời bằng Yes.
Should we meet today or tomorrow?|Either day works for me.|It's nice to meet you.|Yes, we met.|"Either" nghĩa là ngày nào cũng được.
The printer is working now, isn't it?|Yes, the technician fixed it.|She works downtown.|Print it in color.|Câu hỏi đuôi trả lời như câu Yes/No.
You've met our new director, haven't you?|Not yet, is she here today?|In that direction.|The meeting was long.|"Director" và "direction" là bẫy âm.
Do you want to drive or take the train?|I'd rather not drive.|The training starts at ten.|It was a long drive.|Chọn gián tiếp: không muốn lái tức là đi tàu.
This is the last copy of the brochure, isn't it?|There are more in the storage room.|It lasted two hours.|Coffee, please.|Đính chính thông tin.
Are you paying by cash or credit card?|Do you accept mobile payments?|Yes, I'm paying.|The card is for her birthday.|Đưa ra phương án thứ ba.
The seminar doesn't start until three, does it?|No, we have plenty of time.|He started last month.|It was three dollars.|"No" ở đây nghĩa là đúng, chưa bắt đầu.
Is the report for Mr. Hill or Ms. Park?|They both asked for it.|It's up the hill.|Yes, it is.|"Both" là đáp án đúng quen thuộc cho câu lựa chọn.
Shall we eat here or order in?|Let's go out for a change.|In order of size.|Yes, we ate.|Chọn một phương án, "in order" là bẫy.`},
{t:'Câu trần thuật và trả lời gián tiếp', q:`I can't find the key to the meeting room.|Have you asked the front desk?|A very important meeting.|The key points are clear.|Câu than phiền: gợi ý cách giải quyết.
The air conditioner is making a strange noise.|I'll call the maintenance team.|The boys are outside.|It's good shampoo.|"Noise" và "boys" là bẫy âm.
We need more chairs for the presentation.|There are some in the next room.|He chaired the committee.|Thanks for the present.|"Chair" làm động từ nghĩa là chủ trì.
I heard the Chicago office is hiring.|Are you thinking of applying?|The ceiling is higher.|I can't hear you.|"Hiring" và "higher" là bẫy âm.
Who's going to pick up the clients from the airport?|My car is in the repair shop.|At Terminal 2.|They picked the blue one.|Ngụ ý: tôi không đón được.
This software update is taking forever.|Maybe we should restart the computer.|The date is March 3.|I wear it often.|"Update" và "date", "software" và "wear".
Let's review the slides before lunch.|I'm free at eleven.|The view is amazing.|Sandwiches are fine.|Ngụ ý đồng ý và cho giờ.
When will the new catalog be printed?|We're still choosing the photos.|In color, please.|The cat is sleeping.|Ngụ ý là chưa in được sớm.
I think the customers would like a larger size.|That's what the survey said too.|It costs twelve dollars.|He's at the customs office.|Đồng tình kèm bằng chứng.
Isn't Mr. Gupta coming to the dinner?|He had to catch an early flight.|The chicken, please.|It comes with soup.|Ngụ ý là không đến, kèm lý do.`}
];

// Hội thoại: M = nam, W = nữ. Q: câu hỏi|đúng|sai|sai|sai|giải thích
const P3 = [
{t:'Máy in hỏng', s:`W: Hi, this is Laura in Marketing. The printer on our floor has stopped working again.
M: Sorry about that. Is there an error message on the screen?
W: Yes, it says "paper jam," but I've already checked and there's no paper stuck inside.
M: I see. I'm finishing a job on the second floor, but I can be there in about twenty minutes. In the meantime, you can use the printer in the sales department.`,
q:`Why is the woman calling?|To report a broken machine|To order more paper|To schedule a meeting|To ask for a password|"Has stopped working again" được diễn đạt lại thành "a broken machine".
Who most likely is the man?|A technician|A sales manager|A marketing intern|A delivery driver|Anh ấy hỏi lỗi và hẹn tới sửa.
What does the man suggest the woman do?|Use equipment in another department|Restart the computer|Call the manufacturer|Wait until tomorrow|"Use the printer in the sales department". Printer được diễn đạt thành equipment.`},
{t:'Đặt phòng khách sạn', s:`M: Good morning. I have a reservation for three nights starting on Thursday, but I'd like to add one more night.
W: Certainly. May I have your name, please?
M: It's Robert Mills.
W: Thank you, Mr. Mills. Unfortunately, your current room is booked on Sunday, but I could move you to a room on the fifth floor for the last night. It has a view of the lake.
M: That sounds fine. Is there an extra charge for the view?
W: Normally there is, but I'll waive the fee because of the inconvenience.`,
q:`What does the man want to do?|Extend his stay|Cancel a reservation|Change his arrival date|Request a refund|"Add one more night" được diễn đạt lại thành "extend his stay".
What problem does the woman mention?|A room is not available for one night|A payment was not received|The elevator is broken|The restaurant is closed on Sunday|"Your current room is booked on Sunday".
What does the woman offer to do?|Remove an extra charge|Provide a free meal|Send a confirmation email|Carry his luggage|"Waive the fee" nghĩa là miễn phí, tức remove a charge.`},
{t:'Chuẩn bị hội nghị', s:`W: Ken, have you heard back from the convention center about our April conference?
M: Yes, they called this morning. The main hall is available, but it only holds two hundred people.
W: Hmm, we already have two hundred and thirty people registered.
M: They also have a garden area next to the hall. We could set up screens there so everyone can watch the speeches.
W: But what if it rains? April weather is hard to predict.
M: Good point. I'll ask them how much it would cost to rent a large tent.`,
q:`What are the speakers discussing?|A venue for an event|A change in ticket prices|A list of speakers|A travel schedule|Cả đoạn bàn về nơi tổ chức hội nghị.
What is the problem with the main hall?|It is too small|It is too expensive|It is being renovated|It has no screens|Chứa 200 người nhưng đã có 230 người đăng ký.
What will the man ask about?|The price of renting a tent|The weather forecast|The number of guests|The parking area|"How much it would cost to rent a large tent".`},
{t:'Trả hàng', s:`M: Hi, I bought this coffee maker here last week, and it leaks every time I use it.
W: I'm sorry to hear that. Do you have your receipt?
M: I do, but I'd prefer not to get my money back. I really like this model.
W: No problem, I can exchange it for a new one. Let me check if we have any in stock. Actually, we sold the last one yesterday, but our Oak Street store has several.
M: Oak Street is on my way home, so I'll stop by there.
W: Great. I'll call them and ask them to set one aside for you.`,
q:`What is the problem with the coffee maker?|It is leaking|It is missing a part|It is too noisy|It is the wrong color|"It leaks every time I use it".
What does the man want?|A replacement|A refund|A discount|A repair|Anh không muốn lấy lại tiền mà muốn đổi cái mới.
What will the woman do next?|Contact another store|Order a part|Print a receipt|Speak with her supervisor|"I'll call them": gọi cho cửa hàng Oak Street.`},
{t:'Tuyển trợ lý', s:`W: Have you had a chance to look at the applications for the assistant position?
M: I have. I think Julia Ferris is the strongest candidate. She's worked in two law firms.
W: I agree, but she can't start until next month. We need help with the Henderson case right away.
M: What about hiring someone temporary until she's available?
W: That could work. I'll call the staffing agency this afternoon.
M: And I'll let Julia know that we'd like to meet her in person.`,
q:`Where do the speakers most likely work?|At a law firm|At a travel agency|At a hospital|At a bank|"Law firms", "the Henderson case" là manh mối.
What concern does the woman have about Julia Ferris?|She is not available immediately|She lacks experience|Her salary request is too high|She lives far away|"She can't start until next month".
What does the man suggest?|Hiring a temporary worker|Delaying the case|Posting another advertisement|Interviewing by phone|"Hiring someone temporary".`},
{t:'Ba người: dời văn phòng', s:`M: Thanks for meeting with me. As you know, we're moving to the Grant Building at the end of the month.
W: Will our team have enough space for the sample products?
M: Yes, there's a storage room right next to your area. Ana, how is the packing plan going?
W: I've ordered the boxes, and they'll arrive on Wednesday. I'll also send out labels so everyone can mark their own things.
M: Perfect. The movers asked us to have everything packed by the 27th.
W: In that case, I'll email the staff a reminder today.`,
q:`What is the conversation mainly about?|An office relocation|A product launch|A building inspection|A new storage policy|"We're moving to the Grant Building".
What will arrive on Wednesday?|Boxes|Furniture|Sample products|Computers|"I've ordered the boxes, and they'll arrive on Wednesday".
What will be done today?|A reminder will be sent|The movers will visit|Labels will be printed|A lease will be signed|"I'll email the staff a reminder today".`},
{t:'Câu hỏi ngụ ý', s:`M: Mei, are you coming to the product demonstration at four?
W: I'd like to, but have you seen the line of customers downstairs?
M: Oh, is it that busy? I thought the sale ended yesterday.
W: They extended it through the weekend. I told Mr. Davis I'd stay at the register until six.
M: I see. I can record the demonstration for you if you'd like.
W: That would be great. I need to learn the new features before Monday.`,
q:`What does the woman imply when she says, "have you seen the line of customers downstairs"?|She is too busy to attend|She wants the man to go shopping|She is surprised by the prices|She is looking for a customer|Câu hỏi ngụ ý từ chối: khách đông nên không đi được.
What does the woman say about the sale?|It was extended|It ended yesterday|It starts on Monday|It was not successful|"They extended it through the weekend".
What does the man offer to do?|Record a demonstration|Work at the register|Talk to Mr. Davis|Write a manual|"I can record the demonstration for you".`},
{t:'Có bảng kèm theo: chuyến tàu', g:`Train 12 — departs 8:15 — Platform 2
Train 18 — departs 9:05 — Platform 4
Train 24 — departs 9:50 — Platform 1
Train 30 — departs 10:40 — Platform 5`, s:`W: Our client meeting starts at eleven thirty, so which train should we take?
M: The trip takes about an hour and a half. The 9:50 would be too risky.
W: And the 8:15 is a little early for me. I have to drop my son off at school at eight thirty.
M: Then there's only one choice. I'll buy the tickets online now.
W: Thanks. Could you also get a receipt? We need it for the expense report.`,
q:`Look at the graphic. Which platform will the speakers go to?|Platform 4|Platform 2|Platform 1|Platform 5|Loại 9:50 và 8:15, chuyến 10:40 quá muộn. Còn 9:05, sân ga 4.
Why can't the woman take the earliest train?|She must take her child to school|She has another meeting|She lives far from the station|She needs to buy a gift|"Drop my son off at school".
What does the woman ask the man to get?|A receipt|A seat by the window|A map|A newspaper|Để làm báo cáo chi phí.`},
{t:'Thiết kế trang web', s:`W: Hi, Tom. I've looked at the first version of our new Web site, and the colors look great.
M: Thanks. Is there anything you'd like me to change?
W: Well, the page with our lunch menu is hard to read on a phone. Most of our customers look at it on their phones.
M: I can make the text larger and remove some of the pictures.
W: Keep the pictures of the desserts, though. People love those.
M: Sure. I'll send you a revised version by Thursday.`,
q:`Where does the woman most likely work?|At a restaurant|At a phone store|At a printing company|At an art gallery|"Our lunch menu", "desserts".
What problem does the woman mention?|A page is difficult to read|Some prices are wrong|The site loads slowly|A photo is missing|"Hard to read on a phone".
What will the man do by Thursday?|Send an updated design|Take new photographs|Visit the business|Test a payment system|"Send you a revised version".`},
{t:'Dự án trễ hạn', s:`M: Sandra, I just got off the phone with the supplier. The tiles for the hotel lobby won't get here until the fifteenth.
W: That's a week late. The hotel wants to reopen on the twentieth.
M: I know. We could ask another supplier, but their tiles are a slightly different shade.
W: The owner was very specific about the color. Let's not risk it.
M: Then we should finish the guest rooms first and do the lobby at the end.
W: That makes sense. I'll revise the work schedule and share it with the crew this afternoon.`,
q:`What industry do the speakers most likely work in?|Construction|Tourism|Fashion|Shipping|Lát gạch, tổ thợ (crew), tiến độ thi công.
Why does the woman reject using another supplier?|The color would not match|The price is too high|The supplier is not reliable|The delivery would be slower|"The owner was very specific about the color".
What will the woman do this afternoon?|Update a schedule|Meet with the hotel owner|Order more tiles|Clean the guest rooms|"Revise the work schedule" = update a schedule.`}
];

const P4 = [
{t:'Lời nhắn thoại', s:`W: Hello, Mr. Ramos. This is Dr. Patel's dental office calling to remind you of your appointment tomorrow at two o'clock. Please arrive fifteen minutes early to fill out a new patient form. Also, our usual parking lot is closed for repairs this week, so please use the garage on Elm Street. If you need to reschedule, call us before five P.M. today.`,
q:`What is the purpose of the message?|To confirm an appointment|To announce new hours|To request a payment|To offer a discount|"Remind you of your appointment".
Why should the listener arrive early?|To complete some paperwork|To find a seat|To speak with the dentist|To avoid traffic|"Fill out a new patient form" = complete paperwork.
What does the speaker say about the parking lot?|It is temporarily closed|It is free for patients|It is on Elm Street|It closes at five|Bãi cũ đóng cửa tuần này. Elm Street là nhà xe thay thế.`},
{t:'Thông báo cửa hàng', s:`M: Attention, shoppers. Thank you for visiting Greenway Market. For the next two hours, all fresh fruit is thirty percent off. And don't forget to sign up for our free membership card at the customer service desk. Members receive special discounts every week and a five-dollar coupon on their birthday. The store will close at nine tonight, one hour earlier than usual, because of our yearly inventory check.`,
q:`What is on sale?|Fruit|Bread|Flowers|Kitchen tools|"All fresh fruit is thirty percent off".
What can listeners do at the customer service desk?|Join a membership program|Return an item|Enter a contest|Taste a product|"Sign up for our free membership card".
Why will the store close early?|Workers will count inventory|A holiday is coming|The building will be painted|There is bad weather|"Because of our yearly inventory check".`},
{t:'Giới thiệu diễn giả', s:`W: Good evening, everyone, and welcome to the annual Small Business Association dinner. It's my pleasure to introduce tonight's speaker, Marcus Bell. Mr. Bell opened his first bakery fifteen years ago with only two employees. Today he owns twelve shops across the country. Tonight he'll talk about how to keep good employees, which is a challenge for many of us. After his talk, he'll be signing copies of his new book near the entrance. Please join me in welcoming Marcus Bell.`,
q:`Where is the talk taking place?|At an association dinner|At a bakery opening|At a bookstore|At a job fair|Câu đầu tiên cho biết địa điểm.
What will Mr. Bell speak about?|Retaining staff|Baking techniques|Choosing a location|Writing a book|"How to keep good employees" = retaining staff.
What will happen after the talk?|A book signing|A cooking demonstration|A tour of a shop|A vote|"He'll be signing copies of his new book".`},
{t:'Bản tin giao thông', s:`M: Good morning, this is your seven o'clock traffic update on Radio 88. Drivers heading downtown should expect delays on Highway 6, where two lanes are closed for road construction. The work is expected to continue until Friday. If you can, take Lincoln Avenue instead. And if you're going to tonight's football game, the city is running extra trains from Central Station, so consider leaving your car at home. Stay tuned for the weather after this short break.`,
q:`What is causing delays?|Road construction|An accident|Heavy snow|A parade|"Two lanes are closed for road construction".
What are listeners going to the game encouraged to do?|Take public transportation|Leave early|Buy tickets online|Park at the station|"Extra trains", "leaving your car at home".
What will listeners hear next?|Advertisements|A weather report|A sports interview|Business news|"After this short break": quảng cáo đến trước, rồi mới tới thời tiết.`},
{t:'Hướng dẫn tham quan', s:`W: Welcome to the Harbor Chocolate Factory. My name is Nina, and I'll be your guide today. The tour takes about forty-five minutes. First, we'll watch a short film about the history of the company. Then we'll walk through the production area, where you must wear the hair covers I'm handing out now. Please don't take photographs there, as our machines are specially designed for us. At the end, you can make your own chocolate bar to take home.`,
q:`What will listeners do first?|Watch a film|Put on gloves|Make chocolate|Meet the owner|"First, we'll watch a short film".
What is the speaker giving to the listeners?|Hair covers|Cameras|Maps|Chocolate samples|"The hair covers I'm handing out now".
What is not allowed in the production area?|Taking photographs|Talking loudly|Eating food|Touching the walls|"Please don't take photographs there".`},
{t:'Họp nội bộ', s:`M: Thanks for coming on such short notice. I have some good news. Our delivery app won the regional innovation award. I want to thank everyone who worked late to fix those last-minute problems. Now, because of the award, a lot of people are downloading the app, and our customer support team is receiving twice as many calls. So, for the next two weeks, I'm asking for volunteers from other departments to help answer questions by chat. If you're interested, see Priya after the meeting. She's prepared a short guide.`,
q:`What is the good news?|A product received an award|A new office will open|Profits have doubled|A contract was signed|"Our delivery app won the regional innovation award".
What problem does the speaker mention?|There are too many customer calls|The app has stopped working|Employees are leaving|The budget is limited|"Twice as many calls".
What should interested listeners do?|Talk to Priya|Send an email|Download the app|Write a guide|"See Priya after the meeting".`},
{t:'Quảng cáo', s:`W: Is your garden not getting the attention it deserves? Let Bright Leaf help. For twenty years, Bright Leaf Gardening has designed and cared for gardens all over the Dayton area. What makes us different? We visit your home and create a plan that fits your soil, your budget, and your free time. And this month only, your first visit is free. Go to our Web site to see photos of our work and read what our customers are saying.`,
q:`What kind of business is being advertised?|A gardening service|A home cleaning company|A flower shop|A real estate agency|"Designed and cared for gardens".
What is special about the business?|It makes a plan for each customer|It is open every day|It has the lowest prices|It sells rare plants|Kế hoạch theo đất, ngân sách và thời gian rảnh của từng nhà.
What is offered this month?|A free first visit|A free tool set|Half-price plants|A garden tour|"Your first visit is free".`},
{t:'Sân bay', s:`M: Attention, passengers on Skyline Airways Flight 407 to Denver. Due to a mechanical issue, this flight will now depart from Gate 22 instead of Gate 9. We will be using a different aircraft, and it is slightly smaller. We are therefore looking for three passengers who are willing to take a later flight. In return, you will receive a two-hundred-dollar travel voucher. If you are interested, please speak with the agent at Gate 22. Boarding will begin in approximately thirty minutes.`,
q:`What has changed about the flight?|The gate|The destination|The flight number|The ticket price|"Depart from Gate 22 instead of Gate 9".
Why is the airline looking for volunteers?|The new plane has fewer seats|The crew is late|The weather is bad|The luggage is too heavy|Máy bay khác nhỏ hơn nên thiếu chỗ.
What will volunteers receive?|A travel voucher|A hotel room|A free meal|An upgraded seat|"A two-hundred-dollar travel voucher".`},
{t:'Câu ngụ ý trong bài nói', s:`W: Before we finish, let's talk about the spring catalog. The photographs are beautiful, and the layout is easy to follow. But look at page twelve. Would you know how much the jacket costs? I've counted six pages with the same issue. The printer needs the final files on Wednesday, so we don't have much time. Leo, could you go through every page tonight and make a list? Then the rest of us can correct them together tomorrow morning.`,
q:`What does the speaker imply when she says, "Would you know how much the jacket costs"?|A price is missing|A jacket is too expensive|A customer asked a question|The listeners should buy a jacket|Ý chê: nhìn trang 12 không thấy giá.
What will happen on Wednesday?|Files will be sent to a printer|A photo shoot will take place|The catalog will be mailed|A sale will begin|"The printer needs the final files on Wednesday". Printer ở đây là nhà in.
What is Leo asked to do?|Check every page|Take new photos|Call the printer|Design a cover|"Go through every page tonight and make a list".`},
{t:'Có bảng kèm theo: lịch hội thảo', g:`Room A — Online Marketing — Dana Cole
Room B — Managing Time — Victor Hsu
Room C — Public Speaking — Ruth Adler
Room D — Team Building — Omar Said`, s:`M: Good morning, and welcome to the Career Skills Conference. Before the workshops begin, I have two announcements. First, Ruth Adler is not feeling well today, so her workshop has been canceled. If you were planning to attend it, you're welcome to join any other session. Second, the Managing Time workshop is very popular, so it will be moved to the main auditorium. Lunch will be served at noon in the garden. Please keep your name tag on, because you'll need it to enter the lunch area.`,
q:`Look at the graphic. Which workshop has been canceled?|Public Speaking|Online Marketing|Managing Time|Team Building|Ruth Adler phụ trách Public Speaking ở phòng C.
Why will a workshop be moved?|Many people want to attend it|The room is being cleaned|The speaker asked for a screen|The lights are not working|"Is very popular" nên chuyển sang hội trường lớn.
What do listeners need for lunch?|A name tag|A ticket|Cash|A reservation number|"You'll need it to enter the lunch area".`}
];

const P6 = [
{t:'Email: lịch bảo trì', s:`To: All tenants
From: Building Management
Subject: Elevator maintenance

Please be advised that the east elevator will be out of service on Saturday, March 6. Technicians will [1] the motor and the doors. The work is expected to last from 8 A.M. to 4 P.M. [2], tenants may use the west elevator or the stairs. [3]. We apologize for any [4] this may cause.`,
q:`[1]|inspect|inspecting|inspection|inspected|Sau "will" là động từ nguyên mẫu.
[2]|During this time|As a result of this|In conclusion|On the contrary|Nối về khoảng thời gian sửa từ 8 giờ đến 4 giờ.
[3]|The west elevator will operate as usual.|The building was constructed in 1985.|Rent is due on the first of the month.|We are hiring new technicians.|Câu trước vừa nhắc thang phía tây, câu này nối tiếp ý đó.
[4]|inconvenience|inconvenient|inconveniently|inconvenienced|Sau "any" cần danh từ.`},
{t:'Thư: chúc mừng trúng tuyển', s:`Dear Ms. Alvarez,

We are pleased to offer you the position of Assistant Editor at Northfield Press. Your interview was [1], and the whole team was impressed by your writing samples. Your first day will be Monday, April 5. [2]. Please review the attached contract and return a signed copy [3] March 20. If you have any questions, do not hesitate to contact me. We look forward to [4] with you.`,
q:`[1]|outstanding|outstandingly|outstood|stand out|Sau "was" cần tính từ.
[2]|A short orientation will begin at 9 A.M. that day.|The position has already been filled.|We regret that we cannot meet you.|Our books are sold in many countries.|"That day" nối với ngày đi làm đầu tiên ở câu trước.
[3]|by|until|since|for|Hạn chót của hành động làm một lần: by.
[4]|working|work|worked|be working|"Look forward to" + V-ing.`},
{t:'Thông báo: quán cà phê', s:`Sunrise Café is growing! After ten years on Mill Street, we [1] to a larger space at 45 Harbor Road on June 1. The new café has twice as many seats and an outdoor terrace. [2], we will be adding a full lunch menu. To celebrate, we are offering a free pastry with every drink [3] the first week. [4]. We hope to see you there!`,
q:`[1]|will be moving|moved|have moved|were moving|Kế hoạch trong tương lai, ngày 1 tháng 6.
[2]|In addition|However|Instead|Otherwise|Thêm một điểm mới: bổ sung.
[3]|during|while|among|between|"During" + danh từ "the first week".
[4]|No coupon is necessary.|The café closed last winter.|Our chef has left the company.|Parking is not allowed on Mill Street.|Nối tiếp ý tặng bánh: không cần phiếu.`},
{t:'Bài báo ngắn: sáp nhập', s:`BRIGHTON — Coastal Foods announced yesterday that it has [1] acquired Miller Farms, a local producer of organic vegetables. The deal is valued at $14 million. According to Coastal Foods president Helen Cho, all Miller Farms employees will keep [2] jobs. "[3]," said Ms. Cho. The company plans to open two new distribution centers next year, [4] about 120 positions in the region.`,
q:`[1]|successfully|success|successful|succeed|Giữa "has" và "acquired" cần trạng từ.
[2]|their|they|them|theirs|Trước danh từ "jobs" cần tính từ sở hữu.
[3]|Their experience is valuable to us|The price of vegetables has fallen|We have decided not to buy the farm|The weather was poor last year|Giải thích vì sao giữ lại nhân viên.
[4]|creating|created|creates|creation|Rút gọn chỉ kết quả ở cuối câu, còn tân ngữ phía sau.`},
{t:'Email: đơn hàng trễ', s:`Dear Mr. Lindqvist,

Thank you for your order of twelve office chairs. Unfortunately, the chairs you selected are [1] out of stock. We expect a new shipment on May 12. [2]. Alternatively, we can send you a similar model immediately at the same price. Please let us know [3] option you prefer. As an apology for the delay, we have [4] a 10 percent discount to your account.`,
q:`[1]|temporarily|temporary|temporariness|more temporary|Bổ nghĩa cho cụm "out of stock": trạng từ.
[2]|Your order would be delivered two days later.|We no longer sell office furniture.|The chairs were delivered yesterday.|You may pick up your refund today.|Nối với ngày hàng về, và "Alternatively" phía sau cần phương án thứ nhất ở đây.
[3]|which|whose|that|who|Chọn giữa hai phương án: which option.
[4]|applied|apply|applying|application|"Have" + V3.`},
{t:'Chính sách công ty: làm từ xa', s:`Starting on September 1, full-time employees may work from home up to two days per week. Employees who wish to participate must [1] a request form to their supervisor. Requests will be [2] on the basis of job duties and team needs. [3]. For example, staff who assist customers in person may not be eligible. Employees working from home are expected to be [4] by phone and email during regular business hours.`,
q:`[1]|submit|depend|arrive|respond|Submit + a form là cụm cố định.
[2]|evaluated|evaluating|evaluation|evaluate|Bị động: will be + V3.
[3]|Not all positions qualify for this program.|The policy ended last year.|The cafeteria will be closed.|Supervisors enjoy working in teams.|"For example" phía sau đưa ví dụ về vị trí không đủ điều kiện.
[4]|available|avail|availability|availably|Sau "be" cần tính từ.`}
];

const P7 = [
{t:'Tin nhắn nhóm', s:`Hana Ito (9:12 A.M.)  Good morning. Is anyone already at the convention center?
Paul Reyes (9:14 A.M.)  I am. Our booth is set up, but the box with the brochures is not here.
Hana Ito (9:15 A.M.)  I still have it in my car. I'm stuck in traffic on the bridge.
Paul Reyes (9:16 A.M.)  Don't worry. The doors don't open to visitors until ten.
Hana Ito (9:17 A.M.)  Good. I should be there in twenty minutes. Can you meet me at the back entrance? The box is heavy.
Paul Reyes (9:18 A.M.)  Will do.`,
q:`Why is Ms. Ito delayed?|She is in heavy traffic|She forgot a box|She went to the wrong place|Her car will not start|"I'm stuck in traffic on the bridge".
At 9:16 A.M., what does Mr. Reyes mean when he writes, "Don't worry"?|There is still enough time|He has extra brochures|The event has been canceled|He will drive the car|Lý do ở câu kế: 10 giờ mới mở cửa.
What will Mr. Reyes most likely do next?|Help carry a box|Open the doors|Print brochures|Call a taxi|Cô nhờ ra cửa sau vì thùng nặng, anh trả lời "Will do".`},
{t:'Thông báo thư viện', s:`RIVERTON PUBLIC LIBRARY
Notice to Visitors

The second-floor reading room will be closed from October 4 to October 15 while new lighting is installed. During this period, the computers normally located in that room will be available on the first floor, next to the children's section. Because space is limited, computer use will be restricted to one hour per person.

Books held on the second floor can still be requested at the information desk. A staff member will bring them to you, usually within fifteen minutes.

The library's opening hours will not change.`,
q:`Why will the reading room be closed?|New lights will be put in|The floor is being cleaned|Computers will be replaced|An event will be held|"While new lighting is installed".
What is indicated about the computers?|They will be moved temporarily|They are only for children|They are out of order|They must be reserved|Chuyển xuống tầng 1 trong thời gian này.
What can visitors do at the information desk?|Ask for books from the second floor|Pay a fee|Register for a class|Extend their computer time|"Books held on the second floor can still be requested".`},
{t:'Quảng cáo việc làm', s:`SALES ASSOCIATE — Peak Outdoor Gear, Denver

Peak Outdoor Gear is looking for a friendly and energetic sales associate for our downtown store.

Duties: greet customers, answer questions about hiking and camping equipment, and keep the sales floor tidy.

Requirements: a high school diploma and the ability to lift up to 20 kilograms. Weekend availability is a must. Previous sales experience is a plus, but we provide two weeks of paid training.

Benefits: a 30 percent employee discount and health insurance after three months.

To apply, bring your resume to the store at 210 Canyon Street and ask for Mr. Doyle. Please do not email or call.`,
q:`What is a requirement of the position?|Working on weekends|A university degree|Two years of experience|A driver's license|"Weekend availability is a must".
What is mentioned about training?|Employees are paid for it|It lasts three months|It takes place online|It is only for managers|"Two weeks of paid training".
How should applicants apply?|In person|By email|By telephone|Through a Web site|Mang hồ sơ tới cửa hàng, không email và không gọi.
What will employees receive after three months?|Health insurance|A pay raise|A store discount|Free equipment|"Health insurance after three months".`},
{t:'Email xin lỗi khách', s:`From: service@bellatableware.com
To: g.thornton@mailbox.com
Date: November 8
Subject: Order 55721

Dear Ms. Thornton,

Thank you for contacting us about your recent order. We are sorry to learn that two of the eight plates arrived broken. We take great care in packing our products, and we have reported the problem to our shipping company.

Two new plates were sent to you this morning by express delivery and should arrive on November 10. You do not need to return the damaged ones. In addition, we have added a $15 credit to your account, which you can use toward any purchase before the end of the year.

Sincerely,
Ian Foster, Customer Service`,
q:`Why did Mr. Foster write the email?|To respond to a complaint|To promote a new product|To request a payment|To confirm an address|Khách báo đĩa bị vỡ, anh viết để xử lý.
What should Ms. Thornton do with the broken plates?|Keep or throw them away|Send them back|Take them to a store|Photograph them|"You do not need to return the damaged ones".
What is true about the credit?|It expires at the end of the year|It is worth $50|It applies only to plates|It was sent by mail|"Before the end of the year".`},
{t:'Bài báo: xe đạp công cộng', s:`City Bikes Roll Into Year Two

LAKEWOOD (May 3) — When Lakewood introduced its bike-sharing program last spring, many residents doubted it would last. — [1] — One year later, the program has over 9,000 registered members, three times the number the city had predicted.

"We thought tourists would be our main users," said program director Elena Voss. — [2] — "Instead, it is commuters who ride most often, especially between the train station and the business district."

The success has brought challenges. On weekday mornings, the stations near the train line are often empty by 8 o'clock. — [3] — To solve this, the city will add 200 bikes and six new stations in July. — [4] — Annual membership will remain $60.`,
q:`What is the article mainly about?|The growth of a public service|The opening of a train station|A bicycle race|A rise in tourism|Chương trình xe đạp công cộng lớn nhanh hơn dự kiến.
What does Ms. Voss say about the users?|Most are people going to work|Most are tourists|Most are students|Most live near the lake|"It is commuters who ride most often".
What will happen in July?|More bikes will be added|Prices will increase|A director will be hired|A station will close|"Add 200 bikes and six new stations".
In which position does the sentence best belong? "Some riders have complained about long waits."|[3]|[1]|[2]|[4]|Ngay sau ý các trạm hết xe lúc 8 giờ và trước "To solve this".`},
{t:'Biên bản nhớ nội bộ', s:`MEMO
To: All employees
From: Grace Lim, Office Manager
Date: January 11
Re: Visitor sign-in

Beginning next Monday, we will use a new electronic system to register visitors. The paper logbook at the front desk will no longer be used.

If you are expecting a guest, please enter the person's name and arrival time in the system at least one day in advance. The system will then send your guest an email with a code. At the front desk, the guest simply scans the code to print a badge.

Guests without a code can still be admitted, but you will have to come to the front desk to meet them. A demonstration will be held in Room 3 this Thursday at 2 P.M. Attendance is optional.`,
q:`What is the purpose of the memo?|To explain a new procedure|To announce a visitor|To report a security problem|To introduce an employee|Cách đăng ký khách mới.
What must employees do before a guest arrives?|Enter information in a system|Print a badge|Sign a logbook|Email Ms. Lim|"Enter the person's name and arrival time".
What happens if a guest does not have a code?|An employee must meet the guest|The guest must leave|The guest pays a fee|The guest calls Ms. Lim|"You will have to come to the front desk to meet them".
What is indicated about the demonstration?|Employees may choose whether to attend|It will take place on Monday|It is for visitors|It will be recorded|"Attendance is optional".`},
{t:'Trang web: lớp nấu ăn', s:`THE OPEN KITCHEN — Evening Cooking Classes

Learn to cook from professional chefs in a relaxed setting. All classes run from 6:30 to 9:00 P.M. and include dinner, recipes, and an apron to take home.

• Fresh Pasta (Tuesdays) — $65
• Vietnamese Favorites (Wednesdays) — $70
• Bread Basics (Thursdays) — $55
• Cooking for Two (Fridays) — $120 per pair

Classes are limited to twelve people, so early registration is recommended. Cancellations made at least 48 hours before class will be refunded in full. After that, you may send a friend in your place, but no refund will be given.

Private classes for companies can be arranged by calling 555-0142.`,
q:`What is included in the price of each class?|A meal|A cookbook|A set of knives|Transportation|"Include dinner, recipes, and an apron".
Which class is the least expensive?|Bread Basics|Fresh Pasta|Vietnamese Favorites|Cooking for Two|55 đô la.
What can a person do who cancels one day before class?|Send someone else|Receive a full refund|Change to another class|Pay half price|Dưới 48 giờ thì không hoàn tiền nhưng có thể nhờ bạn đi thay.
Why should a reader call the number?|To arrange a company event|To register for pasta class|To cancel a class|To speak with a chef|"Private classes for companies".`},
{t:'Thư: gia hạn hợp đồng thuê', s:`Dear Mr. Osei,

Your lease for Apartment 4C will expire on August 31. You have been an excellent tenant, and we would be delighted if you chose to stay.

Should you wish to renew for another year, the monthly rent will be $1,240, an increase of $40. Tenants who sign a two-year lease will keep their current rate. Please note that the cost of heating, which is now included in the rent, will be billed separately from September 1 in either case.

Kindly inform us of your decision no later than July 15. If we do not hear from you by then, we will assume that you plan to move out and will begin showing the apartment to prospective tenants.

Sincerely,
Dorothy Klein
Klein Property Management`,
q:`How much is Mr. Osei's rent now?|$1,200|$1,240|$1,280|$40|1.240 là giá mới, đã tăng 40. Hiện tại là 1.200.
What is an advantage of the two-year lease?|The rent will not go up|Heating will be free|The apartment is larger|A deposit is not needed|"Will keep their current rate".
What will change on September 1 for all tenants?|Heating will be charged separately|The building will be sold|Parking will cost more|The office will move|"Billed separately ... in either case".
The word "assume" in paragraph 3 is closest in meaning to|suppose|accept|pretend|take over|Ở đây "assume" nghĩa là cho rằng.`},
{t:'Bài đánh giá sản phẩm', s:`★★★★☆ Almost perfect
Reviewed by Yusuf K. on February 19

I bought the Traveler 30 backpack for a three-week business trip, and it did not disappoint. It fits under an airplane seat, yet it held my laptop, documents, and clothes for four days. The material is clearly durable: after a dozen flights, there isn't a scratch on it. I was also caught in a storm in Lisbon, and everything inside stayed dry.

My only complaint is the side pocket, which is too narrow for a standard water bottle. I had to carry mine by hand. I hope the company addresses this in the next version. Still, at this price, you won't find anything better. I have already ordered a second one for my wife.`,
q:`What does the reviewer suggest about the backpack?|It is waterproof|It is heavy|It comes in several colors|It is too large for airplanes|"Caught in a storm ... everything inside stayed dry".
What does the reviewer dislike?|The size of a pocket|The price|The color|The weight|"The side pocket, which is too narrow".
The word "addresses" in paragraph 2 is closest in meaning to|deals with|speaks to|sends|writes|"Address" một vấn đề nghĩa là xử lý nó.
What has the reviewer recently done?|Purchased another backpack|Returned an item|Written to the company|Moved to Lisbon|"I have already ordered a second one".`},
{t:'Đoạn kép: hội thảo và email', s:`[Text 1: Schedule]
WESTBROOK DESIGN FORUM — Saturday, June 12
9:30   Opening remarks — Hall A
10:00  Color in Small Spaces, Irene Novak — Hall A
11:15  Designing for Hotels, Samuel Brandt — Hall B
1:30   Lighting on a Budget, Keiko Mori — Hall A
2:45   Starting Your Own Studio, Irene Novak — Hall B
Registration: $80 ($60 for students). Lunch is included.

[Text 2: Email]
To: info@westbrookforum.org
From: Carla Jensen
Date: June 9

Hello,
I registered last week and paid $60. I have just learned that my train will not arrive until 11:00, so I will miss the morning talk in Hall A that I was most looking forward to. Will a recording be available? I am also pleased to see that the same speaker will give another talk in the afternoon, and I plan to attend that one.
Also, I do not eat meat. Could you tell me if there will be a suitable meal?
Thank you,
Carla Jensen`,
q:`What is suggested about Ms. Jensen?|She is a student|She is a speaker|She lives in Westbrook|She paid late|Cô trả 60 đô la, là giá sinh viên trong lịch ở văn bản 1.
Which talk will Ms. Jensen miss?|Color in Small Spaces|Designing for Hotels|Lighting on a Budget|Starting Your Own Studio|Buổi sáng ở Hall A, trước 11 giờ: 10:00.
What time is the afternoon talk Ms. Jensen plans to attend?|2:45|1:30|11:15|10:00|Cùng diễn giả Irene Novak, buổi chiều: 2:45.
What does Ms. Jensen ask about?|Food options|Parking|A refund|Hotel rooms|"Could you tell me if there will be a suitable meal?"
What is included in the registration fee?|Lunch|A recording|A book|A train ticket|"Lunch is included" ở văn bản 1.`},
{t:'Đoạn kép: hóa đơn và phản hồi', s:`[Text 1: Invoice]
MAPLE OFFICE SUPPLY          Invoice 3380
Bill to: Dunn & Ross Accounting          Date: March 2
Item                                    Qty     Price
Printer paper (box)            10       $240
Blue folders                         50       $75
Desk lamp, black                 4       $120
Wall calendar                        6       $54
Delivery                                            free*
Total                                                 $489
*Delivery is free for orders over $400.
Returns are accepted within 30 days. Opened boxes of paper cannot be returned.

[Text 2: Email]
To: orders@mapleoffice.com
From: Teresa Dunn
Date: March 5
Subject: Invoice 3380

Our order arrived yesterday, and most of it looks fine. However, we received white lamps instead of the color we ordered. We actually like them, so we will keep them. The calendars, on the other hand, are for last year. Please send the correct ones as soon as possible and tell us how to return these.`,
q:`Why was there no delivery charge?|The order was large enough|The customer is a member|The delivery was late|The store is nearby|Đơn 489 đô la, miễn phí giao hàng khi trên 400.
What will Ms. Dunn do with the lamps?|Keep them|Return them|Paint them|Sell them|"We actually like them, so we will keep them".
What color lamps were ordered?|Black|White|Blue|Brown|Hóa đơn ghi "Desk lamp, black".
How much was paid for the items Ms. Dunn wants to return?|$54|$75|$120|$240|Cô trả lại lịch treo tường: 54 đô la.
What is stated about printer paper?|It cannot be returned after being opened|It is sold in single packs|It was missing|It is discounted|"Opened boxes of paper cannot be returned".`},
{t:'Đoạn ba: chuyến công tác', s:`[Text 1: Email, April 2]
To: Lucas Meyer     From: Joan Whitfield
Lucas, the Osaka factory visit is confirmed for April 20 and 21. Please book a hotel within walking distance of the factory. It must have a meeting room, since we will meet with two suppliers there. Our limit is $160 per night.

[Text 2: Hotel list]
Hotel Sakura — $140 — 5 minutes on foot from the factory — no meeting room
Bay View Inn — $155 — 8 minutes on foot — meeting room for 10
Grand Osaka — $210 — 3 minutes on foot — three meeting rooms
Station Hotel — $120 — 25 minutes by bus — meeting room for 20

[Text 3: Email, April 4]
To: Joan Whitfield     From: Lucas Meyer
Joan, I have booked two rooms for you and Mr. Abbott. The hotel gives a 10 percent discount to guests who stay three nights or more, so if you fly home on April 22 in the evening instead of the morning, you could stay from the 19th and visit our sales office as well. Let me know by Friday, because the plane tickets have not been purchased yet.`,
q:`What is the purpose of the trip?|To visit a factory|To open a sales office|To attend a wedding|To inspect hotels|"The Osaka factory visit is confirmed".
Which hotel did Mr. Meyer most likely book?|Bay View Inn|Hotel Sakura|Grand Osaka|Station Hotel|Đi bộ được, có phòng họp, dưới 160 đô la: chỉ Bay View Inn.
Why is Hotel Sakura unsuitable?|It has no meeting room|It is too expensive|It is too far|It is fully booked|Bảng ghi "no meeting room".
What must a guest do to receive a discount?|Stay at least three nights|Book before Friday|Pay in cash|Reserve two rooms|"Guests who stay three nights or more".
What does Mr. Meyer still need to do?|Buy plane tickets|Reserve hotel rooms|Contact suppliers|Call Mr. Abbott|"The plane tickets have not been purchased yet".`}
];

// Câu chép chính tả, theo cấp độ
const DICT = [
{t:'Câu ngắn', s:[`The meeting starts at nine.`,`Please sign the form.`,`I left my keys on the desk.`,`She works in the sales department.`,`Could you send me the file?`,`The store is closed on Sundays.`,`He missed his flight this morning.`,`We need more chairs in this room.`]},
{t:'Nối âm và nuốt âm', s:[`What are you going to do about it?`,`I should have called you earlier.`,`Let me check it out for you.`,`Did you get a chance to look at it?`,`There's a lot of traffic at this hour.`,`He's in charge of all of our accounts.`,`Could you pick it up on your way home?`,`It turned out a lot better than I expected.`]},
{t:'Số, ngày, giờ', s:[`The train leaves at eight fifteen.`,`Your total comes to forty dollars.`,`The office is on the thirteenth floor.`,`We received thirty applications last week.`,`The sale ends on May twenty first.`,`The conference will last three and a half days.`,`Call extension four oh two for help.`,`Prices went up by fifteen percent.`]},
{t:'Câu Part 2', s:[`When will the new catalog be ready?`,`Who's responsible for ordering supplies?`,`Why don't we take a taxi instead?`,`Haven't you finished the report yet?`,`Would you rather meet in the morning?`,`How often does the bus come?`,`You've already booked the room, haven't you?`,`I'm not sure where the extra paper is kept.`]},
{t:'Câu Part 3', s:[`I'm calling to confirm my reservation for Friday night.`,`The supplier told us the parts would be a week late.`,`I'd be happy to show you around the building.`,`We might have to hire some temporary workers.`,`Let's ask the client if the color is acceptable.`,`I'll email everyone a reminder this afternoon.`,`The projector in the conference room isn't working.`,`Would it be possible to move the deadline back?`]},
{t:'Câu Part 4', s:[`Thank you for calling Northside Medical Center.`,`Passengers should proceed to gate twelve for boarding.`,`The library will be closed for renovation until further notice.`,`Members receive special discounts throughout the year.`,`Before we begin the tour, please put on your safety helmets.`,`If you would like to volunteer, please speak with me after the meeting.`,`Drivers should expect delays due to road construction.`,`It is my pleasure to introduce our guest speaker.`]}
];
