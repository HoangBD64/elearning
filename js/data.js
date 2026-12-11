// =====================================================================
// DỮ LIỆU BÀI HỌC — theo bộ sách Tiếng Anh Global Success (Kết nối tri thức)
//   Lớp 1: 16 Unit, mỗi Unit một chữ cái / âm.  Lớp 5: 20 Unit.
// Danh sách Unit và từ vựng lấy theo sách. Câu mẫu, câu ví dụ và câu hỏi
// ngữ pháp được soạn mới theo chủ đề từng Unit (không chép nguyên văn sách).
//
// Mỗi Unit:
//   id        : mã duy nhất, KHÔNG đổi sau khi đã có người học (tiến độ gắn theo id)
//   title/vi  : tên Unit tiếng Anh / tiếng Việt, icon: emoji đại diện
//   letter    : (lớp 1) chữ cái / âm của Unit
//   words     : { en, vi, pic (emoji hoặc chữ/số ngắn), ipa (tuỳ chọn), ex (tuỳ chọn) }
//               Trong cùng một Unit, mỗi từ phải có hình (pic) khác nhau.
//   sentences : { en, vi } — hỏi/đáp ngăn bằng " – " (en và vi cùng số phần)
//   grammar   : (lớp 5) { q có ___, options, answer (vị trí đúng, từ 0), explain }
// =====================================================================
window.GRADES = {
  1: {
    name: "Lớp 1",
    book: "Tiếng Anh 1 – Global Success",
    desc: "16 Unit · học chữ cái, từ và câu qua hình ảnh",
    icon: "🐣",
    units: [
      { id: "gs1-u01", title: "In the school playground", vi: "Ở sân chơi của trường", icon: "🤸", letter: "B b",
        words: [
          { en: "ball", vi: "quả bóng", pic: "⚽" },
          { en: "bike", vi: "xe đạp", pic: "🚲" },
          { en: "book", vi: "quyển sách", pic: "📕" },
          { en: "school playground", vi: "sân chơi của trường", pic: "🛝" }
        ],
        sentences: [
          { en: "Hi, I'm Bill. – Hi, I'm Mai.", vi: "Chào bạn, mình là Bill. – Chào bạn, mình là Mai." },
          { en: "Bye, Bill. – Bye, Mai.", vi: "Tạm biệt Bill. – Tạm biệt Mai." }
        ] },
      { id: "gs1-u02", title: "In the dining room", vi: "Trong phòng ăn", icon: "🍽️", letter: "C c",
        words: [
          { en: "cake", vi: "bánh ngọt", pic: "🍰" },
          { en: "car", vi: "ô tô", pic: "🚗" },
          { en: "cat", vi: "con mèo", pic: "🐱" },
          { en: "cup", vi: "cái cốc", pic: "☕" },
          { en: "dining room", vi: "phòng ăn", pic: "🍽️" }
        ],
        sentences: [
          { en: "I have a cat.", vi: "Mình có một con mèo." },
          { en: "I have a cake.", vi: "Mình có một cái bánh ngọt." },
          { en: "I have a car.", vi: "Mình có một chiếc ô tô." }
        ] },
      { id: "gs1-u03", title: "At the street market", vi: "Ở chợ phiên", icon: "🛒", letter: "A a",
        words: [
          { en: "apple", vi: "quả táo", pic: "🍎" },
          { en: "bag", vi: "cái túi", pic: "👜" },
          { en: "can", vi: "cái lon", pic: "🥫" },
          { en: "hat", vi: "cái mũ", pic: "👒" },
          { en: "street market", vi: "chợ phiên", pic: "🏪" }
        ],
        sentences: [
          { en: "This is my bag.", vi: "Đây là cái túi của mình." },
          { en: "This is my hat.", vi: "Đây là cái mũ của mình." },
          { en: "This is my apple.", vi: "Đây là quả táo của mình." }
        ] },
      { id: "gs1-u04", title: "In the bedroom", vi: "Trong phòng ngủ", icon: "🛏️", letter: "D d",
        words: [
          { en: "bedroom", vi: "phòng ngủ", pic: "🛏️" },
          { en: "desk", vi: "cái bàn học", pic: "🪑" },
          { en: "dog", vi: "con chó", pic: "🐶" },
          { en: "door", vi: "cái cửa", pic: "🚪" },
          { en: "duck", vi: "con vịt", pic: "🦆" }
        ],
        sentences: [
          { en: "This is a desk.", vi: "Đây là một cái bàn học." },
          { en: "This is a door.", vi: "Đây là một cái cửa." },
          { en: "This is a duck.", vi: "Đây là một con vịt." }
        ] },
      { id: "gs1-u05", title: "At the fish and chip shop", vi: "Ở cửa hàng cá và khoai tây chiên", icon: "🍟", letter: "I i",
        words: [
          { en: "fish", vi: "con cá, món cá", pic: "🐟" },
          { en: "chips", vi: "khoai tây chiên", pic: "🍟" },
          { en: "chicken", vi: "thịt gà", pic: "🍗" },
          { en: "milk", vi: "sữa", pic: "🥛" },
          { en: "shop", vi: "cửa hàng", pic: "🏬" }
        ],
        sentences: [
          { en: "I like fish.", vi: "Mình thích cá." },
          { en: "I like chips.", vi: "Mình thích khoai tây chiên." },
          { en: "I like milk.", vi: "Mình thích sữa." }
        ] },
      { id: "gs1-u06", title: "In the classroom", vi: "Trong lớp học", icon: "🏫", letter: "E e",
        words: [
          { en: "bell", vi: "cái chuông", pic: "🔔" },
          { en: "board", vi: "cái bảng", pic: "🧑‍🏫" },
          { en: "pen", vi: "bút mực", pic: "🖊️" },
          { en: "pencil", vi: "bút chì", pic: "✏️" },
          { en: "red", vi: "màu đỏ", pic: "🔴" },
          { en: "drawing", vi: "bức vẽ", pic: "🖼️" },
          { en: "classroom", vi: "lớp học", pic: "🏫" }
        ],
        sentences: [
          { en: "It's a red pen.", vi: "Đó là một cái bút màu đỏ." },
          { en: "It's a red pencil.", vi: "Đó là một cái bút chì màu đỏ." },
          { en: "It's a red bell.", vi: "Đó là một cái chuông màu đỏ." }
        ] },
      { id: "gs1-u07", title: "In the garden", vi: "Trong vườn", icon: "🌻", letter: "G g",
        words: [
          { en: "garden", vi: "khu vườn", pic: "🌻" },
          { en: "gate", vi: "cái cổng", pic: "⛩️" },
          { en: "girl", vi: "bạn gái, cô bé", pic: "👧" },
          { en: "goat", vi: "con dê", pic: "🐐" }
        ],
        sentences: [
          { en: "There's a goat.", vi: "Có một con dê." },
          { en: "There's a gate.", vi: "Có một cái cổng." },
          { en: "There's a girl.", vi: "Có một bạn gái." }
        ] },
      { id: "gs1-u08", title: "In the park", vi: "Ở công viên", icon: "🏞️", letter: "H h",
        words: [
          { en: "hair", vi: "tóc", pic: "💇" },
          { en: "hand", vi: "bàn tay", pic: "✋" },
          { en: "head", vi: "cái đầu", pic: "🙆" },
          { en: "horse", vi: "con ngựa", pic: "🐴" },
          { en: "park", vi: "công viên", pic: "🏞️" }
        ],
        sentences: [
          { en: "Touch your head.", vi: "Chạm vào đầu của bạn." },
          { en: "Touch your hair.", vi: "Chạm vào tóc của bạn." },
          { en: "Touch your hand.", vi: "Chạm vào tay của bạn." }
        ] },
      { id: "gs1-u09", title: "In the shop", vi: "Trong cửa hàng", icon: "🏪", letter: "O o",
        words: [
          { en: "clock", vi: "đồng hồ", pic: "⏰" },
          { en: "lock", vi: "cái khoá", pic: "🔒" },
          { en: "mop", vi: "cây lau nhà", pic: "🧹" },
          { en: "pot", vi: "cái nồi", pic: "🍲" },
          { en: "one", vi: "số một", pic: "1️⃣" },
          { en: "two", vi: "số hai", pic: "2️⃣" },
          { en: "three", vi: "số ba", pic: "3️⃣" },
          { en: "four", vi: "số bốn", pic: "4️⃣" },
          { en: "five", vi: "số năm", pic: "5️⃣" }
        ],
        sentences: [
          { en: "How many clocks? – Two.", vi: "Có bao nhiêu cái đồng hồ? – Hai." },
          { en: "How many pots? – Three.", vi: "Có bao nhiêu cái nồi? – Ba." },
          { en: "How many locks? – Five.", vi: "Có bao nhiêu cái khoá? – Năm." }
        ] },
      { id: "gs1-u10", title: "At the zoo", vi: "Ở vườn thú", icon: "🦓", letter: "M m",
        words: [
          { en: "monkey", vi: "con khỉ", pic: "🐵" },
          { en: "mango", vi: "quả xoài", pic: "🥭" },
          { en: "mother", vi: "mẹ", pic: "👩" },
          { en: "mouse", vi: "con chuột", pic: "🐭" },
          { en: "zoo", vi: "vườn thú", pic: "🦓" }
        ],
        sentences: [
          { en: "That's a monkey.", vi: "Kia là một con khỉ." },
          { en: "That's a mouse.", vi: "Kia là một con chuột." },
          { en: "That's a mango.", vi: "Kia là một quả xoài." }
        ] },
      { id: "gs1-u11", title: "At the bus stop", vi: "Ở bến xe buýt", icon: "🚏", letter: "U u",
        words: [
          { en: "boy", vi: "cậu bé", pic: "👦" },
          { en: "bus", vi: "xe buýt", pic: "🚌" },
          { en: "bus stop", vi: "bến xe buýt", pic: "🚏" },
          { en: "run", vi: "chạy", pic: "🏃" },
          { en: "sun", vi: "mặt trời", pic: "☀️" },
          { en: "truck", vi: "xe tải", pic: "🚚" }
        ],
        sentences: [
          { en: "He's running.", vi: "Bạn ấy (con trai) đang chạy." },
          { en: "She's running.", vi: "Bạn ấy (con gái) đang chạy." },
          { en: "Look at the bus!", vi: "Nhìn xe buýt kìa!" }
        ] },
      { id: "gs1-u12", title: "At the lake", vi: "Ở bên hồ", icon: "🦢", letter: "L l",
        words: [
          { en: "lake", vi: "cái hồ", pic: "🦢" },
          { en: "leaf", vi: "chiếc lá", pic: "🍃" },
          { en: "lemon", vi: "quả chanh", pic: "🍋" },
          { en: "fall", vi: "rơi xuống", pic: "🍂" }
        ],
        sentences: [
          { en: "Look at the lake.", vi: "Nhìn cái hồ kìa." },
          { en: "Look at the leaf.", vi: "Nhìn chiếc lá kìa." },
          { en: "Look at the lemon.", vi: "Nhìn quả chanh kìa." }
        ] },
      { id: "gs1-u13", title: "In the school canteen", vi: "Ở căng tin trường", icon: "🍱", letter: "N n",
        words: [
          { en: "banana", vi: "quả chuối", pic: "🍌" },
          { en: "noodles", vi: "mì, bún", pic: "🍜" },
          { en: "nut", vi: "hạt (lạc, đậu)", pic: "🥜" },
          { en: "canteen", vi: "căng tin", pic: "🍱" }
        ],
        sentences: [
          { en: "He's having noodles.", vi: "Bạn ấy (con trai) đang ăn mì." },
          { en: "She's having a banana.", vi: "Bạn ấy (con gái) đang ăn một quả chuối." },
          { en: "He's having nuts.", vi: "Bạn ấy (con trai) đang ăn lạc." }
        ] },
      { id: "gs1-u14", title: "In the toy shop", vi: "Ở cửa hàng đồ chơi", icon: "🧸", letter: "T t",
        words: [
          { en: "teddy bear", vi: "gấu bông", pic: "🧸" },
          { en: "tiger", vi: "con hổ", pic: "🐯" },
          { en: "turtle", vi: "con rùa", pic: "🐢" },
          { en: "toy shop", vi: "cửa hàng đồ chơi", pic: "🛍️" },
          { en: "shelf", vi: "cái giá, kệ", pic: "🗄️" }
        ],
        sentences: [
          { en: "I can see a teddy bear.", vi: "Mình nhìn thấy một chú gấu bông." },
          { en: "I can see a tiger.", vi: "Mình nhìn thấy một con hổ." },
          { en: "I can see a turtle.", vi: "Mình nhìn thấy một con rùa." }
        ] },
      { id: "gs1-u15", title: "At the football match", vi: "Ở trận bóng đá", icon: "⚽", letter: "F f",
        words: [
          { en: "face", vi: "khuôn mặt", pic: "😀" },
          { en: "father", vi: "bố", pic: "👨" },
          { en: "foot", vi: "bàn chân", pic: "🦶" },
          { en: "football", vi: "bóng đá", pic: "⚽" },
          { en: "match", vi: "trận đấu", pic: "🏟️" }
        ],
        sentences: [
          { en: "Point to your face.", vi: "Chỉ vào khuôn mặt của bạn." },
          { en: "Point to your foot.", vi: "Chỉ vào bàn chân của bạn." }
        ] },
      { id: "gs1-u16", title: "At home", vi: "Ở nhà", icon: "🏠", letter: "W w",
        words: [
          { en: "water", vi: "nước", pic: "💧" },
          { en: "window", vi: "cửa sổ", pic: "🪟" },
          { en: "wash", vi: "rửa, giặt", pic: "🧼" },
          { en: "home", vi: "nhà", pic: "🏠" },
          { en: "six", vi: "số sáu", pic: "6️⃣" },
          { en: "seven", vi: "số bảy", pic: "7️⃣" },
          { en: "eight", vi: "số tám", pic: "8️⃣" },
          { en: "nine", vi: "số chín", pic: "9️⃣" },
          { en: "ten", vi: "số mười", pic: "🔟" }
        ],
        sentences: [
          { en: "How many windows can you see? – I can see six windows.", vi: "Bạn nhìn thấy bao nhiêu cửa sổ? – Mình nhìn thấy sáu cửa sổ." },
          { en: "How many windows can you see? – I can see eight windows.", vi: "Bạn nhìn thấy bao nhiêu cửa sổ? – Mình nhìn thấy tám cửa sổ." }
        ] }
    ]
  },

  5: {
    name: "Lớp 5",
    book: "Tiếng Anh 5 – Global Success",
    desc: "20 Unit · từ vựng, mẫu câu và ngữ pháp",
    icon: "🚀",
    units: [
      { id: "gs5-u01", title: "All about me", vi: "Tất cả về em", icon: "🙋",
        words: [
          { en: "city", ipa: "/ˈsɪti/", vi: "thành phố", pic: "🏙️" },
          { en: "class", ipa: "/klɑːs/", vi: "lớp học", pic: "🏫" },
          { en: "countryside", ipa: "/ˈkʌntrisaɪd/", vi: "nông thôn", pic: "🌾" },
          { en: "dolphin", ipa: "/ˈdɒlfɪn/", vi: "cá heo", pic: "🐬" },
          { en: "pink", ipa: "/pɪŋk/", vi: "màu hồng", pic: "🎀" },
          { en: "sandwich", ipa: "/ˈsænwɪtʃ/", vi: "bánh mì kẹp", pic: "🥪" },
          { en: "table tennis", ipa: "/ˈteɪbl tenɪs/", vi: "bóng bàn", pic: "🏓" }
        ],
        sentences: [
          { en: "Can you tell me about yourself? – I'm Mai. I'm in class 5A.", vi: "Bạn kể về bản thân được không? – Mình là Mai. Mình học lớp 5A." },
          { en: "What's your favourite animal? – It's the dolphin.", vi: "Con vật yêu thích của bạn là gì? – Là cá heo." },
          { en: "Where do you live? – I live in the countryside.", vi: "Bạn sống ở đâu? – Mình sống ở nông thôn." }
        ],
        grammar: [
          { q: "___ you tell me about yourself?", options: ["Can", "Do", "Are", "Is"], answer: 0, explain: "Đề nghị ai đó kể về mình: Can you tell me about yourself?" },
          { q: "I ___ in class 5B.", options: ["am", "is", "are", "be"], answer: 0, explain: "Chủ ngữ 'I' đi với 'am'." },
          { q: "What's your favourite ___? – It's table tennis.", options: ["colour", "food", "sport", "animal"], answer: 2, explain: "Table tennis (bóng bàn) là một môn thể thao → sport." }
        ] },
      { id: "gs5-u02", title: "Our homes", vi: "Nhà của chúng mình", icon: "🏠",
        words: [
          { en: "building", ipa: "/ˈbɪldɪŋ/", vi: "toà nhà", pic: "🏢" },
          { en: "flat", ipa: "/flæt/", vi: "căn hộ", pic: "🛋️" },
          { en: "house", ipa: "/haʊs/", vi: "ngôi nhà", pic: "🏠" },
          { en: "tower", ipa: "/ˈtaʊə/", vi: "toà tháp", pic: "🗼" },
          { en: "twenty-three", ipa: "/ˈtwenti θriː/", vi: "hai mươi ba (23)", pic: "23" },
          { en: "thirty-eight", ipa: "/ˈθɜːti eɪt/", vi: "ba mươi tám (38)", pic: "38" },
          { en: "ninety-three", ipa: "/ˈnaɪnti θriː/", vi: "chín mươi ba (93)", pic: "93" },
          { en: "one hundred and sixteen", ipa: "/wʌn ˈhʌndrəd ənd sɪksˈtiːn/", vi: "một trăm mười sáu (116)", pic: "116" }
        ],
        sentences: [
          { en: "Do you live in a flat? – Yes, I do.", vi: "Bạn sống trong căn hộ à? – Đúng vậy." },
          { en: "Does she live in a house? – No, she doesn't. She lives in a flat.", vi: "Bạn ấy sống trong một ngôi nhà à? – Không. Bạn ấy sống trong căn hộ." },
          { en: "What's his address? – It's 38 Tran Phu Street.", vi: "Địa chỉ của bạn ấy là gì? – Là số 38 đường Trần Phú." }
        ],
        grammar: [
          { q: "___ you live in this building? – Yes, I do.", options: ["Do", "Does", "Are", "Is"], answer: 0, explain: "Câu hỏi với 'you' ở hiện tại đơn dùng 'Do'." },
          { q: "Does he live in a tower? – No, he ___.", options: ["don't", "doesn't", "isn't", "didn't"], answer: 1, explain: "Trả lời câu hỏi 'Does he...?': No, he doesn't." },
          { q: "What's ___ address? – It's 23 Le Loi Street.", options: ["she", "her", "he", "him"], answer: 1, explain: "Tính từ sở hữu đứng trước danh từ: her address, his address." }
        ] },
      { id: "gs5-u03", title: "My foreign friends", vi: "Những người bạn nước ngoài", icon: "🌏",
        words: [
          { en: "American", ipa: "/əˈmerɪkən/", vi: "người Mỹ, thuộc nước Mỹ", pic: "🗽" },
          { en: "Australian", ipa: "/ɒˈstreɪliən/", vi: "người Úc, thuộc nước Úc", pic: "🦘" },
          { en: "Malaysian", ipa: "/məˈleɪʒn/", vi: "người Ma-lai-xi-a", pic: "🌴" },
          { en: "Japanese", ipa: "/ˌdʒæpəˈniːz/", vi: "người Nhật, thuộc nước Nhật", pic: "🗾" },
          { en: "active", ipa: "/ˈæktɪv/", vi: "năng động, nhanh nhẹn", pic: "🏃" },
          { en: "clever", ipa: "/ˈklevə/", vi: "thông minh, lanh lợi", pic: "🧠" },
          { en: "friendly", ipa: "/ˈfrendli/", vi: "thân thiện", pic: "😊" },
          { en: "helpful", ipa: "/ˈhelpfl/", vi: "hay giúp đỡ", pic: "🤝" }
        ],
        sentences: [
          { en: "What nationality is he? – He's Australian.", vi: "Bạn ấy mang quốc tịch gì? – Bạn ấy là người Úc." },
          { en: "What's she like? – She's friendly and helpful.", vi: "Bạn ấy là người thế nào? – Bạn ấy thân thiện và hay giúp đỡ." },
          { en: "Akiko is from Japan. She's Japanese.", vi: "Akiko đến từ Nhật Bản. Bạn ấy là người Nhật." }
        ],
        grammar: [
          { q: "What ___ is she? – She's Malaysian.", options: ["country", "nationality", "name", "like"], answer: 1, explain: "Hỏi quốc tịch: What nationality is she?" },
          { q: "What's he ___? – He's clever.", options: ["like", "likes", "liking", "look"], answer: 0, explain: "Hỏi tính cách: What's he like?" },
          { q: "Tom is from America. He's ___.", options: ["America", "American", "Americans", "Amerian"], answer: 1, explain: "Người Mỹ / quốc tịch Mỹ là 'American'." }
        ] },
      { id: "gs5-u04", title: "Our free-time activities", vi: "Hoạt động lúc rảnh rỗi", icon: "🎻",
        words: [
          { en: "go for a walk", ipa: "/ˌɡəʊ fə ə ˈwɔːk/", vi: "đi dạo", pic: "🚶" },
          { en: "play the violin", ipa: "/pleɪ ðə ˌvaɪəˈlɪn/", vi: "chơi đàn vi-ô-lông", pic: "🎻" },
          { en: "surf the Internet", ipa: "/sɜːf ði ˈɪntənet/", vi: "lướt mạng In-tơ-nét", pic: "💻" },
          { en: "water the flowers", ipa: "/ˌwɔːtə ðə ˈflaʊəz/", vi: "tưới hoa", pic: "🌷" },
          { en: "always", ipa: "/ˈɔːlweɪz/", vi: "luôn luôn", pic: "💯" },
          { en: "usually", ipa: "/ˈjuːʒuəli/", vi: "thường thường", pic: "🔁" },
          { en: "often", ipa: "/ˈɒfn/", vi: "hay, thường", pic: "🔂" },
          { en: "sometimes", ipa: "/ˈsʌmtaɪmz/", vi: "thỉnh thoảng", pic: "🎲" }
        ],
        sentences: [
          { en: "What do you like doing in your free time? – I like playing the violin.", vi: "Lúc rảnh bạn thích làm gì? – Mình thích chơi đàn vi-ô-lông." },
          { en: "How often do you water the flowers? – I always water them.", vi: "Bạn có hay tưới hoa không? – Mình luôn tưới hoa." },
          { en: "My brother sometimes surfs the Internet.", vi: "Anh trai mình thỉnh thoảng lướt mạng." }
        ],
        grammar: [
          { q: "What do you like ___ in your free time?", options: ["do", "doing", "does", "did"], answer: 1, explain: "like + V-ing: What do you like doing...?" },
          { q: "He ___ the flowers every morning.", options: ["water", "waters", "watering", "is water"], answer: 1, explain: "Thói quen hằng ngày, chủ ngữ 'he' → waters." },
          { q: "I ___ go for a walk after dinner.", options: ["usually", "am usually", "usual", "usuallys"], answer: 0, explain: "Trạng từ tần suất đứng trước động từ thường: I usually go..." }
        ] },
      { id: "gs5-u05", title: "My future job", vi: "Nghề nghiệp tương lai", icon: "👩‍🚀",
        words: [
          { en: "firefighter", ipa: "/ˈfaɪəfaɪtə/", vi: "lính cứu hoả", pic: "🚒" },
          { en: "gardener", ipa: "/ˈɡɑːdnə/", vi: "người làm vườn", pic: "👨‍🌾" },
          { en: "reporter", ipa: "/rɪˈpɔːtə/", vi: "phóng viên", pic: "🎙️" },
          { en: "writer", ipa: "/ˈraɪtə/", vi: "nhà văn", pic: "✍️" },
          { en: "grow flowers", ipa: "/ɡrəʊ ˈflaʊəz/", vi: "trồng hoa", pic: "🌻" },
          { en: "report the news", ipa: "/rɪˈpɔːt ðə njuːz/", vi: "đưa tin", pic: "📰" },
          { en: "teach children", ipa: "/tiːtʃ ˈtʃɪldrən/", vi: "dạy trẻ em", pic: "👩‍🏫" },
          { en: "write stories", ipa: "/raɪt ˈstɔːriz/", vi: "viết truyện", pic: "📝" }
        ],
        sentences: [
          { en: "What would you like to be in the future? – I'd like to be a writer.", vi: "Bạn muốn làm nghề gì trong tương lai? – Mình muốn làm nhà văn." },
          { en: "Why would you like to be a writer? – Because I'd like to write stories.", vi: "Tại sao bạn muốn làm nhà văn? – Vì mình muốn viết truyện." },
          { en: "A reporter reports the news.", vi: "Phóng viên đưa tin tức." }
        ],
        grammar: [
          { q: "I'd like ___ a reporter.", options: ["be", "to be", "being", "am"], answer: 1, explain: "would like + to V: I'd like to be..." },
          { q: "Why would you like to be a teacher? – ___ I'd like to teach children.", options: ["So", "Because", "But", "And"], answer: 1, explain: "Trả lời câu hỏi 'Why' bằng 'Because'." },
          { q: "A gardener ___ flowers.", options: ["grow", "grows", "growing", "to grow"], answer: 1, explain: "'A gardener' là ngôi 3 số ít → grows." }
        ] },
      { id: "gs5-u06", title: "Our school rooms", vi: "Các phòng trong trường", icon: "🏫",
        words: [
          { en: "ground floor", ipa: "/ɡraʊnd flɔː/", vi: "tầng trệt", pic: "🚪" },
          { en: "first floor", ipa: "/fɜːst flɔː/", vi: "tầng một", pic: "1️⃣" },
          { en: "second floor", ipa: "/ˈsekənd flɔː/", vi: "tầng hai", pic: "2️⃣" },
          { en: "third floor", ipa: "/θɜːd flɔː/", vi: "tầng ba", pic: "3️⃣" },
          { en: "upstairs", ipa: "/ˌʌpˈsteəz/", vi: "lên gác, ở tầng trên", pic: "⬆️" },
          { en: "downstairs", ipa: "/ˌdaʊnˈsteəz/", vi: "xuống gác, ở tầng dưới", pic: "⬇️" },
          { en: "go along", ipa: "/ɡəʊ əˈlɒŋ/", vi: "đi dọc theo", pic: "➡️" },
          { en: "past", ipa: "/pɑːst/", vi: "đi qua", pic: "↪️" }
        ],
        sentences: [
          { en: "Where's the computer room? – It's on the second floor.", vi: "Phòng máy tính ở đâu? – Ở tầng hai." },
          { en: "Could you tell me the way to the library, please? – Go upstairs and go along the corridor.", vi: "Bạn chỉ giúp mình đường đến thư viện được không? – Đi lên gác rồi đi dọc hành lang." },
          { en: "Go past the art room and turn left.", vi: "Đi qua phòng mỹ thuật rồi rẽ trái." }
        ],
        grammar: [
          { q: "The art room is ___ the third floor.", options: ["in", "on", "at", "under"], answer: 1, explain: "Nói về tầng: on the first/second/third floor." },
          { q: "___ you tell me the way to the music room, please?", options: ["Could", "Do", "Are", "Will"], answer: 0, explain: "Hỏi đường lịch sự: Could you tell me the way to...?" },
          { q: "Go ___ the gym and turn right.", options: ["past", "pass", "on", "at"], answer: 0, explain: "go past = đi qua (một nơi nào đó)." }
        ] },
      { id: "gs5-u07", title: "Our favourite school activities", vi: "Hoạt động yêu thích ở trường", icon: "📖",
        words: [
          { en: "do projects", ipa: "/duː ˈprɒdʒekts/", vi: "làm bài tập dự án", pic: "🗂️" },
          { en: "play games", ipa: "/pleɪ ɡeɪmz/", vi: "chơi trò chơi", pic: "🎮" },
          { en: "read books", ipa: "/riːd bʊks/", vi: "đọc sách", pic: "📚" },
          { en: "solve maths problems", ipa: "/sɒlv mæθs ˈprɒbləmz/", vi: "giải toán", pic: "➗" },
          { en: "fun", ipa: "/fʌn/", vi: "vui", pic: "🥳" },
          { en: "interesting", ipa: "/ˈɪntrəstɪŋ/", vi: "thú vị", pic: "🤩" },
          { en: "useful", ipa: "/ˈjuːsfl/", vi: "có ích", pic: "👍" },
          { en: "good for group work", ipa: "/ɡʊd fə ˈɡruːp wɜːk/", vi: "tốt cho làm việc nhóm", pic: "👥" }
        ],
        sentences: [
          { en: "What school activity do you like? – I like solving maths problems.", vi: "Bạn thích hoạt động nào ở trường? – Mình thích giải toán." },
          { en: "Why do you like doing projects? – Because I think it's good for group work.", vi: "Tại sao bạn thích làm dự án? – Vì mình nghĩ nó tốt cho làm việc nhóm." },
          { en: "What school activity does Mai like? – She likes reading books.", vi: "Mai thích hoạt động nào ở trường? – Bạn ấy thích đọc sách." }
        ],
        grammar: [
          { q: "I like ___ games with my friends.", options: ["play", "plays", "playing", "played"], answer: 2, explain: "like + V-ing: like playing." },
          { q: "Why does he like reading books? – Because he ___ it's interesting.", options: ["think", "thinks", "thinking", "to think"], answer: 1, explain: "Chủ ngữ 'he' → thinks." },
          { q: "What school activity ___ Nam like?", options: ["do", "does", "is", "are"], answer: 1, explain: "'Nam' ngôi 3 số ít → does." }
        ] },
      { id: "gs5-u08", title: "In our classroom", vi: "Trong lớp học của chúng mình", icon: "✏️",
        words: [
          { en: "crayon", ipa: "/ˈkreɪən/", vi: "bút sáp màu", pic: "🖍️" },
          { en: "glue stick", ipa: "/ɡluː stɪk/", vi: "keo dán dạng thỏi", pic: "🧴" },
          { en: "pencil sharpener", ipa: "/ˈpensl ʃɑːpnə/", vi: "cái gọt bút chì", pic: "✏️" },
          { en: "set square", ipa: "/ˈset skweə/", vi: "thước ê-ke", pic: "📐" },
          { en: "above", ipa: "/əˈbʌv/", vi: "ở phía trên", pic: "🔼" },
          { en: "under", ipa: "/ˈʌndə/", vi: "ở phía dưới", pic: "🔽" },
          { en: "beside", ipa: "/bɪˈsaɪd/", vi: "bên cạnh", pic: "↔️" },
          { en: "in front of", ipa: "/ɪn frʌnt əv/", vi: "ở đằng trước", pic: "⏩" }
        ],
        sentences: [
          { en: "Where are the crayons? – They're under the desk.", vi: "Những cái bút sáp ở đâu? – Chúng ở dưới bàn." },
          { en: "Whose set square is this? – It's Mai's.", vi: "Thước ê-ke này của ai? – Của Mai." },
          { en: "Where is the glue stick? – It's beside the pencil sharpener.", vi: "Thỏi keo ở đâu? – Nó ở cạnh cái gọt bút chì." }
        ],
        grammar: [
          { q: "___ pencil sharpener is this? – It's Nam's.", options: ["Who", "Whose", "Where", "What"], answer: 1, explain: "Hỏi đồ vật của ai → Whose." },
          { q: "Where ___ the crayons? – They're in the box.", options: ["is", "are", "am", "be"], answer: 1, explain: "'the crayons' số nhiều → are." },
          { q: "My bag is ___ the desk.", options: ["under", "in front", "beside of", "above of"], answer: 0, explain: "under = ở phía dưới. 'in front' phải đi với 'of'." }
        ] },
      { id: "gs5-u09", title: "Our outdoor activities", vi: "Hoạt động ngoài trời", icon: "🎡",
        words: [
          { en: "aquarium", ipa: "/əˈkweəriəm/", vi: "thuỷ cung", pic: "🐠" },
          { en: "campsite", ipa: "/ˈkæmpsaɪt/", vi: "khu cắm trại", pic: "⛺" },
          { en: "funfair", ipa: "/ˈfʌnfeə/", vi: "hội chợ vui chơi", pic: "🎡" },
          { en: "theatre", ipa: "/ˈθɪətə/", vi: "nhà hát", pic: "🎭" },
          { en: "dance", ipa: "/dɑːns/", vi: "nhảy, múa", pic: "💃" },
          { en: "play chess", ipa: "/pleɪ tʃes/", vi: "chơi cờ", pic: "♟️" },
          { en: "listen to music", ipa: "/ˈlɪsn tə ˈmjuːzɪk/", vi: "nghe nhạc", pic: "🎧" },
          { en: "watch the fish", ipa: "/wɒtʃ ðə fɪʃ/", vi: "ngắm cá", pic: "🐟" }
        ],
        sentences: [
          { en: "Where were you last weekend? – I was at the funfair.", vi: "Cuối tuần trước bạn ở đâu? – Mình ở hội chợ vui chơi." },
          { en: "Did you watch the fish at the aquarium? – Yes, I did.", vi: "Bạn có ngắm cá ở thuỷ cung không? – Có." },
          { en: "What did you do at the campsite? – We danced and listened to music.", vi: "Các bạn đã làm gì ở khu cắm trại? – Chúng mình nhảy múa và nghe nhạc." }
        ],
        grammar: [
          { q: "Where ___ you yesterday? – I was at the theatre.", options: ["are", "were", "was", "did"], answer: 1, explain: "Quá khứ của 'are' (đi với you) là 'were'." },
          { q: "Did you play chess yesterday? – No, I ___.", options: ["don't", "didn't", "wasn't", "weren't"], answer: 1, explain: "Trả lời câu hỏi 'Did...?': No, I didn't." },
          { q: "What ___ you do at the campsite? – We danced.", options: ["do", "did", "does", "were"], answer: 1, explain: "Câu hỏi ở quá khứ dùng 'did'." }
        ] },
      { id: "gs5-u10", title: "Our school trip", vi: "Chuyến đi của trường", icon: "🚌",
        words: [
          { en: "Bai Dinh Pagoda", ipa: "/baɪ dɪn pəˈɡəʊdə/", vi: "chùa Bái Đính", pic: "🛕" },
          { en: "Ba Na Hills", ipa: "/bɑː nɑː hɪlz/", vi: "Bà Nà Hills", pic: "⛰️" },
          { en: "Hoan Kiem Lake", ipa: "/hwɑːn kiːm leɪk/", vi: "hồ Hoàn Kiếm", pic: "🐢" },
          { en: "Suoi Tien Theme Park", ipa: "/swɔɪ tiːn θiːm pɑːk/", vi: "công viên Suối Tiên", pic: "🎢" },
          { en: "plant trees", ipa: "/plɑːnt triːz/", vi: "trồng cây", pic: "🌱" },
          { en: "play games", ipa: "/pleɪ ɡeɪmz/", vi: "chơi trò chơi", pic: "🎮" },
          { en: "visit the buildings", ipa: "/ˈvɪzɪt ðə ˈbɪldɪŋz/", vi: "tham quan các toà nhà", pic: "🏛️" },
          { en: "walk around the lake", ipa: "/wɔːk əˈraʊnd ðə leɪk/", vi: "đi bộ quanh hồ", pic: "🚶" }
        ],
        sentences: [
          { en: "Where did you go on your school trip? – We went to Ba Na Hills.", vi: "Chuyến đi của trường bạn đi đâu? – Chúng mình đã đến Bà Nà Hills." },
          { en: "Was the trip fun? – Yes, it was.", vi: "Chuyến đi có vui không? – Có, rất vui." },
          { en: "What did you do there? – We played games and planted trees.", vi: "Các bạn đã làm gì ở đó? – Chúng mình chơi trò chơi và trồng cây." }
        ],
        grammar: [
          { q: "We ___ to Bai Dinh Pagoda last month.", options: ["go", "went", "goes", "going"], answer: 1, explain: "'last month' → quá khứ của go là went." },
          { q: "___ the school trip interesting? – Yes, it was.", options: ["Was", "Were", "Did", "Is"], answer: 0, explain: "'the school trip' số ít, quá khứ → Was." },
          { q: "___ you at Hoan Kiem Lake yesterday? – Yes, we were.", options: ["Was", "Were", "Did", "Are"], answer: 1, explain: "'you' ở quá khứ → Were." }
        ] },
      { id: "gs5-u11", title: "Family time", vi: "Thời gian bên gia đình", icon: "👨‍👩‍👧",
        words: [
          { en: "buy souvenirs", ipa: "/baɪ ˌsuːvəˈnɪəz/", vi: "mua quà lưu niệm", pic: "🎁" },
          { en: "collect seashells", ipa: "/kəˈlekt ˈsiːʃelz/", vi: "nhặt vỏ sò", pic: "🐚" },
          { en: "eat seafood", ipa: "/iːt ˈsiːfuːd/", vi: "ăn hải sản", pic: "🦐" },
          { en: "see some interesting places", ipa: "/siː sʌm ˈɪntrəstɪŋ ˈpleɪsɪz/", vi: "ngắm những nơi thú vị", pic: "🗺️" },
          { en: "take a boat trip around the bay", ipa: "/teɪk ə ˈbəʊt trɪp əˈraʊnd ðə beɪ/", vi: "đi thuyền quanh vịnh", pic: "⛵" },
          { en: "walk on the beach", ipa: "/wɔːk ɒn ðə biːtʃ/", vi: "đi dạo trên bãi biển", pic: "🏖️" }
        ],
        sentences: [
          { en: "What did you do in the summer holiday? – We collected seashells.", vi: "Kỳ nghỉ hè bạn đã làm gì? – Chúng mình đi nhặt vỏ sò." },
          { en: "Did you eat seafood? – Yes, I did.", vi: "Bạn có ăn hải sản không? – Có." },
          { en: "What did your family do in Ha Long Bay? – We took a boat trip around the bay.", vi: "Gia đình bạn đã làm gì ở vịnh Hạ Long? – Chúng mình đi thuyền quanh vịnh." }
        ],
        grammar: [
          { q: "Last summer, my family ___ souvenirs.", options: ["buy", "bought", "buys", "buyed"], answer: 1, explain: "Quá khứ bất quy tắc: buy → bought." },
          { q: "Did you collect seashells? – No, I ___.", options: ["don't", "didn't", "wasn't", "not"], answer: 1, explain: "Trả lời phủ định câu hỏi 'Did...?': No, I didn't." },
          { q: "We ___ a boat trip around the bay.", options: ["take", "took", "taked", "takes"], answer: 1, explain: "Quá khứ bất quy tắc: take → took." }
        ] },
      { id: "gs5-u12", title: "Our Tet holiday", vi: "Tết của chúng mình", icon: "🧧",
        words: [
          { en: "buy roses", ipa: "/baɪ ˈrəʊzɪz/", vi: "mua hoa hồng", pic: "🌹" },
          { en: "buy a branch of peach blossoms", ipa: "/baɪ ə brɑːntʃ əv piːtʃ ˈblɒsəmz/", vi: "mua một cành hoa đào", pic: "🌸" },
          { en: "decorate the house", ipa: "/ˈdekəreɪt ðə haʊs/", vi: "trang trí nhà", pic: "🏮" },
          { en: "do the shopping", ipa: "/duː ðə ˈʃɒpɪŋ/", vi: "đi mua sắm", pic: "🛒" },
          { en: "fireworks show", ipa: "/ˈfaɪəwɜːks ʃəʊ/", vi: "màn bắn pháo hoa", pic: "🎆" },
          { en: "flower festival", ipa: "/ˈflaʊə ˈfestɪvl/", vi: "hội hoa", pic: "💐" },
          { en: "make banh chung", ipa: "/meɪk bæn tʃʊŋ/", vi: "gói bánh chưng", pic: "🟩" },
          { en: "make spring rolls", ipa: "/meɪk ˌsprɪŋ ˈrəʊlz/", vi: "làm nem", pic: "🌯" },
          { en: "New Year party", ipa: "/njuː jɪə ˈpɑːti/", vi: "tiệc năm mới", pic: "🥳" }
        ],
        sentences: [
          { en: "What will you do at Tet? – I'll make banh chung with my family.", vi: "Bạn sẽ làm gì vào dịp Tết? – Mình sẽ gói bánh chưng cùng gia đình." },
          { en: "Will you watch the fireworks show? – Yes, I will.", vi: "Bạn sẽ xem bắn pháo hoa chứ? – Có, mình sẽ xem." },
          { en: "We'll decorate the house and buy peach blossoms.", vi: "Nhà mình sẽ trang trí nhà cửa và mua hoa đào." }
        ],
        grammar: [
          { q: "I ___ make spring rolls at Tet.", options: ["will", "am", "does", "was"], answer: 0, explain: "Dự định trong tương lai: will + V." },
          { q: "Will you buy roses? – No, I ___.", options: ["don't", "won't", "didn't", "will"], answer: 1, explain: "Trả lời phủ định câu hỏi 'Will...?': No, I won't." },
          { q: "My mother will ___ the shopping.", options: ["do", "does", "doing", "did"], answer: 0, explain: "Sau 'will' dùng động từ nguyên mẫu." }
        ] },
      { id: "gs5-u13", title: "Our special days", vi: "Những ngày đặc biệt", icon: "🎈",
        words: [
          { en: "on Children's Day", ipa: "/ɒn ˈtʃɪldrənz deɪ/", vi: "vào ngày Quốc tế Thiếu nhi", pic: "🎈" },
          { en: "on Teachers' Day", ipa: "/ɒn ˈtiːtʃəz deɪ/", vi: "vào ngày Nhà giáo", pic: "💐" },
          { en: "on Sports Day", ipa: "/ɒn ˈspɔːts deɪ/", vi: "vào ngày hội thể thao", pic: "🏅" },
          { en: "at Mid-Autumn Festival", ipa: "/ət mɪd ˈɔːtəm ˈfestɪvl/", vi: "vào Tết Trung thu", pic: "🥮" },
          { en: "apple juice", ipa: "/ˈæpl dʒuːs/", vi: "nước ép táo", pic: "🧃" },
          { en: "milk tea", ipa: "/mɪlk tiː/", vi: "trà sữa", pic: "🧋" },
          { en: "burgers", ipa: "/ˈbɜːɡəz/", vi: "bánh mì kẹp thịt", pic: "🍔" },
          { en: "pizza", ipa: "/ˈpiːtsə/", vi: "bánh pi-za", pic: "🍕" }
        ],
        sentences: [
          { en: "What will you do on Children's Day? – I'll go to a party.", vi: "Bạn sẽ làm gì vào ngày Thiếu nhi? – Mình sẽ đi dự tiệc." },
          { en: "What will you eat at the party? – I'll eat pizza and burgers.", vi: "Bạn sẽ ăn gì ở bữa tiệc? – Mình sẽ ăn pi-za và bánh kẹp." },
          { en: "What will you drink? – I'll drink milk tea.", vi: "Bạn sẽ uống gì? – Mình sẽ uống trà sữa." }
        ],
        grammar: [
          { q: "We have a party ___ Teachers' Day.", options: ["in", "on", "at", "by"], answer: 1, explain: "Dùng 'on' trước một ngày cụ thể: on Teachers' Day." },
          { q: "What will you eat ___ Mid-Autumn Festival?", options: ["on", "in", "at", "by"], answer: 2, explain: "Với dịp lễ hội kéo dài: at Mid-Autumn Festival, at Tet." },
          { q: "I'll ___ apple juice.", options: ["drink", "drinks", "drinking", "to drink"], answer: 0, explain: "Sau 'will' ('ll) dùng động từ nguyên mẫu." }
        ] },
      { id: "gs5-u14", title: "Staying healthy", vi: "Giữ gìn sức khoẻ", icon: "💪",
        words: [
          { en: "do morning exercise", ipa: "/duː ˈmɔːnɪŋ ˈeksəsaɪz/", vi: "tập thể dục buổi sáng", pic: "🤸" },
          { en: "do yoga", ipa: "/duː ˈjəʊɡə/", vi: "tập yoga", pic: "🧘" },
          { en: "drink fresh juice", ipa: "/drɪŋk freʃ dʒuːs/", vi: "uống nước ép tươi", pic: "🍹" },
          { en: "eat healthy food", ipa: "/iːt ˈhelθi fuːd/", vi: "ăn thức ăn tốt cho sức khoẻ", pic: "🥗" },
          { en: "eat vegetables", ipa: "/iːt ˈvedʒtəblz/", vi: "ăn rau", pic: "🥦" },
          { en: "play sports", ipa: "/pleɪ spɔːts/", vi: "chơi thể thao", pic: "⚽" },
          { en: "every day", ipa: "/ˈevri deɪ/", vi: "mỗi ngày", pic: "📅" },
          { en: "once a week", ipa: "/wʌns ə wiːk/", vi: "một lần một tuần", pic: "1️⃣" },
          { en: "twice a week", ipa: "/twaɪs ə wiːk/", vi: "hai lần một tuần", pic: "2️⃣" },
          { en: "three times a week", ipa: "/θriː taɪmz ə wiːk/", vi: "ba lần một tuần", pic: "3️⃣" }
        ],
        sentences: [
          { en: "How do you stay healthy? – I do morning exercise every day.", vi: "Bạn giữ sức khoẻ bằng cách nào? – Mình tập thể dục buổi sáng mỗi ngày." },
          { en: "How often does she do yoga? – She does yoga twice a week.", vi: "Bạn ấy tập yoga bao lâu một lần? – Bạn ấy tập yoga hai lần một tuần." },
          { en: "How does your brother stay healthy? – He plays sports three times a week.", vi: "Anh trai bạn giữ sức khoẻ bằng cách nào? – Anh ấy chơi thể thao ba lần một tuần." }
        ],
        grammar: [
          { q: "How ___ he stay healthy? – He eats vegetables.", options: ["do", "does", "is", "are"], answer: 1, explain: "'he' ngôi 3 số ít → How does he...?" },
          { q: "How ___ do you do yoga? – Once a week.", options: ["many", "much", "often", "long"], answer: 2, explain: "Hỏi mức độ thường xuyên: How often...?" },
          { q: "She ___ morning exercise every day.", options: ["do", "does", "doing", "did"], answer: 1, explain: "Chủ ngữ 'she' + thói quen → does." }
        ] },
      { id: "gs5-u15", title: "Our health", vi: "Sức khoẻ của chúng mình", icon: "🩺",
        words: [
          { en: "headache", ipa: "/ˈhedeɪk/", vi: "đau đầu", pic: "🤕" },
          { en: "sore throat", ipa: "/sɔː θrəʊt/", vi: "đau họng", pic: "😷" },
          { en: "stomach ache", ipa: "/ˈstʌmək eɪk/", vi: "đau bụng", pic: "🤢" },
          { en: "toothache", ipa: "/ˈtuːθeɪk/", vi: "đau răng", pic: "🦷" },
          { en: "drink warm water", ipa: "/drɪŋk wɔːm ˈwɔːtə/", vi: "uống nước ấm", pic: "🍵" },
          { en: "go to the dentist", ipa: "/ɡəʊ tə ðə ˈdentɪst/", vi: "đi khám nha sĩ", pic: "😁" },
          { en: "have a rest", ipa: "/hæv ə rest/", vi: "nghỉ ngơi", pic: "🛌" },
          { en: "take some medicine", ipa: "/teɪk sʌm ˈmedɪsn/", vi: "uống thuốc", pic: "💊" }
        ],
        sentences: [
          { en: "What's the matter with you? – I have a sore throat.", vi: "Bạn bị làm sao vậy? – Mình bị đau họng." },
          { en: "You should drink warm water.", vi: "Bạn nên uống nước ấm." },
          { en: "I have a toothache. – You should go to the dentist.", vi: "Mình bị đau răng. – Bạn nên đi khám nha sĩ." }
        ],
        grammar: [
          { q: "What's the matter ___ you?", options: ["of", "with", "for", "to"], answer: 1, explain: "Cụm cố định: What's the matter with you?" },
          { q: "You should ___ some medicine.", options: ["take", "takes", "taking", "to take"], answer: 0, explain: "should + động từ nguyên mẫu." },
          { q: "I have a ___. – You should go to the dentist.", options: ["headache", "toothache", "sore throat", "stomach ache"], answer: 1, explain: "Đau răng (toothache) thì đi nha sĩ." }
        ] },
      { id: "gs5-u16", title: "Seasons and the weather", vi: "Các mùa và thời tiết", icon: "🌦️",
        words: [
          { en: "spring", ipa: "/sprɪŋ/", vi: "mùa xuân", pic: "🌸" },
          { en: "summer", ipa: "/ˈsʌmə/", vi: "mùa hè", pic: "☀️" },
          { en: "autumn", ipa: "/ˈɔːtəm/", vi: "mùa thu", pic: "🍂" },
          { en: "winter", ipa: "/ˈwɪntə/", vi: "mùa đông", pic: "❄️" },
          { en: "hot", ipa: "/hɒt/", vi: "nóng", pic: "🥵" },
          { en: "cold", ipa: "/kəʊld/", vi: "lạnh", pic: "🥶" },
          { en: "cool", ipa: "/kuːl/", vi: "mát", pic: "🍃" },
          { en: "jeans", ipa: "/dʒiːnz/", vi: "quần bò", pic: "👖" },
          { en: "jumper", ipa: "/ˈdʒʌmpə/", vi: "áo len", pic: "🧶" },
          { en: "trousers", ipa: "/ˈtraʊzəz/", vi: "quần dài", pic: "🕴️" },
          { en: "warm blouse", ipa: "/wɔːm blaʊz/", vi: "áo cánh ấm", pic: "👚" }
        ],
        sentences: [
          { en: "How's the weather in Ha Noi in autumn? – It's cool.", vi: "Thời tiết ở Hà Nội vào mùa thu thế nào? – Trời mát." },
          { en: "What do you usually wear in winter? – I wear a jumper and jeans.", vi: "Mùa đông bạn thường mặc gì? – Mình mặc áo len và quần bò." },
          { en: "How's the weather in Da Nang in summer? – It's hot.", vi: "Thời tiết ở Đà Nẵng vào mùa hè thế nào? – Trời nóng." }
        ],
        grammar: [
          { q: "How's the ___ in spring? – It's warm.", options: ["weather", "season", "winter", "cold"], answer: 0, explain: "Hỏi thời tiết: How's the weather in...?" },
          { q: "What do you usually ___ in winter? – I wear a jumper.", options: ["wear", "wears", "wearing", "to wear"], answer: 0, explain: "Sau 'do you' dùng động từ nguyên mẫu." },
          { q: "In winter, it's very ___.", options: ["hot", "cold", "cool", "warm"], answer: 1, explain: "Mùa đông thường lạnh: cold." }
        ] },
      { id: "gs5-u17", title: "Stories for children", vi: "Truyện cho thiếu nhi", icon: "📖",
        words: [
          { en: "ant", ipa: "/ænt/", vi: "con kiến", pic: "🐜" },
          { en: "crow", ipa: "/krəʊ/", vi: "con quạ", pic: "🐦" },
          { en: "dwarfs", ipa: "/dwɔːfs/", vi: "những chú lùn", pic: "⛏️" },
          { en: "fox", ipa: "/fɒks/", vi: "con cáo", pic: "🦊" },
          { en: "grasshopper", ipa: "/ˈɡrɑːshɒpə/", vi: "con châu chấu", pic: "🦗" },
          { en: "hare", ipa: "/heə/", vi: "con thỏ rừng", pic: "🐇" },
          { en: "tortoise", ipa: "/ˈtɔːtəs/", vi: "con rùa", pic: "🐢" },
          { en: "Snow White", ipa: "/snəʊ waɪt/", vi: "nàng Bạch Tuyết", pic: "👸" },
          { en: "cook well", ipa: "/kʊk wel/", vi: "nấu ăn giỏi", pic: "👩‍🍳" },
          { en: "run fast", ipa: "/rʌn fɑːst/", vi: "chạy nhanh", pic: "🏃" },
          { en: "sing beautifully", ipa: "/sɪŋ ˈbjuːtɪfli/", vi: "hát hay", pic: "🎤" },
          { en: "work hard", ipa: "/wɜːk hɑːd/", vi: "làm việc chăm chỉ", pic: "💪" }
        ],
        sentences: [
          { en: "Who is the main character in the story? – She's Snow White.", vi: "Nhân vật chính trong truyện là ai? – Là nàng Bạch Tuyết." },
          { en: "Who are the main characters in the story? – They're the hare and the tortoise.", vi: "Các nhân vật chính trong truyện là ai? – Là thỏ rừng và rùa." },
          { en: "How did the ant work? – It worked hard.", vi: "Chú kiến làm việc như thế nào? – Chú làm việc chăm chỉ." }
        ],
        grammar: [
          { q: "Who ___ the main characters? – They're the ant and the grasshopper.", options: ["is", "are", "am", "be"], answer: 1, explain: "'the main characters' số nhiều → are." },
          { q: "How did the hare run? – It ___ fast.", options: ["run", "ran", "runs", "running"], answer: 1, explain: "Quá khứ của run là ran." },
          { q: "Snow White can ___ well.", options: ["cook", "cooks", "cooking", "cooked"], answer: 0, explain: "Sau 'can' dùng động từ nguyên mẫu." }
        ] },
      { id: "gs5-u18", title: "Means of transport", vi: "Phương tiện giao thông", icon: "🚕",
        words: [
          { en: "by bicycle", ipa: "/baɪ ˈbaɪsɪkl/", vi: "bằng xe đạp", pic: "🚲" },
          { en: "by bus", ipa: "/baɪ bʌs/", vi: "bằng xe buýt", pic: "🚌" },
          { en: "by taxi", ipa: "/baɪ ˈtæksi/", vi: "bằng taxi", pic: "🚕" },
          { en: "on foot", ipa: "/ɒn fʊt/", vi: "đi bộ", pic: "🚶" },
          { en: "Dragon Bridge", ipa: "/ˈdræɡən brɪdʒ/", vi: "Cầu Rồng", pic: "🐉" },
          { en: "Ha Noi Opera House", ipa: "/hɑː nɔɪ ˈɒprə haʊs/", vi: "Nhà hát Lớn Hà Nội", pic: "🎭" },
          { en: "Ho Chi Minh City Museum", ipa: "/həʊ tʃiː mɪn ˈsɪti mjuˈziːəm/", vi: "Bảo tàng TP. Hồ Chí Minh", pic: "🏛️" },
          { en: "Ngo Mon Square", ipa: "/ŋəʊ mɒn skweə/", vi: "Quảng trường Ngọ Môn", pic: "🏯" }
        ],
        sentences: [
          { en: "Where do you want to visit? – I want to visit Dragon Bridge.", vi: "Bạn muốn đi thăm nơi nào? – Mình muốn đi thăm Cầu Rồng." },
          { en: "How can I get to Ngo Mon Square? – You can get there by bus.", vi: "Mình đến Quảng trường Ngọ Môn bằng cách nào? – Bạn có thể đến đó bằng xe buýt." },
          { en: "Where does she want to visit? – She wants to visit Ha Noi Opera House.", vi: "Bạn ấy muốn đi thăm nơi nào? – Bạn ấy muốn thăm Nhà hát Lớn Hà Nội." }
        ],
        grammar: [
          { q: "Where ___ he want to visit?", options: ["do", "does", "is", "are"], answer: 1, explain: "'he' ngôi 3 số ít → does." },
          { q: "How can I get to the museum? – You can get there ___ taxi.", options: ["by", "on", "in", "with"], answer: 0, explain: "Phương tiện: by + phương tiện (by taxi, by bus)." },
          { q: "She goes to school ___ foot.", options: ["by", "on", "in", "at"], answer: 1, explain: "Đi bộ: on foot (không dùng 'by foot')." }
        ] },
      { id: "gs5-u19", title: "Places of interest", vi: "Những nơi thú vị", icon: "🗺️",
        words: [
          { en: "beautiful", ipa: "/ˈbjuːtɪfl/", vi: "đẹp", pic: "🌺" },
          { en: "exciting", ipa: "/ɪkˈsaɪtɪŋ/", vi: "thú vị, hào hứng", pic: "🎢" },
          { en: "fantastic", ipa: "/fænˈtæstɪk/", vi: "tuyệt vời", pic: "🤩" },
          { en: "peaceful", ipa: "/ˈpiːsfl/", vi: "yên bình", pic: "🕊️" },
          { en: "twenty-nine", ipa: "/ˈtwenti naɪn/", vi: "hai mươi chín (29)", pic: "29" },
          { en: "forty", ipa: "/ˈfɔːti/", vi: "bốn mươi (40)", pic: "40" },
          { en: "one hundred", ipa: "/wʌn ˈhʌndrəd/", vi: "một trăm (100)", pic: "100" },
          { en: "one hundred and twenty-nine", ipa: "/wʌn ˈhʌndrəd ənd ˈtwenti naɪn/", vi: "một trăm hai mươi chín (129)", pic: "129" }
        ],
        sentences: [
          { en: "What do you think of Ha Long Bay? – I think it's beautiful.", vi: "Bạn nghĩ gì về vịnh Hạ Long? – Mình nghĩ nó rất đẹp." },
          { en: "How far is it from your house to the museum? – It's about forty kilometres.", vi: "Từ nhà bạn đến bảo tàng bao xa? – Khoảng bốn mươi ki-lô-mét." },
          { en: "What does he think of the village? – He thinks it's peaceful.", vi: "Bạn ấy nghĩ gì về ngôi làng? – Bạn ấy nghĩ nó rất yên bình." }
        ],
        grammar: [
          { q: "What do you think ___ Hoi An?", options: ["of", "about of", "in", "at"], answer: 0, explain: "Hỏi ý kiến: What do you think of...?" },
          { q: "___ far is it from Ha Noi to Hai Phong?", options: ["What", "How", "Where", "Which"], answer: 1, explain: "Hỏi khoảng cách: How far is it from ... to ...?" },
          { q: "What does she think of the theme park? – She ___ it's exciting.", options: ["think", "thinks", "thinking", "thought"], answer: 1, explain: "Chủ ngữ 'she' → thinks." }
        ] },
      { id: "gs5-u20", title: "Our summer holiday", vi: "Kỳ nghỉ hè của chúng mình", icon: "🏝️",
        words: [
          { en: "Dam Sen Aquarium", ipa: "/dɑːm sen əˈkweəriəm/", vi: "Thuỷ cung Đầm Sen", pic: "🐠" },
          { en: "Huong River", ipa: "/hwɒŋ ˈrɪvə/", vi: "sông Hương", pic: "🛶" },
          { en: "Phong Nha Cave", ipa: "/fɒŋ njɑː keɪv/", vi: "động Phong Nha", pic: "🦇" },
          { en: "Phu Quoc Island", ipa: "/fuː kwɒk ˈaɪlənd/", vi: "đảo Phú Quốc", pic: "🏝️" },
          { en: "go camping", ipa: "/ɡəʊ ˈkæmpɪŋ/", vi: "đi cắm trại", pic: "⛺" },
          { en: "join a music club", ipa: "/dʒɔɪn ə ˈmjuːzɪk klʌb/", vi: "tham gia câu lạc bộ âm nhạc", pic: "🎵" },
          { en: "practise swimming", ipa: "/ˈpræktɪs ˈswɪmɪŋ/", vi: "tập bơi", pic: "🏊" },
          { en: "visit an eco-farm", ipa: "/ˈvɪzɪt ən ˈiːkəʊ fɑːm/", vi: "thăm trang trại sinh thái", pic: "🐄" }
        ],
        sentences: [
          { en: "Where are you going to go this summer? – I'm going to go to Phu Quoc Island.", vi: "Hè này bạn định đi đâu? – Mình định đi đảo Phú Quốc." },
          { en: "What are you going to do there? – I'm going to practise swimming.", vi: "Bạn định làm gì ở đó? – Mình định tập bơi." },
          { en: "Is he going to visit an eco-farm? – Yes, he is.", vi: "Bạn ấy có định thăm trang trại sinh thái không? – Có." }
        ],
        grammar: [
          { q: "Where ___ you going to go this summer?", options: ["are", "is", "do", "will"], answer: 0, explain: "Dự định: be going to + V; 'you' → are." },
          { q: "I'm going ___ join a music club.", options: ["to", "for", "at", "in"], answer: 0, explain: "Cấu trúc: be going to + động từ nguyên mẫu." },
          { q: "She ___ going to go camping.", options: ["am", "is", "are", "be"], answer: 1, explain: "'She' → is going to." }
        ] }
    ]
  },
  8: {
    name: "Lớp 8",
    book: "Tiếng Anh 8 – Global Success",
    desc: "12 Unit · từ vựng, mẫu câu và ngữ pháp THCS",
    icon: "🎓",
    units: [
      { id: "gs8-u01", title: "Leisure time", vi: "Thời gian rảnh rỗi", icon: "🎨",
        words: [
          { en: "origami", ipa: "/ˌɒrɪˈɡɑːmi/", vi: "nghệ thuật gấp giấy", pic: "🦢" },
          { en: "puzzle", ipa: "/ˈpʌzl/", vi: "trò chơi xếp hình", pic: "🧩" },
          { en: "detest", ipa: "/dɪˈtest/", vi: "ghét cay ghét đắng", pic: "😖" },
          { en: "adore", ipa: "/əˈdɔː/", vi: "rất thích, mê", pic: "😍" },
          { en: "knitting", ipa: "/ˈnɪtɪŋ/", vi: "đan len", pic: "🧶" },
          { en: "cycling", ipa: "/ˈsaɪklɪŋ/", vi: "đạp xe", pic: "🚴" },
          { en: "cooking", ipa: "/ˈkʊkɪŋ/", vi: "nấu ăn", pic: "🍳" },
          { en: "gardening", ipa: "/ˈɡɑːdnɪŋ/", vi: "làm vườn", pic: "🪴" }
        ],
        sentences: [
          { en: "What do you enjoy doing in your leisure time? – I adore doing origami.", vi: "Bạn thích làm gì lúc rảnh rỗi? – Mình rất mê gấp giấy origami." },
          { en: "Are you keen on cycling at weekends? – Yes, I love cycling with my friends.", vi: "Bạn có thích đạp xe vào cuối tuần không? – Có, mình thích đạp xe cùng bạn bè." },
          { en: "Does your sister like knitting? – No, she detests knitting, but she enjoys cooking.", vi: "Chị bạn có thích đan len không? – Không, chị ấy ghét đan len nhưng thích nấu ăn." }
        ],
        grammar: [
          { q: "My brother adores ___ puzzles in his free time.", options: ["doing", "do", "does", "did"], answer: 0, explain: "Sau 'adore' (rất thích) luôn dùng V-ing." },
          { q: "She is crazy ___ gardening on Sundays.", options: ["about", "in", "at", "for"], answer: 0, explain: "Cụm tính từ: be crazy about + V-ing / N (rất mê)." },
          { q: "I detest ___ up early in winter.", options: ["get", "getting", "got", "gets"], answer: 1, explain: "Sau 'detest' (ghét) chỉ dùng V-ing." },
          { q: "Would you like ___ cycling with us this afternoon?", options: ["go", "going", "to go", "went"], answer: 2, explain: "Cấu trúc lời mời: Would you like + to V." }
        ] },
      { id: "gs8-u02", title: "Life in the countryside", vi: "Cuộc sống ở nông thôn", icon: "🌾",
        words: [
          { en: "harvest", ipa: "/ˈhɑːvɪst/", vi: "vụ thu hoạch", pic: "🌾" },
          { en: "orchard", ipa: "/ˈɔːtʃəd/", vi: "vườn cây ăn quả", pic: "🍊" },
          { en: "buffalo", ipa: "/ˈbʌfələʊ/", vi: "con trâu", pic: "🐃" },
          { en: "cattle", ipa: "/ˈkætl/", vi: "gia súc", pic: "🐄" },
          { en: "poultry", ipa: "/ˈpəʊltri/", vi: "gia cầm", pic: "🐔" },
          { en: "peaceful", ipa: "/ˈpiːsfl/", vi: "yên bình", pic: "🏞️" },
          { en: "picturesque", ipa: "/ˌpɪktʃəˈresk/", vi: "đẹp như tranh", pic: "🖼️" },
          { en: "hospitable", ipa: "/hɒˈspɪtəbl/", vi: "hiếu khách", pic: "🤝" }
        ],
        sentences: [
          { en: "What is life in the countryside like? – It is peaceful and picturesque.", vi: "Cuộc sống ở nông thôn như thế nào? – Nó yên bình và đẹp như tranh." },
          { en: "What do the villagers do during the harvest? – They work harder and pick fruit in the orchard.", vi: "Dân làng làm gì vào vụ thu hoạch? – Họ làm việc chăm chỉ hơn và hái quả trong vườn." },
          { en: "What are the local people like? – They are very hospitable and friendly.", vi: "Người dân địa phương thế nào? – Họ rất hiếu khách và thân thiện." }
        ],
        grammar: [
          { q: "Farmers work ___ during the harvest time than usual.", options: ["harder", "more hard", "hardest", "hardly"], answer: 0, explain: "'hard' là trạng từ ngắn → so sánh hơn là 'harder'." },
          { q: "My uncle drives ___ than my father.", options: ["carefully", "more carefully", "most carefully", "carefuler"], answer: 1, explain: "'carefully' là trạng từ dài → so sánh hơn dùng 'more carefully'." },
          { q: "In the countryside, life moves ___ than in the city.", options: ["slowly", "more slowly", "slowlier", "slowest"], answer: 1, explain: "Trạng từ dài kết thúc bằng -ly → dùng 'more slowly'." },
          { q: "Nam runs ___ than anyone else in our village.", options: ["faster", "more fast", "fastly", "fastest"], answer: 0, explain: "'fast' là trạng từ ngắn → so sánh hơn là 'faster'." }
        ] },
      { id: "gs8-u03", title: "Teenagers", vi: "Thanh thiếu niên", icon: "🎧",
        words: [
          { en: "pressure", ipa: "/ˈpreʃə/", vi: "áp lực", pic: "😰" },
          { en: "forum", ipa: "/ˈfɔːrəm/", vi: "diễn đàn", pic: "💬" },
          { en: "notification", ipa: "/ˌnəʊtɪfɪˈkeɪʃn/", vi: "thông báo", pic: "🔔" },
          { en: "club", ipa: "/klʌb/", vi: "câu lạc bộ", pic: "🎭" },
          { en: "coach", ipa: "/kəʊtʃ/", vi: "huấn luyện viên", pic: "🏃" },
          { en: "stressful", ipa: "/ˈstresfl/", vi: "căng thẳng", pic: "😫" },
          { en: "mature", ipa: "/məˈtʃʊə/", vi: "trưởng thành", pic: "🧑" },
          { en: "bully", ipa: "/ˈbʊli/", vi: "kẻ bắt nạt", pic: "🚫" }
        ],
        sentences: [
          { en: "Why do many teenagers feel stressful? – They have a lot of pressure from exams.", vi: "Tại sao nhiều bạn tuổi teen thấy căng thẳng? – Các bạn ấy có nhiều áp lực thi cử." },
          { en: "Which school club did you join? – I joined the sports club, and our coach is very kind.", vi: "Bạn tham gia câu lạc bộ nào ở trường? – Mình vào CLB thể thao, và huấn luyện viên rất tốt bụng." },
          { en: "Do you check your phone notification during class? – No, I turn it off so I can focus.", vi: "Bạn có xem thông báo điện thoại trong giờ học không? – Không, mình tắt đi để tập trung." }
        ],
        grammar: [
          { q: "She studied hard for the exam, ___ she passed with high marks.", options: ["so", "but", "or", "for"], answer: 0, explain: "Câu ghép chỉ kết quả: dùng liên từ 'so' (vì vậy)." },
          { q: "He wanted to join the music club; ___, he was too busy.", options: ["therefore", "however", "otherwise", "moreover"], answer: 1, explain: "Hai vế tương phản sau dấu chấm phẩy → dùng 'however' (tuy nhiên)." },
          { q: "Turn off the notifications, ___ you will get distracted.", options: ["and", "so", "or", "but"], answer: 2, explain: "'or' (nếu không thì) diễn tả hậu quả nếu không làm vế trước." },
          { q: "Lan loves the arts club, ___ her brother prefers the chess club.", options: ["but", "so", "for", "therefore"], answer: 0, explain: "Diễn tả sự đối lập giữa hai sở thích → dùng 'but'." }
        ] },
      { id: "gs8-u04", title: "Ethnic groups of Viet Nam", vi: "Các dân tộc Việt Nam", icon: "🏔️",
        words: [
          { en: "stilt house", ipa: "/stɪlt haʊs/", vi: "nhà sàn", pic: "🛖" },
          { en: "terraced field", ipa: "/ˈterəst fiːld/", vi: "ruộng bậc thang", pic: "⛰️" },
          { en: "costume", ipa: "/ˈkɒstjuːm/", vi: "trang phục truyền thống", pic: "👘" },
          { en: "gong", ipa: "/ɡɒŋ/", vi: "cồng chiêng", pic: "🥁" },
          { en: "bamboo", ipa: "/ˌbæmˈbuː/", vi: "cây tre", pic: "🎋" },
          { en: "highland", ipa: "/ˈhaɪlənd/", vi: "vùng cao nguyên", pic: "🏔️" },
          { en: "minority", ipa: "/maɪˈnɒrəti/", vi: "dân tộc thiểu số", pic: "👥" },
          { en: "weave", ipa: "/wiːv/", vi: "dệt vải", pic: "🧵" }
        ],
        sentences: [
          { en: "Where do many ethnic minority people live? – They live in a stilt house in the highland.", vi: "Nhiều người dân tộc thiểu số sống ở đâu? – Họ sống trong nhà sàn ở vùng cao." },
          { en: "What is the gong used for? – People play the gong at traditional festivals.", vi: "Cồng chiêng được dùng để làm gì? – Mọi người đánh cồng chiêng vào các lễ hội truyền thống." },
          { en: "How many ethnic groups are there in Viet Nam? – There are 54 ethnic groups.", vi: "Việt Nam có bao nhiêu dân tộc? – Có 54 dân tộc." }
        ],
        grammar: [
          { q: "___ ethnic groups are there in Viet Nam? – There are 54.", options: ["How much", "How many", "How long", "How often"], answer: 1, explain: "'ethnic groups' là danh từ đếm được số nhiều → dùng 'How many'." },
          { q: "How ___ water do farmers need for the terraced fields?", options: ["many", "much", "few", "a few"], answer: 1, explain: "'water' là danh từ không đếm được → dùng 'How much'." },
          { q: "There are only ___ stilt houses left in this town.", options: ["a little", "much", "a few", "any"], answer: 2, explain: "'stilt houses' đếm được số nhiều → dùng 'a few' (một vài)." },
          { q: "___ do the Tay people celebrate their festival? – In spring.", options: ["Where", "Who", "When", "Why"], answer: 2, explain: "Câu trả lời chỉ thời gian ('In spring') → dùng 'When'." }
        ] },
      { id: "gs8-u05", title: "Our customs and traditions", vi: "Phong tục và truyền thống của chúng ta", icon: "🏮",
        words: [
          { en: "lantern", ipa: "/ˈlæntən/", vi: "đèn lồng", pic: "🏮" },
          { en: "worship", ipa: "/ˈwɜːʃɪp/", vi: "thờ cúng", pic: "🕯️" },
          { en: "offering", ipa: "/ˈɒfərɪŋ/", vi: "lễ vật", pic: "🍊" },
          { en: "ancestor", ipa: "/ˈænsestə/", vi: "tổ tiên", pic: "📜" },
          { en: "reunion", ipa: "/ˌriːˈjuːniən/", vi: "sum họp", pic: "👨‍👩‍👧‍👦" },
          { en: "ceremony", ipa: "/ˈserəməni/", vi: "nghi lễ", pic: "🎎" },
          { en: "acrobatics", ipa: "/ˌækrəˈbætɪks/", vi: "nhào lộn", pic: "🤸" },
          { en: "contestant", ipa: "/kənˈtestənt/", vi: "thí sinh", pic: "🏅" }
        ],
        sentences: [
          { en: "What do Vietnamese families do at Tet? – We have a family reunion and worship our ancestors.", vi: "Các gia đình Việt làm gì vào dịp Tết? – Chúng mình sum họp gia đình và thờ cúng tổ tiên." },
          { en: "Why do people hang a red lantern? – It brings good luck during the ceremony.", vi: "Tại sao mọi người treo đèn lồng đỏ? – Nó mang lại may mắn trong buổi lễ." },
          { en: "Who won the cooking contest? – The youngest contestant won first prize.", vi: "Ai thắng cuộc thi nấu ăn? – Thí sinh nhỏ tuổi nhất giành giải nhất." }
        ],
        grammar: [
          { q: "Vietnamese people prepare offerings to worship ___ ancestors.", options: ["a", "an", "the", "Ø (không mạo từ)"], answer: 3, explain: "Danh từ số nhiều nói chung không dùng mạo từ (zero article)." },
          { q: "We always have ___ big family reunion at Tet.", options: ["a", "an", "the", "Ø"], answer: 0, explain: "Danh từ đếm được số ít nhắc lần đầu, bắt đầu bằng phụ âm 'b' → dùng 'a'." },
          { q: "People go to ___ pagoda on the first day of the lunar year.", options: ["a", "an", "the", "Ø"], answer: 2, explain: "Chỉ địa điểm quen thuộc trong văn hoá/ngữ cảnh → 'the pagoda'." },
          { q: "They travel to their hometown by ___ train.", options: ["a", "an", "the", "Ø"], answer: 3, explain: "Sau giới từ 'by' chỉ phương tiện giao thông không dùng mạo từ: by train." }
        ] },
      { id: "gs8-u06", title: "Lifestyles", vi: "Lối sống", icon: "🌍",
        words: [
          { en: "lifestyle", ipa: "/ˈlaɪfstaɪl/", vi: "lối sống", pic: "🌿" },
          { en: "igloo", ipa: "/ˈɪɡluː/", vi: "lều tuyết", pic: "🧊" },
          { en: "dogsled", ipa: "/ˈdɒɡsled/", vi: "xe trượt tuyết chó kéo", pic: "🛷" },
          { en: "online", ipa: "/ˌɒnˈlaɪn/", vi: "trực tuyến", pic: "💻" },
          { en: "habit", ipa: "/ˈhæbɪt/", vi: "thói quen", pic: "⏰" },
          { en: "greeting", ipa: "/ˈɡriːtɪŋ/", vi: "lời chào", pic: "👋" },
          { en: "cuisine", ipa: "/kwɪˈziːn/", vi: "ẩm thực", pic: "🍜" },
          { en: "nomadic", ipa: "/nəʊˈmædɪk/", vi: "du mục", pic: "⛺" }
        ],
        sentences: [
          { en: "How do people travel in snowy Alaska? – They often use a dogsled.", vi: "Người dân đi lại thế nào ở vùng tuyết Alaska? – Họ thường dùng xe trượt tuyết chó kéo." },
          { en: "What do you think of Japanese cuisine? – It is healthy and very delicious.", vi: "Bạn nghĩ sao về ẩm thực Nhật Bản? – Nó lành mạnh và rất ngon." },
          { en: "What will you do if it rains tomorrow? – I will study online at home.", vi: "Bạn sẽ làm gì nếu ngày mai trời mưa? – Mình sẽ học trực tuyến ở nhà." }
        ],
        grammar: [
          { q: "If you eat too much fast food, you ___ gain weight.", options: ["will", "would", "did", "are"], answer: 0, explain: "Câu điều kiện loại 1: If + hiện tại đơn, S + will + V." },
          { q: "Unless it ___ tomorrow, we will go on a picnic.", options: ["rain", "rains", "will rain", "rained"], answer: 1, explain: "'Unless' = 'If ... not', mệnh đề điều kiện chia hiện tại đơn ('it' → rains)." },
          { q: "I think online learning ___ become more popular in the future.", options: ["is", "was", "will", "did"], answer: 2, explain: "Dự đoán tương lai với 'I think' → dùng thì tương lai đơn 'will'." },
          { q: "If she ___ hard, she will win the scholarship.", options: ["study", "studies", "studied", "will study"], answer: 1, explain: "Mệnh đề 'If' của điều kiện loại 1 dùng hiện tại đơn ('she' → studies)." }
        ] },
      { id: "gs8-u07", title: "Environmental protection", vi: "Bảo vệ môi trường", icon: "🌱",
        words: [
          { en: "habitat", ipa: "/ˈhæbɪtæt/", vi: "môi trường sống", pic: "🌳" },
          { en: "ecosystem", ipa: "/ˈiːkəʊsɪstəm/", vi: "hệ sinh thái", pic: "🌎" },
          { en: "pollution", ipa: "/pəˈluːʃn/", vi: "sự ô nhiễm", pic: "🏭" },
          { en: "recycle", ipa: "/ˌriːˈsaɪkl/", vi: "tái chế", pic: "♻️" },
          { en: "endangered", ipa: "/ɪnˈdeɪndʒəd/", vi: "có nguy cơ tuyệt chủng", pic: "🐼" },
          { en: "plastic", ipa: "/ˈplæstɪk/", vi: "nhựa", pic: "🧴" },
          { en: "coral", ipa: "/ˈkɒrəl/", vi: "san hô", pic: "🪸" },
          { en: "footprint", ipa: "/ˈfʊtprɪnt/", vi: "dấu chân (các-bon)", pic: "👣" }
        ],
        sentences: [
          { en: "How can we reduce plastic pollution? – We should recycle bottles and use cloth bags.", vi: "Làm thế nào để giảm ô nhiễm nhựa? – Chúng ta nên tái chế chai lọ và dùng túi vải." },
          { en: "Why must we protect the ocean ecosystem? – Because coral reefs are the habitat of many sea animals.", vi: "Tại sao phải bảo vệ hệ sinh thái đại dương? – Vì rạn san hô là môi trường sống của nhiều loài biển." },
          { en: "What should we do before we leave the room? – We should turn off the lights to lower our carbon footprint.", vi: "Chúng ta nên làm gì trước khi rời phòng? – Nên tắt đèn để giảm lượng khí thải các-bon." }
        ],
        grammar: [
          { q: "Turn off all the lights ___ you leave the classroom.", options: ["before", "until", "while", "since"], answer: 0, explain: "Mệnh đề trạng ngữ chỉ thời gian: tắt đèn trước khi rời lớp → 'before'." },
          { q: "We will wait here ___ the rain stops.", options: ["while", "until", "before", "when"], answer: 1, explain: "'until' (cho đến khi) chỉ mốc kết thúc hành động chờ." },
          { q: "___ we arrived at the beach, volunteers were picking up plastic.", options: ["Until", "When", "After", "Before"], answer: 1, explain: "Một hành động xen vào hành động đang diễn ra → dùng 'When'." },
          { q: "___ she finishes sorting the rubbish, she puts it in the recycling bin.", options: ["After", "Until", "While", "During"], answer: 0, explain: "'After' (sau khi) nối hành động xảy ra trước rồi đến hành động sau." }
        ] },
      { id: "gs8-u08", title: "Shopping", vi: "Mua sắm", icon: "🛍️",
        words: [
          { en: "bargain", ipa: "/ˈbɑːɡən/", vi: "mặc cả / món hời", pic: "🏷️" },
          { en: "discount", ipa: "/ˈdɪskaʊnt/", vi: "giảm giá", pic: "💸" },
          { en: "customer", ipa: "/ˈkʌstəmə/", vi: "khách hàng", pic: "🧑‍💼" },
          { en: "receipt", ipa: "/rɪˈsiːt/", vi: "hoá đơn", pic: "🧾" },
          { en: "complaint", ipa: "/kəmˈpleɪnt/", vi: "lời phàn nàn", pic: "📢" },
          { en: "browse", ipa: "/braʊz/", vi: "xem qua hàng hoá", pic: "👀" },
          { en: "convenience", ipa: "/kənˈviːniəns/", vi: "sự tiện lợi", pic: "🏪" },
          { en: "schedule", ipa: "/ˈʃedjuːl/", vi: "lịch trình", pic: "📅" }
        ],
        sentences: [
          { en: "Why do you like shopping at the open-air market? – Because I can bargain for a good discount.", vi: "Tại sao bạn thích đi chợ ngoài trời? – Vì mình có thể mặc cả để được giảm giá tốt." },
          { en: "When does the shopping centre open tomorrow? – According to the schedule, it opens at 9 a.m.", vi: "Ngày mai trung tâm thương mại mở cửa lúc mấy giờ? – Theo lịch thì mở lúc 9 giờ sáng." },
          { en: "Why should a customer keep the receipt? – You need the receipt if you make a complaint.", vi: "Tại sao khách hàng nên giữ hoá đơn? – Bạn cần hoá đơn nếu muốn khiếu nại." }
        ],
        grammar: [
          { q: "The new shopping mall ___ at 8:30 a.m. tomorrow.", options: ["opens", "open", "opened", "is opening"], answer: 0, explain: "Lịch trình cố định trong tương lai dùng thì hiện tại đơn ('mall' → opens)." },
          { q: "My mum ___ bargains at the supermarket because prices are fixed.", options: ["always", "usually", "never", "often"], answer: 2, explain: "Siêu thị bán đúng giá niêm yết → không bao giờ mặc cả ('never')." },
          { q: "The bus to the market ___ at 7 o'clock every morning.", options: ["leave", "leaves", "leaving", "left"], answer: 1, explain: "Lịch trình xe chạy cố định dùng hiện tại đơn ('the bus' → leaves)." },
          { q: "She is ___ late for the weekend sale.", options: ["rarely", "rare", "more rare", "rarest"], answer: 0, explain: "Trạng từ tần suất 'rarely' đứng sau động từ 'to be'." }
        ] },
      { id: "gs8-u09", title: "Natural disasters", vi: "Thiên tai", icon: "🌪️",
        words: [
          { en: "earthquake", ipa: "/ˈɜːθkweɪk/", vi: "động đất", pic: "🏚️" },
          { en: "volcano", ipa: "/vɒlˈkeɪnəʊ/", vi: "núi lửa", pic: "🌋" },
          { en: "tornado", ipa: "/tɔːˈneɪdəʊ/", vi: "lốc xoáy", pic: "🌪️" },
          { en: "landslide", ipa: "/ˈlændslaɪd/", vi: "sạt lở đất", pic: "🪨" },
          { en: "tsunami", ipa: "/tsuːˈnɑːmi/", vi: "sóng thần", pic: "🌊" },
          { en: "victim", ipa: "/ˈvɪktɪm/", vi: "nạn nhân", pic: "🩹" },
          { en: "rescue", ipa: "/ˈreskjuː/", vi: "cứu hộ", pic: "🚑" },
          { en: "emergency", ipa: "/ɪˈmɜːdʒənsi/", vi: "tình huống khẩn cấp", pic: "🚨" }
        ],
        sentences: [
          { en: "What were you doing when the earthquake happened? – I was reading a book in my room.", vi: "Bạn đang làm gì khi trận động đất xảy ra? – Mình đang đọc sách trong phòng." },
          { en: "How did the rescue workers help the victims? – They brought food and an emergency kit.", vi: "Đội cứu hộ đã giúp các nạn nhân thế nào? – Họ mang đồ ăn và bộ dụng cụ khẩn cấp." },
          { en: "What caused the landslide in the mountains? – Heavy rain caused the landslide last night.", vi: "Điều gì gây ra vụ sạt lở ở vùng núi? – Mưa lớn đã gây ra sạt lở tối qua." }
        ],
        grammar: [
          { q: "At 8 p.m. yesterday, we ___ the news about the tornado.", options: ["watched", "were watching", "are watching", "watch"], answer: 1, explain: "Hành động đang diễn ra tại thời điểm xác định trong quá khứ → quá khứ tiếp diễn." },
          { q: "While they ___ dinner, the earthquake suddenly struck.", options: ["had", "have", "were having", "are having"], answer: 2, explain: "Sau 'While' diễn tả hành động đang diễn ra trong quá khứ → 'were having'." },
          { q: "The rescue team ___ when the storm got stronger.", options: ["was working", "worked", "works", "is working"], answer: 0, explain: "'The rescue team' (số ít) đang làm việc khi bão mạnh lên → 'was working'." },
          { q: "What ___ you doing when the volcano erupted?", options: ["was", "were", "did", "are"], answer: 1, explain: "Câu hỏi quá khứ tiếp diễn với chủ ngữ 'you' → 'were'." }
        ] },
      { id: "gs8-u10", title: "Communication in the future", vi: "Giao tiếp trong tương lai", icon: "📡",
        words: [
          { en: "holography", ipa: "/həˈlɒɡrəfi/", vi: "công nghệ ảnh nổi 3D", pic: "📽️" },
          { en: "telepathy", ipa: "/təˈlepəθi/", vi: "thần giao cách cảm", pic: "🧠" },
          { en: "tablet", ipa: "/ˈtæblət/", vi: "máy tính bảng", pic: "📱" },
          { en: "webcam", ipa: "/ˈwebkæm/", vi: "camera trực tuyến", pic: "📷" },
          { en: "emoji", ipa: "/ɪˈməʊdʒi/", vi: "biểu tượng cảm xúc", pic: "😊" },
          { en: "translator", ipa: "/trænsˈleɪtə/", vi: "máy dịch / phiên dịch", pic: "🌐" },
          { en: "network", ipa: "/ˈnetwɜːk/", vi: "mạng lưới", pic: "📶" },
          { en: "instant", ipa: "/ˈɪnstənt/", vi: "tức thì", pic: "⚡" }
        ],
        sentences: [
          { en: "How will people communicate in 2050? – We might use holography or telepathy.", vi: "Mọi người sẽ giao tiếp thế nào vào năm 2050? – Chúng ta có thể dùng ảnh nổi 3D hoặc thần giao cách cảm." },
          { en: "Is this tablet yours? – No, mine is on the desk next to the webcam.", vi: "Chiếc máy tính bảng này có phải của bạn không? – Không, cái của mình ở trên bàn cạnh webcam." },
          { en: "When will the online meeting start? – It will start in ten minutes.", vi: "Khi nào cuộc họp trực tuyến bắt đầu? – Nó sẽ bắt đầu trong mười phút nữa." }
        ],
        grammar: [
          { q: "The video call will begin ___ 10 minutes.", options: ["in", "on", "at", "by"], answer: 0, explain: "'in + khoảng thời gian' = trong ... nữa (ở tương lai)." },
          { q: "This webcam is not my sister's; ___ is black.", options: ["her", "hers", "she", "herself"], answer: 1, explain: "Đại từ sở hữu thay cho 'her webcam' → 'hers'." },
          { q: "Please put the tablet ___ the table, not on the floor.", options: ["in", "at", "on", "between"], answer: 2, explain: "Chỉ vị trí trên bề mặt → giới từ 'on'." },
          { q: "We should finish the project ___ Friday afternoon.", options: ["by", "in", "at", "for"], answer: 0, explain: "'by + mốc thời gian' = trước/chậm nhất là mốc đó." }
        ] },
      { id: "gs8-u11", title: "Science and technology", vi: "Khoa học và công nghệ", icon: "🤖",
        words: [
          { en: "robot", ipa: "/ˈrəʊbɒt/", vi: "người máy", pic: "🤖" },
          { en: "experiment", ipa: "/ɪkˈsperɪmənt/", vi: "thí nghiệm", pic: "🧪" },
          { en: "invention", ipa: "/ɪnˈvenʃn/", vi: "phát minh", pic: "💡" },
          { en: "scanner", ipa: "/ˈskænə/", vi: "máy quét", pic: "🔎" },
          { en: "application", ipa: "/ˌæplɪˈkeɪʃn/", vi: "ứng dụng", pic: "📲" },
          { en: "biometric", ipa: "/ˌbaɪəʊˈmetrɪk/", vi: "sinh trắc học", pic: "🧬" },
          { en: "attendance", ipa: "/əˈtendəns/", vi: "sự điểm danh", pic: "📋" },
          { en: "platform", ipa: "/ˈplætfɔːm/", vi: "nền tảng", pic: "🖥️" }
        ],
        sentences: [
          { en: "What did the teacher say about the robot? – She said that the robot could help with experiments.", vi: "Cô giáo nói gì về người máy? – Cô nói rằng người máy có thể giúp làm thí nghiệm." },
          { en: "How does the school check attendance now? – It uses a biometric scanner at the gate.", vi: "Trường điểm danh bằng cách nào hiện nay? – Trường dùng máy quét sinh trắc học ở cổng." },
          { en: "Which invention changed learning the most? – Online learning platforms and mobile applications.", vi: "Phát minh nào thay đổi việc học nhiều nhất? – Các nền tảng học trực tuyến và ứng dụng di động." }
        ],
        grammar: [
          { q: "Mai said that she ___ a new science application.", options: ["uses", "used", "using", "use"], answer: 1, explain: "Câu tường thuật (reported speech) lùi thì: hiện tại đơn → quá khứ đơn ('used')." },
          { q: "The scientist told us that robots ___ do housework better.", options: ["will", "can", "would", "may"], answer: 2, explain: "Trong câu tường thuật, 'will' lùi thành 'would'." },
          { q: "He said he was doing an experiment ___.", options: ["now", "then", "tomorrow", "today"], answer: 1, explain: "Trong câu tường thuật, 'now' đổi thành 'then'." },
          { q: "Nam ___ me that he loved the new invention.", options: ["said", "told", "spoke", "talked"], answer: 1, explain: "Có tân ngữ trực tiếp 'me' đứng ngay sau → dùng 'told' (tell someone that...)." }
        ] },
      { id: "gs8-u12", title: "Life on other planets", vi: "Sự sống trên các hành tinh khác", icon: "🪐",
        words: [
          { en: "planet", ipa: "/ˈplænɪt/", vi: "hành tinh", pic: "🪐" },
          { en: "galaxy", ipa: "/ˈɡæləksi/", vi: "thiên hà", pic: "🌌" },
          { en: "spaceship", ipa: "/ˈspeɪsʃɪp/", vi: "tàu vũ trụ", pic: "🚀" },
          { en: "astronaut", ipa: "/ˈæstrənɔːt/", vi: "phi hành gia", pic: "👩‍🚀" },
          { en: "gravity", ipa: "/ˈɡrævəti/", vi: "trọng lực", pic: "🍎" },
          { en: "telescope", ipa: "/ˈtelɪskəʊp/", vi: "kính thiên văn", pic: "🔭" },
          { en: "creature", ipa: "/ˈkriːtʃə/", vi: "sinh vật", pic: "👽" },
          { en: "crater", ipa: "/ˈkreɪtə/", vi: "miệng hố thiên thạch", pic: "🌑" }
        ],
        sentences: [
          { en: "What did the astronaut see through the telescope? – He saw a huge crater on the planet.", vi: "Phi hành gia đã thấy gì qua kính thiên văn? – Ông ấy thấy một hố thiên thạch khổng lồ trên hành tinh." },
          { en: "Why do astronauts float inside a spaceship? – Because there is very little gravity in space.", vi: "Tại sao phi hành gia lơ lửng trong tàu vũ trụ? – Vì ngoài không gian có rất ít trọng lực." },
          { en: "She asked me if there were creatures in another galaxy. – I told her nobody knew for sure.", vi: "Cô ấy hỏi mình liệu có sinh vật ở thiên hà khác không. – Mình bảo chưa ai biết chắc." }
        ],
        grammar: [
          { q: "He asked me ___ I wanted to be an astronaut.", options: ["if", "what", "that", "do"], answer: 0, explain: "Tường thuật câu hỏi Yes/No dùng 'if' hoặc 'whether'." },
          { q: "She asked him where he ___ the telescope.", options: ["buys", "bought", "buying", "buy"], answer: 1, explain: "Tường thuật câu hỏi Wh-: lùi thì (bought) và giữ trật tự S + V." },
          { q: "The student asked the teacher how many planets ___ in the solar system.", options: ["were there", "there were", "are there", "there are"], answer: 1, explain: "Câu hỏi tường thuật không đảo ngữ → 'there were'." },
          { q: "Tom asked me what I ___ do if I saw a spaceship.", options: ["will", "would", "can", "am"], answer: 1, explain: "Trong câu tường thuật, 'will' lùi thành 'would'." }
        ] }
    ]
  }
};

