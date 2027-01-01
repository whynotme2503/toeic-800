// Mỗi chủ đề bắt đầu bằng "# tên". Mỗi dòng: từ|loại|nghĩa|cụm hay gặp trong đề
const VOCAB_RAW = `
# Văn phòng hằng ngày
office|n|văn phòng|work in the main office
desk|n|bàn làm việc|leave it on my desk
document|n|tài liệu|print the document
copy|n|bản sao|make a copy of the form
printer|n|máy in|the printer is out of paper
colleague|n|đồng nghiệp|have lunch with a colleague
manager|n|quản lý|speak to the manager
employee|n|nhân viên|a full-time employee
department|n|phòng ban|the accounting department
schedule|n|lịch trình|check the schedule
file|v|lưu hồ sơ, nộp đơn|file the reports by date
supplies|n|đồ dùng, vật tư|order office supplies
equipment|n|thiết bị (không đếm được)|install new equipment
drawer|n|ngăn kéo|the top drawer of the cabinet
shelf|n|kệ|put the books on the shelf
assistant|n|trợ lý|ask my assistant for help
staff|n|toàn bộ nhân viên|train the new staff
task|n|nhiệm vụ|complete the task on time
available|adj|có sẵn, rảnh|available this afternoon
busy|adj|bận, đông|a busy street
# Họp hành
meeting|n|cuộc họp|attend a weekly meeting
agenda|n|chương trình họp|the first item on the agenda
attend|v|tham dự|attend the conference
attendee|n|người tham dự|every attendee gets a badge
conference|n|hội nghị|an annual conference
presentation|n|bài thuyết trình|give a presentation
postpone|v|hoãn lại|postpone the meeting until Friday
cancel|v|hủy|cancel the appointment
reschedule|v|dời lịch|reschedule the interview
participate|v|tham gia|participate in a workshop
discuss|v|thảo luận (không đi với about)|discuss the budget
suggest|v|đề xuất|suggest a different date
agree|v|đồng ý|agree with the proposal
decision|n|quyết định|make a decision
opinion|n|ý kiến|share your opinion
remind|v|nhắc nhở|remind me of the deadline
handout|n|tài liệu phát tay|pass out the handout
projector|n|máy chiếu|set up the projector
summary|n|bản tóm tắt|a brief summary of the report
brief|adj|ngắn gọn|a brief announcement
# Điện thoại và email
receive|v|nhận|receive an email
reply|v|trả lời|reply to the customer
attach|v|đính kèm|attach the file
attachment|n|tệp đính kèm|open the attachment
contact|v|liên hệ (không đi với to)|contact us by phone
message|n|tin nhắn|leave a message
forward|v|chuyển tiếp|forward the email to me
confirm|v|xác nhận|confirm your reservation
confirmation|n|sự xác nhận|a confirmation number
respond|v|phản hồi|respond to the inquiry
response|n|câu trả lời|wait for a response
inquiry|n|câu hỏi, yêu cầu thông tin|an inquiry about prices
inform|v|thông báo cho ai|inform customers of the change
notify|v|báo cho biết|notify the manager immediately
extension|n|số máy lẻ; sự gia hạn|dial extension 204
urgent|adj|khẩn cấp|an urgent request
regarding|prep|về việc|a question regarding your order
correspondence|n|thư từ|business correspondence
directory|n|danh bạ|the employee directory
immediately|adv|ngay lập tức|call back immediately
# Tuyển dụng
apply|v|nộp đơn; áp dụng|apply for the position
applicant|n|người nộp đơn|interview each applicant
application|n|đơn xin|submit an application
candidate|n|ứng viên|a qualified candidate
position|n|vị trí công việc|an open position
resume|n|sơ yếu lý lịch|send your resume
interview|n|phỏng vấn|a job interview
hire|v|tuyển|hire more workers
recruit|v|tuyển mộ|recruit recent graduates
qualified|adj|đủ năng lực|highly qualified applicants
qualification|n|bằng cấp, năng lực|meet the minimum qualification
experience|n|kinh nghiệm|five years of experience
requirement|n|yêu cầu|meet the requirement
require|v|đòi hỏi|require a college degree
reference|n|thư giới thiệu; tham khảo|a letter of reference
vacancy|n|chỗ trống (việc, phòng)|fill a vacancy
salary|n|lương|a competitive salary
certificate|n|chứng chỉ|a training certificate
degree|n|bằng đại học; mức độ|a degree in finance
eligible|adj|đủ điều kiện|eligible for the position
# Nhân sự và phúc lợi
benefit|n|phúc lợi, lợi ích|a generous benefit package
bonus|n|tiền thưởng|a year-end bonus
insurance|n|bảo hiểm|health insurance
promote|v|thăng chức; quảng bá|promote her to manager
promotion|n|sự thăng chức; khuyến mãi|receive a promotion
retire|v|nghỉ hưu|retire after thirty years
retirement|n|sự nghỉ hưu|a retirement party
resign|v|từ chức|resign from the board
replace|v|thay thế|replace the old manager
replacement|n|người hoặc vật thay thế|find a replacement
transfer|v|chuyển (công tác, tiền)|transfer to the Tokyo branch
evaluate|v|đánh giá|evaluate job performance
evaluation|n|sự đánh giá|an annual evaluation
performance|n|hiệu suất; buổi diễn|a strong sales performance
supervisor|n|người giám sát|report to your supervisor
personnel|n|nhân sự|the personnel department
training|n|sự đào tạo|attend a training session
encourage|v|khuyến khích|encourage employees to apply
dedicated|adj|tận tâm|a dedicated team
probation|n|thời gian thử việc|a three-month probation period
# Mua sắm
purchase|v|mua|purchase a ticket online
customer|n|khách hàng|a regular customer
price|n|giá|the original price
discount|n|giảm giá|a 20 percent discount
receipt|n|hóa đơn bán lẻ, biên nhận|keep your receipt
refund|n|tiền hoàn lại|request a full refund
exchange|v|đổi|exchange it for a larger size
return|v|trả lại|return the defective item
item|n|món hàng|items on sale
cashier|n|thu ngân|pay the cashier
store|n|cửa hàng|a department store
merchandise|n|hàng hóa (không đếm được)|display the merchandise
display|v|trưng bày|display products in the window
brand|n|thương hiệu|a well-known brand
coupon|n|phiếu giảm giá|use this coupon
warranty|n|bảo hành|a two-year warranty
affordable|adj|giá phải chăng|an affordable apartment
expensive|adj|đắt|too expensive to repair
quality|n|chất lượng|high quality products
offer|v|đưa ra, cung cấp|offer free delivery
# Đặt hàng và giao hàng
order|n|đơn hàng|place an order
deliver|v|giao hàng|deliver the package
delivery|n|sự giao hàng|next-day delivery
shipment|n|lô hàng|track the shipment
shipping|n|việc vận chuyển|free shipping on all orders
package|n|gói hàng|a damaged package
warehouse|n|nhà kho|store goods in a warehouse
inventory|n|hàng tồn kho|check the inventory
stock|n|hàng trong kho|out of stock
supplier|n|nhà cung cấp|a reliable supplier
supply|v|cung cấp|supply parts to factories
track|v|theo dõi|track your order online
fragile|adj|dễ vỡ|handle fragile items carefully
load|v|chất hàng lên|load boxes onto a truck
carton|n|thùng giấy|stack each carton
label|n|nhãn|put a label on the box
prompt|adj|nhanh chóng|thank you for your prompt reply
promptly|adv|nhanh chóng, đúng giờ|ship orders promptly
delay|n|sự chậm trễ|apologize for the delay
arrive|v|đến nơi|arrive on schedule
# Nhà hàng
restaurant|n|nhà hàng|open a new restaurant
menu|n|thực đơn|a seasonal menu
reservation|n|sự đặt chỗ|make a reservation
reserve|v|đặt trước|reserve a table for six
chef|n|đầu bếp|the head chef
meal|n|bữa ăn|prepare a meal
beverage|n|đồ uống|order a beverage
ingredient|n|nguyên liệu|a fresh ingredient
recipe|n|công thức nấu ăn|follow the recipe
serve|v|phục vụ|serve breakfast until ten
server|n|người phục vụ; máy chủ|ask the server for the bill
cater|v|cung cấp tiệc|cater the company banquet
catering|n|dịch vụ tiệc|hire a catering company
banquet|n|tiệc lớn|an awards banquet
appetizer|n|món khai vị|a free appetizer
delicious|adj|ngon|a delicious dessert
flavor|n|hương vị|add flavor to the soup
patron|n|khách quen (trang trọng)|patrons are waiting to be seated
vegetarian|adj|chay|a vegetarian option
cuisine|n|nền ẩm thực|authentic Italian cuisine
# Du lịch và sân bay
airport|n|sân bay|drive to the airport
flight|n|chuyến bay|a direct flight to Seoul
passenger|n|hành khách|each passenger must check in
luggage|n|hành lý (không đếm được)|carry your luggage
baggage|n|hành lý|the baggage claim area
departure|n|sự khởi hành|the departure time
depart|v|khởi hành|depart from gate 12
arrival|n|sự đến nơi|upon arrival at the hotel
board|v|lên (tàu, máy bay)|board the plane
boarding|n|việc lên máy bay|show your boarding pass
itinerary|n|lịch trình chuyến đi|a detailed itinerary
destination|n|điểm đến|a popular tourist destination
travel|v|đi lại, du lịch|travel on business
agency|n|đại lý, cơ quan|a travel agency
passport|n|hộ chiếu|renew your passport
fare|n|tiền vé|a round-trip fare
aisle|n|lối đi|an aisle seat
connecting|adj|nối chuyến|miss a connecting flight
customs|n|hải quan|go through customs
abroad|adv|ở nước ngoài|study abroad for a year
# Khách sạn
accommodation|n|chỗ ở|arrange accommodation for guests
accommodate|v|đủ chỗ cho; đáp ứng|accommodate up to 200 people
guest|n|khách|a hotel guest
lobby|n|sảnh|meet in the lobby
reception|n|quầy lễ tân; tiệc chiêu đãi|call the reception desk
suite|n|phòng hạng sang|book a suite
amenity|n|tiện nghi|every amenity you need
complimentary|adj|miễn phí, tặng kèm|complimentary breakfast
vacant|adj|trống|a vacant room
occupied|adj|đang có người dùng|all the seats are occupied
housekeeping|n|bộ phận buồng phòng|call housekeeping for towels
facility|n|cơ sở, tiện ích|a fitness facility
luxurious|adj|sang trọng|a luxurious resort
convenient|adj|thuận tiện|a convenient location
convenience|n|sự thuận tiện|at your earliest convenience
comfortable|adj|thoải mái|comfortable chairs
check-in|n|việc nhận phòng, làm thủ tục|early check-in is available
located|adj|nằm ở|located near the station
location|n|địa điểm|a central location
overnight|adv|qua đêm|stay overnight
# Giao thông
traffic|n|giao thông|stuck in traffic
vehicle|n|xe cộ|park your vehicle
commute|v|đi làm hằng ngày|commute by train
commuter|n|người đi làm xa|a commuter train
transportation|n|phương tiện đi lại|public transportation
route|n|tuyến đường|an alternate route
detour|n|đường vòng|take a detour
intersection|n|giao lộ|turn left at the intersection
pedestrian|n|người đi bộ|a pedestrian crossing
parking|n|việc đỗ xe|a parking lot
platform|n|sân ga|wait on the platform
construction|n|công trình, việc xây dựng|under construction
repair|v|sửa chữa|repair the road
congestion|n|sự tắc nghẽn|ease traffic congestion
fuel|n|nhiên liệu|reduce fuel costs
bridge|n|cây cầu|the bridge will be closed
approach|v|đến gần, tiếp cận|approach the building
direction|n|hướng, chỉ dẫn|drive in the opposite direction
distance|n|khoảng cách|within walking distance
avoid|v|tránh (+ V-ing)|avoid driving downtown
# Nhà ở và bất động sản
apartment|n|căn hộ|rent an apartment
rent|n|tiền thuê|pay the monthly rent
tenant|n|người thuê|the previous tenant
landlord|n|chủ nhà|contact the landlord
lease|n|hợp đồng thuê|sign a one-year lease
property|n|bất động sản, tài sản|commercial property
realtor|n|người môi giới nhà đất|call a realtor
deposit|n|tiền cọc|a security deposit
furnished|adj|có nội thất|a fully furnished studio
spacious|adj|rộng rãi|a spacious kitchen
neighborhood|n|khu dân cư|a quiet neighborhood
resident|n|cư dân|local residents
residential|adj|thuộc khu dân cư|a residential area
utility|n|tiện ích (điện, nước)|utility bills
relocate|v|chuyển địa điểm|relocate the headquarters
relocation|n|sự di dời|relocation expenses
mortgage|n|khoản vay mua nhà|apply for a mortgage
inspect|v|kiểm tra|inspect the building
inspection|n|sự kiểm tra|a safety inspection
adjacent|adj|liền kề (+ to)|adjacent to the park
# Ngân hàng
account|n|tài khoản|open a savings account
balance|n|số dư; sự cân bằng|check your account balance
withdraw|v|rút (tiền)|withdraw cash
loan|n|khoản vay|apply for a loan
interest|n|lãi suất; sự quan tâm|a low interest rate
payment|n|khoản thanh toán|a monthly payment
transaction|n|giao dịch|a secure transaction
fee|n|lệ phí|a registration fee
charge|v|tính phí|charge an extra fee
credit|n|tín dụng|a credit card
statement|n|bản sao kê; tuyên bố|a bank statement
due|adj|đến hạn|the payment is due Friday
overdue|adj|quá hạn|an overdue invoice
debt|n|nợ|pay off a debt
cash|n|tiền mặt|pay in cash
currency|n|tiền tệ|foreign currency
branch|n|chi nhánh|the downtown branch
teller|n|nhân viên giao dịch|speak with a bank teller
approve|v|phê duyệt|approve the loan
approval|n|sự phê duyệt|subject to approval
# Kế toán và ngân sách
budget|n|ngân sách|stay within the budget
expense|n|chi phí|travel expenses
invoice|n|hóa đơn đòi tiền|send an invoice
accountant|n|kế toán viên|hire an accountant
accounting|n|ngành kế toán|accounting software
reimburse|v|hoàn tiền đã ứng|reimburse employees for travel
reimbursement|n|khoản hoàn tiền|request reimbursement
estimate|n|bản ước tính|a cost estimate
calculate|v|tính toán|calculate the total cost
total|adj|tổng|the total amount
amount|n|số lượng, số tiền|a large amount of money
revenue|n|doanh thu|annual revenue
profit|n|lợi nhuận|make a profit
profitable|adj|có lãi|a profitable business
loss|n|khoản lỗ, mất mát|report a loss
audit|n|kiểm toán|an internal audit
fiscal|adj|thuộc tài khóa|the end of the fiscal year
quarter|n|quý|the third quarter
financial|adj|thuộc tài chính|financial advice
reduce|v|giảm|reduce costs
# Bán hàng
sales|n|doanh số, bộ phận bán hàng|increase sales
representative|n|đại diện|a sales representative
client|n|khách hàng (dịch vụ)|meet with a client
increase|v|tăng|increase by ten percent
decrease|v|giảm|decrease in value
target|n|mục tiêu|reach the sales target
goal|n|mục tiêu|set a realistic goal
achieve|v|đạt được|achieve our goals
achievement|n|thành tựu|a remarkable achievement
exceed|v|vượt quá|exceed expectations
expectation|n|sự mong đợi|meet customer expectations
market|n|thị trường|enter a new market
compete|v|cạnh tranh|compete with larger firms
competitor|n|đối thủ|our main competitor
competitive|adj|cạnh tranh|competitive prices
negotiate|v|đàm phán|negotiate a lower price
deal|n|thỏa thuận, món hời|close a deal
demand|n|nhu cầu|meet growing demand
steady|adj|đều đặn|steady growth
significantly|adv|đáng kể|improve significantly
# Marketing và quảng cáo
advertise|v|quảng cáo|advertise on social media
advertisement|n|mẩu quảng cáo|place an advertisement
campaign|n|chiến dịch|launch a marketing campaign
launch|v|ra mắt|launch a new product
survey|n|khảo sát|conduct a survey
consumer|n|người tiêu dùng|consumer demand
promotional|adj|để quảng bá|promotional materials
brochure|n|tờ quảng cáo gấp|request a brochure
flyer|n|tờ rơi|hand out flyers
slogan|n|khẩu hiệu|a catchy slogan
audience|n|khán giả, đối tượng|attract a younger audience
attract|v|thu hút|attract new customers
attractive|adj|hấp dẫn|an attractive offer
feature|n|tính năng|a useful feature
popular|adj|phổ biến|popular with tourists
popularity|n|sự phổ biến|gain popularity
effective|adj|hiệu quả; có hiệu lực|an effective strategy
strategy|n|chiến lược|a pricing strategy
trend|n|xu hướng|follow market trends
release|v|phát hành|release the results
# Sản xuất và nhà máy
factory|n|nhà máy|a car factory
manufacture|v|sản xuất|manufacture electronic parts
manufacturer|n|nhà sản xuất|a furniture manufacturer
produce|v|tạo ra|produce high-quality goods
production|n|sự sản xuất|increase production
productive|adj|năng suất|a productive meeting
productivity|n|năng suất|improve productivity
assembly|n|sự lắp ráp|an assembly line
assemble|v|lắp ráp; tập hợp|assemble the furniture
machinery|n|máy móc (không đếm được)|operate heavy machinery
operate|v|vận hành|operate a machine
operation|n|hoạt động, sự vận hành|hours of operation
maintain|v|duy trì, bảo dưỡng|maintain the equipment
maintenance|n|việc bảo trì|routine maintenance
defect|n|lỗi sản phẩm|a manufacturing defect
defective|adj|bị lỗi|replace defective parts
material|n|vật liệu|raw materials
plant|n|nhà máy; cây|a power plant
capacity|n|sức chứa, công suất|operate at full capacity
efficient|adj|hiệu quả, tiết kiệm|an efficient system
# An toàn lao động
safety|n|sự an toàn|safety regulations
secure|adj|an toàn, chắc chắn|a secure area
security|n|an ninh|contact building security
protective|adj|để bảo vệ|wear protective clothing
protect|v|bảo vệ|protect your eyes
helmet|n|mũ bảo hộ|wear a helmet
hazard|n|mối nguy|a fire hazard
hazardous|adj|nguy hiểm|hazardous waste
emergency|n|tình huống khẩn cấp|an emergency exit
evacuate|v|sơ tán|evacuate the building
procedure|n|quy trình|follow the safety procedure
regulation|n|quy định|comply with the regulation
comply|v|tuân thủ (+ with)|comply with the rules
compliance|n|sự tuân thủ|in compliance with the law
prohibit|v|cấm|prohibit smoking indoors
prevent|v|ngăn ngừa|prevent accidents
caution|n|sự cẩn trọng|use caution when driving
restrict|v|hạn chế|restrict access to the lab
authorized|adj|được cấp phép|authorized personnel only
injury|n|chấn thương|report any injury
# Công nghệ
software|n|phần mềm (không đếm được)|install the software
device|n|thiết bị|a mobile device
install|v|cài đặt, lắp đặt|install a security camera
installation|n|việc lắp đặt|free installation
update|v|cập nhật|update the website
upgrade|v|nâng cấp|upgrade the computer system
access|n|quyền truy cập|have access to the database
password|n|mật khẩu|reset your password
technical|adj|thuộc kỹ thuật|technical support
technician|n|kỹ thuật viên|send a technician
malfunction|n|sự trục trặc|a system malfunction
function|v|hoạt động|function properly
properly|adv|đúng cách|work properly
temporary|adj|tạm thời|a temporary solution
temporarily|adv|tạm thời|temporarily unavailable
compatible|adj|tương thích (+ with)|compatible with most phones
innovative|adj|sáng tạo|an innovative design
innovation|n|sự đổi mới|technological innovation
user|n|người dùng|user-friendly design
backup|n|bản sao lưu|make a backup of your data
# Dịch vụ khách hàng
service|n|dịch vụ|customer service
complaint|n|lời phàn nàn|file a complaint
complain|v|phàn nàn|complain about the noise
satisfied|adj|hài lòng|a satisfied customer
satisfaction|n|sự hài lòng|customer satisfaction
satisfactory|adj|đạt yêu cầu|a satisfactory result
apologize|v|xin lỗi|apologize for the mistake
apology|n|lời xin lỗi|accept our apology
inconvenience|n|sự bất tiện|sorry for the inconvenience
resolve|v|giải quyết|resolve the problem quickly
solution|n|giải pháp|find a solution
feedback|n|ý kiến phản hồi|provide feedback
assist|v|hỗ trợ|assist customers with returns
assistance|n|sự hỗ trợ|need technical assistance
helpful|adj|hữu ích|a helpful suggestion
polite|adj|lịch sự|a polite reply
policy|n|chính sách|the return policy
guarantee|v|bảo đảm|guarantee satisfaction
appreciate|v|trân trọng, cảm kích|appreciate your patience
patience|n|sự kiên nhẫn|thank you for your patience
# Hợp đồng và pháp lý
contract|n|hợp đồng|sign a contract
contractor|n|nhà thầu|hire a contractor
agreement|n|thỏa thuận|reach an agreement
sign|v|ký|sign the form
signature|n|chữ ký|require a signature
terms|n|điều khoản|the terms of the contract
condition|n|điều kiện, tình trạng|in good condition
expire|v|hết hạn|expire next month
expiration|n|sự hết hạn|the expiration date
renew|v|gia hạn|renew the subscription
renewal|n|sự gia hạn|contract renewal
legal|adj|thuộc pháp lý|seek legal advice
attorney|n|luật sư|consult an attorney
clause|n|điều khoản|add a clause
obligation|n|nghĩa vụ|without obligation
party|n|bên (trong hợp đồng); bữa tiệc|each party must sign
confidential|adj|bảo mật|confidential information
valid|adj|còn hiệu lực|valid for one year
violate|v|vi phạm|violate the agreement
terminate|v|chấm dứt|terminate the contract
# Dự án và hạn chót
project|n|dự án|manage a project
deadline|n|hạn chót|meet the deadline
submit|v|nộp|submit the proposal
submission|n|sự nộp, bài nộp|the submission deadline
proposal|n|đề xuất|a business proposal
propose|v|đề xuất|propose a new plan
progress|n|tiến độ|make progress
phase|n|giai đoạn|the final phase
complete|v|hoàn thành|complete the survey
completion|n|sự hoàn thành|near completion
assign|v|phân công|assign tasks to the team
assignment|n|nhiệm vụ được giao|a difficult assignment
responsible|adj|chịu trách nhiệm (+ for)|responsible for the budget
responsibility|n|trách nhiệm|take responsibility
coordinate|v|phối hợp|coordinate the event
priority|n|ưu tiên|a top priority
outline|n|dàn ý|an outline of the plan
revise|v|chỉnh sửa|revise the report
revision|n|bản sửa|make a few revisions
extend|v|gia hạn, kéo dài|extend the deadline
# Sự kiện và giải trí
event|n|sự kiện|host an event
venue|n|địa điểm tổ chức|choose a larger venue
ticket|n|vé|buy tickets in advance
admission|n|phí vào cửa; sự nhận vào|free admission for children
exhibit|n|vật hoặc khu triển lãm|visit the new exhibit
exhibition|n|cuộc triển lãm|an art exhibition
museum|n|bảo tàng|the history museum
theater|n|nhà hát, rạp|in front of the theater
audition|n|buổi thử vai|hold an audition
concert|n|buổi hòa nhạc|an outdoor concert
celebrate|v|ăn mừng|celebrate the anniversary
anniversary|n|lễ kỷ niệm|the company's tenth anniversary
ceremony|n|nghi lễ|an opening ceremony
award|n|giải thưởng|win an award
host|v|tổ chức, đón tiếp|host a charity dinner
invite|v|mời|invite the clients
invitation|n|lời mời|accept the invitation
volunteer|n|tình nguyện viên|need more volunteers
donate|v|quyên góp|donate to a local charity
donation|n|khoản quyên góp|make a donation
# Y tế
appointment|n|cuộc hẹn|make a dental appointment
patient|n|bệnh nhân|examine a patient
physician|n|bác sĩ|see a physician
clinic|n|phòng khám|a walk-in clinic
pharmacy|n|hiệu thuốc|a pharmacy near the clinic
pharmacist|n|dược sĩ|ask your pharmacist
prescription|n|đơn thuốc|fill a prescription
medicine|n|thuốc|take the medicine twice daily
medical|adj|thuộc y tế|medical records
treatment|n|sự điều trị|receive treatment
symptom|n|triệu chứng|describe your symptom
examine|v|khám, xem xét|examine the results
recover|v|hồi phục|recover from an illness
healthy|adj|khỏe mạnh|a healthy diet
surgery|n|phẫu thuật|recover from surgery
nutrition|n|dinh dưỡng|an expert in nutrition
exercise|n|việc tập thể dục|regular exercise
fitness|n|thể lực|a fitness center
prescribe|v|kê đơn|prescribe medication
checkup|n|buổi khám tổng quát|an annual checkup
# Động từ tả tranh (Part 1)
lean|v|dựa vào|lean against the wall
hang|v|treo|hang a picture on the wall
stack|v|xếp chồng|stack the chairs
arrange|v|sắp xếp|arrange flowers in a vase
adjust|v|điều chỉnh|adjust the microphone
pour|v|rót|pour coffee into a cup
sweep|v|quét|sweep the floor
wipe|v|lau|wipe the counter
water|v|tưới|water the plants
reach|v|với tới; đạt tới|reach for a book
kneel|v|quỳ|kneel on the ground
bend|v|cúi xuống|bend over the table
point|v|chỉ vào|point at the screen
face|v|đối diện, hướng về|face each other
line|v|xếp dọc theo|trees line the street
cross|v|băng qua|cross the street
climb|v|leo|climb the stairs
browse|v|xem lướt|browse in a bookstore
try on|v|mặc thử|try on a jacket
set up|v|dựng, bố trí|set up a tent
# Danh từ tả tranh (Part 1)
railing|n|lan can|hold onto the railing
ladder|n|cái thang|climb a ladder
curb|n|lề đường|parked along the curb
pavement|n|mặt đường (Mỹ), vỉa hè (Anh)|resurface the pavement
sidewalk|n|vỉa hè|walk along the sidewalk
staircase|n|cầu thang|go up the staircase
counter|n|quầy|stand behind the counter
cabinet|n|tủ|a filing cabinet
container|n|thùng chứa|fill a container
cart|n|xe đẩy|push a shopping cart
wheelbarrow|n|xe cút kít|push a wheelbarrow
broom|n|cái chổi|sweep with a broom
podium|n|bục phát biểu|stand at the podium
microscope|n|kính hiển vi|look through a microscope
fountain|n|đài phun nước|gather around the fountain
pier|n|cầu tàu|walk along the pier
dock|n|bến tàu|boats tied to the dock
canopy|n|mái che|sit under a canopy
fence|n|hàng rào|paint the fence
instrument|n|nhạc cụ; dụng cụ|play an instrument
# Thông báo công cộng
announce|v|thông báo|announce the winner
announcement|n|lời thông báo|an important announcement
notice|n|thông báo|until further notice
visitor|n|khách tham quan|visitors must sign in
entrance|n|lối vào|the main entrance
exit|n|lối ra|use the rear exit
renovate|v|cải tạo|renovate the lobby
renovation|n|sự cải tạo|closed for renovation
closure|n|sự đóng cửa|a road closure
resume operations|v|hoạt động trở lại|resume operations on Monday
public|adj|công cộng|a public library
community|n|cộng đồng|a community center
council|n|hội đồng|the city council
mayor|n|thị trưởng|the mayor will speak
permit|n|giấy phép|a parking permit
permission|n|sự cho phép|without written permission
effect|n|hiệu lực, ảnh hưởng|take effect on May 1
affect|v|ảnh hưởng|affect all residents
remain|v|vẫn còn, giữ nguyên|remain open during repairs
weather|n|thời tiết|due to bad weather
# Trạng từ hay thi Part 5
recently|adv|gần đây|recently hired employees
currently|adv|hiện tại|currently under repair
frequently|adv|thường xuyên|frequently asked questions
approximately|adv|xấp xỉ (+ số)|approximately 200 guests
nearly|adv|gần như (+ số)|nearly 50 years
completely|adv|hoàn toàn|completely free of charge
directly|adv|trực tiếp|report directly to the director
quickly|adv|nhanh|respond quickly
carefully|adv|cẩn thận|read the manual carefully
clearly|adv|rõ ràng|explain the rules clearly
easily|adv|dễ dàng|easily accessible by bus
finally|adv|cuối cùng|finally reach an agreement
usually|adv|thường|usually arrive before nine
rarely|adv|hiếm khi|rarely travel for work
previously|adv|trước đây|previously owned cars
shortly|adv|chẳng bao lâu nữa|begin shortly
briefly|adv|ngắn gọn|speak briefly
relatively|adv|tương đối|relatively inexpensive
especially|adv|đặc biệt là|especially in summer
exclusively|adv|dành riêng|exclusively for members
# Nghiên cứu và phát triển
research|n|nghiên cứu (không đếm được)|conduct research
researcher|n|nhà nghiên cứu|a lead researcher
develop|v|phát triển|develop a new app
development|n|sự phát triển|product development
laboratory|n|phòng thí nghiệm|a modern laboratory
experiment|n|thí nghiệm|carry out an experiment
analyze|v|phân tích|analyze the data
analysis|n|sự phân tích|a detailed analysis
data|n|dữ liệu|collect data
result|n|kết quả|the survey results
finding|n|phát hiện, kết luận|publish their findings
prototype|n|mẫu thử|test the prototype
patent|n|bằng sáng chế|apply for a patent
design|v|thiết kế|design a logo
reliable|adj|đáng tin cậy|a reliable source
accurate|adj|chính xác|accurate records
accuracy|n|độ chính xác|check for accuracy
improve|v|cải thiện|improve the quality
improvement|n|sự cải thiện|a major improvement
investigate|v|điều tra|investigate the cause
# Môi trường và năng lượng
environment|n|môi trường|protect the environment
environmental|adj|thuộc môi trường|environmental issues
environmentally|adv|về mặt môi trường|environmentally friendly products
recycle|v|tái chế|recycle used paper
waste|n|rác thải, sự lãng phí|reduce waste
pollution|n|ô nhiễm|air pollution
energy|n|năng lượng|energy-efficient appliances
solar|adj|thuộc mặt trời|solar panels
conserve|v|tiết kiệm, bảo tồn|conserve water
conservation|n|sự bảo tồn|wildlife conservation
resource|n|nguồn lực, tài nguyên|natural resources
electricity|n|điện|save electricity
consumption|n|mức tiêu thụ|energy consumption
consume|v|tiêu thụ|consume less power
sustainable|adj|bền vững|sustainable development
impact|n|tác động|have a positive impact
harmful|adj|có hại|harmful chemicals
climate|n|khí hậu|a mild climate
agriculture|n|nông nghiệp|organic agriculture
crop|n|vụ mùa, cây trồng|harvest the crops
# Báo chí và xuất bản
publish|v|xuất bản|publish a magazine
publication|n|ấn phẩm|a monthly publication
publisher|n|nhà xuất bản|a textbook publisher
editor|n|biên tập viên|a letter to the editor
edit|v|biên tập|edit the article
article|n|bài báo|write an article
author|n|tác giả|a best-selling author
journalist|n|nhà báo|a freelance journalist
subscribe|v|đăng ký nhận (+ to)|subscribe to the newsletter
subscription|n|gói đăng ký|an annual subscription
subscriber|n|người đăng ký|a magazine subscriber
newsletter|n|bản tin|a weekly newsletter
issue|n|số báo; vấn đề|the June issue
review|n|bài đánh giá|a positive review
draft|n|bản nháp|a first draft
manuscript|n|bản thảo|submit a manuscript
press|n|báo chí|a press conference
print|v|in|print on both sides
broadcast|v|phát sóng|broadcast live
correct|v|sửa cho đúng|correct the error
# Lãnh đạo và công ty
company|n|công ty|a family-owned company
corporate|adj|thuộc công ty|corporate headquarters
corporation|n|tập đoàn|an international corporation
headquarters|n|trụ sở chính|move the headquarters
executive|n|giám đốc điều hành|a senior executive
director|n|giám đốc|the director of marketing
president|n|chủ tịch|the company president
firm|n|công ty, hãng|a law firm
founder|n|người sáng lập|the founder of the firm
found|v|thành lập|a company founded in 1998
establish|v|thành lập, thiết lập|establish a partnership
establishment|n|cơ sở kinh doanh|a dining establishment
expand|v|mở rộng|expand into Asia
expansion|n|sự mở rộng|a planned expansion
merge|v|sáp nhập|merge with a rival
merger|n|vụ sáp nhập|announce the merger
acquire|v|mua lại, có được|acquire a smaller company
acquisition|n|sự mua lại|a recent acquisition
shareholder|n|cổ đông|a shareholder meeting
appoint|v|bổ nhiệm|appoint a new director
# Đầu tư và kinh tế
invest|v|đầu tư (+ in)|invest in real estate
investment|n|khoản đầu tư|a long-term investment
investor|n|nhà đầu tư|attract foreign investors
economy|n|nền kinh tế|a growing economy
economic|adj|thuộc kinh tế|economic growth
economical|adj|tiết kiệm|an economical car
growth|n|sự tăng trưởng|rapid growth
industry|n|ngành|the tourism industry
forecast|n|dự báo|the sales forecast
predict|v|dự đoán|predict higher profits
decline|v|suy giảm; từ chối|decline the offer
rise|v|tăng lên (không có tân ngữ)|prices continue to rise
raise|v|nâng lên (có tân ngữ)|raise prices
fund|n|quỹ|a retirement fund
funding|n|nguồn vốn|secure funding
risk|n|rủi ro|take a risk
stable|adj|ổn định|a stable job
potential|adj|tiềm năng|potential customers
import|v|nhập khẩu|import fresh fruit
export|v|xuất khẩu|export goods to Europe
# Động từ Part 5 mức 700+
implement|v|triển khai|implement a new policy
determine|v|xác định|determine the cause
indicate|v|cho thấy|the results indicate a problem
demonstrate|v|chứng minh, trình diễn|demonstrate the product
ensure|v|bảo đảm|ensure customer safety
obtain|v|có được|obtain a permit
provide|v|cung cấp|provide guests with towels
consider|v|cân nhắc (+ V-ing)|consider moving abroad
recommend|v|khuyên, giới thiệu|recommend a good dentist
recommendation|n|lời giới thiệu|follow my recommendation
anticipate|v|dự kiến|anticipate high demand
contribute|v|đóng góp (+ to)|contribute to the success
contribution|n|sự đóng góp|a valuable contribution
acknowledge|v|thừa nhận, xác nhận|acknowledge receipt of payment
address|v|xử lý (vấn đề)|address customer concerns
conduct|v|tiến hành|conduct an interview
consult|v|tham khảo ý kiến|consult the user manual
facilitate|v|tạo điều kiện|facilitate communication
enhance|v|nâng cao|enhance the user experience
oversee|v|giám sát|oversee the construction
# Tính từ Part 5 mức 700+
comprehensive|adj|toàn diện|a comprehensive guide
extensive|adj|rộng, nhiều|extensive experience
substantial|adj|đáng kể|a substantial increase
considerable|adj|đáng kể|considerable progress
significant|adj|quan trọng, đáng kể|a significant change
adequate|adj|đủ|adequate parking space
sufficient|adj|đủ|sufficient evidence
essential|adj|thiết yếu|essential information
appropriate|adj|thích hợp|appropriate clothing
suitable|adj|phù hợp (+ for)|suitable for beginners
specific|adj|cụ thể|specific instructions
various|adj|đa dạng (+ N số nhiều)|for various reasons
numerous|adj|nhiều (+ N số nhiều)|numerous complaints
former|adj|trước đây, cựu|a former employee
upcoming|adj|sắp tới|the upcoming election
ongoing|adj|đang diễn ra|an ongoing investigation
exceptional|adj|xuất sắc|exceptional service
outstanding|adj|nổi bật; chưa thanh toán|an outstanding balance
durable|adj|bền|a durable material
preferred|adj|được ưu tiên|the preferred method
# Danh từ trừu tượng Part 5
initiative|n|sáng kiến|a cost-saving initiative
objective|n|mục tiêu|the main objective
outcome|n|kết quả|a positive outcome
opportunity|n|cơ hội|a career opportunity
advantage|n|lợi thế|take advantage of the sale
preference|n|sở thích, sự ưu tiên|a strong preference for tea
likelihood|n|khả năng xảy ra|reduce the likelihood of errors
alternative|n|phương án thay thế|look for an alternative
variety|n|sự đa dạng|a wide variety of products
range|n|phạm vi, dòng sản phẩm|a broad range of services
series|n|chuỗi|a series of lectures
process|n|quy trình|the hiring process
standard|n|tiêu chuẩn|meet industry standards
criteria|n|các tiêu chí|the selection criteria
commitment|n|sự cam kết (+ to)|a commitment to quality
reputation|n|danh tiếng|an excellent reputation
authority|n|thẩm quyền, cơ quan|the local authority
expertise|n|chuyên môn|technical expertise
emphasis|n|sự nhấn mạnh (+ on)|place emphasis on quality
knowledge|n|kiến thức|a working knowledge of French
# Đào tạo và phát triển nghề nghiệp
workshop|n|hội thảo thực hành|a one-day workshop
seminar|n|hội thảo|lead a seminar
lecture|n|bài giảng|a guest lecture
instructor|n|người hướng dẫn|an experienced instructor
instruction|n|hướng dẫn|follow the instructions
enroll|v|ghi danh (+ in)|enroll in a course
enrollment|n|sự ghi danh|enrollment is limited
register|v|đăng ký (+ for)|register for the class
registration|n|sự đăng ký|online registration
participant|n|người tham gia|each participant will receive a book
skill|n|kỹ năng|communication skills
skilled|adj|lành nghề|a skilled worker
career|n|sự nghiệp|advance your career
professional|adj|chuyên nghiệp|professional development
orientation|n|buổi định hướng|new employee orientation
mentor|n|người cố vấn|a mentor for new staff
mandatory|adj|bắt buộc|a mandatory meeting
optional|adj|tùy chọn|an optional tour
introduce|v|giới thiệu|introduce the speaker
knowledgeable|adj|am hiểu|knowledgeable about wine
# Nội thất, sửa chữa và bảo trì
furniture|n|nội thất (không đếm được)|office furniture
appliance|n|đồ điện gia dụng|a kitchen appliance
plumber|n|thợ sửa nước|call a plumber
electrician|n|thợ điện|a licensed electrician
leak|n|chỗ rò rỉ|fix a leak
ceiling|n|trần nhà|a high ceiling
carpet|n|thảm|replace the carpet
remodel|v|tu sửa|remodel the kitchen
fix|v|sửa|fix the copy machine
tool|n|dụng cụ|a set of tools
damage|n|hư hại (không đếm được)|water damage
damaged|adj|bị hỏng|damaged goods
remove|v|gỡ bỏ|remove the cover
measure|v|đo|measure the window
elevator|n|thang máy|the elevator is out of order
heating|n|hệ thống sưởi|the heating system
lighting|n|ánh sáng, hệ thống đèn|improve the lighting
decorate|v|trang trí|decorate the lobby
architect|n|kiến trúc sư|the architect's design
layout|n|cách bố trí|change the office layout
# Cụm giới từ bắt buộc thuộc
according to|prep|theo như|according to the report
due to|prep|do, vì (+ N)|due to bad weather
because of|prep|bởi vì (+ N)|late because of traffic
instead of|prep|thay vì|tea instead of coffee
in addition to|prep|ngoài ra còn|in addition to the salary
in front of|prep|phía trước|in front of the store
in charge of|prep|phụ trách|in charge of marketing
on behalf of|prep|thay mặt cho|on behalf of the company
in advance|adv|trước|book in advance
prior to|prep|trước khi (+ N, V-ing)|prior to the meeting
regardless of|prep|bất kể|regardless of age
as well as|conj|cũng như|skills as well as experience
along with|prep|cùng với|along with a cover letter
in spite of|prep|mặc dù (+ N)|in spite of the rain
in case of|prep|trong trường hợp|in case of emergency
by means of|prep|bằng cách|by means of a survey
next to|prep|bên cạnh|sit next to the window
such as|prep|chẳng hạn như|items such as pens
rather than|conj|hơn là|walk rather than drive
in response to|prep|để đáp lại|in response to your letter
# Cụm động từ hay gặp
fill out|v|điền (đơn)|fill out the form
hand in|v|nộp|hand in the report
pick up|v|đón, lấy|pick up a package
drop off|v|đưa đến, thả xuống|drop off the keys
look for|v|tìm kiếm|look for a new job
look forward to|v|mong đợi (+ V-ing)|look forward to meeting you
carry out|v|thực hiện|carry out the plan
turn off|v|tắt|turn off the lights
turn down|v|từ chối; vặn nhỏ|turn down the offer
put off|v|hoãn|put off the trip
call off|v|hủy bỏ|call off the event
take over|v|tiếp quản|take over the business
take place|v|diễn ra|take place in June
run out of|v|hết, cạn|run out of paper
deal with|v|xử lý|deal with complaints
depend on|v|phụ thuộc vào|depend on the weather
go over|v|xem lại kỹ|go over the contract
figure out|v|tìm ra|figure out the problem
sign up for|v|đăng ký|sign up for a class
keep track of|v|theo dõi|keep track of expenses
# Diễn đạt lại (paraphrase) Part 3, 4, 7
supervise|v|giám sát (= oversee)|supervise a team of ten
coworker|n|đồng nghiệp (= colleague)|help a coworker
reduced|adj|đã giảm (= discounted)|at a reduced price
free of charge|adv|miễn phí (= at no cost)|delivered free of charge
in person|adv|trực tiếp (= face to face)|apply in person
ahead of schedule|adv|sớm hơn lịch (= early)|finish ahead of schedule
behind schedule|adv|trễ tiến độ (= late)|the project is behind schedule
nearby|adj|gần đó (= close)|a nearby hotel
staff member|n|nhân viên (= employee)|ask a staff member
paperwork|n|giấy tờ (= documents)|complete the paperwork
permanent|adj|lâu dài (≠ temporary)|a permanent position
get in touch|v|liên lạc (= contact)|get in touch with the supplier
shut down|v|đóng, tắt (= close)|shut down the plant
short-staffed|adj|thiếu người (= not enough workers)|we are short-staffed today
give a hand|v|giúp một tay (= help)|give a hand with the boxes
sold out|adj|bán hết (= unavailable)|tickets are sold out
in stock|adj|còn hàng (= available)|still in stock
on sale|adj|đang giảm giá|shoes are on sale
out of town|adv|đi vắng (= away)|out of town this week
make a payment|v|thanh toán (= pay)|make a payment online
# Từ khó Part 7
subsequent|adj|sau đó, tiếp theo|subsequent meetings
preliminary|adj|sơ bộ|preliminary results
tentative|adj|dự kiến, chưa chắc|a tentative schedule
reluctant|adj|miễn cưỡng (+ to V)|reluctant to change
deteriorate|v|xấu đi|deteriorate over time
discontinue|v|ngừng sản xuất|discontinue the product
disruption|n|sự gián đoạn|a service disruption
streamline|v|tinh gọn|streamline the process
unanimous|adj|nhất trí|a unanimous vote
versatile|adj|đa năng|a versatile tool
vital|adj|sống còn|play a vital role
waive|v|miễn (phí)|waive the fee
consecutive|adj|liên tiếp|three consecutive days
incur|v|chịu (chi phí)|incur extra costs
pending|adj|đang chờ|a pending request
proceed|v|tiến hành, đi tiếp|proceed to gate 5
prospective|adj|tiềm năng, tương lai|prospective buyers
proximity|n|sự gần gũi|proximity to the airport
fluctuate|v|dao động|prices fluctuate daily
thorough|adj|kỹ lưỡng|a thorough inspection
`;
