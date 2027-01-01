// 40 bài ngữ pháp cơ bản, đi theo thứ tự chủ điểm của "Essential Grammar in Use" (R. Murphy, bản 4, 115 unit).
// Lời giảng, ví dụ và bài tập đều tự soạn, không chép từ sách. u = số unit tương ứng để tra thêm trong sách.
// g = bài ngữ pháp TOEIC lấy câu Part 5. x: câu có ___|đáp án (/ là đáp án khác cũng đúng)|giải thích. d: tiếng Việt|tiếng Anh
const BASIC = [
{t:'Động từ to be: am, is, are', u:'1-2', g:1, b:`<table><tr><th>Khẳng định</th><th>Phủ định</th><th>Câu hỏi</th></tr><tr><td>I <b>am</b> (I'm)</td><td>I'm <b>not</b></td><td><b>Am</b> I ...?</td></tr><tr><td>he, she, it <b>is</b></td><td>he <b>isn't</b></td><td><b>Is</b> he ...?</td></tr><tr><td>you, we, they <b>are</b></td><td>they <b>aren't</b></td><td><b>Are</b> they ...?</td></tr></table><p>Dùng để nói <b>là ai, thế nào, ở đâu</b>. Tiếng Việt nói "tôi mệt", tiếng Anh phải có be: I <b>am</b> tired.</p>`,
x:`My manager ___ very busy today.|is|Một người: is.
The reports ___ on your desk.|are|Số nhiều: are.
I ___ an accountant.|am|I đi với am.
Linda and Mark ___ in the meeting room.|are|Hai người: are.
The office ___ open on Sundays. (not)|isn't / is not|Phủ định của is.
___ you ready for the interview?|Are|Câu hỏi: đưa be lên đầu.
Where ___ my keys?|are|Keys là số nhiều.
We ___ late. The train was on time. (not)|aren't / are not|Phủ định của are.`,
d:`Cô ấy là một kỹ sư.|She is an engineer.
Họ không ở văn phòng.|They are not in the office.
Cuộc họp có quan trọng không?|Is the meeting important?
Tôi rất mệt.|I am very tired.`},
{t:'Hiện tại tiếp diễn: đang làm gì', u:'3-4', g:6, b:`<p><b>am / is / are + V-ing</b>: việc đang xảy ra lúc nói hoặc quanh thời điểm này.</p><table><tr><td>She <b>is talking</b> on the phone.</td><td>Cô ấy đang nói điện thoại.</td></tr><tr><td>They <b>aren't working</b> today.</td><td>Hôm nay họ không làm việc.</td></tr><tr><td><b>Are</b> you <b>waiting</b> for me?</td><td>Bạn đang đợi tôi à?</td></tr></table><p>Chính tả: make → making, write → writing; run → running, sit → sitting; lie → lying. Dấu hiệu: now, at the moment, right now, today.</p>`,
x:`The technician ___ the printer now. (fix)|is fixing / 's fixing|is + V-ing.
We ___ for the bus. (wait)|are waiting / 're waiting|are + V-ing.
I ___ a report at the moment. (write)|am writing / 'm writing|write bỏ e thêm ing.
It ___ now, so take an umbrella. (rain)|is raining / 's raining|now: đang xảy ra.
Mr. Park ___ today. He's sick. (not work)|isn't working / is not working / 's not working|Phủ định: isn't + V-ing.
What ___ they doing?|are|Câu hỏi: are + they + V-ing.
Two men ___ on a bench. (sit)|are sitting|sit gấp đôi t.
___ she using the computer?|Is|Câu hỏi với she.`,
d:`Tôi đang viết email.|I am writing an email.
Họ đang chờ xe buýt.|They are waiting for the bus.
Cô ấy không làm việc hôm nay.|She is not working today.
Bạn đang làm gì?|What are you doing?`},
{t:'Hiện tại đơn: thói quen và sự thật', u:'5-7', g:6, b:`<table><tr><th></th><th>I, you, we, they</th><th>he, she, it</th></tr><tr><td>Khẳng định</td><td>work</td><td>work<b>s</b></td></tr><tr><td>Phủ định</td><td><b>don't</b> work</td><td><b>doesn't</b> work</td></tr><tr><td>Câu hỏi</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr></table><p>Thêm -es sau ch, sh, s, x, o: watches, goes. Phụ âm + y đổi thành -ies: studies. Đặc biệt: have → <b>has</b>.</p><p class="tip">Đã có does hoặc doesn't thì động từ chính trở về nguyên mẫu: She doesn't work, không phải doesn't works.</p>`,
x:`The bank ___ at four o'clock every day. (close)|closes|Chủ ngữ số ít thêm s.
My colleagues ___ lunch at noon. (have)|have|Số nhiều: have.
Ms. Chen ___ three languages. (speak)|speaks|he, she, it thêm s.
He ___ meat. He's a vegetarian. (not eat)|doesn't eat / does not eat|doesn't + nguyên mẫu.
___ the store open on Mondays?|Does|The store là số ít.
How often ___ you check your email?|do|you đi với do.
She ___ to work by train. (go)|goes|go thêm es.
We ___ on weekends. (not work)|don't work / do not work|we đi với don't.`,
d:`Cô ấy làm việc ở một ngân hàng.|She works at a bank. / She works in a bank.
Tôi không uống cà phê.|I do not drink coffee.
Cửa hàng mở cửa lúc mấy giờ?|What time does the store open? / What time does the shop open?
Anh ấy thường đến sớm.|He usually arrives early. / He often arrives early. / He usually comes early.`},
{t:'Đang làm hay thường làm; have và have got', u:'8-9', g:6, b:`<table><tr><th>Thường, sự thật</th><th>Đang, tạm thời</th></tr><tr><td>He <b>works</b> in Hanoi.</td><td>He <b>is working</b> from home today.</td></tr><tr><td>always, usually, every day</td><td>now, at the moment, this week</td></tr></table><p>Không dùng tiếp diễn với: <b>know, want, need, like, love, understand, remember, believe, belong</b>. I <b>need</b> help (không nói I am needing).</p><p><b>have</b> = <b>have got</b> (có): She <b>has</b> a car = She <b>has got</b> a car. Phủ định: doesn't have = hasn't got.</p>`,
x:`I usually ___ tea, but today I'm drinking coffee. (drink)|drink|usually: hiện tại đơn.
Please be quiet. I ___ on the phone. (talk)|am talking / 'm talking|Đang xảy ra.
I ___ what you mean. (understand)|understand|Không dùng tiếp diễn với understand.
This week she ___ at the downtown branch. (work)|is working / 's working|Tạm thời trong tuần này.
We ___ more chairs now. (need)|need|need không dùng tiếp diễn dù có now.
He ___ two children. (have)|has / has got|he: has.
The company ___ a parking lot. (not have)|doesn't have / does not have / hasn't got / has not got|Phủ định của has.
Water ___ at 100 degrees. (boil)|boils|Sự thật luôn đúng.`,
d:`Tôi cần sự giúp đỡ của bạn.|I need your help.
Anh ấy có một chiếc xe mới.|He has a new car. / He has got a new car.
Tuần này tôi đang làm việc ở nhà.|I am working from home this week. / I am working at home this week. / This week I am working from home.
Bạn có hiểu không?|Do you understand?`},
{t:'Quá khứ của be: was, were', u:'10', g:7, b:`<table><tr><td>I, he, she, it</td><td><b>was</b></td><td><b>wasn't</b></td></tr><tr><td>you, we, they</td><td><b>were</b></td><td><b>weren't</b></td></tr></table><p>Câu hỏi: đưa was, were lên đầu. <i><b>Were</b> you at the conference yesterday? <b>Was</b> it useful?</i></p><p>Lưu ý: be born luôn ở quá khứ: I <b>was born</b> in 1999.</p>`,
x:`The hotel ___ very comfortable.|was|Số ít.
We ___ at the airport at six.|were|we đi với were.
The tickets ___ expensive. They were only ten dollars. (not)|weren't / were not|Phủ định số nhiều.
Where ___ you yesterday afternoon?|were|you đi với were.
I ___ born in Da Nang.|was|was born.
___ the meeting long?|Was|The meeting: số ít.
Mr. Lee ___ in the office last week. He was on vacation. (not)|wasn't / was not|Phủ định số ít.
The shops ___ closed last night.|were|Số nhiều.`,
d:`Hôm qua tôi ở nhà.|I was at home yesterday. / Yesterday I was at home.
Khách sạn không đắt.|The hotel was not expensive.
Họ có ở cuộc họp không? (quá khứ)|Were they at the meeting? / Were they in the meeting?
Thời tiết rất đẹp. (quá khứ)|The weather was very nice. / The weather was very good. / The weather was beautiful.`},
{t:'Quá khứ đơn: đã làm gì', u:'11-12', g:7, b:`<p>Động từ thường thêm <b>-ed</b>; động từ bất quy tắc phải thuộc: go → <b>went</b>, buy → <b>bought</b>, send → <b>sent</b>.</p><table><tr><td>Khẳng định</td><td>I <b>called</b> her.</td></tr><tr><td>Phủ định</td><td>I <b>didn't call</b> her.</td></tr><tr><td>Câu hỏi</td><td><b>Did</b> you <b>call</b> her?</td></tr></table><p>Dấu hiệu: yesterday, last week, in 2020, two days ago.</p><p class="tip">Có did thì động từ về nguyên mẫu: Did you went là sai, phải là Did you go.</p>`,
x:`We ___ the contract last Friday. (sign)|signed|Thêm ed.
She ___ a new laptop yesterday. (buy)|bought|buy → bought.
I ___ your email. (not receive)|didn't receive / did not receive|didn't + nguyên mẫu.
___ you go to the conference?|Did|Câu hỏi quá khứ.
What time did the train ___? (leave)|leave|Sau did là nguyên mẫu.
He ___ the package two days ago. (send)|sent|send → sent.
They ___ to Seoul in May. (go)|went|go → went.
The store ___ at nine last night. (close)|closed|close thêm d.`,
d:`Tôi đã gửi báo cáo hôm qua.|I sent the report yesterday.
Họ không đến cuộc họp.|They did not come to the meeting. / They did not attend the meeting.
Bạn đã mua cái này ở đâu?|Where did you buy this?
Cô ấy đã gọi cho khách hàng.|She called the customer. / She called the client.`},
{t:'Quá khứ tiếp diễn: lúc đó đang làm', u:'13-14', g:7, b:`<p><b>was / were + V-ing</b>: việc đang diễn ra tại một lúc trong quá khứ.</p><p>Hay đi cùng quá khứ đơn: việc dài đang xảy ra thì việc ngắn xen vào.</p><table><tr><td>I <b>was having</b> lunch <b>when</b> he <b>called</b>.</td><td>Tôi đang ăn trưa thì anh ấy gọi.</td></tr><tr><td><b>While</b> we <b>were waiting</b>, it <b>started</b> to rain.</td><td>Trong lúc chúng tôi đang chờ thì trời mưa.</td></tr></table>`,
x:`At 8 P.M. last night, I ___ TV. (watch)|was watching|Đang xảy ra lúc 8 giờ.
They ___ dinner when I arrived. (have)|were having|Việc dài bị xen vào.
While she was driving, her phone ___. (ring)|rang|Việc ngắn xen vào: quá khứ đơn.
What ___ you doing at noon?|were|you đi với were.
It ___ when we left. (not rain)|wasn't raining / was not raining|Phủ định.
He broke his arm while he ___ tennis. (play)|was playing|while + tiếp diễn.
We were talking when the manager ___ in. (come)|came|Việc xen vào.
The lights went out while I ___. (read)|was reading|while + tiếp diễn.`,
d:`Tôi đang ngủ khi bạn gọi.|I was sleeping when you called.
Họ đang làm gì lúc 10 giờ?|What were they doing at 10 o'clock? / What were they doing at ten o'clock? / What were they doing at 10? / What were they doing at ten?
Trời đang mưa khi chúng tôi đến.|It was raining when we arrived.
Cô ấy đang nói chuyện với một khách hàng.|She was talking to a customer. / She was talking with a customer. / She was speaking to a customer.`},
{t:'Hiện tại hoàn thành: just, already, yet', u:'15-16', g:7, b:`<p><b>have / has + V3</b>: việc đã xảy ra, kết quả còn đến bây giờ, không nói rõ lúc nào.</p><ul><li><b>just</b>: vừa mới. She has <b>just</b> left.</li><li><b>already</b>: đã rồi, sớm hơn mong đợi. I've <b>already</b> paid.</li><li><b>yet</b>: chưa, dùng trong câu phủ định và câu hỏi, đứng cuối. He hasn't called <b>yet</b>. Have you finished <b>yet</b>?</li></ul><p>V3 hay gặp: gone, done, seen, written, sent, bought, taken, given, made, left.</p>`,
x:`I ___ my keys. I can't open the door. (lose)|have lost / 've lost|have + V3.
The train has just ___. (leave)|left|leave → left.
She hasn't finished the report ___.|yet|Cuối câu phủ định.
We have ___ ordered the supplies, so don't order more.|already|Đã rồi, sớm hơn mong đợi.
___ you seen the new schedule?|Have|you đi với have.
Mr. Kim ___ home. He isn't here. (go)|has gone / 's gone|he: has + gone.
They ___ the invoice yet. (not send)|haven't sent / have not sent|haven't + V3.
Has the package ___ yet? (arrive)|arrived|V3 của arrive.`,
d:`Tôi đã làm xong báo cáo rồi.|I have already finished the report. / I have finished the report. / I have finished the report already.
Cô ấy vừa mới rời đi.|She has just left.
Họ chưa trả lời.|They have not replied yet. / They have not answered yet. / They have not responded yet. / They have not replied.
Bạn đã ăn trưa chưa?|Have you had lunch yet? / Have you eaten lunch yet? / Have you had lunch?`},
{t:'Ever, how long, for, since, ago', u:'17-19', g:7, b:`<ul><li><b>Have you ever + V3?</b> Bạn đã từng ... chưa? <b>never</b>: chưa bao giờ.</li><li><b>How long have you + V3?</b> Bao lâu rồi?</li><li><b>for</b> + khoảng thời gian: for two years, for a long time.</li><li><b>since</b> + mốc bắt đầu: since Monday, since 2019.</li><li><b>ago</b> + quá khứ đơn: I <b>started</b> two years <b>ago</b>.</li></ul><p class="tip">Việc bắt đầu trong quá khứ và vẫn còn: I <b>have worked</b> here for two years. Không nói I work here for two years.</p>`,
x:`Have you ever ___ to Japan? (be)|been|been to: đã từng đến.
She has worked here ___ 2018.|since|Mốc bắt đầu.
We have known each other ___ ten years.|for|Khoảng thời gian.
The company opened five years ___.|ago|Quá khứ đơn + ago.
How long ___ you lived in this city?|have|How long + hiện tại hoàn thành.
I have ___ eaten Korean food. This is my first time.|never|Chưa bao giờ.
He ___ here since Monday. (be)|has been / 's been|since: hoàn thành.
They ___ married three years ago. (get)|got|ago: quá khứ đơn.`,
d:`Tôi đã làm việc ở đây được ba năm.|I have worked here for three years. / I have been working here for three years.
Bạn đã từng đến Hàn Quốc chưa?|Have you ever been to Korea? / Have you ever been to South Korea?
Cô ấy ở đây từ thứ hai.|She has been here since Monday.
Chúng tôi gặp nhau hai năm trước.|We met two years ago.`},
{t:'Đã làm (hoàn thành) hay làm lúc nào (quá khứ)', u:'20', g:7, b:`<table><tr><th>Hoàn thành</th><th>Quá khứ đơn</th></tr><tr><td>Không nói lúc nào</td><td>Có thời điểm đã qua</td></tr><tr><td>I <b>have seen</b> that film.</td><td>I <b>saw</b> it last week.</td></tr><tr><td>Thời gian chưa hết: today, this week, this year</td><td>Thời gian đã hết: yesterday, last week, in 2020</td></tr></table><p>Hỏi <b>When</b> hoặc <b>What time</b> thì luôn dùng quá khứ đơn: When <b>did</b> you <b>arrive</b>?</p>`,
x:`I ___ him yesterday. (see)|saw|Có yesterday.
We ___ three meetings this week, and it's only Wednesday. (have)|have had / 've had|Tuần chưa hết.
When ___ you start this job?|did|When + quá khứ đơn.
She ___ in Paris from 2010 to 2015. (live)|lived|Giai đoạn đã hết.
___ you ever used this software?|Have|ever: hoàn thành.
The factory ___ last month. (close)|closed|last month.
I ___ my wallet! Can you help me find it? (lose)|have lost / 've lost|Kết quả còn đến giờ.
He ___ to work by bus this morning. It's now 6 P.M. (come)|came|Buổi sáng đã hết.`,
d:`Tôi đã xem bộ phim đó tuần trước.|I saw that movie last week. / I watched that movie last week. / I saw that film last week.
Tôi đã xem bộ phim đó rồi.|I have already seen that movie. / I have seen that movie. / I have already seen that film. / I have seen that film. / I have already watched that movie.
Bạn bắt đầu công việc này khi nào?|When did you start this job?
Năm nay họ đã mở hai cửa hàng.|They have opened two stores this year. / They have opened two shops this year.`},
{t:'Câu bị động', u:'21-22', g:10, b:`<p>Dùng khi quan tâm tới <b>việc được làm</b>, không phải ai làm. <b>be + V3</b>.</p><table><tr><td>Hiện tại</td><td>The room <b>is cleaned</b> every day.</td></tr><tr><td>Quá khứ</td><td>The room <b>was cleaned</b> yesterday.</td></tr><tr><td>Đang</td><td>The room <b>is being cleaned</b> now.</td></tr><tr><td>Hoàn thành</td><td>The room <b>has been cleaned</b>.</td></tr></table><p>Nêu người làm thì dùng <b>by</b>: It was designed <b>by</b> a student.</p>`,
x:`This bridge ___ in 1990. (build)|was built|Quá khứ: was + V3.
The offices ___ every evening. (clean)|are cleaned|Thói quen: are + V3.
The letters ___ yesterday. (send)|were sent|Số nhiều quá khứ.
My car is being ___ at the moment. (repair)|repaired|is being + V3.
The meeting has been ___. (cancel)|canceled / cancelled|has been + V3.
The book was written ___ a doctor.|by|Người thực hiện.
English ___ in many countries. (speak)|is spoken|Hiện tại: is + spoken.
The tickets ___ yet. (not sell)|haven't been sold / have not been sold|haven't been + V3.`,
d:`Văn phòng được dọn mỗi ngày.|The office is cleaned every day.
Bức thư đã được gửi hôm qua.|The letter was sent yesterday.
Cuộc họp đã bị hủy.|The meeting has been canceled. / The meeting was canceled. / The meeting has been cancelled. / The meeting was cancelled.
Tòa nhà này được xây năm 2005.|This building was built in 2005.`},
{t:'Các dạng động từ và động từ bất quy tắc', u:'23-24', g:7, b:`<p>Ba trợ động từ, ba kiểu kết hợp:</p><table><tr><td><b>be</b> + V-ing</td><td>đang</td><td>is working, was working</td></tr><tr><td><b>be</b> + V3</td><td>bị, được</td><td>is made, was made</td></tr><tr><td><b>have</b> + V3</td><td>hoàn thành</td><td>has made</td></tr><tr><td><b>do</b> + nguyên mẫu</td><td>phủ định, câu hỏi</td><td>doesn't make, did you make</td></tr></table><p>Nhóm bất quy tắc nên thuộc: cost, cut, put (không đổi); <b>bring brought brought</b>, buy, catch, teach, think; <b>break broke broken</b>, choose, speak, write, drive; <b>begin began begun</b>, drink, swim; <b>know knew known</b>, grow, throw, show.</p>`,
x:`He has ___ a new job. (find)|found|V3 của find.
She ___ the window yesterday. (break)|broke|V2 của break.
The report was ___ by Ms. Ito. (write)|written|V3 của write.
I have ___ him for years. (know)|known|V3 của know.
They ___ lunch to the office yesterday. (bring)|brought|V2 của bring.
It ___ fifty dollars last year. (cost)|cost|cost không đổi.
The film has already ___. (begin)|begun|V3 của begin.
We ___ the blue one in the end. (choose)|chose|V2 của choose.`,
d:`Ai đã làm vỡ cái cốc?|Who broke the cup?
Tôi đã chọn cái màu xanh.|I chose the blue one. / I have chosen the blue one.
Cô ấy đã viết ba cuốn sách.|She has written three books. / She wrote three books.
Nó tốn 50 đô la.|It cost 50 dollars. / It costs 50 dollars. / It cost fifty dollars. / It costs fifty dollars.`},
{t:'Tương lai: be doing và going to', u:'25-26', g:8, b:`<ul><li><b>be + V-ing</b>: kế hoạch đã hẹn. I <b>am meeting</b> a client tomorrow.</li><li><b>be going to + V</b>: dự định, hoặc thấy rõ sắp xảy ra. We <b>are going to buy</b> a new printer. Look at the sky, it<b>'s going to rain</b>.</li><li>Lịch tàu xe, phim ảnh: <b>hiện tại đơn</b>. The train <b>leaves</b> at 7:15 tomorrow.</li></ul>`,
x:`I ___ the dentist tomorrow at ten. (see)|am seeing / 'm seeing|Hẹn đã chốt.
We are ___ to hire two new people.|going|be going to.
She ___ going to apply for the job. (not)|isn't / is not|Phủ định của is going to.
What time does the flight ___ tomorrow? (leave)|leave|Lịch bay: hiện tại đơn.
Look at those clouds. It ___ to rain.|is going / 's going|Dấu hiệu rõ.
___ you coming to the party on Saturday?|Are|be + V-ing chỉ kế hoạch.
They ___ going to move next month.|are / 're|they: are.
He is ___ to Tokyo next Monday. (fly)|flying|is + V-ing.`,
d:`Tôi sẽ gặp một khách hàng ngày mai. (đã hẹn)|I am meeting a client tomorrow. / I am meeting a customer tomorrow. / I am going to meet a client tomorrow. / I am going to meet a customer tomorrow.
Chúng tôi định mua một máy in mới.|We are going to buy a new printer.
Trời sắp mưa.|It is going to rain.
Chuyến tàu rời đi lúc 7 giờ sáng mai.|The train leaves at 7 tomorrow morning. / The train leaves at seven tomorrow morning. / The train leaves at 7 a.m. tomorrow.`},
{t:'Will và shall', u:'27-28', g:8, b:`<ul><li><b>will + V</b>: quyết định ngay lúc nói, lời hứa, lời đề nghị, dự đoán. I<b>'ll help</b> you. She <b>will be</b> fine.</li><li>Phủ định: <b>won't</b>.</li><li>Hay đi với: I think, I'm sure, probably, maybe.</li><li><b>Shall I / Shall we ...?</b>: Để tôi ... nhé? Chúng ta ... nhé?</li></ul><p class="tip">Đã có kế hoạch từ trước thì dùng going to hoặc be doing, không dùng will.</p>`,
x:`I think it ___ be cold tomorrow.|will / 'll|Dự đoán.
Don't worry. I ___ call you tonight.|will / 'll|Lời hứa.
She ___ be here tomorrow. She's on vacation. (not)|won't / will not|Phủ định của will.
___ we start the meeting now?|Shall|Đề nghị cùng làm.
The phone is ringing. I ___ get it.|will / 'll|Quyết định ngay lúc nói.
When ___ the results be ready?|will|Câu hỏi tương lai.
Maybe they ___ arrive late.|will / 'll|Maybe + will.
This box is heavy. ___ I help you?|Shall / Can / May|Đề nghị giúp.`,
d:`Tôi sẽ gọi cho bạn sau.|I will call you later.
Tôi nghĩ cô ấy sẽ đồng ý.|I think she will agree.
Anh ấy sẽ không đến.|He will not come.
Chúng ta bắt đầu nhé?|Shall we start? / Shall we begin?`},
{t:'Might, can, could', u:'29-30', g:11, b:`<table><tr><td><b>might</b> (may) + V</td><td>có thể, không chắc</td><td>It <b>might</b> rain.</td></tr><tr><td><b>can</b> + V</td><td>có thể, biết làm, được phép</td><td>She <b>can</b> speak Thai.</td></tr><tr><td><b>can't</b> + V</td><td>không thể</td><td>I <b>can't</b> open it.</td></tr><tr><td><b>could</b> + V</td><td>đã có thể (quá khứ)</td><td>I <b>couldn't</b> sleep last night.</td></tr><tr><td><b>Can / Could you ...?</b></td><td>nhờ vả, could lịch sự hơn</td><td><b>Could you</b> wait a minute?</td></tr></table><p>Sau các từ này luôn là <b>động từ nguyên mẫu</b>, không to, không s.</p>`,
x:`I'm not sure, but we ___ be late.|might / may / could|Không chắc.
She can ___ three languages. (speak)|speak|Nguyên mẫu.
I ___ find my glasses last night. I looked everywhere. (not)|couldn't / could not|Quá khứ của can't.
___ you help me with these boxes, please?|Could / Can / Would / Will|Nhờ vả.
He might ___ the job. (take)|take|might + nguyên mẫu.
I'm sorry, I ___ come tomorrow. I'm busy. (not)|can't / cannot / can not|Không thể.
When he was young, he ___ run very fast.|could|Khả năng trong quá khứ.
It might ___ rain, so leave your umbrella. (not)|not|might not.`,
d:`Cô ấy có thể nói tiếng Trung.|She can speak Chinese.
Bạn có thể mở cửa sổ được không?|Could you open the window? / Can you open the window? / Could you open the window please? / Can you open the window please?
Tôi có thể sẽ đến muộn.|I might be late. / I may be late. / I might arrive late. / I may arrive late.
Hôm qua tôi không thể ngủ.|I could not sleep yesterday. / I could not sleep last night.`},
{t:'Must, have to, should', u:'31-33', g:11, b:`<table><tr><td><b>must</b> + V</td><td>phải (quy định, người nói thấy cần)</td></tr><tr><td><b>mustn't</b> + V</td><td>cấm, không được</td></tr><tr><td><b>have to / has to</b> + V</td><td>phải (hoàn cảnh bắt buộc). Quá khứ: <b>had to</b></td></tr><tr><td><b>don't have to</b> = <b>needn't</b></td><td>không cần, tùy bạn</td></tr><tr><td><b>should</b> + V</td><td>nên</td></tr></table><p class="tip">mustn't là cấm, don't have to là không bắt buộc. Hai nghĩa khác hẳn nhau.</p>`,
x:`You ___ smoke here. It's against the rules. (must, not)|mustn't / must not|Cấm.
Tomorrow is a holiday, so I ___ have to work. (not)|don't / do not|Không cần.
She ___ to work late yesterday. (have)|had|Quá khứ của have to.
You look tired. You ___ get some rest.|should / must|Lời khuyên.
All visitors must ___ a badge. (wear)|wear|must + nguyên mẫu.
He ___ to get up at five every day. (have)|has|he: has to.
What time do you have ___ be there?|to|have to.
I don't think you ___ buy it. It's too expensive.|should|Lời khuyên với I don't think.`,
d:`Bạn nên gọi cho cô ấy.|You should call her.
Tôi phải làm xong báo cáo này hôm nay.|I have to finish this report today. / I must finish this report today.
Bạn không cần phải chờ.|You do not have to wait. / You need not wait. / You do not need to wait.
Nhân viên phải đội mũ bảo hộ.|Employees must wear helmets. / Employees have to wear helmets. / Employees must wear a helmet. / Workers must wear helmets. / Employees have to wear a helmet.`},
{t:'Would like, câu mệnh lệnh, used to', u:'34-36', g:12, b:`<ul><li><b>would like + N / to V</b>: muốn (lịch sự). I<b>'d like</b> a coffee. I<b>'d like to speak</b> to Mr. Ha. <b>Would you like ...?</b>: mời.</li><li>Khác với <b>like</b>: thích nói chung. Do you like coffee?</li><li>Mệnh lệnh: <b>V ...</b> / <b>Don't V ...</b> / <b>Let's V</b> (chúng ta hãy).</li><li><b>used to + V</b>: trước đây từng, giờ không còn. He <b>used to work</b> here. Phủ định: didn't use to.</li></ul>`,
x:`I'd like ___ a table for two. (reserve)|to reserve|would like + to V.
___ you like some tea?|Would|Lời mời.
Please ___ off your phone during the meeting. (turn)|turn|Mệnh lệnh: nguyên mẫu.
___ open that door. The alarm will ring. (not)|Don't / Do not|Mệnh lệnh phủ định.
Let's ___ a break. (take)|take|Let's + nguyên mẫu.
I used ___ near the office, but I moved last year. (live)|to live|used to + V.
This building used to ___ a hotel. (be)|be|used to be.
He didn't ___ to like fish, but now he does. (use)|use|didn't use to.`,
d:`Tôi muốn nói chuyện với quản lý.|I would like to speak to the manager. / I would like to talk to the manager. / I would like to speak with the manager.
Bạn có muốn uống cà phê không?|Would you like some coffee? / Would you like a coffee? / Would you like coffee?
Đừng quên chìa khóa.|Do not forget your keys. / Do not forget the keys. / Do not forget your key.
Cô ấy từng làm ở ngân hàng.|She used to work at a bank. / She used to work in a bank.`},
{t:'There is, there are và it', u:'37-39', g:9, b:`<ul><li><b>There is</b> + số ít / không đếm được; <b>there are</b> + số nhiều: có cái gì ở đâu.</li><li>Quá khứ: <b>there was / there were</b>. Hoàn thành: <b>there has been / have been</b>. Tương lai: <b>there will be</b>.</li><li><b>It</b> dùng cho giờ, ngày, khoảng cách, thời tiết, và <b>It's + tính từ + to V</b>: <b>It's</b> easy <b>to use</b>.</li></ul><p class="tip">Tiếng Việt "Trong phòng có hai cái bàn" → <b>There are</b> two desks in the room. Không nói In the room have.</p>`,
x:`___ a bank near here?|Is there|Câu hỏi: Is there.
There ___ some letters for you.|are|letters: số nhiều.
There ___ a lot of traffic this morning. It's fine now.|was|traffic không đếm được, quá khứ.
___ is two kilometers to the station.|It|Khoảng cách.
There will ___ a meeting tomorrow.|be|there will be.
It's difficult ___ a taxi at night. (find)|to find|It's + tính từ + to V.
There ___ any chairs left. (not)|aren't / are not / weren't / were not|chairs: số nhiều.
___ often rains here in July.|It|Thời tiết.`,
d:`Có một nhà hàng gần khách sạn.|There is a restaurant near the hotel.
Có bao nhiêu người trong phòng?|How many people are there in the room? / How many people are in the room?
Dùng phần mềm này rất dễ.|It is very easy to use this software. / This software is very easy to use.
Hôm qua có một cuộc họp.|There was a meeting yesterday.`},
{t:'Trả lời ngắn, câu hỏi đuôi, too và either', u:'40-43', g:16, b:`<ul><li>Trả lời ngắn lặp trợ động từ: Do you ...? Yes, I <b>do</b>. Is he ...? No, he <b>isn't</b>.</li><li>Câu hỏi đuôi: khẳng định thì đuôi phủ định và ngược lại. You're new here, <b>aren't you?</b> She doesn't drive, <b>does she?</b></li><li>Cũng vậy: I'm tired. → I am <b>too</b>. / <b>So am I</b>. Cũng không: I don't know. → I don't <b>either</b>. / <b>Neither do I</b>.</li></ul>`,
x:`Do you work here? Yes, I ___.|do|Lặp do.
Is the store open? No, it ___.|isn't / 's not / is not|Lặp is.
It's a nice office, ___ it?|isn't|Đuôi phủ định.
You don't eat meat, ___ you?|do|Đuôi khẳng định.
I like this city. I do ___.|too|Cũng vậy.
He can't swim. I can't ___.|either|Cũng không.
I'm hungry. So ___ I.|am|So am I.
She sent the email, ___ she?|didn't|Quá khứ đơn: didn't.`,
d:`Bạn là nhân viên mới, phải không?|You are a new employee, aren't you?
Cô ấy không lái xe, phải không?|She does not drive, does she?
Tôi cũng không biết.|I do not know either. / Neither do I.
Tôi cũng vậy. (sau câu "I am tired")|So am I. / I am too. / Me too.`},
{t:'Đặt câu hỏi', u:'44-46', g:1, b:`<p>Trật tự: <b>(Từ hỏi) + trợ động từ + chủ ngữ + động từ</b>.</p><table><tr><td>Where <b>do you</b> work?</td><td>Why <b>is she</b> late?</td><td>When <b>did they</b> leave?</td></tr></table><p>Hỏi <b>chủ ngữ</b> thì không cần do, does, did: <b>Who called</b> you? <b>What happened</b>? So sánh: Who <b>did you call</b>? (bạn gọi ai).</p><p>Giới từ thường để cuối: Who are you talking <b>to</b>? Where are you <b>from</b>? What are you looking <b>for</b>?</p>`,
x:`Where ___ she live?|does|she: does.
Who ___ this message? (write)|wrote|Hỏi chủ ngữ: không dùng did.
Who did you ___ with? (go)|go|did + nguyên mẫu.
What are you waiting ___?|for|wait for.
Why ___ you call me yesterday? (not)|didn't / did not|Câu hỏi phủ định quá khứ.
What ___ last night? (happen)|happened|What là chủ ngữ.
Where are you ___? I'm from Brazil.|from|Quê ở đâu.
How much did it ___? (cost)|cost|did + nguyên mẫu.`,
d:`Ai đã gọi cho bạn?|Who called you?
Bạn đã gọi cho ai?|Who did you call? / Whom did you call?
Bạn đang tìm gì?|What are you looking for?
Tại sao cuộc họp bị hủy?|Why was the meeting canceled? / Why was the meeting cancelled?`},
{t:'What, which, how; câu hỏi gián tiếp', u:'47-49', g:25, b:`<ul><li><b>What</b>: hỏi chung. <b>Which</b>: chọn trong một số cái cho trước. <b>Which one / Which of these ...?</b></li><li><b>How long, how far, how often, how old, how much, how many</b>.</li><li><b>How long does it take to ...?</b> Mất bao lâu để ...? It <b>takes</b> ten minutes <b>to get</b> there.</li><li>Câu hỏi gián tiếp: trở lại trật tự câu thường. Where <b>is the bank</b>? → Do you know where <b>the bank is</b>? Không có từ hỏi thì thêm <b>if / whether</b>.</li></ul>`,
x:`___ one do you prefer, the red or the blue?|Which|Chọn trong số cho trước.
How long does it ___ to get to the airport?|take|How long does it take.
How ___ do you go to the gym? Twice a week.|often|Tần suất.
How ___ is it to the station? Two kilometers.|far|Khoảng cách.
Do you know what time ___? (it / is)|it is|Trật tự câu thường.
Can you tell me where ___? (the office / is)|the office is|Không đảo.
I don't know ___ he is coming or not.|whether / if|Liệu có.
It ___ me an hour to finish yesterday. (take)|took|Quá khứ của take.`,
d:`Mất bao lâu để đến sân bay?|How long does it take to get to the airport? / How long does it take to go to the airport?
Bạn có biết ngân hàng ở đâu không?|Do you know where the bank is?
Bạn thích cái nào hơn?|Which one do you prefer? / Which do you prefer?
Bao lâu bạn kiểm tra email một lần?|How often do you check your email? / How often do you check email?`},
{t:'Câu tường thuật: nói rằng, bảo rằng', u:'50', g:25, b:`<p>Thuật lại lời người khác thường <b>lùi một thì</b>:</p><table><tr><td>"I <b>am</b> busy."</td><td>He said he <b>was</b> busy.</td></tr><tr><td>"I <b>work</b> here."</td><td>She said she <b>worked</b> there.</td></tr><tr><td>"I <b>will</b> call."</td><td>He said he <b>would</b> call.</td></tr><tr><td>"I <b>can</b> help."</td><td>She said she <b>could</b> help.</td></tr></table><p class="tip"><b>say</b> (không có người ngay sau): He said that ... <b>tell + người</b>: He told <b>me</b> that ...</p>`,
x:`"I'm tired." She said she ___ tired.|was|am → was.
"I will help you." He said he ___ help me.|would|will → would.
He ___ me that the store was closed. (tell, say)|told|Có người ngay sau: told.
She ___ that she was busy. (tell, say)|said|Không có người: said.
"I can't come." Tom said he ___ come.|couldn't / could not|can't → couldn't.
"We need more time." They said they ___ more time.|needed|need → needed.
"I don't know." She said she ___ know.|didn't / did not|don't → didn't.
What did she ___ you? (tell, say)|tell|did + tell + người.`,
d:`Anh ấy nói anh ấy bận.|He said he was busy. / He said that he was busy.
Cô ấy bảo tôi rằng cuộc họp bị hủy.|She told me that the meeting was canceled. / She told me the meeting was canceled. / She told me that the meeting was cancelled. / She told me the meeting was cancelled.
Họ nói họ sẽ gọi lại.|They said they would call back. / They said that they would call back.
Khách hàng nói cô ấy không thể đến.|The customer said she could not come. / The client said she could not come. / The customer said that she could not come.`},
{t:'V-ing hay to V', u:'51-54', g:12, b:`<table><tr><th>+ to V</th><th>+ V-ing</th></tr><tr><td>want, need, plan, decide, hope, offer, agree, forget, learn, promise, refuse</td><td>enjoy, finish, mind, stop, suggest, avoid, keep</td></tr></table><ul><li><b>want / ask / tell / advise / expect + người + to V</b>: I want <b>you to call</b> him.</li><li><b>make / let + người + V</b>: He let <b>me go</b>.</li><li><b>to V</b> chỉ mục đích: I went out <b>to buy</b> some bread. Với danh từ thì dùng <b>for</b>: for some bread.</li></ul>`,
x:`We decided ___ the meeting. (cancel)|to cancel|decide + to V.
Have you finished ___ the report? (read)|reading|finish + V-ing.
I want you ___ this carefully. (read)|to read|want + người + to V.
She called ___ a reservation. (make)|to make|Mục đích.
Would you mind ___ the door? (close)|closing|mind + V-ing.
He let me ___ his phone. (use)|use|let + người + V.
I enjoy ___ with this team. (work)|working|enjoy + V-ing.
Don't forget ___ the lights. (turn off)|to turn off|forget + to V.`,
d:`Tôi muốn bạn đọc cái này.|I want you to read this.
Cô ấy thích làm việc ở đây.|She enjoys working here. / She likes working here. / She likes to work here.
Tôi gọi để xác nhận cuộc hẹn.|I am calling to confirm the appointment. / I am calling to confirm my appointment. / I called to confirm the appointment. / I called to confirm my appointment. / I am calling to confirm an appointment.
Họ đã quyết định mở một chi nhánh mới.|They decided to open a new branch. / They have decided to open a new branch.`},
{t:'Go, get, do, make, have', u:'55-58', g:28, b:`<ul><li><b>go to</b> work, a meeting; <b>go home</b>, go abroad (không to); <b>go on</b> vacation, a trip; <b>go shopping</b>, go swimming.</li><li><b>get</b> + N: nhận, lấy; + tính từ: trở nên (get tired, get ready); <b>get to</b>: đến nơi; <b>get on / off</b> xe buýt, tàu; <b>get in / out of</b> xe hơi.</li><li><b>do</b>: the work, homework, business, a favor, your best.</li><li><b>make</b>: a mistake, a decision, a phone call, an appointment, a reservation, money, noise.</li><li><b>have</b>: lunch, a meeting, a break, a good time, a look.</li></ul>`,
x:`I ___ a mistake in the report. Sorry! (do, make)|made|make a mistake.
Could you ___ me a favor? (do, make)|do|do a favor.
We ___ shopping last Saturday. (go)|went|go shopping.
I'm tired. I'm going ___ now. (home, to home)|home|go home, không có to.
What time did you get ___ the office?|to|get to: đến.
She ___ an appointment with the doctor. (do, make)|made|make an appointment.
It ___ dark very early in winter. (get)|gets|get + tính từ: trở nên.
Let's ___ a break. (do, have)|have|have a break.`,
d:`Chúng tôi phải đưa ra quyết định.|We have to make a decision. / We must make a decision.
Anh ấy đã làm tốt công việc.|He did a good job. / He did the job well. / He did the work well.
Họ đi nghỉ vào tháng bảy.|They went on vacation in July. / They go on vacation in July. / They are going on vacation in July. / They went on holiday in July.
Trời đang trở lạnh.|It is getting cold.`},
{t:'Đại từ: I, me, my, mine', u:'59-62', g:5, b:`<table><tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Sở hữu + N</th><th>Sở hữu đứng một mình</th></tr><tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr><tr><td>he</td><td>him</td><td>his</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr><tr><td>it</td><td>it</td><td>its</td><td></td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table><p>Sau động từ và giới từ dùng <b>tân ngữ</b>: Call <b>me</b>. This is for <b>her</b>.</p>`,
x:`Ms. Lam is new. Please help ___.|her|Sau động từ: tân ngữ.
The company changed ___ name last year.|its|Sở hữu của the company.
This isn't my umbrella. ___ is black.|Mine|Sở hữu đứng một mình.
We sent ___ customers a gift.|our|Trước danh từ.
Mr. Tran called. ___ wants to talk to you.|He|Chủ ngữ.
These are our seats. Those are ___. (they)|theirs|Sở hữu đứng một mình.
Is this your pen? Yes, it's ___.|mine|Của tôi.
Can you send the files to ___? We need them today.|us|Sau giới từ: tân ngữ.`,
d:`Đây là bàn của tôi, kia là bàn của cô ấy.|This is my desk, and that is hers. / This is my desk and that is hers. / This is my desk, that is hers. / This is my desk, and that is her desk.
Xin hãy gửi nó cho chúng tôi.|Please send it to us.
Công ty đã thay đổi tên của mình.|The company changed its name. / The company has changed its name.
Cái này là của bạn phải không?|Is this yours?`},
{t:"Myself, each other và sở hữu cách 's", u:'63-64', g:5, b:`<ul><li>Phản thân: <b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b>. Khi chủ ngữ và tân ngữ là một. <b>by myself</b>: một mình.</li><li><b>each other</b>: lẫn nhau. They know <b>each other</b>.</li><li><b>'s</b> cho người và tổ chức: <b>the manager's</b> office. Số nhiều có s thì chỉ thêm <b>'</b>: <b>my parents'</b> house.</li><li>Vật thường dùng <b>of</b>: the end <b>of</b> the street.</li></ul>`,
x:`She taught ___ to cook.|herself|she → herself.
I went to the cinema by ___.|myself|by myself: một mình.
This is Mr. ___ office. (Cho)|Cho's|Sở hữu cách.
They call ___ other every day.|each|each other: lẫn nhau.
We enjoyed ___ at the party.|ourselves|we → ourselves.
My ___ names are Hoa and Nam. (parents)|parents'|Số nhiều: chỉ thêm dấu phẩy trên.
He cut ___ while cooking.|himself|he → himself.
What's the name ___ this street?|of|Vật: dùng of.`,
d:`Tôi tự làm việc này.|I did this myself. / I did it myself. / I do this myself.
Văn phòng của giám đốc ở tầng ba.|The director's office is on the third floor. / The manager's office is on the third floor.
Họ giúp đỡ lẫn nhau.|They help each other.
Cô ấy sống một mình.|She lives by herself. / She lives alone.`},
{t:'A, an, số nhiều, đếm được hay không', u:'65-68', g:2, b:`<ul><li><b>a</b> trước phụ âm, <b>an</b> trước âm nguyên âm: an office, <b>an hour</b>, nhưng <b>a university</b>.</li><li>Nghề nghiệp phải có a / an: She's <b>an</b> engineer.</li><li>Số nhiều: boxes, companies, knives; đặc biệt: <b>people, children, men, women, feet</b>.</li><li>Không đếm được, không có a, không có s: <b>information, advice, furniture, news, money, work, equipment, luggage, traffic, bread, water</b>. Muốn đếm: a piece of advice, a cup of tea.</li></ul>`,
x:`She is ___ architect.|an|Trước nguyên âm.
I waited for ___ hour.|an|hour có h câm.
There are two ___ in the kitchen. (knife)|knives|knife → knives.
I need some ___ about the course. (information)|information|Không có s.
Many ___ work in this building. (person)|people|person → people.
The news ___ good today. (be)|is|news là số ít.
Can I give you a ___ of advice?|piece / bit|a piece of advice.
He studied at ___ university in Canada.|a|university đọc là /juː/.`,
d:`Anh ấy là một kế toán viên.|He is an accountant.
Tôi cần một ít thông tin.|I need some information.
Chúng tôi đã mua đồ nội thất mới.|We bought new furniture. / We have bought new furniture. / We bought some new furniture.
Có nhiều người trong sảnh.|There are many people in the lobby. / There are a lot of people in the lobby.`},
{t:'Khi nào dùng the', u:'69-73', g:2, b:`<ul><li><b>a</b>: nhắc lần đầu, một cái bất kỳ. <b>the</b>: cái đã biết hoặc chỉ có một. I bought <b>a</b> desk and a chair. <b>The</b> desk is small.</li><li>Luôn có the: the sun, the same, the top, the first, the second floor, the Internet, play the piano.</li><li>Không the: go to <b>work</b>, go <b>home</b>, go to <b>school</b>, at <b>home</b>, have <b>lunch</b>, next <b>week</b>.</li><li>Nói chung thì không the: I like <b>music</b>. Nói cụ thể thì có: <b>the music</b> at the party.</li><li>Nước, thành phố, đường phố: không the. Ngoại lệ: <b>the</b> United States, the United Kingdom, the Philippines; sông, biển, khách sạn có the.</li></ul>`,
x:`I bought a book and a pen. ___ book was cheap.|The|Đã nhắc rồi.
Our office is on ___ second floor.|the|Số thứ tự.
He goes to ___ by bike. (work, the work)|work|go to work.
I like ___ very much in general. (coffee, the coffee)|coffee|Nói chung.
They live in ___ United States.|the|Ngoại lệ.
Who is ___ best candidate?|the|So sánh nhất.
We had ___ at noon. (lunch, the lunch)|lunch|Bữa ăn không có the.
Is there ___ bank near here?|a|Một ngân hàng bất kỳ.`,
d:`Văn phòng ở tầng hai.|The office is on the second floor.
Tôi đi làm bằng xe buýt.|I go to work by bus. / I take the bus to work. / I take a bus to work.
Tôi đã mua một cái áo. Cái áo rất đẹp.|I bought a shirt. The shirt is very nice. / I bought a shirt. The shirt is very beautiful.
Họ ở cùng một khách sạn.|They are at the same hotel. / They are in the same hotel. / They stayed at the same hotel. / They are staying at the same hotel.`},
{t:'This, that, one; some, any, no', u:'74-79', g:26, b:`<ul><li><b>this / these</b>: gần, này. <b>that / those</b>: xa, kia.</li><li><b>one / ones</b> thay danh từ đã nhắc: I'd like the blue <b>one</b>.</li><li><b>some</b>: câu khẳng định, lời mời. <b>any</b>: câu phủ định, câu hỏi.</li><li><b>no</b> + N = not any: There is <b>no</b> time. <b>none</b> đứng một mình.</li><li>Ghép: <b>some-, any-, no-</b> + <b>body / one, thing, where</b>. I didn't see <b>anybody</b> = I saw <b>nobody</b>. Tính từ đứng sau: something <b>important</b>.</li></ul>`,
x:`___ shoes are too small. I'll take them off. (this, these)|These|shoes: số nhiều.
I don't have ___ questions.|any|Câu phủ định.
Would you like ___ water?|some|Lời mời.
This printer is old. We need a new ___.|one|Thay cho printer.
There is ___ in the office. Everyone went home.|nobody / no one|Không có ai.
Did ___ call me while I was out?|anybody / anyone / somebody / someone|Câu hỏi.
I have ___ important to tell you.|something|Điều gì đó.
There are ___ tickets left. They're sold out.|no|no + danh từ.`,
d:`Tôi không có câu hỏi nào.|I do not have any questions. / I have no questions.
Có ai đó ở cửa.|There is somebody at the door. / There is someone at the door. / Somebody is at the door. / Someone is at the door.
Cái này đắt hơn cái kia.|This one is more expensive than that one. / This is more expensive than that. / This one is more expensive than that.
Tôi không thấy gì cả.|I did not see anything. / I cannot see anything. / I do not see anything. / I can see nothing. / I saw nothing.`},
{t:'Every, all, both, much, many, few', u:'80-84', g:26, b:`<table><tr><td><b>every</b> + N số ít</td><td>mỗi, mọi: every day, everyone <b>is</b></td></tr><tr><td><b>all / most / some</b> + N số nhiều</td><td>nói chung. Cụ thể: most <b>of the</b> people</td></tr><tr><td><b>both</b> (cả hai), <b>either</b> (một trong hai), <b>neither</b> (không cái nào)</td><td>both + số nhiều, either và neither + số ít</td></tr><tr><td><b>many, a few, few</b></td><td>+ đếm được số nhiều</td></tr><tr><td><b>much, a little, little</b></td><td>+ không đếm được</td></tr><tr><td><b>a lot of</b></td><td>+ cả hai loại</td></tr></table><p class="tip"><b>a few, a little</b>: có một ít, đủ dùng. <b>few, little</b>: ít quá, gần như không.</p>`,
x:`How ___ people came to the event?|many|people đếm được.
We don't have ___ time.|much / any|time không đếm được.
Every room ___ a phone. (have)|has|every + số ít.
Most ___ the employees live nearby.|of|most of the.
There are two hotels. ___ of them are full.|Both|Cả hai, động từ số nhiều.
I have ___ few questions, if you don't mind.|a|a few: một vài.
There is ___ milk left, so we need to buy some more. (little, few)|little|milk không đếm được, gần hết.
___ of my parents speaks English. They only speak Vietnamese.|Neither|Không ai trong hai người.`,
d:`Mọi nhân viên đều có thẻ.|Every employee has a badge. / Every employee has a card. / All employees have a badge. / All employees have badges.
Hầu hết khách hàng hài lòng.|Most customers are satisfied. / Most customers are happy. / Most of the customers are satisfied. / Most of the customers are happy.
Chúng ta không có nhiều thời gian.|We do not have much time. / We do not have a lot of time.
Cả hai cửa hàng đều đóng cửa.|Both stores are closed. / Both shops are closed. / Both of the stores are closed.`},
{t:'Tính từ và trạng từ', u:'85-86', g:3, b:`<ul><li>Tính từ đứng <b>trước danh từ</b> hoặc <b>sau be, look, feel, sound, smell, get</b>: a <b>quick</b> reply; you look <b>tired</b>.</li><li>Tính từ không có số nhiều: two <b>new</b> computers.</li><li>Trạng từ = tính từ + <b>ly</b>, tả cách làm: She speaks <b>clearly</b>. easy → eas<b>ily</b>.</li><li>Đặc biệt: good → <b>well</b>; fast, hard, late, early giữ nguyên.</li></ul>`,
x:`He drives very ___. (careful)|carefully|Tả động từ drives.
You look ___. Are you OK? (tired)|tired|look + tính từ.
She speaks English very ___. (good)|well|good → well.
This is an ___ exercise. (easy)|easy|Trước danh từ.
Please talk ___. The baby is sleeping. (quiet)|quietly|Tả động từ talk.
They worked ___ all day. (hard)|hard|hard giữ nguyên.
The soup smells ___. (good)|good|smell + tính từ.
The printer stopped ___. (sudden)|suddenly|Tả động từ stopped.`,
d:`Cô ấy nói tiếng Anh rất tốt.|She speaks English very well.
Xin hãy đọc kỹ hướng dẫn.|Please read the instructions carefully.
Anh ấy là một người lái xe cẩn thận.|He is a careful driver.
Món súp này có mùi thơm.|This soup smells good. / This soup smells nice. / This soup smells delicious.`},
{t:'So sánh', u:'87-90', g:22, b:`<table><tr><th></th><th>Ngắn</th><th>Dài</th><th>Đặc biệt</th></tr><tr><td>Hơn</td><td>cheap<b>er than</b></td><td><b>more</b> expensive <b>than</b></td><td>good → <b>better</b>, bad → <b>worse</b>, far → <b>further</b></td></tr><tr><td>Nhất</td><td><b>the</b> cheap<b>est</b></td><td><b>the most</b> expensive</td><td><b>the best, the worst</b></td></tr></table><ul><li>big → bigger; easy → easier.</li><li>Nhấn mạnh: <b>a bit, much</b> + so sánh hơn.</li><li>Không bằng: <b>not as ... as</b>. Bằng: <b>as ... as</b>, <b>the same as</b>.</li></ul>`,
x:`This hotel is ___ than the last one. (cheap)|cheaper|Ngắn: thêm er.
The new system is ___ than the old one. (good)|better|good → better.
It's the ___ building in the city. (tall)|tallest|Nhất: est.
Trains are more ___ than buses here. (expensive)|expensive|more + tính từ dài.
My office isn't as ___ as yours. (big)|big|as + nguyên dạng + as.
This is the ___ important part of the job.|most|Nhất với tính từ dài.
Today is ___ than yesterday. (hot)|hotter|hot gấp đôi t.
Your bag is the same ___ mine.|as|the same as.`,
d:`Khách sạn này rẻ hơn.|This hotel is cheaper.
Đây là nhà hàng ngon nhất trong thành phố.|This is the best restaurant in the city. / This is the best restaurant in town.
Tàu không nhanh bằng máy bay.|Trains are not as fast as planes. / The train is not as fast as the plane. / Trains are not as fast as airplanes. / A train is not as fast as a plane.
Bài này khó hơn bài trước.|This lesson is more difficult than the last one. / This lesson is harder than the last one. / This exercise is more difficult than the last one. / This lesson is more difficult than the previous one. / This lesson is harder than the previous one.`},
{t:'Enough, too và trật tự từ', u:'91-96', g:3, b:`<ul><li><b>tính từ + enough</b>; <b>enough + danh từ</b>: big <b>enough</b>, <b>enough</b> chairs (+ to V, for ...).</li><li><b>too + tính từ</b>: quá mức. It's <b>too heavy to carry</b>.</li><li>Trật tự: <b>động từ + tân ngữ + nơi chốn + thời gian</b>. I read <b>the report at home yesterday</b>. Không chen gì giữa động từ và tân ngữ.</li><li><b>always, usually, often, never, also, already, still</b>: trước động từ thường, sau be, sau trợ động từ đầu tiên.</li><li><b>give, send, show + người + vật</b> = give + vật + <b>to</b> + người.</li></ul>`,
x:`The room isn't big ___ for thirty people.|enough|Sau tính từ.
This coffee is ___ hot to drink.|too|Quá ... để.
Do we have ___ chairs for everyone?|enough|Trước danh từ.
She ___ late. She comes early every day. (never / is)|is never|Sau be.
I ___ coffee in the evening. (never / drink)|never drink|Trước động từ thường.
Please send the invoice ___ Ms. Hall.|to|send + vật + to + người.
He isn't old enough ___. (drive)|to drive|enough + to V.
Could you show ___ the report? (I)|me|show + người + vật.`,
d:`Phòng này quá nhỏ.|This room is too small.
Chúng ta không có đủ thời gian.|We do not have enough time.
Tôi luôn uống cà phê vào buổi sáng.|I always drink coffee in the morning.
Cái hộp quá nặng để mang.|The box is too heavy to carry.`},
{t:'Nối câu: and, but, so, because, when', u:'97-98', g:17, b:`<ul><li><b>and</b> và; <b>but</b> nhưng; <b>or</b> hoặc; <b>so</b> nên; <b>because</b> vì.</li><li><b>because + câu</b>; <b>because of + danh từ</b>.</li><li><b>when, before, after, while, until, as soon as</b> + câu. Nói về tương lai nhưng sau các từ này dùng <b>hiện tại đơn</b>: I'll call you <b>when I arrive</b> (không phải when I will arrive).</li></ul><p class="tip">Tiếng Việt nói "Vì ... nên", "Tuy ... nhưng". Tiếng Anh chỉ dùng <b>một</b> từ: Because it rained, we stayed home. Không thêm so.</p>`,
x:`The hotel was cheap ___ comfortable. (giá rẻ nhưng thoải mái)|but|Nhưng.
It was late, ___ we took a taxi.|so / and|Kết quả.
I didn't go out ___ it was raining.|because / as / since|Nguyên nhân + câu.
The flight was late because ___ the storm.|of|because of + danh từ.
I'll call you when I ___ home. (get)|get|Sau when dùng hiện tại đơn.
Wait here until the manager ___. (come)|comes|Sau until dùng hiện tại đơn.
Close the windows ___ you leave. (trước khi)|before|Trước khi.
Would you like tea ___ coffee?|or|Hoặc.`,
d:`Tôi mệt nên tôi về nhà sớm.|I was tired, so I went home early. / I am tired, so I go home early. / I was tired so I went home early.
Vì trời mưa, chúng tôi ở nhà.|Because it was raining, we stayed home. / Because it rained, we stayed home. / We stayed home because it was raining. / We stayed at home because it was raining. / Because it was raining, we stayed at home. / We stayed home because it rained.
Tôi sẽ gọi cho bạn khi tôi đến.|I will call you when I arrive. / When I arrive, I will call you.
Hãy tắt đèn trước khi bạn rời đi.|Turn off the lights before you leave. / Turn off the light before you leave. / Please turn off the lights before you leave.`},
{t:'Câu điều kiện if', u:'99-100', g:23, b:`<table><tr><td>Có thể xảy ra</td><td><b>If + hiện tại đơn</b>, will / can / mệnh lệnh</td><td>If you <b>hurry</b>, you <b>will catch</b> the bus.</td></tr><tr><td>Tưởng tượng, không thật</td><td><b>If + quá khứ đơn</b>, would / could + V</td><td>If I <b>had</b> more money, I <b>would buy</b> it.</td></tr></table><ul><li>Loại tưởng tượng thường dùng <b>were</b> cho mọi ngôi: If I <b>were</b> you, I <b>would</b> ...</li><li>Sau if không dùng will, không dùng would.</li></ul>`,
x:`If it ___ tomorrow, we'll cancel the picnic. (rain)|rains|if + hiện tại đơn.
If you need help, ___ me. (call)|call|Mệnh lệnh.
If I ___ you, I would take the job. (be)|were / was|Tưởng tượng.
She ___ come if she had time, but she's busy.|would / could|would + V.
If I ___ his number, I would call him. I don't know it. (know)|knew|Không thật: quá khứ đơn.
We ___ be late if we don't leave now.|will / 'll|Có thể xảy ra.
If he ___ hard, he'll pass the test. (study)|studies|he: studies.
What would you do if you ___ your job? (lose)|lost|Tưởng tượng: quá khứ đơn.`,
d:`Nếu bạn cần giúp đỡ, hãy gọi cho tôi.|If you need help, call me. / If you need help, please call me. / Call me if you need help.
Nếu tôi là bạn, tôi sẽ nhận công việc đó.|If I were you, I would take the job. / If I were you, I would take that job. / If I were you, I would accept the job. / If I were you, I would accept that job.
Nếu trời mưa, chúng tôi sẽ ở nhà.|If it rains, we will stay home. / If it rains, we will stay at home.
Nếu tôi có nhiều thời gian hơn, tôi sẽ học tiếng Nhật.|If I had more time, I would learn Japanese. / If I had more time, I would study Japanese.`},
{t:'Mệnh đề quan hệ: who, which, that', u:'101-102', g:19, b:`<ul><li><b>who / that</b> cho người; <b>which / that</b> cho vật. Nối hai câu thành một: A man called. He wants a refund. → The man <b>who called</b> wants a refund.</li><li>Không lặp lại chủ ngữ: the man who <s>he</s> called.</li><li>Khi who, that, which làm <b>tân ngữ</b> (sau nó là chủ ngữ khác) thì <b>bỏ được</b>: the report (that) <b>I wrote</b>.</li><li>Giới từ để cuối: the people (who) I work <b>with</b>.</li></ul>`,
x:`The woman ___ lives next door is a doctor.|who / that|Người.
I have a phone ___ takes great pictures.|that / which|Vật.
The people I work ___ are very friendly.|with|Giới từ ở cuối.
Is this the book ___ you wanted?|that / which|Vật, làm tân ngữ.
Everybody ___ went to the party enjoyed it.|who / that|Người.
The man I ___ to was very helpful. (talk, quá khứ)|talked|Bỏ who.
The machine that ___ down yesterday is working again. (break)|broke|that là chủ ngữ.
Do you know anyone ___ wants to buy a car?|who / that|Người.`,
d:`Người đàn ông đã gọi cho bạn là sếp của tôi.|The man who called you is my boss. / The man that called you is my boss.
Đây là báo cáo tôi đã viết.|This is the report I wrote. / This is the report that I wrote. / This is the report which I wrote.
Tôi cần một chiếc xe không quá đắt.|I need a car that is not too expensive. / I need a car which is not too expensive.
Những người tôi làm cùng rất thân thiện.|The people I work with are very friendly. / The people that I work with are very friendly. / The people who I work with are very friendly.`},
{t:'Giới từ thời gian', u:'103-105', g:14, b:`<table><tr><td><b>at</b></td><td>giờ: at 8:30, at night, at the end of</td></tr><tr><td><b>on</b></td><td>ngày: on Monday, on May 5, on Friday morning</td></tr><tr><td><b>in</b></td><td>tháng, mùa, năm: in April, in 2026, in the morning; <b>in five minutes</b>: 5 phút nữa</td></tr></table><ul><li>Không có giới từ trước <b>this, next, last, every</b>.</li><li><b>from ... to / until</b>; <b>until</b> Friday; <b>since</b> Monday; <b>for</b> three days.</li><li><b>before, after, during, while</b>: during + danh từ, while + câu. <b>before / after + V-ing</b>.</li></ul>`,
x:`The meeting is ___ Monday morning.|on|Ngày.
I was born ___ 1998.|in|Năm.
The bus leaves ___ 7:45.|at|Giờ.
We stayed there ___ a week.|for|Khoảng thời gian.
The shop is open from nine ___ five.|to / until / till|from ... to.
I fell asleep ___ the film.|during|during + danh từ.
He called ___ I was driving.|while / when / as|while + câu.
Lock the door after ___ the building. (leave)|leaving|after + V-ing.`,
d:`Cuộc họp vào lúc 9 giờ sáng thứ hai.|The meeting is at 9 on Monday morning. / The meeting is at nine on Monday morning. / The meeting is at 9 a.m. on Monday. / The meeting is on Monday at 9 a.m.
Cửa hàng mở cửa đến 10 giờ tối.|The store is open until 10 p.m. / The shop is open until 10 p.m. / The store is open until ten p.m. / The store is open until 10 at night.
Tôi sẽ quay lại trong mười phút nữa.|I will be back in ten minutes. / I will be back in 10 minutes. / I will come back in ten minutes. / I will come back in 10 minutes.
Xin đừng nói chuyện trong buổi thuyết trình.|Please do not talk during the presentation. / Please do not speak during the presentation.`},
{t:'Giới từ nơi chốn và chuyển động', u:'106-111', g:14, b:`<ul><li><b>in</b>: bên trong (in the room, in Hanoi, in a car). <b>on</b>: trên bề mặt (on the wall, on the second floor, on a bus). <b>at</b>: tại một điểm (at the bus stop, at work, at home, at a meeting).</li><li><b>to</b>: đi tới (go to the bank). <b>arrive in</b> thành phố, <b>arrive at</b> nơi nhỏ. go <b>home</b> không có to.</li><li>Vị trí: <b>under, behind, in front of, opposite, next to, between, above, below, near</b>.</li><li>Chuyển động: <b>up, down, over, through, along, across, into, out of, around, past</b>.</li><li><b>by</b> car, by bus; <b>with</b> a knife; <b>about</b> a topic; <b>on</b> the phone.</li></ul>`,
x:`My coat is ___ the back of the door.|on|Trên bề mặt.
I'll meet you ___ the bus stop.|at|Tại một điểm.
There's nobody ___ the meeting room.|in|Bên trong.
We arrived ___ the hotel at midnight.|at|Nơi nhỏ.
The bank is ___ the café and the hotel.|between|Giữa hai.
He walked ___ the street to the shop. (băng qua)|across|Băng qua.
I usually go to work ___ bus.|by|Phương tiện.
She cut the paper ___ scissors.|with|Dụng cụ.`,
d:`Tôi sẽ gặp bạn ở trạm xe buýt.|I will meet you at the bus stop. / I will see you at the bus stop.
Nhà hàng nằm giữa ngân hàng và khách sạn.|The restaurant is between the bank and the hotel.
Có một bức tranh trên tường.|There is a picture on the wall. / There is a painting on the wall.
Họ đến Seoul tối qua.|They arrived in Seoul last night. / They came to Seoul last night. / They got to Seoul last night.`},
{t:'Giới từ sau tính từ và động từ', u:'112-113', g:15, b:`<table><tr><td>Tính từ</td><td>good <b>at</b>, interested <b>in</b>, afraid <b>of</b>, different <b>from</b>, famous <b>for</b>, responsible <b>for</b>, sorry <b>about / for</b>, tired <b>of</b>, full <b>of</b>, married <b>to</b>, nice <b>to</b> sb</td></tr><tr><td>Động từ</td><td>ask <b>for</b>, belong <b>to</b>, depend <b>on</b>, listen <b>to</b>, look <b>at</b> (nhìn), look <b>for</b> (tìm), look <b>after</b> (chăm sóc), pay <b>for</b>, talk <b>to / about</b>, think <b>about</b>, wait <b>for</b></td></tr></table><p>Sau giới từ dùng <b>V-ing</b>: She's good at <b>solving</b> problems. Không có giới từ: <b>call</b> someone, <b>discuss</b> something, <b>enter</b> a room.</p>`,
x:`She is very good ___ math.|at|good at.
I'm interested ___ this position.|in|interested in.
It depends ___ the weather.|on|depend on.
He's looking ___ his keys. He can't find them.|for|look for: tìm.
Who paid ___ the lunch?|for|pay for.
Are you afraid of ___? (fly)|flying|Sau giới từ: V-ing.
Please listen ___ the instructions.|to|listen to.
This bag belongs ___ Ms. Yoon.|to|belong to.`,
d:`Tôi quan tâm đến vị trí này.|I am interested in this position. / I am interested in the position.
Cô ấy giỏi giải quyết vấn đề.|She is good at solving problems.
Chúng tôi đang chờ khách hàng.|We are waiting for the customer. / We are waiting for the client. / We are waiting for customers. / We are waiting for a customer.
Anh ấy chịu trách nhiệm về ngân sách.|He is responsible for the budget.`},
{t:'Cụm động từ', u:'114-115', g:28, b:`<p>Động từ + <b>in, out, on, off, up, down, away, back, over</b> tạo nghĩa mới:</p><table><tr><td><b>turn on / off</b> bật, tắt</td><td><b>fill in / out</b> điền đơn</td><td><b>give back</b> trả lại</td></tr><tr><td><b>put on / take off</b> mặc vào, cởi ra</td><td><b>throw away</b> vứt đi</td><td><b>pick up</b> nhặt, đón</td></tr><tr><td><b>find out</b> tìm ra</td><td><b>break down</b> hỏng</td><td><b>wake up</b> thức dậy</td></tr><tr><td><b>slow down</b> chậm lại</td><td><b>give up</b> từ bỏ</td><td><b>carry on</b> tiếp tục</td></tr></table><p class="tip">Có tân ngữ: turn off <b>the light</b> = turn <b>the light</b> off. Nhưng với đại từ thì phải đứng giữa: turn <b>it</b> off, không nói turn off it.</p>`,
x:`It's dark. Please turn ___ the light.|on|Bật.
I can't hear you. Could you turn ___ the music? (tắt)|off|Tắt.
My car broke ___ on the way to work.|down|Hỏng giữa đường.
Please fill ___ this form.|out / in|Điền đơn.
Here's your pen. Thanks. I forgot to give it ___.|back|Trả lại.
Don't throw those papers ___. I need them.|away / out|Vứt đi.
I'll pick you ___ at the station at six.|up|Đón.
Your coat is wet. Take ___ off. (it)|it|Đại từ đứng giữa.`,
d:`Xin hãy điền vào mẫu đơn này.|Please fill out this form. / Please fill in this form. / Please fill this form out.
Hãy tắt nó đi.|Turn it off. / Please turn it off.
Tôi sẽ đón bạn ở sân bay.|I will pick you up at the airport. / I will pick you up from the airport.
Máy photocopy lại hỏng rồi.|The copier has broken down again. / The copier broke down again. / The copy machine has broken down again. / The copy machine broke down again.`}
];
