// Dữ liệu bài học. Muốn thêm chủ đề/từ: chỉ cần sửa file này.
// Mỗi từ: en (tiếng Anh), ipa (phiên âm), vi (nghĩa), ex (câu ví dụ)
window.TOPICS = [
  {
    id: "greetings", name: "Chào hỏi", icon: "👋",
    words: [
      { en: "hello", ipa: "/həˈloʊ/", vi: "xin chào", ex: "Hello, my name is Lan." },
      { en: "goodbye", ipa: "/ɡʊdˈbaɪ/", vi: "tạm biệt", ex: "Goodbye, see you tomorrow!" },
      { en: "thank you", ipa: "/ˈθæŋk juː/", vi: "cảm ơn", ex: "Thank you for your help." },
      { en: "please", ipa: "/pliːz/", vi: "làm ơn, vui lòng", ex: "Please sit down." },
      { en: "sorry", ipa: "/ˈsɑːri/", vi: "xin lỗi", ex: "Sorry, I am late." },
      { en: "welcome", ipa: "/ˈwelkəm/", vi: "chào mừng", ex: "Welcome to our home." },
      { en: "morning", ipa: "/ˈmɔːrnɪŋ/", vi: "buổi sáng", ex: "Good morning, everyone." },
      { en: "evening", ipa: "/ˈiːvnɪŋ/", vi: "buổi tối", ex: "Good evening, sir." },
      { en: "introduce", ipa: "/ˌɪntrəˈduːs/", vi: "giới thiệu", ex: "Let me introduce my friend." },
      { en: "nice", ipa: "/naɪs/", vi: "tốt, dễ chịu", ex: "Nice to meet you." },
      { en: "meet", ipa: "/miːt/", vi: "gặp", ex: "Let's meet at the cafe." },
      { en: "friend", ipa: "/frend/", vi: "bạn bè", ex: "She is my best friend." }
    ]
  },
  {
    id: "family", name: "Gia đình", icon: "👨‍👩‍👧",
    words: [
      { en: "mother", ipa: "/ˈmʌðər/", vi: "mẹ", ex: "My mother is a teacher." },
      { en: "father", ipa: "/ˈfɑːðər/", vi: "bố", ex: "My father works in a bank." },
      { en: "sister", ipa: "/ˈsɪstər/", vi: "chị/em gái", ex: "I have one younger sister." },
      { en: "brother", ipa: "/ˈbrʌðər/", vi: "anh/em trai", ex: "My brother plays football." },
      { en: "grandparents", ipa: "/ˈɡrænpeərənts/", vi: "ông bà", ex: "We visit our grandparents every Tet." },
      { en: "cousin", ipa: "/ˈkʌzn/", vi: "anh/chị/em họ", ex: "My cousin lives in Da Nang." },
      { en: "aunt", ipa: "/ænt/", vi: "cô, dì, bác gái", ex: "My aunt cooks very well." },
      { en: "uncle", ipa: "/ˈʌŋkl/", vi: "chú, cậu, bác trai", ex: "My uncle has a small shop." },
      { en: "husband", ipa: "/ˈhʌzbənd/", vi: "chồng", ex: "Her husband is a doctor." },
      { en: "wife", ipa: "/waɪf/", vi: "vợ", ex: "His wife is very kind." },
      { en: "daughter", ipa: "/ˈdɔːtər/", vi: "con gái", ex: "Their daughter is five years old." },
      { en: "son", ipa: "/sʌn/", vi: "con trai", ex: "My son loves drawing." }
    ]
  },
  {
    id: "food", name: "Ăn uống", icon: "🍜",
    words: [
      { en: "breakfast", ipa: "/ˈbrekfəst/", vi: "bữa sáng", ex: "I eat pho for breakfast." },
      { en: "lunch", ipa: "/lʌntʃ/", vi: "bữa trưa", ex: "Let's have lunch together." },
      { en: "dinner", ipa: "/ˈdɪnər/", vi: "bữa tối", ex: "Dinner is ready." },
      { en: "vegetable", ipa: "/ˈvedʒtəbl/", vi: "rau củ", ex: "Eat more vegetables." },
      { en: "fruit", ipa: "/fruːt/", vi: "trái cây", ex: "Mango is my favourite fruit." },
      { en: "rice", ipa: "/raɪs/", vi: "cơm, gạo", ex: "Vietnamese people eat rice every day." },
      { en: "chicken", ipa: "/ˈtʃɪkɪn/", vi: "thịt gà, con gà", ex: "I'd like fried chicken." },
      { en: "delicious", ipa: "/dɪˈlɪʃəs/", vi: "ngon", ex: "This soup is delicious." },
      { en: "hungry", ipa: "/ˈhʌŋɡri/", vi: "đói", ex: "I am so hungry." },
      { en: "thirsty", ipa: "/ˈθɜːrsti/", vi: "khát", ex: "Can I have some water? I'm thirsty." },
      { en: "menu", ipa: "/ˈmenjuː/", vi: "thực đơn", ex: "Can I see the menu, please?" },
      { en: "bill", ipa: "/bɪl/", vi: "hoá đơn", ex: "Could we have the bill, please?" }
    ]
  },
  {
    id: "work", name: "Công việc", icon: "💼",
    words: [
      { en: "meeting", ipa: "/ˈmiːtɪŋ/", vi: "cuộc họp", ex: "The meeting starts at 9 a.m." },
      { en: "deadline", ipa: "/ˈdedlaɪn/", vi: "hạn chót", ex: "The deadline is next Friday." },
      { en: "colleague", ipa: "/ˈkɑːliːɡ/", vi: "đồng nghiệp", ex: "My colleagues are friendly." },
      { en: "manager", ipa: "/ˈmænɪdʒər/", vi: "quản lý", ex: "I need to talk to my manager." },
      { en: "salary", ipa: "/ˈsæləri/", vi: "lương", ex: "She got a higher salary." },
      { en: "schedule", ipa: "/ˈskedʒuːl/", vi: "lịch trình", ex: "My schedule is full today." },
      { en: "project", ipa: "/ˈprɑːdʒekt/", vi: "dự án", ex: "We finished the project on time." },
      { en: "report", ipa: "/rɪˈpɔːrt/", vi: "báo cáo", ex: "Please send me the report." },
      { en: "interview", ipa: "/ˈɪntərvjuː/", vi: "phỏng vấn", ex: "I have a job interview tomorrow." },
      { en: "experience", ipa: "/ɪkˈspɪriəns/", vi: "kinh nghiệm", ex: "He has five years of experience." },
      { en: "responsible", ipa: "/rɪˈspɑːnsəbl/", vi: "chịu trách nhiệm", ex: "Who is responsible for this task?" },
      { en: "email", ipa: "/ˈiːmeɪl/", vi: "thư điện tử", ex: "I'll email you the details." }
    ]
  },
  {
    id: "travel", name: "Du lịch", icon: "✈️",
    words: [
      { en: "airport", ipa: "/ˈerpɔːrt/", vi: "sân bay", ex: "Let's meet at the airport." },
      { en: "passport", ipa: "/ˈpæspɔːrt/", vi: "hộ chiếu", ex: "Don't forget your passport." },
      { en: "ticket", ipa: "/ˈtɪkɪt/", vi: "vé", ex: "I bought two tickets to Hue." },
      { en: "luggage", ipa: "/ˈlʌɡɪdʒ/", vi: "hành lý", ex: "My luggage is too heavy." },
      { en: "hotel", ipa: "/hoʊˈtel/", vi: "khách sạn", ex: "The hotel is near the beach." },
      { en: "reservation", ipa: "/ˌrezərˈveɪʃn/", vi: "sự đặt chỗ", ex: "I have a reservation for two nights." },
      { en: "map", ipa: "/mæp/", vi: "bản đồ", ex: "Can you show me on the map?" },
      { en: "direction", ipa: "/dəˈrekʃn/", vi: "phương hướng", ex: "Could you give me directions?" },
      { en: "beach", ipa: "/biːtʃ/", vi: "bãi biển", ex: "We went to the beach in Nha Trang." },
      { en: "journey", ipa: "/ˈdʒɜːrni/", vi: "chuyến đi", ex: "Have a safe journey!" },
      { en: "souvenir", ipa: "/ˌsuːvəˈnɪr/", vi: "quà lưu niệm", ex: "I bought a souvenir for my mom." },
      { en: "abroad", ipa: "/əˈbrɔːd/", vi: "ở nước ngoài", ex: "She wants to study abroad." }
    ]
  },
  {
    id: "emotions", name: "Cảm xúc", icon: "😊",
    words: [
      { en: "happy", ipa: "/ˈhæpi/", vi: "vui vẻ", ex: "I am happy to see you." },
      { en: "sad", ipa: "/sæd/", vi: "buồn", ex: "Why are you sad?" },
      { en: "angry", ipa: "/ˈæŋɡri/", vi: "tức giận", ex: "Don't be angry with me." },
      { en: "tired", ipa: "/ˈtaɪərd/", vi: "mệt", ex: "I'm tired after work." },
      { en: "excited", ipa: "/ɪkˈsaɪtɪd/", vi: "hào hứng", ex: "The kids are excited about the trip." },
      { en: "nervous", ipa: "/ˈnɜːrvəs/", vi: "lo lắng, hồi hộp", ex: "I'm nervous before exams." },
      { en: "worried", ipa: "/ˈwɜːrid/", vi: "lo âu", ex: "Don't be worried, it's fine." },
      { en: "surprised", ipa: "/sərˈpraɪzd/", vi: "ngạc nhiên", ex: "I was surprised by the news." },
      { en: "proud", ipa: "/praʊd/", vi: "tự hào", ex: "We are proud of you." },
      { en: "bored", ipa: "/bɔːrd/", vi: "chán", ex: "I'm bored. Let's go out." },
      { en: "confident", ipa: "/ˈkɑːnfɪdənt/", vi: "tự tin", ex: "Be confident when you speak." },
      { en: "grateful", ipa: "/ˈɡreɪtfl/", vi: "biết ơn", ex: "I'm grateful for your support." }
    ]
  }
];

