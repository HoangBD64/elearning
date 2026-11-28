// =====================================================================
// DỮ LIỆU BÀI HỌC — muốn thêm/sửa bài chỉ cần sửa file này.
//
// Mỗi bài (unit):
//   id        : mã duy nhất, KHÔNG đổi sau khi đã có người học (tiến độ gắn theo id)
//   title/vi  : tên tiếng Anh / tiếng Việt, icon: emoji đại diện
//   words     : { en, vi, pic (emoji minh hoạ), ipa (tuỳ chọn), ex (câu ví dụ, tuỳ chọn) }
//   sentences : { en, vi } — hỏi/đáp ngăn bằng " – " (cả en và vi cùng số phần)
//   grammar   : (lớp 5) câu trắc nghiệm { q có ___, options, answer (vị trí đúng, từ 0), explain }
// =====================================================================
window.GRADES = {
  1: {
    name: "Lớp 1",
    desc: "Làm quen tiếng Anh qua hình ảnh và âm thanh",
    icon: "🐣",
    units: [
      { id: "g1-hello", title: "Hello!", vi: "Xin chào", icon: "👋",
        words: [
          { en: "hello", vi: "xin chào", pic: "👋" },
          { en: "goodbye", vi: "tạm biệt", pic: "🙋‍♂️" },
          { en: "thank you", vi: "cảm ơn", pic: "🙏" },
          { en: "yes", vi: "có, vâng", pic: "👍" },
          { en: "no", vi: "không", pic: "👎" },
          { en: "sorry", vi: "xin lỗi", pic: "😔" }
        ],
        sentences: [
          { en: "Hello. I'm Nam.", vi: "Xin chào. Mình là Nam." },
          { en: "Goodbye, Mai.", vi: "Tạm biệt Mai." },
          { en: "How are you? – I'm fine, thank you.", vi: "Bạn khoẻ không? – Mình khoẻ, cảm ơn bạn." }
        ] },
      { id: "g1-school", title: "School things", vi: "Đồ dùng học tập", icon: "🎒",
        words: [
          { en: "book", vi: "quyển sách", pic: "📕" },
          { en: "pen", vi: "bút mực", pic: "🖊️" },
          { en: "pencil", vi: "bút chì", pic: "✏️" },
          { en: "bag", vi: "cặp sách", pic: "🎒" },
          { en: "ruler", vi: "thước kẻ", pic: "📏" },
          { en: "crayon", vi: "bút sáp màu", pic: "🖍️" }
        ],
        sentences: [
          { en: "What's this? – It's a book.", vi: "Đây là cái gì? – Đó là quyển sách." },
          { en: "This is my bag.", vi: "Đây là cặp sách của mình." }
        ] },
      { id: "g1-colours", title: "Colours", vi: "Màu sắc", icon: "🎨",
        words: [
          { en: "red", vi: "màu đỏ", pic: "🔴" },
          { en: "blue", vi: "màu xanh dương", pic: "🔵" },
          { en: "yellow", vi: "màu vàng", pic: "🟡" },
          { en: "green", vi: "màu xanh lá", pic: "🟢" },
          { en: "orange", vi: "màu cam", pic: "🟠" },
          { en: "purple", vi: "màu tím", pic: "🟣" },
          { en: "black", vi: "màu đen", pic: "⚫" },
          { en: "white", vi: "màu trắng", pic: "⚪" }
        ],
        sentences: [
          { en: "What colour is it? – It's red.", vi: "Nó màu gì? – Nó màu đỏ." },
          { en: "I like blue.", vi: "Mình thích màu xanh dương." }
        ] },
      { id: "g1-numbers", title: "Numbers", vi: "Số đếm 1–10", icon: "🔢",
        words: [
          { en: "one", vi: "số một", pic: "1️⃣" },
          { en: "two", vi: "số hai", pic: "2️⃣" },
          { en: "three", vi: "số ba", pic: "3️⃣" },
          { en: "four", vi: "số bốn", pic: "4️⃣" },
          { en: "five", vi: "số năm", pic: "5️⃣" },
          { en: "six", vi: "số sáu", pic: "6️⃣" },
          { en: "seven", vi: "số bảy", pic: "7️⃣" },
          { en: "eight", vi: "số tám", pic: "8️⃣" },
          { en: "nine", vi: "số chín", pic: "9️⃣" },
          { en: "ten", vi: "số mười", pic: "🔟" }
        ],
        sentences: [
          { en: "How old are you? – I'm six.", vi: "Bạn mấy tuổi? – Mình sáu tuổi." },
          { en: "How many cats? – Three cats.", vi: "Có bao nhiêu con mèo? – Ba con mèo." }
        ] },
      { id: "g1-animals", title: "Animals", vi: "Con vật", icon: "🐾",
        words: [
          { en: "cat", vi: "con mèo", pic: "🐱" },
          { en: "dog", vi: "con chó", pic: "🐶" },
          { en: "fish", vi: "con cá", pic: "🐟" },
          { en: "bird", vi: "con chim", pic: "🐦" },
          { en: "duck", vi: "con vịt", pic: "🦆" },
          { en: "cow", vi: "con bò", pic: "🐮" },
          { en: "pig", vi: "con lợn", pic: "🐷" },
          { en: "monkey", vi: "con khỉ", pic: "🐵" }
        ],
        sentences: [
          { en: "What's this? – It's a cat.", vi: "Đây là con gì? – Đó là con mèo." },
          { en: "I like dogs.", vi: "Mình thích chó." }
        ] },
      { id: "g1-food", title: "Food", vi: "Đồ ăn", icon: "🍎",
        words: [
          { en: "apple", vi: "quả táo", pic: "🍎" },
          { en: "banana", vi: "quả chuối", pic: "🍌" },
          { en: "cake", vi: "bánh ngọt", pic: "🍰" },
          { en: "milk", vi: "sữa", pic: "🥛" },
          { en: "egg", vi: "quả trứng", pic: "🥚" },
          { en: "bread", vi: "bánh mì", pic: "🍞" },
          { en: "rice", vi: "cơm", pic: "🍚" },
          { en: "juice", vi: "nước ép", pic: "🧃" }
        ],
        sentences: [
          { en: "I like apples.", vi: "Mình thích táo." },
          { en: "Milk, please.", vi: "Cho con xin sữa ạ." }
        ] },
      { id: "g1-family", title: "My family", vi: "Gia đình", icon: "👨‍👩‍👧",
        words: [
          { en: "mother", vi: "mẹ", pic: "👩" },
          { en: "father", vi: "bố", pic: "👨" },
          { en: "sister", vi: "chị gái, em gái", pic: "👧" },
          { en: "brother", vi: "anh trai, em trai", pic: "👦" },
          { en: "baby", vi: "em bé", pic: "👶" },
          { en: "grandma", vi: "bà", pic: "👵" },
          { en: "grandpa", vi: "ông", pic: "👴" }
        ],
        sentences: [
          { en: "This is my mother.", vi: "Đây là mẹ của mình." },
          { en: "Who's he? – He's my father.", vi: "Đó là ai? – Đó là bố của mình." }
        ] },
      { id: "g1-body", title: "My body", vi: "Cơ thể", icon: "🙆",
        words: [
          { en: "hand", vi: "bàn tay", pic: "✋" },
          { en: "eye", vi: "mắt", pic: "👁️" },
          { en: "ear", vi: "tai", pic: "👂" },
          { en: "nose", vi: "mũi", pic: "👃" },
          { en: "mouth", vi: "miệng", pic: "👄" },
          { en: "leg", vi: "chân", pic: "🦵" },
          { en: "foot", vi: "bàn chân", pic: "🦶" }
        ],
        sentences: [
          { en: "Touch your nose.", vi: "Chạm vào mũi của bạn." },
          { en: "This is my hand.", vi: "Đây là bàn tay của mình." }
        ] },
      { id: "g1-toys", title: "Toys", vi: "Đồ chơi", icon: "🧸",
        words: [
          { en: "ball", vi: "quả bóng", pic: "⚽" },
          { en: "teddy bear", vi: "gấu bông", pic: "🧸" },
          { en: "kite", vi: "con diều", pic: "🪁" },
          { en: "doll", vi: "búp bê", pic: "🎎" },
          { en: "robot", vi: "người máy", pic: "🤖" },
          { en: "puzzle", vi: "trò xếp hình", pic: "🧩" }
        ],
        sentences: [
          { en: "I have a kite.", vi: "Mình có một con diều." },
          { en: "Do you like robots? – Yes, I do.", vi: "Bạn có thích người máy không? – Có, mình thích." }
        ] },
      { id: "g1-clothes", title: "Clothes", vi: "Quần áo", icon: "👕",
        words: [
          { en: "hat", vi: "cái mũ", pic: "👒" },
          { en: "shirt", vi: "áo sơ mi", pic: "👕" },
          { en: "dress", vi: "váy liền", pic: "👗" },
          { en: "trousers", vi: "quần dài", pic: "👖" },
          { en: "shoes", vi: "đôi giày", pic: "👟" },
          { en: "socks", vi: "đôi tất", pic: "🧦" },
          { en: "coat", vi: "áo khoác", pic: "🧥" }
        ],
        sentences: [
          { en: "Put on your hat.", vi: "Đội mũ vào nào." },
          { en: "I like my new shoes.", vi: "Mình thích đôi giày mới." }
        ] },
      { id: "g1-transport", title: "Transport", vi: "Phương tiện", icon: "🚌",
        words: [
          { en: "bus", vi: "xe buýt", pic: "🚌" },
          { en: "car", vi: "ô tô", pic: "🚗" },
          { en: "bike", vi: "xe đạp", pic: "🚲" },
          { en: "train", vi: "tàu hoả", pic: "🚆" },
          { en: "plane", vi: "máy bay", pic: "✈️" },
          { en: "boat", vi: "con thuyền", pic: "⛵" }
        ],
        sentences: [
          { en: "I go to school by bike.", vi: "Mình đi học bằng xe đạp." },
          { en: "Look! A plane!", vi: "Nhìn kìa! Máy bay!" }
        ] },
      { id: "g1-nature", title: "Nature", vi: "Thiên nhiên", icon: "🌳",
        words: [
          { en: "sun", vi: "mặt trời", pic: "☀️" },
          { en: "moon", vi: "mặt trăng", pic: "🌙" },
          { en: "star", vi: "ngôi sao", pic: "⭐" },
          { en: "tree", vi: "cái cây", pic: "🌳" },
          { en: "flower", vi: "bông hoa", pic: "🌸" },
          { en: "rain", vi: "cơn mưa", pic: "🌧️" },
          { en: "cloud", vi: "đám mây", pic: "☁️" }
        ],
        sentences: [
          { en: "The sun is hot.", vi: "Mặt trời nóng." },
          { en: "I can see a star.", vi: "Mình nhìn thấy một ngôi sao." }
        ] }
    ]
  },

  5: {
    name: "Lớp 5",
    desc: "Từ vựng, mẫu câu và ngữ pháp theo chủ đề",
    icon: "🚀",
    units: [
      { id: "g5-me", title: "All about me", vi: "Về bản thân & nơi ở", icon: "🏠",
        words: [
          { en: "address", ipa: "/əˈdres/", vi: "địa chỉ", pic: "📮", ex: "What's your address?" },
          { en: "street", ipa: "/striːt/", vi: "đường phố", pic: "🛣️", ex: "I live in Tran Phu Street." },
          { en: "city", ipa: "/ˈsɪti/", vi: "thành phố", pic: "🏙️", ex: "Ha Noi is a big city." },
          { en: "village", ipa: "/ˈvɪlɪdʒ/", vi: "làng", pic: "🏡", ex: "My grandparents live in a village." },
          { en: "flat", ipa: "/flæt/", vi: "căn hộ", pic: "🏢", ex: "We live in a small flat." },
          { en: "tower", ipa: "/ˈtaʊər/", vi: "toà tháp, toà nhà cao", pic: "🗼", ex: "Our flat is in a tall tower." },
          { en: "countryside", ipa: "/ˈkʌntrisaɪd/", vi: "vùng nông thôn", pic: "🌾", ex: "The countryside is quiet." },
          { en: "hometown", ipa: "/ˈhoʊmtaʊn/", vi: "quê hương", pic: "🏘️", ex: "My hometown is Hue." }
        ],
        sentences: [
          { en: "What's your address? – It's 81 Tran Hung Dao Street.", vi: "Địa chỉ của bạn là gì? – Là số 81 đường Trần Hưng Đạo." },
          { en: "Where do you live? – I live in a flat in Ha Noi.", vi: "Bạn sống ở đâu? – Mình sống trong một căn hộ ở Hà Nội." },
          { en: "What's your village like? – It's small and quiet.", vi: "Làng của bạn như thế nào? – Nó nhỏ và yên tĩnh." }
        ],
        grammar: [
          { q: "Where ___ you live?", options: ["do", "does", "are", "is"], answer: 0, explain: "Câu hỏi với 'you' ở hiện tại đơn dùng trợ động từ 'do'." },
          { q: "She ___ in a big city.", options: ["live", "lives", "living", "is live"], answer: 1, explain: "Chủ ngữ 'she' (ngôi 3 số ít) → động từ thêm -s: lives." },
          { q: "What ___ your hometown like?", options: ["is", "are", "do", "does"], answer: 0, explain: "'What is ... like?' dùng để hỏi một nơi như thế nào." }
        ] },
      { id: "g5-routine", title: "My day", vi: "Một ngày của em", icon: "⏰",
        words: [
          { en: "get up", ipa: "/ɡet ʌp/", vi: "thức dậy", pic: "⏰", ex: "I get up at six o'clock." },
          { en: "brush my teeth", ipa: "/brʌʃ maɪ tiːθ/", vi: "đánh răng", pic: "🦷", ex: "I brush my teeth twice a day." },
          { en: "have breakfast", ipa: "/hæv ˈbrekfəst/", vi: "ăn sáng", pic: "🍳", ex: "I have breakfast with my family." },
          { en: "do homework", ipa: "/duː ˈhoʊmwɜːrk/", vi: "làm bài tập về nhà", pic: "📝", ex: "I do homework in the evening." },
          { en: "always", ipa: "/ˈɔːlweɪz/", vi: "luôn luôn", pic: "💯", ex: "I always get up early." },
          { en: "usually", ipa: "/ˈjuːʒuəli/", vi: "thường thường", pic: "🔁", ex: "I usually walk to school." },
          { en: "sometimes", ipa: "/ˈsʌmtaɪmz/", vi: "thỉnh thoảng", pic: "🎲", ex: "I sometimes go to school by bus." },
          { en: "never", ipa: "/ˈnevər/", vi: "không bao giờ", pic: "🚫", ex: "I never stay up late." }
        ],
        sentences: [
          { en: "What do you do in the morning? – I always get up early.", vi: "Bạn làm gì vào buổi sáng? – Mình luôn dậy sớm." },
          { en: "How often do you go swimming? – Twice a week.", vi: "Bạn đi bơi bao lâu một lần? – Hai lần một tuần." },
          { en: "I sometimes go to school by bus.", vi: "Thỉnh thoảng mình đi học bằng xe buýt." }
        ],
        grammar: [
          { q: "He ___ up at six every day.", options: ["get", "gets", "getting", "got"], answer: 1, explain: "Thói quen hằng ngày → hiện tại đơn; 'he' → gets." },
          { q: "How ___ do you play football? – Once a week.", options: ["many", "much", "often", "long"], answer: 2, explain: "'How often' dùng để hỏi mức độ thường xuyên." },
          { q: "I am ___ late for school.", options: ["never", "nevers", "no", "not never"], answer: 0, explain: "Trạng từ tần suất đứng sau động từ 'to be': I am never late." }
        ] },
      { id: "g5-holiday", title: "My holiday", vi: "Kỳ nghỉ của em", icon: "🏖️",
        words: [
          { en: "holiday", ipa: "/ˈhɑːlədeɪ/", vi: "kỳ nghỉ", pic: "🏖️", ex: "I had a great holiday." },
          { en: "island", ipa: "/ˈaɪlənd/", vi: "hòn đảo", pic: "🏝️", ex: "Phu Quoc is a beautiful island." },
          { en: "bay", ipa: "/beɪ/", vi: "vịnh", pic: "🌊", ex: "We visited Ha Long Bay." },
          { en: "trip", ipa: "/trɪp/", vi: "chuyến đi", pic: "🧳", ex: "The trip was fun." },
          { en: "coach", ipa: "/koʊtʃ/", vi: "xe khách", pic: "🚍", ex: "We went there by coach." },
          { en: "train", ipa: "/treɪn/", vi: "tàu hoả", pic: "🚆", ex: "I went to Hue by train." },
          { en: "plane", ipa: "/pleɪn/", vi: "máy bay", pic: "✈️", ex: "They went by plane." },
          { en: "went", ipa: "/went/", vi: "đã đi (quá khứ của go)", pic: "↩️", ex: "I went to the beach last summer." }
        ],
        sentences: [
          { en: "Where did you go on holiday? – I went to Phu Quoc Island.", vi: "Bạn đã đi đâu vào kỳ nghỉ? – Mình đã đến đảo Phú Quốc." },
          { en: "How did you get there? – I went by plane.", vi: "Bạn đến đó bằng gì? – Mình đi bằng máy bay." },
          { en: "Did you have a good time? – Yes, I did.", vi: "Bạn có vui không? – Có, mình rất vui." }
        ],
        grammar: [
          { q: "Where ___ you go last summer?", options: ["do", "did", "does", "are"], answer: 1, explain: "'last summer' là quá khứ → trợ động từ 'did'." },
          { q: "I ___ to Ha Long Bay last year.", options: ["go", "goes", "went", "going"], answer: 2, explain: "Quá khứ của 'go' là 'went'." },
          { q: "I went there ___ train.", options: ["on", "in", "by", "with"], answer: 2, explain: "Nói về phương tiện: 'by' + phương tiện (by train, by bus)." }
        ] },
      { id: "g5-jobs", title: "Future jobs", vi: "Nghề nghiệp mơ ước", icon: "👩‍🚀",
        words: [
          { en: "teacher", ipa: "/ˈtiːtʃər/", vi: "giáo viên", pic: "👩‍🏫", ex: "My mother is a teacher." },
          { en: "doctor", ipa: "/ˈdɑːktər/", vi: "bác sĩ", pic: "👨‍⚕️", ex: "A doctor works in a hospital." },
          { en: "pilot", ipa: "/ˈpaɪlət/", vi: "phi công", pic: "👨‍✈️", ex: "A pilot flies planes." },
          { en: "farmer", ipa: "/ˈfɑːrmər/", vi: "nông dân", pic: "👨‍🌾", ex: "The farmer grows rice." },
          { en: "nurse", ipa: "/nɜːrs/", vi: "y tá", pic: "💉", ex: "The nurse is very kind." },
          { en: "engineer", ipa: "/ˌendʒɪˈnɪr/", vi: "kỹ sư", pic: "👷", ex: "He'd like to be an engineer." },
          { en: "firefighter", ipa: "/ˈfaɪərfaɪtər/", vi: "lính cứu hoả", pic: "🚒", ex: "Firefighters are brave." },
          { en: "singer", ipa: "/ˈsɪŋər/", vi: "ca sĩ", pic: "🎤", ex: "She wants to be a singer." }
        ],
        sentences: [
          { en: "What would you like to be in the future? – I'd like to be a pilot.", vi: "Bạn muốn làm nghề gì trong tương lai? – Mình muốn làm phi công." },
          { en: "Why would you like to be a pilot? – Because I'd like to fly a plane.", vi: "Tại sao bạn muốn làm phi công? – Vì mình muốn lái máy bay." },
          { en: "Where would you like to work? – In a hospital.", vi: "Bạn muốn làm việc ở đâu? – Ở bệnh viện." }
        ],
        grammar: [
          { q: "I'd like ___ a doctor.", options: ["be", "to be", "being", "am"], answer: 1, explain: "'would like + to V': I'd like to be..." },
          { q: "Why would you like to be a teacher? – ___ I love children.", options: ["So", "But", "Because", "And"], answer: 2, explain: "Trả lời câu hỏi 'Why' bằng 'Because'." },
          { q: "She'd like to be ___ engineer.", options: ["a", "an", "the", "two"], answer: 1, explain: "'engineer' bắt đầu bằng nguyên âm → dùng 'an'." }
        ] },
      { id: "g5-subjects", title: "School subjects", vi: "Môn học", icon: "📚",
        words: [
          { en: "subject", ipa: "/ˈsʌbdʒekt/", vi: "môn học", pic: "📚", ex: "What's your favourite subject?" },
          { en: "Maths", ipa: "/mæθs/", vi: "môn Toán", pic: "➗", ex: "I have Maths every day." },
          { en: "Science", ipa: "/ˈsaɪəns/", vi: "môn Khoa học", pic: "🔬", ex: "Science is interesting." },
          { en: "Vietnamese", ipa: "/ˌviːetnəˈmiːz/", vi: "môn Tiếng Việt", pic: "📖", ex: "We have Vietnamese on Monday." },
          { en: "Art", ipa: "/ɑːrt/", vi: "môn Mỹ thuật", pic: "🎨", ex: "I like drawing in Art." },
          { en: "Music", ipa: "/ˈmjuːzɪk/", vi: "môn Âm nhạc", pic: "🎵", ex: "We sing in Music." },
          { en: "PE", ipa: "/ˌpiː ˈiː/", vi: "môn Thể dục", pic: "🤸", ex: "We play games in PE." },
          { en: "timetable", ipa: "/ˈtaɪmteɪbl/", vi: "thời khoá biểu", pic: "🗓️", ex: "Look at the timetable." }
        ],
        sentences: [
          { en: "What's your favourite subject? – It's Science.", vi: "Môn học yêu thích của bạn là gì? – Là môn Khoa học." },
          { en: "How many lessons do you have today? – I have four.", vi: "Hôm nay bạn có mấy tiết? – Mình có bốn tiết." },
          { en: "When do you have Music? – I have it on Tuesday.", vi: "Khi nào bạn có môn Âm nhạc? – Mình có vào thứ Ba." }
        ],
        grammar: [
          { q: "How many lessons ___ you have today?", options: ["do", "does", "are", "is"], answer: 0, explain: "Câu hỏi với 'you' ở hiện tại đơn → 'do'." },
          { q: "I have Maths ___ Monday.", options: ["in", "at", "on", "by"], answer: 2, explain: "Dùng 'on' trước thứ trong tuần." },
          { q: "___ do you learn English? – To talk with foreign friends.", options: ["What", "Why", "Where", "When"], answer: 1, explain: "Hỏi lý do/mục đích → 'Why'." }
        ] },
      { id: "g5-health", title: "Staying healthy", vi: "Sức khoẻ", icon: "🩺",
        words: [
          { en: "headache", ipa: "/ˈhedeɪk/", vi: "đau đầu", pic: "🤕", ex: "I have a headache." },
          { en: "toothache", ipa: "/ˈtuːθeɪk/", vi: "đau răng", pic: "🦷", ex: "He has a toothache." },
          { en: "fever", ipa: "/ˈfiːvər/", vi: "sốt", pic: "🤒", ex: "She has a fever." },
          { en: "cold", ipa: "/koʊld/", vi: "cảm lạnh", pic: "🤧", ex: "I have a cold." },
          { en: "cough", ipa: "/kɔːf/", vi: "ho", pic: "😷", ex: "He has a bad cough." },
          { en: "stomach ache", ipa: "/ˈstʌmək eɪk/", vi: "đau bụng", pic: "🤢", ex: "Don't eat too much or you'll have a stomach ache." },
          { en: "dentist", ipa: "/ˈdentɪst/", vi: "nha sĩ", pic: "😁", ex: "You should see a dentist." },
          { en: "rest", ipa: "/rest/", vi: "nghỉ ngơi", pic: "🛌", ex: "You should take a rest." }
        ],
        sentences: [
          { en: "What's the matter with you? – I have a headache.", vi: "Bạn bị làm sao vậy? – Mình bị đau đầu." },
          { en: "You should take a rest.", vi: "Bạn nên nghỉ ngơi." },
          { en: "You shouldn't eat too many sweets.", vi: "Bạn không nên ăn quá nhiều kẹo." }
        ],
        grammar: [
          { q: "What's the matter ___ you?", options: ["of", "with", "for", "to"], answer: 1, explain: "Cụm cố định: What's the matter with you?" },
          { q: "You ___ go to the doctor.", options: ["should", "should to", "shoulds", "are should"], answer: 0, explain: "'should + động từ nguyên mẫu' để khuyên ai đó." },
          { q: "You shouldn't ___ too much ice cream.", options: ["eat", "eats", "to eat", "eating"], answer: 0, explain: "Sau 'shouldn't' dùng động từ nguyên mẫu." }
        ] },
      { id: "g5-weather", title: "Weather & seasons", vi: "Thời tiết & các mùa", icon: "🌦️",
        words: [
          { en: "spring", ipa: "/sprɪŋ/", vi: "mùa xuân", pic: "🌸", ex: "Flowers bloom in spring." },
          { en: "summer", ipa: "/ˈsʌmər/", vi: "mùa hè", pic: "☀️", ex: "It's hot in summer." },
          { en: "autumn", ipa: "/ˈɔːtəm/", vi: "mùa thu", pic: "🍂", ex: "It's cool in autumn." },
          { en: "winter", ipa: "/ˈwɪntər/", vi: "mùa đông", pic: "❄️", ex: "It's cold in winter." },
          { en: "sunny", ipa: "/ˈsʌni/", vi: "có nắng", pic: "🌞", ex: "It's sunny today." },
          { en: "rainy", ipa: "/ˈreɪni/", vi: "có mưa", pic: "🌧️", ex: "It will be rainy tomorrow." },
          { en: "windy", ipa: "/ˈwɪndi/", vi: "có gió", pic: "🌬️", ex: "It's windy. Let's fly a kite!" },
          { en: "cloudy", ipa: "/ˈklaʊdi/", vi: "nhiều mây", pic: "☁️", ex: "It's cloudy this morning." }
        ],
        sentences: [
          { en: "What's the weather like in summer? – It's hot and sunny.", vi: "Thời tiết mùa hè thế nào? – Trời nóng và nắng." },
          { en: "What will the weather be like tomorrow? – It will be rainy.", vi: "Ngày mai thời tiết sẽ thế nào? – Trời sẽ mưa." },
          { en: "I like autumn because it's cool.", vi: "Mình thích mùa thu vì trời mát mẻ." }
        ],
        grammar: [
          { q: "What's the weather ___ today?", options: ["likes", "like", "liked", "liking"], answer: 1, explain: "Cấu trúc hỏi thời tiết: What's the weather like?" },
          { q: "It ___ windy tomorrow.", options: ["is", "was", "will be", "be"], answer: 2, explain: "'tomorrow' → tương lai: will be." },
          { q: "In winter, it is often ___.", options: ["hot", "cold", "sunnily", "sun"], answer: 1, explain: "Mùa đông thường lạnh: cold." }
        ] },
      { id: "g5-directions", title: "Getting around", vi: "Đi lại & chỉ đường", icon: "🗺️",
        words: [
          { en: "bus stop", ipa: "/ˈbʌs stɑːp/", vi: "điểm dừng xe buýt", pic: "🚏", ex: "The bus stop is near my school." },
          { en: "post office", ipa: "/ˈpoʊst ɑːfɪs/", vi: "bưu điện", pic: "🏤", ex: "Where's the post office?" },
          { en: "museum", ipa: "/mjuˈziːəm/", vi: "bảo tàng", pic: "🏛️", ex: "Let's visit the museum." },
          { en: "turn left", ipa: "/tɜːrn left/", vi: "rẽ trái", pic: "⬅️", ex: "Turn left at the corner." },
          { en: "turn right", ipa: "/tɜːrn raɪt/", vi: "rẽ phải", pic: "➡️", ex: "Turn right and walk straight." },
          { en: "go straight", ipa: "/ɡoʊ streɪt/", vi: "đi thẳng", pic: "⬆️", ex: "Go straight for two minutes." },
          { en: "next to", ipa: "/nekst tuː/", vi: "bên cạnh", pic: "↔️", ex: "The bank is next to the park." },
          { en: "opposite", ipa: "/ˈɑːpəzɪt/", vi: "đối diện", pic: "🔄", ex: "The cinema is opposite the school." }
        ],
        sentences: [
          { en: "Excuse me, where's the museum? – Go straight and turn left.", vi: "Xin lỗi, bảo tàng ở đâu ạ? – Đi thẳng rồi rẽ trái." },
          { en: "The post office is next to the bank.", vi: "Bưu điện ở bên cạnh ngân hàng." },
          { en: "How can I get to the bus stop? – You can walk.", vi: "Làm sao để đến điểm dừng xe buýt? – Bạn có thể đi bộ." }
        ],
        grammar: [
          { q: "Where ___ the post office?", options: ["is", "are", "do", "does"], answer: 0, explain: "'the post office' số ít → 'is'." },
          { q: "The bank is ___ to the park.", options: ["near", "next", "opposite", "between"], answer: 1, explain: "Cụm 'next to' = bên cạnh." },
          { q: "Go straight and turn ___.", options: ["on left", "to left", "left", "lefts"], answer: 2, explain: "Chỉ đường: turn left / turn right." }
        ] },
      { id: "g5-food", title: "Healthy eating", vi: "Ăn uống lành mạnh", icon: "🥗",
        words: [
          { en: "bottle", ipa: "/ˈbɑːtl/", vi: "cái chai", pic: "🍾", ex: "I drink two bottles of water a day." },
          { en: "glass", ipa: "/ɡlæs/", vi: "cái cốc (thuỷ tinh)", pic: "🥛", ex: "A glass of milk, please." },
          { en: "bowl", ipa: "/boʊl/", vi: "cái bát", pic: "🥣", ex: "I eat a bowl of rice." },
          { en: "vegetables", ipa: "/ˈvedʒtəblz/", vi: "rau củ", pic: "🥦", ex: "Eat more vegetables." },
          { en: "sausage", ipa: "/ˈsɔːsɪdʒ/", vi: "xúc xích", pic: "🌭", ex: "I don't eat many sausages." },
          { en: "healthy", ipa: "/ˈhelθi/", vi: "tốt cho sức khoẻ", pic: "💪", ex: "Fruit is healthy." },
          { en: "noodles", ipa: "/ˈnuːdlz/", vi: "mì, bún, phở", pic: "🍜", ex: "I have noodles for breakfast." },
          { en: "juice", ipa: "/dʒuːs/", vi: "nước ép", pic: "🧃", ex: "Orange juice is my favourite drink." }
        ],
        sentences: [
          { en: "What do you have for breakfast? – I have a bowl of noodles.", vi: "Bạn ăn sáng món gì? – Mình ăn một bát phở." },
          { en: "How much water do you drink every day? – I drink two bottles.", vi: "Mỗi ngày bạn uống bao nhiêu nước? – Mình uống hai chai." },
          { en: "Eat more vegetables. They're healthy.", vi: "Hãy ăn nhiều rau hơn. Rau tốt cho sức khoẻ." }
        ],
        grammar: [
          { q: "How ___ milk do you drink?", options: ["many", "much", "often", "long"], answer: 1, explain: "'milk' không đếm được → How much." },
          { q: "How ___ apples do you eat?", options: ["many", "much", "often", "long"], answer: 0, explain: "'apples' đếm được số nhiều → How many." },
          { q: "I drink a ___ of orange juice every morning.", options: ["bowl", "glass", "piece", "slice"], answer: 1, explain: "Đồ uống đựng trong cốc: a glass of juice." }
        ] },
      { id: "g5-freetime", title: "Free time", vi: "Thời gian rảnh", icon: "🎮",
        words: [
          { en: "free time", ipa: "/friː taɪm/", vi: "thời gian rảnh", pic: "🕒", ex: "What do you do in your free time?" },
          { en: "surf the Internet", ipa: "/sɜːrf ði ˈɪntərnet/", vi: "lướt mạng", pic: "💻", ex: "My brother surfs the Internet." },
          { en: "go fishing", ipa: "/ɡoʊ ˈfɪʃɪŋ/", vi: "đi câu cá", pic: "🎣", ex: "We go fishing on Sundays." },
          { en: "go camping", ipa: "/ɡoʊ ˈkæmpɪŋ/", vi: "đi cắm trại", pic: "⛺", ex: "Let's go camping!" },
          { en: "play badminton", ipa: "/pleɪ ˈbædmɪntən/", vi: "chơi cầu lông", pic: "🏸", ex: "I play badminton with my dad." },
          { en: "watch cartoons", ipa: "/wɑːtʃ kɑːrˈtuːnz/", vi: "xem phim hoạt hình", pic: "📺", ex: "I watch cartoons after school." },
          { en: "read comics", ipa: "/riːd ˈkɑːmɪks/", vi: "đọc truyện tranh", pic: "📗", ex: "She likes reading comics." },
          { en: "ride a bike", ipa: "/raɪd ə baɪk/", vi: "đạp xe", pic: "🚴", ex: "I ride a bike in the park." }
        ],
        sentences: [
          { en: "What do you do in your free time? – I watch cartoons.", vi: "Bạn làm gì lúc rảnh? – Mình xem phim hoạt hình." },
          { en: "What does your brother do at weekends? – He goes fishing.", vi: "Anh trai bạn làm gì vào cuối tuần? – Anh ấy đi câu cá." },
          { en: "Let's go camping this Sunday!", vi: "Chủ nhật này đi cắm trại nhé!" }
        ],
        grammar: [
          { q: "What ___ your sister do in her free time?", options: ["do", "does", "is", "are"], answer: 1, explain: "'your sister' ngôi 3 số ít → 'does'." },
          { q: "He likes ___ comics.", options: ["read", "reads", "reading", "to reading"], answer: 2, explain: "'like + V-ing' để nói sở thích." },
          { q: "Let's ___ badminton!", options: ["play", "plays", "playing", "to play"], answer: 0, explain: "'Let's + động từ nguyên mẫu'." }
        ] },
      { id: "g5-festivals", title: "Special days", vi: "Lễ hội & ngày đặc biệt", icon: "🎉",
        words: [
          { en: "Tet", ipa: "/tet/", vi: "Tết Nguyên đán", pic: "🧧", ex: "Tet is my favourite holiday." },
          { en: "lucky money", ipa: "/ˈlʌki ˈmʌni/", vi: "tiền lì xì", pic: "💰", ex: "I get lucky money at Tet." },
          { en: "fireworks", ipa: "/ˈfaɪərwɜːrks/", vi: "pháo hoa", pic: "🎆", ex: "We watch fireworks on New Year's Eve." },
          { en: "Children's Day", ipa: "/ˈtʃɪldrənz deɪ/", vi: "Ngày Quốc tế Thiếu nhi", pic: "🎈", ex: "Children's Day is on the first of June." },
          { en: "Teachers' Day", ipa: "/ˈtiːtʃərz deɪ/", vi: "Ngày Nhà giáo", pic: "💐", ex: "We give flowers to our teachers on Teachers' Day." },
          { en: "Christmas", ipa: "/ˈkrɪsməs/", vi: "Giáng sinh", pic: "🎄", ex: "Christmas is in December." },
          { en: "birthday party", ipa: "/ˈbɜːrθdeɪ ˈpɑːrti/", vi: "tiệc sinh nhật", pic: "🎂", ex: "Come to my birthday party!" },
          { en: "decorate", ipa: "/ˈdekəreɪt/", vi: "trang trí", pic: "🏮", ex: "We decorate our house before Tet." }
        ],
        sentences: [
          { en: "What do you do at Tet? – I get lucky money.", vi: "Bạn làm gì vào dịp Tết? – Mình được nhận lì xì." },
          { en: "When is Children's Day? – It's on the first of June.", vi: "Ngày Quốc tế Thiếu nhi là khi nào? – Là ngày 1 tháng 6." },
          { en: "We decorate our house before Tet.", vi: "Nhà mình trang trí nhà cửa trước Tết." }
        ],
        grammar: [
          { q: "Children's Day is ___ the first of June.", options: ["in", "on", "at", "by"], answer: 1, explain: "Dùng 'on' trước ngày cụ thể." },
          { q: "What do you do ___ Tet?", options: ["at", "in", "on", "to"], answer: 0, explain: "Nói về dịp lễ: at Tet, at Christmas." },
          { q: "Last Tet, we ___ fireworks.", options: ["watch", "watches", "watched", "watching"], answer: 2, explain: "'Last Tet' là quá khứ → watched." }
        ] },
      { id: "g5-friends", title: "Friends around the world", vi: "Bạn bè quốc tế", icon: "🌏",
        words: [
          { en: "country", ipa: "/ˈkʌntri/", vi: "đất nước", pic: "🌏", ex: "Which country are you from?" },
          { en: "nationality", ipa: "/ˌnæʃəˈnæləti/", vi: "quốc tịch", pic: "🛂", ex: "What's your nationality?" },
          { en: "foreign", ipa: "/ˈfɔːrən/", vi: "(thuộc) nước ngoài", pic: "🌐", ex: "I have a foreign friend." },
          { en: "Japan", ipa: "/dʒəˈpæn/", vi: "nước Nhật Bản", pic: "🗾", ex: "Akiko is from Japan." },
          { en: "Japanese", ipa: "/ˌdʒæpəˈniːz/", vi: "người Nhật, tiếng Nhật", pic: "🍣", ex: "She's Japanese." },
          { en: "Australia", ipa: "/ɔːˈstreɪliə/", vi: "nước Úc", pic: "🦘", ex: "Tom is from Australia." },
          { en: "America", ipa: "/əˈmerɪkə/", vi: "nước Mỹ", pic: "🗽", ex: "My pen friend lives in America." },
          { en: "English", ipa: "/ˈɪŋɡlɪʃ/", vi: "người Anh, tiếng Anh", pic: "💂", ex: "Mary is English." }
        ],
        sentences: [
          { en: "Where are you from? – I'm from Japan.", vi: "Bạn đến từ đâu? – Mình đến từ Nhật Bản." },
          { en: "What nationality are you? – I'm Australian.", vi: "Bạn mang quốc tịch gì? – Mình là người Úc." },
          { en: "I have a foreign friend. His name is Tom.", vi: "Mình có một người bạn nước ngoài. Bạn ấy tên là Tom." }
        ],
        grammar: [
          { q: "Where ___ she from?", options: ["is", "are", "do", "does"], answer: 0, explain: "'she' → 'is': Where is she from?" },
          { q: "He's from Japan. He's ___.", options: ["Japan", "Japanese", "Japanish", "Japaner"], answer: 1, explain: "Quốc tịch của người Nhật là 'Japanese'." },
          { q: "What ___ is he? – He's English.", options: ["country", "nationality", "name", "from"], answer: 1, explain: "Hỏi quốc tịch: What nationality is he?" }
        ] }
    ]
  }
};