// Video YouTube giọng bản xứ cho từng Unit: [videoId, kênh]. Đã kiểm tra cho phép nhúng (oEmbed) và chấm độ khớp từ vựng/độ dài ngày 2026-12-10.
// Chọn theo từ vựng của sách; Unit không có video khớp thì không có dòng ở đây (ẩn khung video).
// Video bị gỡ hoặc tắt nhúng thì chỉ cần thay id ở đây.
window.UNIT_VIDEOS = {
  "gs1-u01": ["f1bcER1Zzak", "Jack Hartmann"],
  "gs1-u02": ["SNgUoinyQUU", "Jack Hartmann"],
  "gs1-u03": ["KGZFmW3uPJE", "Jack Hartmann"],
  "gs1-u04": ["SizYpeJL_UE", "Jack Hartmann"],
  "gs1-u05": ["b_gJVJvOA3Q", "Jack Hartmann"],
  "gs1-u06": ["BMLtpWCdBeY", "Jack Hartmann"],
  "gs1-u07": ["39prtfpkRkU", "Jack Hartmann"],
  "gs1-u08": ["PUI5-AphjMg", "Jack Hartmann"],
  "gs1-u09": ["RWbvHZBmrqk", "Jack Hartmann"],
  "gs1-u10": ["WFMI-cV9sq8", "Jack Hartmann"],
  "gs1-u11": ["IF59Xs60uRM", "Jack Hartmann"],
  "gs1-u12": ["F4BgJ_SAgZ8", "Jack Hartmann"],
  "gs1-u13": ["xZx53RedAZ0", "Jack Hartmann"],
  "gs1-u14": ["1yl9p--gElU", "Jack Hartmann"],
  "gs1-u15": ["LWMED_3Nvig", "Jack Hartmann"],
  "gs1-u16": ["mQZ-c3_EDj4", "Jack Hartmann"],
  "gs5-u01": ["I_tRSrPru94", "BBC Learning English"],
  "gs5-u02": ["PcM8a24R7ns", "Planet Pop"],
  "gs5-u03": ["l6A2EFkjXq4", "Maple Leaf Learning"],
  "gs5-u04": ["WPTu1j6-B30", "BIGBOX"],
  "gs5-u05": ["2nesqKP9-5c", "Dream English Kids"],
  "gs5-u06": ["sCoB6Fy185M", "Espresso English"],
  "gs5-u08": ["dbklZrO5H78", "Super Simple Songs"],
  "gs5-u09": ["45VmrbWcTtw", "English Singsing"],
  "gs5-u10": ["FnxIZ3RxG7o", "BBC Learning English"],
  "gs5-u11": ["sK8T8gbYIfA", "Super Simple Songs"],
  "gs5-u12": ["8j-vnCCrhBM", "Twinkl"],
  "gs5-u13": ["8lL3xgRfqHU", "South China Morning Post"],
  "gs5-u14": ["qJXBlzzXqnw", "SiSi Kids TV"],
  "gs5-u15": ["5xZYFPJ0fps", "English Singsing"],
  "gs5-u16": ["owppK-GHPTU", "English Singsing"],
  "gs5-u17": ["QzoQcIYhnqo", "Pinkfong"],
  "gs5-u18": ["Ut-HbauKzDw", "The Singing Walrus"],
  "gs5-u19": ["Qfl9m0sff-4", "Fun Kids English"],
  "gs5-u20": ["9PAQzsYmCKU", "Super Simple Songs"],
  "gs8-u01": ["rCh9MQibJ3c", "BBC Learning English"],
  "gs8-u02": ["Z6pHAPhiQqM", "BBC Learning English"],
  "gs8-u03": ["g8q-Nq-ajx8", "BBC Learning English"],
  "gs8-u04": ["u_F28_CJaU8", "CNA"],
  "gs8-u05": ["cg4uICm80dk", "Asia Pioneer Travel"],
  "gs8-u06": ["Jp4m3kbE1gA", "TED-Ed"],
  "gs8-u07": ["iOao1dfGP2s", "BBC Learning English"],
  "gs8-u08": ["fUGRyWAyAPA", "BBC Learning English"],
  "gs8-u09": ["UEH3oRSgVXQ", "BBC Learning English"],
  "gs8-u10": ["jdu6GCU42zU", "BBC Learning English"],
  "gs8-u11": ["MXCrPmVuXjs", "BBC Learning English"],
  "gs8-u12": ["hhmNNs47PMo", "BBC Learning English"]
};
