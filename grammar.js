// Câu hỏi: đề|đáp án đúng|sai|sai|sai|giải thích. Web tự xáo trộn đáp án khi hiện.
const GRAMMAR = [
{t:'Khung câu và vị trí từ loại', b:`<p>Câu tiếng Anh nào cũng có xương sống <b>S + V</b>. Part 5 hỏi từ loại bằng cách đục một ô trong khung, nên việc đầu tiên là tìm động từ chính, rồi xem ô trống nằm ở đâu.</p>
<table><tr><th>Ô trống nằm ở</th><th>Cần điền</th><th>Ví dụ</th></tr>
<tr><td>Trước động từ chính</td><td>Danh từ (S)</td><td>The <b>company</b> opened in May.</td></tr>
<tr><td>Sau ngoại động từ</td><td>Danh từ (O)</td><td>We need <b>approval</b>.</td></tr>
<tr><td>Sau be, become, remain, seem</td><td>Tính từ</td><td>The store remains <b>open</b>.</td></tr>
<tr><td>Cạnh động từ thường</td><td>Trạng từ</td><td>Sales rose <b>quickly</b>.</td></tr></table>
<p class="tip">Một câu đơn chỉ có một động từ chia thì. Nếu câu đã có động từ chính, ô trống không thể là động từ chia thì nữa, trừ khi có liên từ hoặc đại từ quan hệ.</p>`,
q:`The ------- of the new branch will take place on Monday.|opening|open|opened|openly|Sau "The" và trước "of" là chỗ của danh từ.
Ms. Park ------- the sales report every Friday.|submits|submission|submitting|to submit|Câu chưa có động từ chính, chủ ngữ số ít nên cần "submits".
The instructions in the manual are very -------.|clear|clearly|clarity|clarify|Sau "are" cần tính từ bổ nghĩa cho "instructions".
The technician repaired the copier -------.|quickly|quick|quickness|quicker than|Câu đã đủ S + V + O nên ô trống là trạng từ.
Customers must show ------- of purchase to receive a refund.|proof|prove|proven|provable|Sau động từ "show" cần danh từ làm tân ngữ: proof of purchase.
The hotel ------- popular with business travelers.|remains|remaining|to remain|remainder|Câu thiếu động từ chính. "Remain" đi với tính từ "popular".`},
{t:'Danh từ', b:`<p>Nhận ra danh từ qua đuôi: <b>-tion, -sion, -ment, -ness, -ity, -ance, -ence, -er, -or, -ee</b>. Vị trí: sau mạo từ, sau tính từ, sau sở hữu (my, the company's), sau giới từ.</p>
<ul><li>Danh từ <b>đếm được số ít</b> không đứng một mình: phải có a, the, my, each.</li>
<li>Không đếm được, hay thi: <b>equipment, furniture, information, advice, research, luggage, merchandise, machinery, software</b>. Không thêm -s, không đi với "a".</li>
<li>Người và vật: applicant (người nộp) và application (đơn); attendee (người dự) và attendance (sự tham dự).</li></ul>
<p class="tip">Nếu hai đáp án đều là danh từ, xét ba điều theo thứ tự: số ít hay nhiều, đếm được hay không, người hay vật.</p>`,
q:`All ------- must bring a photo ID to the interview.|applicants|applications|applying|apply|Chỉ người mới "mang giấy tờ", và sau "All" cần số nhiều.
The company purchased new ------- for the laboratory.|equipment|equipments|equip|equipped|"Equipment" không đếm được nên không có -s.
Please give us your ------- by Thursday.|decision|decide|decisive|decidedly|Sau tính từ sở hữu "your" cần danh từ.
The ------- of the software took only ten minutes.|installation|install|installs|installed|Sau "The" và trước "of" là danh từ: việc cài đặt.
Ms. Lee gave us useful ------- on the contract.|advice|advices|advise|advisable|"Advice" là danh từ không đếm được. "Advise" là động từ.
Regular ------- of the machines prevents costly repairs.|maintenance|maintain|maintained|maintains|Sau tính từ "Regular" và trước "of" là danh từ.`},
{t:'Tính từ và trạng từ', b:`<p><b>Tính từ</b> bổ nghĩa cho danh từ. <b>Trạng từ</b> bổ nghĩa cho mọi thứ còn lại: động từ, tính từ, trạng từ khác, cả câu.</p>
<table><tr><th>Khung</th><th>Điền</th></tr>
<tr><td>a ___ plan</td><td>tính từ</td></tr><tr><td>a ___ detailed plan</td><td>trạng từ (bổ nghĩa cho detailed)</td></tr>
<tr><td>has ___ increased</td><td>trạng từ</td></tr><tr><td>is ___ located</td><td>trạng từ</td></tr><tr><td>find it ___ / make it ___</td><td>tính từ</td></tr></table>
<p>Có đuôi -ly nhưng là tính từ: <b>friendly, costly, timely, likely, orderly, daily</b>. Cặp dễ nhầm: hard (chăm) và hardly (hầu như không); late (muộn) và lately (gần đây); near và nearly (gần như).</p>
<p class="tip">Che ô trống đi. Nếu câu vẫn đủ nghĩa và đúng ngữ pháp, gần như chắc chắn là trạng từ.</p>`,
q:`The hotel is ------- located near the airport.|conveniently|convenient|convenience|conveniences|Giữa "is" và "located" cần trạng từ.
We offer a ------- priced menu for families.|reasonably|reasonable|reason|reasoning|Trạng từ bổ nghĩa cho "priced".
Mr. Tan gave a ------- response to the complaint.|timely|time|timer|timing|"Timely" có đuôi -ly nhưng là tính từ, đứng trước danh từ "response".
The results have ------- improved since March.|noticeably|noticeable|notice|noticing|Giữa "have" và "improved" là trạng từ.
Many customers find the new website -------.|helpful|helpfully|help|helpfulness|Cấu trúc find + O + tính từ.
The train arrived so ------- that she missed the meeting.|late|lately|latest|lateness|"Late" là trạng từ nghĩa là muộn. "Lately" nghĩa là gần đây.`},
{t:'Đoán từ loại qua đuôi từ', b:`<p>Bạn không cần biết nghĩa của từ, chỉ cần nhìn đuôi.</p>
<table><tr><th>Loại</th><th>Đuôi</th><th>Ví dụ</th></tr>
<tr><td>Danh từ</td><td>-tion, -ment, -ness, -ity, -ance, -ship</td><td>partnership, ability</td></tr>
<tr><td>Tính từ</td><td>-able, -ful, -ous, -ive, -al, -ic, -less</td><td>effective, various</td></tr>
<tr><td>Động từ</td><td>-ize, -ify, -ate, -en</td><td>finalize, widen</td></tr>
<tr><td>Trạng từ</td><td>tính từ + ly</td><td>finally</td></tr></table>
<p>Ngoại lệ hay thi: <b>proposal, approval, arrival, renewal, professional</b> là danh từ dù có đuôi -al. <b>objective, alternative, representative</b> vừa là danh từ vừa là tính từ; <b>initiative</b> (sáng kiến) là danh từ.</p>
<p class="tip">Mục tiêu là 10 giây cho mỗi câu từ loại. Đừng dịch cả câu.</p>`,
q:`The manager needs to ------- the schedule by noon.|finalize|final|finally|finality|Sau "needs to" cần động từ nguyên mẫu, đuôi -ize.
We are waiting for ------- from the city council.|approval|approve|approved|approvingly|Sau giới từ "for" cần danh từ. "Approval" là danh từ dù có đuôi -al.
The new policy has been highly -------.|effective|effect|effectively|effectiveness|Highly + tính từ, sau "has been".
Their ------- with local farms began ten years ago.|partnership|partner|partnered|partnering|"Their" + danh từ. Ở đây là mối quan hệ hợp tác bắt đầu, không phải người.
The workers will ------- the road next month.|widen|wide|width|widely|Sau "will" cần động từ, đuôi -en.
A company ------- will contact you tomorrow.|representative|represent|represented|representing|Danh từ ghép "company representative": người đại diện công ty.`},
{t:'Đại từ', b:`<table><tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Sở hữu + N</th><th>Sở hữu đứng riêng</th><th>Phản thân</th></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr></table>
<ul><li>Trước danh từ: tính từ sở hữu, kể cả khi có <b>own</b> (her own office).</li>
<li>Phản thân dùng khi chủ ngữ và tân ngữ là một, hoặc để nhấn mạnh. <b>By herself</b> = <b>on her own</b> = một mình.</li>
<li><b>those who</b> + V số nhiều = những người mà. <b>anyone who</b> + V số ít.</li></ul>
<p class="tip">Nếu câu đã đủ S + V + O mà vẫn còn ô trống, chọn đại từ phản thân.</p>`,
q:`Ms. Ortiz will present ------- proposal tomorrow.|her|she|hers|herself|Trước danh từ "proposal" cần tính từ sở hữu.
The director reviewed the contracts -------.|himself|him|his|he|Câu đã đủ thành phần, phản thân dùng để nhấn mạnh.
------- who wish to attend should register online.|Those|They|Them|That|"Those who" + động từ số nhiều "wish".
Our prices are lower than -------.|theirs|their|them|they|Cần đại từ sở hữu đứng một mình, thay cho "their prices".
Mr. Kim finished the report on his -------.|own|self|himself|him|Cụm "on his own" nghĩa là tự mình.
Please send ------- your comments before Friday.|us|we|our|ours|Sau động từ "send" cần tân ngữ.`},
{t:'Hiện tại đơn và hiện tại tiếp diễn', b:`<ul><li><b>Hiện tại đơn</b>: thói quen, sự thật, lịch tàu xe. Dấu hiệu: every, usually, often, always, each.</li>
<li><b>Hiện tại tiếp diễn</b> (am/is/are + V-ing): đang diễn ra hoặc kế hoạch gần. Dấu hiệu: now, currently, at the moment, this week.</li></ul>
<p>Trong mệnh đề thời gian và điều kiện (when, after, before, once, until, as soon as, if), nói về tương lai nhưng vẫn dùng <b>hiện tại đơn</b>: <i>I will call you when I <b>arrive</b>.</i></p>
<p>Động từ trạng thái không dùng tiếp diễn: know, believe, own, belong, contain, need.</p>
<p class="tip">Gặp câu hỏi thì, khoanh mốc thời gian trước rồi mới nhìn đáp án.</p>`,
q:`The cafeteria usually ------- at 7:30 A.M.|opens|is opening|opened|opening|"Usually" là dấu hiệu hiện tại đơn.
We ------- currently renovating the lobby.|are|have|do|will|Currently + be + V-ing.
Once the shipment -------, we will call you.|arrives|will arrive|arrived|arriving|Sau "once" nói về tương lai vẫn dùng hiện tại đơn.
This package ------- three user manuals.|contains|is containing|contain|containing|"Contain" là động từ trạng thái, chủ ngữ số ít.
The marketing team ------- on a new campaign this week.|is working|works|worked|work|"This week" cho thấy việc đang diễn ra.
Please turn off the lights before you -------.|leave|will leave|left|leaving|Mệnh đề "before" dùng hiện tại đơn.`},
{t:'Quá khứ đơn và hiện tại hoàn thành', b:`<table><tr><th></th><th>Quá khứ đơn</th><th>Hiện tại hoàn thành (have/has + V3)</th></tr>
<tr><td>Ý</td><td>Xong rồi, có mốc cụ thể</td><td>Kéo dài đến nay, hoặc không nói rõ lúc nào</td></tr>
<tr><td>Dấu hiệu</td><td>yesterday, last, ago, in 2020</td><td>since, for the past, over the last, recently, already, yet, so far</td></tr></table>
<p><b>since</b> + mốc bắt đầu; mệnh đề sau "since" chia quá khứ đơn: <i>Sales <b>have doubled</b> since he <b>joined</b>.</i></p>
<p class="tip">"Over the past three years" và "last year" trông giống nhau nhưng khác thì: cụm đầu dùng hoàn thành, cụm sau dùng quá khứ đơn.</p>`,
q:`The company ------- its headquarters last year.|moved|has moved|moves|will move|"Last year" là mốc quá khứ cụ thể.
Profits ------- steadily over the past five years.|have risen|rose|rise|rising|"Over the past five years" dùng hiện tại hoàn thành.
Ms. Diaz has worked here since she ------- from college.|graduated|graduates|has graduated|graduating|Sau "since" là mốc bắt đầu, chia quá khứ đơn.
We have not received your payment -------.|yet|already|still|ago|"Yet" đứng cuối câu phủ định với hiện tại hoàn thành.
Mr. Sato ------- the contract two days ago.|signed|has signed|signs|signing|"Ago" luôn đi với quá khứ đơn.
The museum ------- more than 10,000 visitors so far.|has attracted|attracted|attracts|attracting|"So far" là dấu hiệu hiện tại hoàn thành.`},
{t:'Tương lai và các thì hoàn thành', b:`<ul><li><b>will + V</b>: tương lai. Dấu hiệu: tomorrow, next, soon, shortly, in two weeks.</li>
<li><b>will have + V3</b>: xong trước một mốc tương lai. Dấu hiệu: <b>by the end of next month, by the time + hiện tại đơn</b>.</li>
<li><b>had + V3</b>: xảy ra trước một việc khác trong quá khứ. Dấu hiệu: <b>by the time + quá khứ đơn, before, after</b>.</li></ul>
<p><i>By the time the manager <b>arrives</b>, we <b>will have finished</b>.</i><br><i>By the time the manager <b>arrived</b>, we <b>had finished</b>.</i></p>
<p class="tip">Với "by the time", nhìn động từ của vế kia: hiện tại đơn thì chọn will have + V3, quá khứ đơn thì chọn had + V3.</p>`,
q:`By the end of next month, the crew ------- the bridge.|will have completed|completed|has completed|completes|"By + mốc tương lai" dùng tương lai hoàn thành.
By the time we arrived, the presentation -------.|had started|has started|will start|starts|Việc bắt đầu xảy ra trước việc đến, cả hai trong quá khứ.
The new branch ------- next Monday.|will open|opened|has opened|had opened|"Next Monday" là tương lai.
The results will be announced -------.|shortly|recently|previously|yet|"Shortly" nghĩa là sắp, đi với tương lai.
Mr. Cho ------- in sales for ten years before he became a director.|had worked|has worked|works|will work|Xảy ra trước một mốc quá khứ nên dùng quá khứ hoàn thành.
By the time the store closes tonight, we ------- over 500 units.|will have sold|sold|have sold|had sold|"By the time" + hiện tại đơn thì vế kia dùng will have + V3.`},
{t:'Hòa hợp chủ ngữ và động từ', b:`<p>Bẫy của đề là chèn một cụm dài giữa S và V. Gạch bỏ mọi thứ từ giới từ hoặc đại từ quan hệ đến trước động từ.</p>
<p><i>The <b>list</b> <s>of new employees</s> <b>is</b> on the desk.</i></p>
<ul><li><b>Each, every, one of + N số nhiều, everyone, V-ing</b> → động từ số ít.</li>
<li><b>A number of + N số nhiều</b> → số nhiều. <b>The number of</b> → số ít.</li>
<li><b>Either A or B, neither A nor B, not only A but also B</b> → chia theo B.</li>
<li><b>A along with B, A as well as B</b> → chia theo A.</li></ul>
<p class="tip">Khi bốn đáp án khác nhau cả số lẫn thì, xét số ít hay nhiều trước vì loại được nhanh hơn.</p>`,
q:`The quality of our products ------- improved greatly.|has|have|are|were|Chủ ngữ chính là "quality", số ít.
Each of the rooms ------- a private balcony.|has|have|having|are|"Each of" + động từ số ít.
A number of employees ------- requested flexible hours.|have|has|is|was|"A number of" đi với động từ số nhiều.
The number of visitors ------- increasing every year.|is|are|have|were|"The number of" là số ít.
Neither the manager nor the assistants ------- available today.|are|is|was|has been|Chia theo danh từ gần nhất: "assistants".
The boxes in the storage room ------- to be labeled.|need|needs|needing|is needed|Chủ ngữ là "boxes", số nhiều.`},
{t:'Câu bị động', b:`<p><b>be + V3</b>. Động từ be chia theo thì: is made, was made, has been made, will be made, is being made, must be made.</p>
<p>Cách chọn nhanh: nhìn sau ô trống.</p>
<ul><li>Có danh từ làm tân ngữ → <b>chủ động</b>: The firm <b>hired</b> two engineers.</li>
<li>Không có tân ngữ, hoặc có <b>by, in, at, on, to</b> → <b>bị động</b>: Two engineers <b>were hired</b> by the firm.</li></ul>
<p>Nội động từ <b>không bao giờ bị động</b>: happen, occur, take place, arrive, rise, remain, expire, exist, disappear.</p>
<p>Cụm cố định: be located in, be based on, be pleased with, be interested in, be committed to, be expected to.</p>`,
q:`The meeting ------- until next Tuesday.|has been postponed|has postponed|postponed|is postponing|Cuộc họp bị hoãn, sau ô trống không có tân ngữ.
All orders ------- within 24 hours.|are shipped|ship them|are shipping|shipping|Đơn hàng được gửi đi: bị động.
The accident ------- early this morning.|occurred|was occurred|is occurred|occurring|"Occur" là nội động từ, không có bị động.
Safety helmets must ------- at all times.|be worn|wear|be wearing|wore|Sau "must" là be + V3 vì mũ được đội.
The new library ------- by a famous architect.|was designed|designed|has designed|is designing|Có "by" + người thực hiện.
A new cafeteria is ------- built on the second floor.|being|been|be|to being|Hiện tại tiếp diễn bị động: is being + V3.`},
{t:'Động từ khuyết thiếu và thể cầu khiến', b:`<ul><li><b>can, could, may, might, must, should, will, would + V nguyên mẫu</b>, không thêm to, không thêm s.</li>
<li><b>must have + V3</b>: chắc hẳn đã. <b>should have + V3</b>: đáng lẽ nên.</li></ul>
<p><b>Dạng giả định</b> là câu điểm cao: sau các động từ yêu cầu và đề nghị, vế that dùng <b>V nguyên mẫu</b> bất kể chủ ngữ.</p>
<p><b>suggest, recommend, request, require, ask, insist, demand</b> + that + S + <b>V</b>.<br><b>It is essential / important / necessary / imperative</b> + that + S + <b>V</b>.</p>
<p><i>The manager requested that he <b>submit</b> the form.</i> Bị động: that the form <b>be submitted</b>.</p>
<p>Cầu khiến: <b>have / make / let + người + V</b>; <b>have / get + vật + V3</b>; <b>get / ask / allow + người + to V</b>; <b>help + người + (to) V</b>.</p>`,
q:`All visitors must ------- their badges at the front desk.|return|returning|to return|returned|Sau "must" là động từ nguyên mẫu.
The director requested that the report ------- by Friday.|be submitted|is submitted|submits|submitted|"Request that" + V nguyên mẫu, bị động là "be + V3".
Mr. Hall had his car ------- yesterday.|repaired|repair|repairing|to repair|Have + vật + V3.
The policy allows employees ------- from home.|to work|work|working|worked|Allow + người + to V.
It is essential that every guest ------- a name tag.|wear|wears|wearing|wore|"It is essential that" + V nguyên mẫu, không thêm s.
The new software helps staff ------- their time.|manage|managing|managed|manages|Help + người + V nguyên mẫu (hoặc to V).`},
{t:'To V và V-ing', b:`<table><tr><th>+ to V</th><th>+ V-ing</th></tr>
<tr><td>plan, decide, hope, agree, refuse, offer, expect, intend, fail, afford, promise, would like</td><td>avoid, consider, enjoy, finish, suggest, recommend, postpone, mind, keep, include, give up</td></tr></table>
<ul><li>Sau <b>giới từ</b> luôn là V-ing: by using, before leaving, without paying.</li>
<li><b>to</b> là giới từ trong: <b>look forward to, be committed to, be dedicated to, be used to, in addition to, contribute to</b> + V-ing.</li>
<li><b>to V / in order to V</b>: để làm gì. Hay đứng đầu câu.</li>
<li>Người bị tác động: ask, allow, encourage, remind, require, invite + O + <b>to V</b>.</li></ul>
<p class="tip">V-ing làm chủ ngữ thì giữ được tân ngữ phía sau: <i><b>Reducing</b> costs is our goal.</i> Danh từ thì cần "of": <i>The <b>reduction of</b> costs.</i></p>`,
q:`We plan ------- a new office in Da Nang.|to open|opening|open|opened|Plan + to V.
Please avoid ------- large files by email.|sending|to send|send|sent|Avoid + V-ing.
I look forward to ------- from you.|hearing|hear|heard|be heard|"To" ở đây là giới từ nên dùng V-ing.
------- customer satisfaction, we extended our hours.|To improve|Improve|Improvement|Improved|Chỉ mục đích: để cải thiện.
Employees are encouraged ------- the workshop.|to attend|attending|attend|attended|Be encouraged + to V.
Mr. Yoon is committed to ------- excellent service.|providing|provide|provided|provision|"Be committed to" + V-ing, còn tân ngữ "excellent service" phía sau.`},
{t:'Tính từ đuôi -ing và -ed', b:`<ul><li><b>-ing</b>: gây ra cảm giác, chủ động. <i>an <b>interesting</b> talk, a <b>growing</b> company</i></li>
<li><b>-ed</b>: cảm thấy, bị động. <i><b>interested</b> customers, a <b>damaged</b> box</i></li></ul>
<p>Mẹo cơ bản: vật thường đi với -ing khi nói cảm xúc, người đi với -ed. Với động từ không chỉ cảm xúc, hỏi: danh từ <b>làm</b> hay <b>được làm</b>?</p>
<p>Học thuộc cả cụm:</p><p><b>-ing</b>: leading company, rewarding experience, promising candidate, existing customers, remaining balance, lasting impression, missing luggage, demanding job, upcoming event.</p>
<p><b>-ed</b>: detailed information, experienced staff, qualified applicant, limited time, attached file, enclosed brochure, complicated process, designated area, written permission.</p>`,
q:`The audience was ------- by the speech.|impressed|impressing|impressive|impress|Người cảm thấy, có "by": bị động.
Please read the ------- instructions before use.|enclosed|enclosing|enclose|enclosure|Hướng dẫn được gửi kèm: bị động.
Working abroad was a ------- experience.|rewarding|rewarded|reward|rewards|Trải nghiệm mang lại giá trị: chủ động.
We need an ------- accountant for this position.|experienced|experiencing|experience|experiences|Cụm cố định "experienced accountant".
The results of the survey were -------.|surprising|surprised|surprise|surprisingly|Kết quả gây ngạc nhiên nên dùng -ing.
This offer is for ------- customers only.|existing|existed|exist|existence|Cụm cố định "existing customers": khách hiện có.`},
{t:'Giới từ thời gian và nơi chốn', b:`<table><tr><th></th><th>Thời gian</th><th>Nơi chốn</th></tr>
<tr><td>at</td><td>at 9:00, at noon</td><td>at the station, at 12 Main Street</td></tr>
<tr><td>on</td><td>on Monday, on May 5</td><td>on the second floor, on the wall</td></tr>
<tr><td>in</td><td>in June, in 2027, in two weeks</td><td>in the office, in Hanoi</td></tr></table>
<ul><li><b>by</b> (chậm nhất là, làm một lần) và <b>until</b> (kéo dài đến): submit it <b>by</b> Friday; stay open <b>until</b> Friday.</li>
<li><b>for</b> + khoảng (for three days); <b>during</b> + danh từ (during the meeting); <b>within</b> + khoảng (within 30 days).</li>
<li><b>between</b> hai, <b>among</b> từ ba; <b>throughout</b> khắp, suốt.</li></ul>
<p class="tip">By hay until? Nếu động từ là submit, finish, return, pay thì chọn by. Nếu là stay, remain, wait, be open thì chọn until.</p>`,
q:`Please return the form ------- Friday at the latest.|by|until|during|since|"Return" là hành động làm một lần, hạn chót: by.
The store will remain open ------- 10 P.M.|until|by|within|on|"Remain" là trạng thái kéo dài: until.
Refunds are given ------- 30 days of purchase.|within|during|since|until|"Within" + khoảng thời gian.
The conference room is ------- the third floor.|on|in|at|by|Tầng dùng "on".
Please silence your phones ------- the performance.|during|while|for|among|"During" + danh từ. "While" phải đi với mệnh đề.
The company has offices ------- Asia.|throughout|between|among|during|"Throughout" + vùng: khắp châu Á.`},
{t:'Cụm giới từ cố định', b:`<p>Phần này chỉ có cách thuộc. Mỗi cụm đều từng lặp lại nhiều trong đề.</p>
<table><tr><th>Tính từ + giới từ</th><th>Động từ + giới từ</th><th>Danh từ + giới từ</th></tr>
<tr><td>responsible <b>for</b><br>eligible <b>for</b><br>familiar <b>with</b><br>compatible <b>with</b><br>similar <b>to</b><br>subject <b>to</b><br>capable <b>of</b><br>aware <b>of</b></td>
<td>apply <b>for</b><br>comply <b>with</b><br>respond <b>to</b><br>subscribe <b>to</b><br>enroll <b>in</b><br>specialize <b>in</b><br>consist <b>of</b><br>benefit <b>from</b></td>
<td>increase <b>in</b><br>demand <b>for</b><br>access <b>to</b><br>solution <b>to</b><br>reason <b>for</b><br>effect <b>on</b><br>interest <b>in</b><br>alternative <b>to</b></td></tr></table>
<p>Động từ hai tân ngữ: <b>provide</b> người <b>with</b> vật; <b>replace</b> A <b>with</b> B; <b>prevent</b> người <b>from</b> V-ing; <b>notify / inform</b> người <b>of</b> việc.</p>`,
q:`All employees must comply ------- the dress code.|with|to|for|of|Comply with: tuân thủ.
Ms. Reed is responsible ------- training new staff.|for|of|to|in|Responsible for.
We provide our guests ------- free Internet access.|with|for|to|of|Provide + người + with + vật.
There has been an increase ------- demand for electric cars.|in|of|to|on|Increase in: tăng về.
Only managers have access ------- these files.|to|for|of|with|Access to.
Prices are subject ------- change without notice.|to|for|with|of|Subject to change: có thể thay đổi.`},
{t:'Liên từ kết hợp và liên từ cặp', b:`<ul><li><b>and, but, or, so, yet</b>: nối hai thành phần <b>cùng loại</b> hoặc hai câu. "So" chỉ nối hai câu.</li>
<li>Liên từ cặp, thấy một nửa là chọn được nửa kia:</li></ul>
<table><tr><td><b>both</b> A <b>and</b> B</td><td>cả A và B (V số nhiều)</td></tr><tr><td><b>either</b> A <b>or</b> B</td><td>hoặc A hoặc B</td></tr><tr><td><b>neither</b> A <b>nor</b> B</td><td>không A cũng không B</td></tr>
<tr><td><b>not only</b> A <b>but also</b> B</td><td>không chỉ A mà còn B</td></tr><tr><td><b>whether</b> A <b>or</b> B</td><td>dù A hay B</td></tr><tr><td><b>between</b> A <b>and</b> B</td><td>giữa A và B</td></tr></table>
<p class="tip">Quét cả câu tìm một nửa của cặp trước khi đọc nghĩa. Loại câu này mất 5 giây.</p>`,
q:`The tour includes both breakfast ------- dinner.|and|or|but|nor|Cặp both ... and.
You may pay either by cash ------- by credit card.|or|and|nor|but|Cặp either ... or.
Neither the printer ------- the scanner is working.|nor|or|and|but|Cặp neither ... nor.
The chair is not only comfortable ------- also affordable.|but|and|or|so|Cặp not only ... but also.
The flight was delayed, ------- we missed the meeting.|so|or|nor|yet|Quan hệ nguyên nhân và kết quả giữa hai câu.
The apartment is small ------- very bright.|but|so|nor|or|Nối hai tính từ có ý đối lập.`},
{t:'Liên từ hay giới từ?', b:`<p>Dạng này gần như đề nào cũng có. Nhìn phía sau ô trống:</p>
<table><tr><th>Ý</th><th>+ mệnh đề (S + V)</th><th>+ danh từ / V-ing</th></tr>
<tr><td>Vì</td><td>because, since, as, now that</td><td>because of, due to, owing to</td></tr>
<tr><td>Mặc dù</td><td>although, though, even though</td><td>despite, in spite of</td></tr>
<tr><td>Trong khi</td><td>while</td><td>during</td></tr>
<tr><td>Trước, sau</td><td>before, after</td><td>before, after, prior to, following</td></tr>
<tr><td>Ngay khi</td><td>as soon as, once</td><td>upon</td></tr>
<tr><td>Nếu không</td><td>unless</td><td>without</td></tr></table>
<p>Thêm: <b>so that</b> + S can/will (để), <b>in case</b> + S V (phòng khi), <b>as long as</b> (miễn là), <b>whereas</b> (trong khi, đối lập).</p>
<p class="tip">Bước 1: sau ô trống có động từ chia thì không? Loại ngay hai đáp án. Bước 2: mới xét nghĩa.</p>`,
q:`------- the heavy rain, the event was a success.|Despite|Although|Because|While|Sau là cụm danh từ, ý đối lập: Despite.
------- the heating system was broken, the office closed early.|Because|Because of|Due to|Despite|Sau là mệnh đề, ý nguyên nhân.
Please wait here ------- your name is called.|until|during|by|prior to|Sau là mệnh đề: until.
The train was late ------- a signal problem.|due to|because|although|so that|Sau là cụm danh từ: due to.
------- you have a receipt, we cannot give a refund.|Unless|Without|Despite|During|Sau là mệnh đề, nghĩa là "trừ khi".
Arrive early ------- you can find a good seat.|so that|due to|in order to|despite|"So that" + S + can: để mà.`},
{t:'Trạng từ liên kết (Part 6)', b:`<p>Nối ý giữa hai câu. Đứng đầu câu và có dấu phẩy, <b>không nối hai mệnh đề như liên từ</b>.</p>
<table><tr><th>Ý</th><th>Từ</th></tr><tr><td>Kết quả</td><td>therefore, as a result, consequently, thus</td></tr><tr><td>Đối lập</td><td>however, nevertheless, on the other hand, in contrast</td></tr>
<tr><td>Bổ sung</td><td>in addition, moreover, furthermore, also</td></tr><tr><td>Ví dụ, làm rõ</td><td>for example, specifically, in fact, in other words</td></tr>
<tr><td>Điều kiện ngược</td><td>otherwise (nếu không thì)</td></tr><tr><td>Thời gian</td><td>then, meanwhile, afterward, previously</td></tr><tr><td>Thay thế</td><td>instead, alternatively</td></tr></table>
<p class="tip">Trong Part 6, tóm câu trước bằng ba chữ tiếng Việt, tóm câu sau bằng ba chữ, rồi hỏi: cùng chiều, ngược chiều hay kết quả?</p>`,
q:`The item is out of stock. -------, we can order it for you.|However|Therefore|For example|Similarly|Hết hàng nhưng vẫn đặt được: đối lập.
Costs rose sharply. -------, prices were increased.|As a result|Otherwise|Nevertheless|Instead|Chi phí tăng dẫn đến giá tăng: kết quả.
Please pay by June 1. -------, a late fee will be added.|Otherwise|Moreover|Likewise|For instance|Nếu không trả thì bị phạt.
The gym has a pool. -------, it offers free yoga classes.|In addition|However|Instead|Otherwise|Thêm một tiện ích: bổ sung.
We will not hold a party this year. -------, we will give each employee a gift card.|Instead|Therefore|Previously|For example|Thay cho tiệc là thẻ quà tặng.
The renovation ends in May. -------, please use the side entrance.|Meanwhile|Consequently|In contrast|In other words|Trong thời gian đó, hãy dùng cửa phụ.`},
{t:'Mệnh đề quan hệ', b:`<table><tr><th>Từ</th><th>Thay cho</th><th>Sau nó là</th></tr>
<tr><td><b>who</b></td><td>người, làm chủ ngữ</td><td>V</td></tr><tr><td><b>whom</b></td><td>người, làm tân ngữ</td><td>S + V</td></tr>
<tr><td><b>which / that</b></td><td>vật</td><td>V hoặc S + V</td></tr><tr><td><b>whose</b></td><td>sở hữu, người hoặc vật</td><td>danh từ (không mạo từ)</td></tr>
<tr><td><b>where / when</b></td><td>nơi / lúc</td><td>câu đủ S + V + O</td></tr></table>
<ul><li>Không dùng <b>that</b> sau dấu phẩy hoặc sau giới từ: in <b>which</b>, with <b>whom</b>.</li>
<li><b>most of which, all of whom, some of whom</b>: nối hai mệnh đề có dấu phẩy.</li></ul>
<p class="tip">Nếu sau ô trống là danh từ trơ trọi rồi đến động từ, thử "của" vào: customers ___ orders are late → whose.</p>`,
q:`The woman ------- called this morning is our new client.|who|whose|which|whom|Thay cho người, làm chủ ngữ của "called".
Customers ------- orders are delayed will receive a coupon.|whose|who|which|whom|Sau là danh từ "orders", ý sở hữu.
The hotel ------- we stayed was near the beach.|where|which|who|that it|Mệnh đề sau đã đủ S + V, cần "where".
The report, ------- was released Monday, is available online.|which|that|who|what|Sau dấu phẩy, thay cho vật: which.
We hired ten people, most of ------- speak Japanese.|whom|who|them|which|Sau "of", thay cho người: whom.
The laptop ------- I bought last week is defective.|that|who|whose|where|Thay cho vật, làm tân ngữ của "bought".`},
{t:'Rút gọn mệnh đề quan hệ', b:`<p>Bỏ đại từ quan hệ và be, động từ biến thành:</p>
<ul><li><b>V-ing</b> nếu chủ động: the man <s>who is</s> <b>standing</b> there; a letter <b>explaining</b> the policy.</li>
<li><b>V3</b> nếu bị động: the documents <s>which were</s> <b>sent</b> yesterday.</li>
<li><b>to V</b> sau the first, the last, the only, the best: the first person <b>to arrive</b>.</li></ul>
<p>Cách chọn khi câu đã có động từ chính: sau ô trống có tân ngữ → V-ing; không có tân ngữ, hoặc có by, in, at, for → V3.</p>
<p class="tip">Lỗi phổ biến nhất của người mất gốc: thấy V3 giữa câu thì tưởng là quá khứ đơn. Hãy tìm động từ chính trước.</p>`,
q:`The documents ------- yesterday are on your desk.|delivered|delivering|were delivered|deliver|Câu đã có "are". Tài liệu được giao: V3.
Anyone ------- to join should email Ms. Choi.|wishing|wished|wishes|wish|Câu đã có "should email". Rút gọn chủ động: V-ing.
The company received a letter ------- the delay.|explaining|explained|explains|explanation|Có tân ngữ "the delay" phía sau: V-ing.
Products ------- in this factory are sold worldwide.|made|making|make|are made|Sản phẩm được làm, động từ chính là "are sold".
She was the first employee ------- the award.|to receive|receives|received|receipt|The first + N + to V.
The road ------- to the airport is closed.|leading|led|leads|is leading|Con đường dẫn tới: chủ động, động từ chính là "is closed".`},
{t:'Cụm phân từ và liên từ + V-ing / V3', b:`<p>Khi hai vế cùng chủ ngữ, vế phụ rút gọn được:</p>
<ul><li>Chủ động: <b>V-ing</b>, S + V. <i><b>Working</b> late, she finished the report.</i></li>
<li>Bị động: <b>V3</b>, S + V. <i><b>Located</b> downtown, the hotel is popular.</i></li>
<li>Giữ liên từ: <b>when / while / before / after + V-ing</b>; <b>as / than / if / once + V3</b>. <i><b>When using</b> the machine... <b>As mentioned</b> above... <b>Unless otherwise noted</b>...</i></li>
<li>Cuối câu, chỉ kết quả: <i>Sales rose, <b>resulting in</b> record profits.</i></li></ul>
<p class="tip">Nhìn chủ ngữ sau dấu phẩy: nó <b>làm</b> việc đó thì V-ing, nó <b>được / bị</b> thì V3.</p>`,
q:`------- in 1950, the bakery is the oldest in town.|Founded|Founding|Found|To found|Tiệm bánh được thành lập: V3 của "found".
When ------- the equipment, wear safety gloves.|operating|operated|operate|operation|When + V-ing, người dùng vận hành máy.
As ------- in the contract, payment is due in 30 days.|stated|stating|states|state|As + V3: như đã nêu.
After ------- the contract, both sides shook hands.|signing|signed|sign|signature|After + V-ing, còn tân ngữ "the contract".
The factory upgraded its machines, ------- productivity.|increasing|increased|increases|increase|Chỉ kết quả ở cuối câu, chủ động.
------- by the results, the director approved the plan.|Encouraged|Encouraging|Encourage|Encouragement|Có "by", giám đốc được khích lệ: V3.`},
{t:'So sánh', b:`<ul><li>Bằng: <b>as + tính từ / trạng từ gốc + as</b>; the same as.</li>
<li>Hơn: <b>-er / more ... than</b>. Nhấn mạnh so sánh hơn: <b>much, even, far, still, a lot, considerably</b> (không dùng very).</li>
<li>Nhất: <b>the -est / the most</b> ... of / in / among, hoặc + S have ever V3.</li>
<li>Càng càng: <b>The sooner</b> you apply, <b>the better</b>.</li>
<li>Bất quy tắc: good, better, best; bad, worse, worst; little, less, least; far, further, furthest.</li></ul>
<p class="tip">Thấy "than" thì tìm more hoặc -er. Thấy "as ... as" thì chọn dạng gốc, rồi xét động từ: be dùng tính từ, động từ thường dùng trạng từ.</p>`,
q:`The new model is ------- than the old one.|lighter|light|lightest|lightly|"Than" cần so sánh hơn.
This is the ------- restaurant in the city.|most popular|more popular|popular|popularly|"The ... in the city": so sánh nhất.
The second test was as ------- as the first.|difficult|more difficult|difficulty|most difficult|As + tính từ gốc + as.
Sales were ------- higher than expected.|much|very|more|so|"Much" nhấn mạnh so sánh hơn. "Very" thì không được.
The machine works as ------- as we had hoped.|efficiently|efficient|more efficient|efficiency|"Works" là động từ thường nên dùng trạng từ gốc.
The earlier you book, the ------- the price will be.|lower|low|lowest|more low|Cấu trúc càng ... càng.`},
{t:'Câu điều kiện', b:`<table><tr><th>Loại</th><th>Vế if</th><th>Vế chính</th></tr>
<tr><td>1, có thể xảy ra</td><td>hiện tại đơn</td><td>will / can / câu mệnh lệnh</td></tr>
<tr><td>2, không có thật ở hiện tại</td><td>quá khứ đơn (were)</td><td>would / could + V</td></tr>
<tr><td>3, trái với quá khứ</td><td>had + V3</td><td>would have + V3</td></tr></table>
<p>Đảo bỏ <b>if</b>: <b>Should</b> you have any questions, please call. <b>Had</b> we known, we would have waited. <b>Were</b> I you...</p>
<p>Từ thay if: <b>unless</b> (trừ khi), <b>provided that</b>, <b>as long as</b>, <b>in case</b>.</p>
<p class="tip">"Should you ..." ở đầu câu là mẫu email quen thuộc của TOEIC, nghĩa là "nếu bạn ...".</p>`,
q:`If you ------- any problems, please contact us.|have|will have|had had|having|Loại 1: vế if dùng hiện tại đơn.
If the price were lower, we ------- more units.|would order|will order|ordered|order|Loại 2: were ... would + V.
------- you need assistance, please call the front desk.|Should|Would|Did|Could|Đảo ngữ của "If you should need".
If we had left earlier, we ------- the train.|would have caught|will catch|caught|would catch|Loại 3: had + V3 ... would have + V3.
You may park here ------- you display a permit.|as long as|in spite of|unless|so as to|"Miễn là" + mệnh đề.
------- Ms. Lin known about the delay, she would have called.|Had|If|Should|Has|Đảo ngữ loại 3: Had + S + V3.`},
{t:'Mệnh đề danh từ', b:`<p>Cả một mệnh đề đứng vào chỗ của danh từ:</p>
<ul><li><b>that</b> + câu đủ: <i>The report shows <b>that</b> sales fell.</i></li>
<li><b>what</b> + câu <b>thiếu</b> S hoặc O: <i><b>What</b> we need is time.</i></li>
<li><b>whether / if</b>: liệu có ... không. Đi với "or not", "to V" hoặc sau giới từ thì chỉ dùng <b>whether</b>.</li>
<li><b>how, why, where, when, who, which</b>: theo nghĩa, trật tự là S + V, không đảo.</li>
<li><b>whoever, whatever, whichever</b>: bất kỳ ai, bất kỳ cái gì.</li></ul>
<p class="tip">That hay what? Đọc vế sau: nếu đã đủ chủ ngữ và tân ngữ thì that, nếu hụt một chỗ thì what.</p>`,
q:`The survey shows ------- most customers are satisfied.|that|what|which|whose|Mệnh đề sau đã đủ S + V + bổ ngữ: that.
------- the clients want is faster delivery.|What|That|Which|Whether|Vế sau thiếu tân ngữ của "want": what.
We have not decided ------- to accept the offer.|whether|if|that|what|Trước "to V" chỉ dùng "whether".
Please let me know ------- you will arrive.|when|what|who|which|Hỏi thời điểm, mệnh đề sau đủ thành phần.
The manual explains ------- to replace the battery.|how|that|what|who|How + to V: cách làm gì.
------- arrives first should turn on the lights.|Whoever|Who|Whom|Whatever|"Bất kỳ ai" làm chủ ngữ của "arrives".`},
{t:'Từ chỉ số lượng', b:`<table><tr><th>+ N đếm được số nhiều</th><th>+ N không đếm được</th><th>+ N số ít</th></tr>
<tr><td>many, few, a few, several, both, various, numerous, a number of</td><td>much, little, a little, an amount of</td><td>each, every, another, either, neither</td></tr></table>
<ul><li>Đi với cả hai loại: <b>all, most, some, any, other, a lot of, plenty of</b>.</li>
<li><b>few / little</b>: hầu như không có; <b>a few / a little</b>: có một ít.</li>
<li><b>another</b> + N số ít; <b>other</b> + N số nhiều; <b>the others</b>: những cái còn lại; <b>one another / each other</b>: lẫn nhau.</li>
<li><b>almost all</b> employees, <b>most of the</b> employees, không nói "almost employees".</li></ul>
<p class="tip">Nhìn danh từ ngay sau ô trống có -s hay không. Chừng đó thường đủ loại ba đáp án.</p>`,
q:`------- employee must complete the training.|Every|All|Most|Several|Danh từ số ít "employee": every.
We received ------- complaints about the new design.|several|much|every|each|Danh từ số nhiều: several.
There is ------- information about the accident.|little|few|many|several|"Information" không đếm được.
Ms. Gray bought ------- ticket for her brother.|another|other|others|all|Danh từ số ít: another.
------- of the participants were satisfied.|Most|Almost|Every|Much|"Most of the" + N số nhiều. "Almost" không đi với "of".
The two managers often help -------.|each other|another|other|the other one|Giúp đỡ lẫn nhau.`},
{t:'Đảo ngữ và các cấu trúc hiếm', b:`<p>Mỗi đề chỉ có 0 đến 1 câu, nhưng là câu phân loại mức 800.</p>
<ul><li>Từ phủ định đầu câu, đảo trợ động từ: <b>Never, Rarely, Seldom, Hardly, Not only, Only after, Not until</b>. <i>Rarely <b>does</b> he work late.</i></li>
<li>Email: <b>Enclosed is</b> ..., <b>Attached are</b> ...: động từ chia theo danh từ phía sau.</li>
<li><b>so + tính từ + that</b>; <b>such + (a) + tính từ + N + that</b>.</li>
<li><b>too + tính từ + to V</b> (quá ... không thể); <b>tính từ + enough to V</b>; <b>enough + N</b>.</li>
<li><b>would rather V than V</b>; <b>no later than</b> (chậm nhất là); <b>no longer</b> (không còn nữa).</li></ul>`,
q:`------- is a copy of your contract.|Enclosed|Enclosing|Enclosure|Encloses|Đảo ngữ trong thư: Enclosed is + N.
Rarely ------- such positive reviews.|do we receive|we receive|we do receive|receive we|"Rarely" đầu câu nên đảo trợ động từ.
The box was ------- heavy that no one could lift it.|so|such|too|very|So + tính từ + that.
The room is large ------- to hold 200 people.|enough|too|so|very|Tính từ + enough + to V.
Applications must be received ------- May 10.|no later than|no longer|not until than|no sooner|"Chậm nhất là" + mốc thời gian.
It was ------- a successful event that we will repeat it.|such|so|too|very|Such + a + tính từ + N + that.`},
{t:'Chọn từ theo cụm (collocation)', b:`<p>Khoảng một phần ba Part 5 là câu từ vựng: bốn đáp án cùng từ loại, khác nghĩa. Người học theo cụm thắng người học từ đơn.</p>
<table><tr><td>meet</td><td>a deadline, a requirement, demand</td></tr><tr><td>reach</td><td>an agreement, a conclusion</td></tr><tr><td>place</td><td>an order, an advertisement</td></tr>
<tr><td>conduct</td><td>a survey, an interview, research</td></tr><tr><td>raise</td><td>funds, awareness, a question</td></tr><tr><td>submit</td><td>a report, an application</td></tr>
<tr><td>fill</td><td>a position, an order, a prescription</td></tr><tr><td>launch</td><td>a product, a campaign</td></tr><tr><td>file</td><td>a complaint, a claim</td></tr><tr><td>assume, take on</td><td>responsibility</td></tr></table>
<p class="tip">Khi chữa đề, chép cả cụm vào sổ, không chép từ đơn. Ví dụ "meet the deadline", không phải "deadline: hạn chót".</p>`,
q:`We must work quickly to ------- the deadline.|meet|reach|make|fill|Cụm "meet the deadline".
The two companies ------- an agreement last night.|reached|met|placed|conducted|Cụm "reach an agreement".
The team will ------- a survey of local shoppers.|conduct|place|raise|fill|Cụm "conduct a survey".
Call this number to ------- an order.|place|launch|meet|hold|Cụm "place an order".
The charity event helped ------- funds for the hospital.|raise|rise|lift|grow|Cụm "raise funds". "Rise" không có tân ngữ.
We need someone to ------- the vacant position.|fill|reach|submit|conduct|Cụm "fill a position".`},
{t:'Các cặp từ dễ nhầm', b:`<table>
<tr><td><b>rise</b> (không O)</td><td><b>raise</b> + O</td></tr><tr><td><b>affect</b> (v)</td><td><b>effect</b> (n)</td></tr><tr><td><b>economic</b> thuộc kinh tế</td><td><b>economical</b> tiết kiệm</td></tr>
<tr><td><b>lend</b> cho mượn</td><td><b>borrow</b> mượn</td></tr><tr><td><b>say / mention</b> + that</td><td><b>tell / inform / notify</b> + người</td></tr><tr><td><b>considerable</b> đáng kể</td><td><b>considerate</b> chu đáo</td></tr>
<tr><td><b>successful</b> thành công</td><td><b>successive</b> liên tiếp</td></tr><tr><td><b>confident</b> tự tin</td><td><b>confidential</b> bảo mật</td></tr><tr><td><b>respectful</b> tôn trọng</td><td><b>respective</b> tương ứng</td></tr>
<tr><td><b>personal</b> cá nhân</td><td><b>personnel</b> nhân sự</td></tr></table>
<p>Ngoại động từ người Việt hay thêm giới từ thừa: <b>discuss</b> the plan, <b>contact</b> us, <b>attend</b> the meeting, <b>enter</b> the room, <b>access</b> the file, <b>approach</b> the gate.</p>`,
q:`The new tax will ------- small businesses.|affect|effect|effective|affection|Sau "will" cần động từ: affect.
Please keep these files strictly -------.|confidential|confident|confidence|confidently|Tài liệu "bảo mật", không phải "tự tin".
This car is very ------- and saves fuel.|economical|economic|economy|economics|Tiết kiệm nhiên liệu: economical.
We will ------- the proposal at the next meeting.|discuss|talk|discuss about|speak|"Discuss" có tân ngữ trực tiếp, không cần "about".
Ms. Hong ------- us that the office would be closed.|informed|said|mentioned|announced|Inform + người + that.
Interest rates ------- by one percent last month.|rose|raised|were risen|have raised|Không có tân ngữ: rise, quá khứ là rose.`},
{t:'Chiến thuật Part 5 và tổng ôn', b:`<p>30 câu trong <b>10 đến 12 phút</b>. Phần dư để dành cho Part 7.</p>
<ol><li><b>Nhìn bốn đáp án trước.</b> Cùng gốc từ khác đuôi → câu từ loại. Cùng động từ khác dạng → câu thì hoặc thể. Liên từ lẫn giới từ → nhìn sau ô trống. Bốn từ khác nghĩa → câu từ vựng.</li>
<li><b>Câu ngữ pháp:</b> chỉ đọc quanh ô trống, 5 đến 15 giây.</li><li><b>Câu từ vựng:</b> đọc cả câu, tìm cụm đi kèm, tối đa 25 giây.</li><li><b>Không biết thì chọn đại rồi đi tiếp.</b> TOEIC không trừ điểm câu sai.</li></ol>
<p>Thứ tự kiểm tra câu động từ: câu đã có động từ chính chưa → số ít hay nhiều → chủ động hay bị động → thì.</p>`,
q:`The updated ------- will be posted on our website.|schedule|scheduling it|to schedule|schedules are|Sau tính từ "updated" cần danh từ số ít.
Mr. Novak ------- the position if the salary is increased.|will accept|accepted|has accepted|accepting|Điều kiện loại 1: vế chính dùng will.
------- its small size, the camera takes excellent photos.|Despite|Although|Because|However|Sau là cụm danh từ, ý đối lập.
The sales figures ------- carefully before the meeting.|should be checked|should check|checking|has been checked|Số liệu được kiểm tra, chủ ngữ số nhiều.
The workshop is open to everyone ------- in photography.|interested|interesting|interest|interests|Rút gọn "who is interested in".
Ms. Abe's presentation was both informative ------- entertaining.|and|or|nor|but|Cặp both ... and.`}
];