// Câu hỏi ngữ pháp: q (câu có ___), options, answer (index đúng), explain (giải thích)
window.GRAMMAR = [
  { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, explain: "Hiện tại đơn, chủ ngữ ngôi 3 số ít (she) → động từ thêm -s/-es: goes." },
  { q: "I ___ TV when you called me.", options: ["watch", "watched", "was watching", "am watching"], answer: 2, explain: "Hành động đang diễn ra trong quá khứ thì bị hành động khác xen vào → quá khứ tiếp diễn." },
  { q: "They ___ in Hanoi since 2015.", options: ["live", "lived", "have lived", "are living"], answer: 2, explain: "'since + mốc thời gian' → hiện tại hoàn thành: have lived." },
  { q: "There ___ some milk in the fridge.", options: ["is", "are", "be", "have"], answer: 0, explain: "'milk' là danh từ không đếm được → dùng 'is'." },
  { q: "He is ___ than his brother.", options: ["tall", "taller", "tallest", "more tall"], answer: 1, explain: "So sánh hơn của tính từ ngắn: tall → taller." },
  { q: "This is the ___ movie I have ever seen.", options: ["good", "better", "best", "most good"], answer: 2, explain: "So sánh nhất của 'good' là 'the best'." },
  { q: "I have ___ apple and ___ banana.", options: ["a / a", "an / a", "a / an", "an / an"], answer: 1, explain: "'an' trước âm nguyên âm (apple), 'a' trước phụ âm (banana)." },
  { q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "stayed", "would stay"], answer: 1, explain: "Câu điều kiện loại 1: If + hiện tại đơn, will + V." },
  { q: "She can ___ English very well.", options: ["speaks", "speaking", "speak", "to speak"], answer: 2, explain: "Sau động từ khuyết thiếu (can) dùng động từ nguyên mẫu không 'to'." },
  { q: "I'm interested ___ learning English.", options: ["on", "at", "in", "for"], answer: 2, explain: "Cụm cố định: be interested in." },
  { q: "We ___ to the cinema last weekend.", options: ["go", "went", "have gone", "goes"], answer: 1, explain: "'last weekend' → quá khứ đơn: went." },
  { q: "Look! The children ___ in the garden.", options: ["play", "plays", "are playing", "played"], answer: 2, explain: "'Look!' báo hiệu hành động đang xảy ra → hiện tại tiếp diễn." },
  { q: "How ___ water do you drink every day?", options: ["many", "much", "lot", "few"], answer: 1, explain: "'water' không đếm được → How much." },
  { q: "The meeting is ___ Monday.", options: ["in", "at", "on", "by"], answer: 2, explain: "Dùng 'on' trước thứ trong tuần." },
  { q: "My phone was ___ yesterday.", options: ["steal", "stole", "stolen", "stealing"], answer: 2, explain: "Câu bị động: be + V3 (stolen)." },
  { q: "You ___ wear a helmet when riding a motorbike.", options: ["must", "can", "might", "would"], answer: 0, explain: "'must' diễn tả sự bắt buộc." }
];
