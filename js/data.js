// =====================================================================
// DỮ LIỆU BÀI HỌC — theo bộ sách Tiếng Anh Global Success (Kết nối tri thức)
//   Lớp 1: 16 Unit, mỗi Unit một chữ cái / âm.  Lớp 4, Lớp 5: 20 Unit.  Lớp 6, 8, 9: 12 Unit.  Lớp 8, 9: 12 Unit.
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

  4: {
    name: "Lớp 4",
    book: "Tiếng Anh 4 – Global Success",
    desc: "20 Unit · từ vựng, mẫu câu và ngữ pháp",
    icon: "🎒",
    units: [
      { id: "gs4-u01", title: "My friends", vi: "Bạn bè của em", icon: "👫",
        words: [
          { en: "America", ipa: "/əˈmerɪkə/", vi: "nước Mỹ", pic: "🇺🇸" },
          { en: "Australia", ipa: "/ɒˈstreɪliə/", vi: "nước Úc", pic: "🇦🇺" },
          { en: "Britain", ipa: "/ˈbrɪtn/", vi: "nước Anh", pic: "🇬🇧" },
          { en: "Japan", ipa: "/dʒəˈpæn/", vi: "nước Nhật", pic: "🇯🇵" },
          { en: "Malaysia", ipa: "/məˈleɪziə/", vi: "nước Ma-lai-xi-a", pic: "🇲🇾" },
          { en: "Singapore", ipa: "/ˌsɪŋəˈpɔː/", vi: "nước Xin-ga-po", pic: "🇸🇬" },
          { en: "Thailand", ipa: "/ˈtaɪlænd/", vi: "nước Thái Lan", pic: "🇹🇭" },
          { en: "Viet Nam", ipa: "/ˌviːetˈnɑːm/", vi: "nước Việt Nam", pic: "🇻🇳" },
          { en: "morning", ipa: "/ˈmɔːnɪŋ/", vi: "buổi sáng", pic: "🌅" },
          { en: "night", ipa: "/naɪt/", vi: "ban đêm", pic: "🌙" }
        ],
        sentences: [
          { en: "Good morning, Mr Long. – Good morning, class.", vi: "Chào buổi sáng thầy Long. – Chào buổi sáng cả lớp." },
          { en: "Where are you from? – I'm from Australia.", vi: "Bạn đến từ đâu? – Mình đến từ nước Úc." },
          { en: "Goodbye, Mary. See you tomorrow. – Goodbye, Nam.", vi: "Tạm biệt Mary. Hẹn gặp lại ngày mai. – Tạm biệt Nam." }
        ],
        grammar: [
          { q: "Where ___ you from? – I'm from Japan.", options: ["are", "is", "am", "do"], answer: 0, explain: "Chủ ngữ 'you' đi với 'are': Where are you from?" },
          { q: "I'm ___ Malaysia.", options: ["from", "in", "at", "on"], answer: 0, explain: "Nói mình đến từ đâu: I'm from + tên nước." },
          { q: "It's 9 p.m. I go to bed. Good ___, Mum.", options: ["night", "morning", "afternoon", "evening"], answer: 0, explain: "Chào trước khi đi ngủ: Good night." }
        ] },
      { id: "gs4-u02", title: "Time and daily routines", vi: "Thời gian và thói quen hằng ngày", icon: "⏰",
        words: [
          { en: "o'clock", ipa: "/əˈklɒk/", vi: "giờ (giờ chẵn)", pic: "🕗" },
          { en: "fifteen", ipa: "/ˌfɪfˈtiːn/", vi: "số 15", pic: "15" },
          { en: "thirty", ipa: "/ˈθɜːti/", vi: "số 30", pic: "30" },
          { en: "forty-five", ipa: "/ˌfɔːti ˈfaɪv/", vi: "số 45", pic: "45" },
          { en: "get up", ipa: "/ɡet ˈʌp/", vi: "thức dậy", pic: "⏰" },
          { en: "go to bed", ipa: "/ɡəʊ tə ˈbed/", vi: "đi ngủ", pic: "🛌" },
          { en: "go to school", ipa: "/ɡəʊ tə ˈskuːl/", vi: "đi học", pic: "🏫" },
          { en: "have breakfast", ipa: "/hæv ˈbrekfəst/", vi: "ăn sáng", pic: "🍳" }
        ],
        sentences: [
          { en: "What time is it? – It's seven fifteen.", vi: "Mấy giờ rồi? – Bảy giờ mười lăm." },
          { en: "What time do you get up? – I get up at six o'clock.", vi: "Bạn thức dậy lúc mấy giờ? – Mình thức dậy lúc sáu giờ." },
          { en: "What time do you go to school? – I go to school at six forty-five.", vi: "Bạn đi học lúc mấy giờ? – Mình đi học lúc sáu giờ bốn mươi lăm." }
        ],
        grammar: [
          { q: "What time ___ it? – It's eight o'clock.", options: ["is", "are", "do", "does"], answer: 0, explain: "Hỏi giờ: What time is it?" },
          { q: "I have breakfast ___ six thirty.", options: ["at", "in", "on", "from"], answer: 0, explain: "Trước giờ cụ thể dùng 'at': at six thirty." },
          { q: "What time do you ___ to bed? – At nine o'clock.", options: ["go", "goes", "going", "get"], answer: 0, explain: "Sau 'do you' dùng động từ nguyên thể: go to bed." }
        ] },
      { id: "gs4-u03", title: "My week", vi: "Tuần của em", icon: "📅",
        words: [
          { en: "Monday", ipa: "/ˈmʌndeɪ/", vi: "thứ Hai", pic: "Mon" },
          { en: "Tuesday", ipa: "/ˈtjuːzdeɪ/", vi: "thứ Ba", pic: "Tue" },
          { en: "Wednesday", ipa: "/ˈwenzdeɪ/", vi: "thứ Tư", pic: "Wed" },
          { en: "Thursday", ipa: "/ˈθɜːzdeɪ/", vi: "thứ Năm", pic: "Thu" },
          { en: "Friday", ipa: "/ˈfraɪdeɪ/", vi: "thứ Sáu", pic: "Fri" },
          { en: "Saturday", ipa: "/ˈsætədeɪ/", vi: "thứ Bảy", pic: "Sat" },
          { en: "Sunday", ipa: "/ˈsʌndeɪ/", vi: "Chủ nhật", pic: "Sun" },
          { en: "listen to music", ipa: "/ˈlɪsn tə ˈmjuːzɪk/", vi: "nghe nhạc", pic: "🎧" },
          { en: "study at school", ipa: "/ˈstʌdi ət skuːl/", vi: "học ở trường", pic: "📚" }
        ],
        sentences: [
          { en: "What day is it today? – It's Monday.", vi: "Hôm nay là thứ mấy? – Hôm nay là thứ Hai." },
          { en: "What do you do on Saturdays? – I listen to music.", vi: "Bạn làm gì vào các ngày thứ Bảy? – Mình nghe nhạc." },
          { en: "Do you study at school on Sundays? – No, I don't.", vi: "Bạn có học ở trường vào Chủ nhật không? – Không, mình không học." }
        ],
        grammar: [
          { q: "What ___ is it today? – It's Tuesday.", options: ["day", "time", "month", "colour"], answer: 0, explain: "Hỏi thứ: What day is it today?" },
          { q: "I study at school ___ Mondays.", options: ["on", "in", "at", "to"], answer: 0, explain: "Trước thứ trong tuần dùng 'on': on Mondays." },
          { q: "My sister ___ to music on Fridays.", options: ["listens", "listen", "listening", "is listen"], answer: 0, explain: "Chủ ngữ số ít (my sister), việc lặp lại → động từ thêm -s: listens." }
        ] },
      { id: "gs4-u04", title: "My birthday party", vi: "Tiệc sinh nhật của em", icon: "🎂",
        words: [
          { en: "January", ipa: "/ˈdʒænjuəri/", vi: "tháng Một", pic: "Jan" },
          { en: "February", ipa: "/ˈfebruəri/", vi: "tháng Hai", pic: "Feb" },
          { en: "March", ipa: "/mɑːtʃ/", vi: "tháng Ba", pic: "Mar" },
          { en: "April", ipa: "/ˈeɪprəl/", vi: "tháng Tư", pic: "Apr" },
          { en: "May", ipa: "/meɪ/", vi: "tháng Năm", pic: "May" },
          { en: "birthday", ipa: "/ˈbɜːθdeɪ/", vi: "sinh nhật", pic: "🎂" },
          { en: "party", ipa: "/ˈpɑːti/", vi: "bữa tiệc", pic: "🎉" },
          { en: "chips", ipa: "/tʃɪps/", vi: "khoai tây chiên", pic: "🍟" },
          { en: "grapes", ipa: "/ɡreɪps/", vi: "quả nho", pic: "🍇" },
          { en: "jam", ipa: "/dʒæm/", vi: "mứt", pic: "🍓" },
          { en: "juice", ipa: "/dʒuːs/", vi: "nước ép", pic: "🧃" },
          { en: "lemonade", ipa: "/ˌleməˈneɪd/", vi: "nước chanh", pic: "🍋" },
          { en: "water", ipa: "/ˈwɔːtə/", vi: "nước", pic: "💧" }
        ],
        sentences: [
          { en: "When's your birthday? – It's in May.", vi: "Sinh nhật bạn vào khi nào? – Vào tháng Năm." },
          { en: "What would you like to eat? – I'd like some chips, please.", vi: "Bạn muốn ăn gì? – Mình muốn ăn khoai tây chiên." },
          { en: "What would you like to drink? – I'd like some lemonade.", vi: "Bạn muốn uống gì? – Mình muốn uống nước chanh." }
        ],
        grammar: [
          { q: "When's your birthday? – It's ___ March.", options: ["in", "on", "at", "to"], answer: 0, explain: "Trước tên tháng dùng 'in': in March." },
          { q: "What would you like to ___? – Some juice, please.", options: ["drink", "eat", "play", "go"], answer: 0, explain: "Juice (nước ép) là đồ uống → drink." },
          { q: "I'd like ___ grapes, please.", options: ["some", "a", "an", "one"], answer: 0, explain: "Danh từ số nhiều (grapes) trong lời mời/yêu cầu → some." }
        ] },
      { id: "gs4-u05", title: "Things we can do", vi: "Những việc chúng mình có thể làm", icon: "🎹",
        words: [
          { en: "cook", ipa: "/kʊk/", vi: "nấu ăn", pic: "🍳" },
          { en: "play the piano", ipa: "/pleɪ ðə piˈænəʊ/", vi: "chơi đàn piano", pic: "🎹" },
          { en: "play the guitar", ipa: "/pleɪ ðə ɡɪˈtɑː/", vi: "chơi đàn ghi-ta", pic: "🎸" },
          { en: "ride a bike", ipa: "/raɪd ə baɪk/", vi: "đi xe đạp", pic: "🚲" },
          { en: "ride a horse", ipa: "/raɪd ə hɔːs/", vi: "cưỡi ngựa", pic: "🐎" },
          { en: "roller skate", ipa: "/ˈrəʊlə skeɪt/", vi: "trượt pa-tanh", pic: "🛼" },
          { en: "swim", ipa: "/swɪm/", vi: "bơi", pic: "🏊" }
        ],
        sentences: [
          { en: "What can you do? – I can play the piano.", vi: "Bạn có thể làm gì? – Mình biết chơi đàn piano." },
          { en: "Can you ride a horse? – No, I can't, but I can ride a bike.", vi: "Bạn có biết cưỡi ngựa không? – Không, mình không biết, nhưng mình biết đi xe đạp." },
          { en: "Can she swim? – Yes, she can.", vi: "Bạn ấy có biết bơi không? – Có, bạn ấy biết." }
        ],
        grammar: [
          { q: "___ you roller skate? – Yes, I can.", options: ["Can", "Do", "Are", "Is"], answer: 0, explain: "Câu trả lời 'Yes, I can' → câu hỏi bắt đầu bằng Can." },
          { q: "He can ___ the guitar.", options: ["play", "plays", "playing", "to play"], answer: 0, explain: "Sau 'can' dùng động từ nguyên thể không 'to': can play." },
          { q: "I can't swim, ___ I can cook.", options: ["but", "and", "or", "because"], answer: 0, explain: "Hai ý trái ngược (không biết bơi / biết nấu ăn) → but." }
        ] },
      { id: "gs4-u06", title: "Our school facilities", vi: "Cơ sở vật chất trường em", icon: "🏫",
        words: [
          { en: "city", ipa: "/ˈsɪti/", vi: "thành phố", pic: "🏙️" },
          { en: "mountains", ipa: "/ˈmaʊntənz/", vi: "vùng núi", pic: "⛰️" },
          { en: "town", ipa: "/taʊn/", vi: "thị trấn", pic: "🏘️" },
          { en: "village", ipa: "/ˈvɪlɪdʒ/", vi: "ngôi làng", pic: "🛖" },
          { en: "computer room", ipa: "/kəmˈpjuːtə ruːm/", vi: "phòng máy tính", pic: "💻" },
          { en: "garden", ipa: "/ˈɡɑːdn/", vi: "khu vườn", pic: "🌳" },
          { en: "playground", ipa: "/ˈpleɪɡraʊnd/", vi: "sân chơi", pic: "🛝" }
        ],
        sentences: [
          { en: "Where's your school? – It's in the village.", vi: "Trường bạn ở đâu? – Trường mình ở trong làng." },
          { en: "Is there a computer room at your school? – Yes, there is.", vi: "Trường bạn có phòng máy tính không? – Có." },
          { en: "Is there a garden? – No, there isn't.", vi: "Có khu vườn không? – Không có." }
        ],
        grammar: [
          { q: "Where's your school? – It's ___ the mountains.", options: ["in", "on", "at", "to"], answer: 0, explain: "Ở vùng núi, làng, thị trấn, thành phố → in: in the mountains." },
          { q: "___ there a playground at your school? – Yes, there is.", options: ["Is", "Are", "Do", "Does"], answer: 0, explain: "Danh từ số ít (a playground) → Is there...?" },
          { q: "Is there a garden? – No, there ___.", options: ["isn't", "aren't", "is", "not"], answer: 0, explain: "Trả lời phủ định cho 'Is there...?' → No, there isn't." }
        ] },
      { id: "gs4-u07", title: "Our timetables", vi: "Thời khoá biểu của chúng mình", icon: "🗓️",
        words: [
          { en: "art", ipa: "/ɑːt/", vi: "môn Mĩ thuật", pic: "🎨" },
          { en: "English", ipa: "/ˈɪŋɡlɪʃ/", vi: "môn Tiếng Anh", pic: "🔤" },
          { en: "history and geography", ipa: "/ˈhɪstri ənd dʒiˈɒɡrəfi/", vi: "môn Lịch sử và Địa lí", pic: "🌏" },
          { en: "maths", ipa: "/mæθs/", vi: "môn Toán", pic: "➗" },
          { en: "music", ipa: "/ˈmjuːzɪk/", vi: "môn Âm nhạc", pic: "🎵" },
          { en: "science", ipa: "/ˈsaɪəns/", vi: "môn Khoa học", pic: "🔬" },
          { en: "Vietnamese", ipa: "/ˌviːetnəˈmiːz/", vi: "môn Tiếng Việt", pic: "📖" }
        ],
        sentences: [
          { en: "What subjects do you have today? – I have maths and art.", vi: "Hôm nay bạn có những môn gì? – Mình có môn Toán và Mĩ thuật." },
          { en: "When do you have science? – I have it on Tuesdays and Thursdays.", vi: "Khi nào bạn có môn Khoa học? – Mình có vào thứ Ba và thứ Năm." },
          { en: "Do you have music today? – Yes, I do.", vi: "Hôm nay bạn có môn Âm nhạc không? – Có." }
        ],
        grammar: [
          { q: "What subjects ___ you have today? – I have English and music.", options: ["do", "does", "are", "is"], answer: 0, explain: "Chủ ngữ 'you' trong câu hỏi hiện tại đơn → do." },
          { q: "I have science ___ Wednesdays.", options: ["on", "in", "at", "to"], answer: 0, explain: "Trước thứ trong tuần dùng 'on'." },
          { q: "When do you have Vietnamese? – I have ___ every day.", options: ["it", "them", "its", "they"], answer: 0, explain: "Thay cho một môn học (Vietnamese) → it." }
        ] },
      { id: "gs4-u08", title: "My favourite subjects", vi: "Môn học yêu thích của em", icon: "💖",
        words: [
          { en: "IT", ipa: "/ˌaɪ ˈtiː/", vi: "môn Tin học", pic: "💻" },
          { en: "PE", ipa: "/ˌpiː ˈiː/", vi: "môn Giáo dục thể chất", pic: "🏃" },
          { en: "subject", ipa: "/ˈsʌbdʒɪkt/", vi: "môn học", pic: "📚" },
          { en: "English teacher", ipa: "/ˈɪŋɡlɪʃ ˈtiːtʃə/", vi: "giáo viên Tiếng Anh", pic: "👩‍🏫" },
          { en: "maths teacher", ipa: "/mæθs ˈtiːtʃə/", vi: "giáo viên Toán", pic: "👨‍🏫" },
          { en: "because", ipa: "/bɪˈkɒz/", vi: "bởi vì", pic: "💡" },
          { en: "why", ipa: "/waɪ/", vi: "tại sao", pic: "❓" }
        ],
        sentences: [
          { en: "What's your favourite subject? – It's IT.", vi: "Môn học yêu thích của bạn là gì? – Là môn Tin học." },
          { en: "Why do you like PE? – Because I like sports.", vi: "Tại sao bạn thích môn Thể dục? – Vì mình thích thể thao." },
          { en: "Who's your English teacher? – It's Miss Hien.", vi: "Giáo viên Tiếng Anh của bạn là ai? – Là cô Hiền." }
        ],
        grammar: [
          { q: "___ do you like maths? – Because I like numbers.", options: ["Why", "What", "When", "Where"], answer: 0, explain: "Câu trả lời bắt đầu bằng 'Because' → câu hỏi Why." },
          { q: "My favourite subject ___ science.", options: ["is", "are", "am", "be"], answer: 0, explain: "Chủ ngữ số ít (my favourite subject) → is." },
          { q: "I like art ___ I can draw pictures.", options: ["because", "but", "or", "when"], answer: 0, explain: "Nêu lí do → because." }
        ] },
      { id: "gs4-u09", title: "Our sports day", vi: "Ngày hội thể thao", icon: "🏅",
        words: [
          { en: "June", ipa: "/dʒuːn/", vi: "tháng Sáu", pic: "Jun" },
          { en: "July", ipa: "/dʒuˈlaɪ/", vi: "tháng Bảy", pic: "Jul" },
          { en: "August", ipa: "/ɔːˈɡʌst/", vi: "tháng Tám", pic: "Aug" },
          { en: "September", ipa: "/sepˈtembə/", vi: "tháng Chín", pic: "Sep" },
          { en: "October", ipa: "/ɒkˈtəʊbə/", vi: "tháng Mười", pic: "Oct" },
          { en: "November", ipa: "/nəʊˈvembə/", vi: "tháng Mười Một", pic: "Nov" },
          { en: "December", ipa: "/dɪˈsembə/", vi: "tháng Mười Hai", pic: "Dec" },
          { en: "sports day", ipa: "/ˈspɔːts deɪ/", vi: "ngày hội thể thao", pic: "🏅" }
        ],
        sentences: [
          { en: "When is your sports day? – It's in October.", vi: "Ngày hội thể thao của bạn vào khi nào? – Vào tháng Mười." },
          { en: "What do you do on sports day? – I play football with my friends.", vi: "Bạn làm gì vào ngày hội thể thao? – Mình chơi bóng đá với các bạn." },
          { en: "Is your sports day in September? – No, it isn't. It's in November.", vi: "Ngày hội thể thao của bạn vào tháng Chín phải không? – Không phải. Vào tháng Mười Một." }
        ],
        grammar: [
          { q: "When is your sports day? – It's ___ November.", options: ["in", "on", "at", "for"], answer: 0, explain: "Trước tên tháng dùng 'in'." },
          { q: "Our sports day ___ in December.", options: ["is", "are", "am", "be"], answer: 0, explain: "Chủ ngữ số ít (our sports day) → is." },
          { q: "The month after August is ___.", options: ["September", "July", "October", "June"], answer: 0, explain: "Sau tháng Tám (August) là tháng Chín (September)." }
        ] },
      { id: "gs4-u10", title: "Our summer holidays", vi: "Kỳ nghỉ hè của chúng mình", icon: "🏖️",
        words: [
          { en: "beach", ipa: "/biːtʃ/", vi: "bãi biển", pic: "🏖️" },
          { en: "campsite", ipa: "/ˈkæmpsaɪt/", vi: "khu cắm trại", pic: "⛺" },
          { en: "countryside", ipa: "/ˈkʌntrisaɪd/", vi: "vùng quê", pic: "🌾" },
          { en: "Bangkok", ipa: "/bæŋˈkɒk/", vi: "Băng Cốc (Thái Lan)", pic: "🛕" },
          { en: "Sydney", ipa: "/ˈsɪdni/", vi: "Xít-ni (Úc)", pic: "🌉" },
          { en: "Tokyo", ipa: "/ˈtəʊkiəʊ/", vi: "Tô-ki-ô (Nhật Bản)", pic: "🗼" },
          { en: "last summer", ipa: "/lɑːst ˈsʌmə/", vi: "mùa hè năm ngoái", pic: "☀️" },
          { en: "yesterday", ipa: "/ˈjestədeɪ/", vi: "hôm qua", pic: "📆" }
        ],
        sentences: [
          { en: "Where were you last summer? – I was at the beach.", vi: "Hè năm ngoái bạn ở đâu? – Mình ở bãi biển." },
          { en: "Were you in Tokyo last summer? – Yes, I was.", vi: "Hè năm ngoái bạn ở Tô-ki-ô phải không? – Đúng vậy." },
          { en: "Where was your family yesterday? – We were in the countryside.", vi: "Hôm qua gia đình bạn ở đâu? – Nhà mình ở dưới quê." }
        ],
        grammar: [
          { q: "Where ___ you last summer? – I was in Sydney.", options: ["were", "was", "are", "is"], answer: 0, explain: "Quá khứ (last summer), chủ ngữ 'you' → were." },
          { q: "I ___ at the campsite yesterday.", options: ["was", "were", "am", "is"], answer: 0, explain: "Quá khứ (yesterday), chủ ngữ 'I' → was." },
          { q: "My family was ___ the beach last week.", options: ["at", "on", "to", "from"], answer: 0, explain: "Ở bãi biển: at the beach." }
        ] },
      { id: "gs4-u11", title: "My home", vi: "Ngôi nhà của em", icon: "🏠",
        words: [
          { en: "road", ipa: "/rəʊd/", vi: "con đường", pic: "🛣️" },
          { en: "street", ipa: "/striːt/", vi: "đường phố", pic: "🏙️" },
          { en: "big", ipa: "/bɪɡ/", vi: "to, lớn", pic: "🐘" },
          { en: "busy", ipa: "/ˈbɪzi/", vi: "đông đúc, nhộn nhịp", pic: "🚦" },
          { en: "live", ipa: "/lɪv/", vi: "sống", pic: "🏡" },
          { en: "noisy", ipa: "/ˈnɔɪzi/", vi: "ồn ào", pic: "📢" },
          { en: "quiet", ipa: "/ˈkwaɪət/", vi: "yên tĩnh", pic: "🤫" }
        ],
        sentences: [
          { en: "Where do you live? – I live at 15 Tran Hung Dao Street.", vi: "Bạn sống ở đâu? – Mình sống ở số 15 phố Trần Hưng Đạo." },
          { en: "What's the street like? – It's busy and noisy.", vi: "Con phố đó thế nào? – Nó đông đúc và ồn ào." },
          { en: "Do you live in a big house? – Yes, I do. It's big and quiet.", vi: "Bạn sống trong một ngôi nhà to phải không? – Đúng vậy. Nhà to và yên tĩnh." }
        ],
        grammar: [
          { q: "Where do you ___? – I live in Ly Thuong Kiet Street.", options: ["live", "lives", "living", "lived"], answer: 0, explain: "Sau 'do you' dùng động từ nguyên thể: live." },
          { q: "What's the road ___? – It's quiet.", options: ["like", "likes", "look", "is"], answer: 0, explain: "Hỏi một nơi thế nào: What's + nơi chốn + like?" },
          { q: "My street is busy and ___.", options: ["noisy", "quietly", "slim", "round"], answer: 0, explain: "Phố đông đúc thường ồn ào → noisy (tính từ)." }
        ] },
      { id: "gs4-u12", title: "Jobs", vi: "Nghề nghiệp", icon: "👩‍⚕️",
        words: [
          { en: "actor", ipa: "/ˈæktə/", vi: "diễn viên", pic: "🎭" },
          { en: "farmer", ipa: "/ˈfɑːmə/", vi: "nông dân", pic: "👨‍🌾" },
          { en: "nurse", ipa: "/nɜːs/", vi: "y tá", pic: "👩‍⚕️" },
          { en: "office worker", ipa: "/ˈɒfɪs wɜːkə/", vi: "nhân viên văn phòng", pic: "👩‍💼" },
          { en: "policeman", ipa: "/pəˈliːsmən/", vi: "cảnh sát", pic: "👮" },
          { en: "factory", ipa: "/ˈfæktri/", vi: "nhà máy", pic: "🏭" },
          { en: "farm", ipa: "/fɑːm/", vi: "trang trại", pic: "🚜" },
          { en: "hospital", ipa: "/ˈhɒspɪtl/", vi: "bệnh viện", pic: "🏥" },
          { en: "nursing home", ipa: "/ˈnɜːsɪŋ həʊm/", vi: "viện dưỡng lão", pic: "👵" }
        ],
        sentences: [
          { en: "What does your father do? – He's a farmer.", vi: "Bố bạn làm nghề gì? – Bố mình là nông dân." },
          { en: "Where does he work? – He works on a farm.", vi: "Bố bạn làm việc ở đâu? – Bố mình làm việc ở trang trại." },
          { en: "What does your mother do? – She's a nurse. She works in a hospital.", vi: "Mẹ bạn làm nghề gì? – Mẹ mình là y tá. Mẹ làm việc ở bệnh viện." }
        ],
        grammar: [
          { q: "What ___ your mother do? – She's an office worker.", options: ["does", "do", "is", "are"], answer: 0, explain: "Chủ ngữ số ít (your mother) → What does ... do?" },
          { q: "My uncle works ___ a factory.", options: ["in", "on", "to", "from"], answer: 0, explain: "Làm việc trong nhà máy: in a factory." },
          { q: "My aunt is ___ nurse.", options: ["a", "an", "some", "any"], answer: 0, explain: "'nurse' bắt đầu bằng phụ âm → a nurse." }
        ] },
      { id: "gs4-u13", title: "Appearance", vi: "Ngoại hình", icon: "🧍",
        words: [
          { en: "tall", ipa: "/tɔːl/", vi: "cao", pic: "🦒" },
          { en: "short", ipa: "/ʃɔːt/", vi: "thấp", pic: "🐁" },
          { en: "slim", ipa: "/slɪm/", vi: "mảnh mai", pic: "🧍" },
          { en: "big", ipa: "/bɪɡ/", vi: "to", pic: "🐘" },
          { en: "eyes", ipa: "/aɪz/", vi: "đôi mắt", pic: "👀" },
          { en: "face", ipa: "/feɪs/", vi: "khuôn mặt", pic: "🙂" },
          { en: "hair", ipa: "/heə/", vi: "tóc", pic: "💇" },
          { en: "long", ipa: "/lɒŋ/", vi: "dài", pic: "📏" },
          { en: "round", ipa: "/raʊnd/", vi: "tròn", pic: "⭕" }
        ],
        sentences: [
          { en: "What does he look like? – He's tall and slim.", vi: "Bạn ấy trông thế nào? – Bạn ấy cao và mảnh khảnh." },
          { en: "What does your sister look like? – She has long hair and big eyes.", vi: "Chị bạn trông thế nào? – Chị ấy có tóc dài và đôi mắt to." },
          { en: "Does she have a round face? – Yes, she does.", vi: "Bạn ấy có khuôn mặt tròn phải không? – Đúng vậy." }
        ],
        grammar: [
          { q: "What does she look ___? – She's short.", options: ["like", "at", "for", "after"], answer: 0, explain: "Hỏi ngoại hình: What does + người + look like?" },
          { q: "My brother ___ big eyes.", options: ["has", "have", "is", "are"], answer: 0, explain: "Chủ ngữ số ít (my brother) → has." },
          { q: "He's tall ___ slim.", options: ["and", "but", "or", "so"], answer: 0, explain: "Nối hai đặc điểm cùng chiều → and." }
        ] },
      { id: "gs4-u14", title: "Daily activities", vi: "Hoạt động hằng ngày", icon: "🧹",
        words: [
          { en: "morning", ipa: "/ˈmɔːnɪŋ/", vi: "buổi sáng", pic: "🌅" },
          { en: "noon", ipa: "/nuːn/", vi: "buổi trưa", pic: "🕛" },
          { en: "afternoon", ipa: "/ˌɑːftəˈnuːn/", vi: "buổi chiều", pic: "🌇" },
          { en: "evening", ipa: "/ˈiːvnɪŋ/", vi: "buổi tối", pic: "🌆" },
          { en: "clean the floor", ipa: "/kliːn ðə flɔː/", vi: "lau sàn nhà", pic: "🧹" },
          { en: "help with the cooking", ipa: "/help wɪð ðə ˈkʊkɪŋ/", vi: "giúp nấu ăn", pic: "🍲" },
          { en: "wash the clothes", ipa: "/wɒʃ ðə kləʊðz/", vi: "giặt quần áo", pic: "👕" },
          { en: "wash the dishes", ipa: "/wɒʃ ðə ˈdɪʃɪz/", vi: "rửa bát đĩa", pic: "🍽️" }
        ],
        sentences: [
          { en: "What do you do in the morning? – I clean the floor.", vi: "Bạn làm gì vào buổi sáng? – Mình lau sàn nhà." },
          { en: "What does your mother do in the evening? – She washes the dishes.", vi: "Mẹ bạn làm gì vào buổi tối? – Mẹ mình rửa bát đĩa." },
          { en: "Do you help with the cooking? – Yes, I do.", vi: "Bạn có giúp nấu ăn không? – Có." }
        ],
        grammar: [
          { q: "What do you do ___ the afternoon? – I wash the clothes.", options: ["in", "on", "at", "to"], answer: 0, explain: "in the morning / in the afternoon / in the evening." },
          { q: "My father ___ the floor every morning.", options: ["cleans", "clean", "cleaning", "is clean"], answer: 0, explain: "Chủ ngữ số ít, việc làm hằng ngày → cleans." },
          { q: "I have lunch at ___.", options: ["noon", "morning", "evening", "afternoon"], answer: 0, explain: "Dùng 'at noon' (buổi trưa); các buổi khác đi với 'in the'." }
        ] },
      { id: "gs4-u15", title: "My family's weekends", vi: "Cuối tuần của gia đình em", icon: "👨‍👩‍👧",
        words: [
          { en: "cinema", ipa: "/ˈsɪnəmə/", vi: "rạp chiếu phim", pic: "🎬" },
          { en: "shopping centre", ipa: "/ˈʃɒpɪŋ sentə/", vi: "trung tâm mua sắm", pic: "🛍️" },
          { en: "sports centre", ipa: "/ˈspɔːts sentə/", vi: "trung tâm thể thao", pic: "🏟️" },
          { en: "swimming pool", ipa: "/ˈswɪmɪŋ puːl/", vi: "bể bơi", pic: "🏊" },
          { en: "cook meals", ipa: "/kʊk miːlz/", vi: "nấu các bữa ăn", pic: "🍲" },
          { en: "do yoga", ipa: "/duː ˈjəʊɡə/", vi: "tập yoga", pic: "🧘" },
          { en: "play tennis", ipa: "/pleɪ ˈtenɪs/", vi: "chơi quần vợt", pic: "🎾" },
          { en: "watch films", ipa: "/wɒtʃ fɪlmz/", vi: "xem phim", pic: "🍿" }
        ],
        sentences: [
          { en: "Where's your father on Saturdays? – He's at the sports centre.", vi: "Bố bạn ở đâu vào các ngày thứ Bảy? – Bố mình ở trung tâm thể thao." },
          { en: "What does he do there? – He plays tennis.", vi: "Bố bạn làm gì ở đó? – Bố mình chơi quần vợt." },
          { en: "What do you do at the weekend? – I watch films with my family.", vi: "Bạn làm gì vào cuối tuần? – Mình xem phim cùng gia đình." }
        ],
        grammar: [
          { q: "Where's your mother on Sundays? – She's ___ the shopping centre.", options: ["at", "on", "to", "under"], answer: 0, explain: "Ở một địa điểm: at the shopping centre." },
          { q: "What does your brother do there? – He ___ yoga.", options: ["does", "do", "doing", "is do"], answer: 0, explain: "Chủ ngữ số ít (he) → does yoga." },
          { q: "We ___ films at the cinema on Saturdays.", options: ["watch", "watches", "watching", "to watch"], answer: 0, explain: "Chủ ngữ số nhiều (we) → động từ nguyên thể: watch." }
        ] },
      { id: "gs4-u16", title: "Weather", vi: "Thời tiết", icon: "🌦️",
        words: [
          { en: "weather", ipa: "/ˈweðə/", vi: "thời tiết", pic: "🌦️" },
          { en: "cloudy", ipa: "/ˈklaʊdi/", vi: "nhiều mây", pic: "☁️" },
          { en: "rainy", ipa: "/ˈreɪni/", vi: "có mưa", pic: "🌧️" },
          { en: "sunny", ipa: "/ˈsʌni/", vi: "có nắng", pic: "☀️" },
          { en: "windy", ipa: "/ˈwɪndi/", vi: "có gió", pic: "🌬️" },
          { en: "bakery", ipa: "/ˈbeɪkəri/", vi: "tiệm bánh mì", pic: "🥐" },
          { en: "bookshop", ipa: "/ˈbʊkʃɒp/", vi: "hiệu sách", pic: "📚" },
          { en: "food stall", ipa: "/fuːd stɔːl/", vi: "quầy đồ ăn", pic: "🍢" },
          { en: "supermarket", ipa: "/ˈsuːpəmɑːkɪt/", vi: "siêu thị", pic: "🛒" },
          { en: "water park", ipa: "/ˈwɔːtə pɑːk/", vi: "công viên nước", pic: "🌊" }
        ],
        sentences: [
          { en: "What's the weather like today? – It's sunny.", vi: "Hôm nay thời tiết thế nào? – Trời nắng." },
          { en: "Where do you want to go? – I want to go to the water park.", vi: "Bạn muốn đi đâu? – Mình muốn đến công viên nước." },
          { en: "Is it windy? – No, it isn't. It's rainy.", vi: "Trời có gió không? – Không. Trời mưa." }
        ],
        grammar: [
          { q: "What's the ___ like? – It's cloudy.", options: ["weather", "water", "week", "way"], answer: 0, explain: "Hỏi thời tiết: What's the weather like?" },
          { q: "I want to go ___ the bookshop.", options: ["to", "at", "in", "on"], answer: 0, explain: "go to + nơi chốn." },
          { q: "Take your umbrella. It's ___.", options: ["rainy", "sunny", "hot", "windy"], answer: 0, explain: "Mang ô vì trời mưa → rainy." }
        ] },
      { id: "gs4-u17", title: "In the city", vi: "Ở thành phố", icon: "🏙️",
        words: [
          { en: "get to", ipa: "/ɡet tə/", vi: "đến (nơi nào đó)", pic: "📍" },
          { en: "go straight", ipa: "/ɡəʊ streɪt/", vi: "đi thẳng", pic: "⬆️" },
          { en: "turn left", ipa: "/tɜːn left/", vi: "rẽ trái", pic: "⬅️" },
          { en: "turn right", ipa: "/tɜːn raɪt/", vi: "rẽ phải", pic: "➡️" },
          { en: "turn round", ipa: "/tɜːn raʊnd/", vi: "quay lại", pic: "🔄" },
          { en: "stop", ipa: "/stɒp/", vi: "dừng lại", pic: "🛑" }
        ],
        sentences: [
          { en: "How can I get to the bookshop? – Go straight. Then turn left.", vi: "Làm sao để mình đến hiệu sách? – Đi thẳng. Rồi rẽ trái." },
          { en: "Excuse me, where's the supermarket? – Turn right. It's on your left.", vi: "Xin lỗi, siêu thị ở đâu ạ? – Rẽ phải. Nó ở bên tay trái bạn." },
          { en: "Is the bakery near here? – Yes. Turn round and go straight.", vi: "Tiệm bánh có gần đây không? – Có. Quay lại rồi đi thẳng." }
        ],
        grammar: [
          { q: "How can I ___ to the bakery? – Go straight.", options: ["get", "gets", "getting", "got"], answer: 0, explain: "Sau 'can' dùng động từ nguyên thể: can I get to...?" },
          { q: "___ left at the corner.", options: ["Turn", "Turns", "Turning", "To turn"], answer: 0, explain: "Câu chỉ đường (mệnh lệnh) bắt đầu bằng động từ nguyên thể: Turn left." },
          { q: "Red light! You must ___.", options: ["stop", "go straight", "turn right", "turn left"], answer: 0, explain: "Đèn đỏ thì phải dừng lại → stop." }
        ] },
      { id: "gs4-u18", title: "At the shopping centre", vi: "Ở trung tâm mua sắm", icon: "🛍️",
        words: [
          { en: "behind", ipa: "/bɪˈhaɪnd/", vi: "đằng sau", pic: "🔙" },
          { en: "between", ipa: "/bɪˈtwiːn/", vi: "ở giữa", pic: "↔️" },
          { en: "near", ipa: "/nɪə/", vi: "ở gần", pic: "📍" },
          { en: "opposite", ipa: "/ˈɒpəzɪt/", vi: "đối diện", pic: "🔁" },
          { en: "gift shop", ipa: "/ˈɡɪft ʃɒp/", vi: "cửa hàng quà tặng", pic: "🎁" },
          { en: "skirt", ipa: "/skɜːt/", vi: "chân váy", pic: "👗" },
          { en: "T-shirt", ipa: "/ˈtiː ʃɜːt/", vi: "áo phông", pic: "👕" },
          { en: "thousand", ipa: "/ˈθaʊznd/", vi: "nghìn", pic: "1000" },
          { en: "dong", ipa: "/dɒŋ/", vi: "đồng (tiền Việt Nam)", pic: "💵" }
        ],
        sentences: [
          { en: "Where's the gift shop? – It's between the bookshop and the bakery.", vi: "Cửa hàng quà tặng ở đâu? – Nó ở giữa hiệu sách và tiệm bánh." },
          { en: "How much is the T-shirt? – It's ninety thousand dong.", vi: "Cái áo phông giá bao nhiêu? – Chín mươi nghìn đồng." },
          { en: "Is the cinema near here? – Yes. It's opposite the supermarket.", vi: "Rạp chiếu phim có gần đây không? – Có. Nó ở đối diện siêu thị." }
        ],
        grammar: [
          { q: "How ___ is the skirt? – It's eighty thousand dong.", options: ["much", "many", "old", "far"], answer: 0, explain: "Hỏi giá: How much is + món đồ?" },
          { q: "The gift shop is ___ the bakery and the bookshop.", options: ["between", "opposite", "near", "behind"], answer: 0, explain: "between A and B = ở giữa A và B." },
          { q: "It's two hundred ___ dong.", options: ["thousand", "thousands", "a thousand", "thousand's"], answer: 0, explain: "Sau số đếm, 'thousand' không thêm -s: two hundred thousand." }
        ] },
      { id: "gs4-u19", title: "The animal world", vi: "Thế giới động vật", icon: "🦁",
        words: [
          { en: "crocodile", ipa: "/ˈkrɒkədaɪl/", vi: "cá sấu", pic: "🐊" },
          { en: "giraffe", ipa: "/dʒəˈrɑːf/", vi: "hươu cao cổ", pic: "🦒" },
          { en: "hippo", ipa: "/ˈhɪpəʊ/", vi: "hà mã", pic: "🦛" },
          { en: "lion", ipa: "/ˈlaɪən/", vi: "sư tử", pic: "🦁" },
          { en: "roar", ipa: "/rɔː/", vi: "gầm", pic: "📣" },
          { en: "run", ipa: "/rʌn/", vi: "chạy", pic: "🏃" },
          { en: "sing", ipa: "/sɪŋ/", vi: "hát", pic: "🎤" },
          { en: "dance", ipa: "/dɑːns/", vi: "nhảy múa", pic: "💃" },
          { en: "beautifully", ipa: "/ˈbjuːtɪfli/", vi: "một cách đẹp đẽ", pic: "🌸" },
          { en: "loudly", ipa: "/ˈlaʊdli/", vi: "to, ầm ĩ", pic: "🔊" },
          { en: "merrily", ipa: "/ˈmerəli/", vi: "vui vẻ", pic: "😄" },
          { en: "quickly", ipa: "/ˈkwɪkli/", vi: "nhanh", pic: "⚡" }
        ],
        sentences: [
          { en: "What animal do you want to see? – I want to see the giraffes.", vi: "Bạn muốn xem con vật nào? – Mình muốn xem hươu cao cổ." },
          { en: "Why do you like lions? – Because they roar loudly.", vi: "Tại sao bạn thích sư tử? – Vì chúng gầm rất to." },
          { en: "Can crocodiles run quickly? – Yes, they can.", vi: "Cá sấu có chạy nhanh được không? – Có." }
        ],
        grammar: [
          { q: "The lion roars ___.", options: ["loudly", "beautiful", "merry", "quick"], answer: 0, explain: "Bổ nghĩa cho động từ (roars) dùng trạng từ đuôi -ly: loudly." },
          { q: "The birds sing ___.", options: ["beautifully", "beautiful", "beauty", "beautify"], answer: 0, explain: "Sau động từ 'sing' dùng trạng từ: beautifully." },
          { q: "What animal ___ you want to see?", options: ["do", "does", "are", "is"], answer: 0, explain: "Chủ ngữ 'you' → do." }
        ] },
      { id: "gs4-u20", title: "At summer camp", vi: "Ở trại hè", icon: "⛺",
        words: [
          { en: "build a campfire", ipa: "/bɪld ə ˈkæmpfaɪə/", vi: "đốt lửa trại", pic: "🔥" },
          { en: "play card games", ipa: "/pleɪ kɑːd ɡeɪmz/", vi: "chơi bài", pic: "🃏" },
          { en: "put up a tent", ipa: "/pʊt ʌp ə tent/", vi: "dựng lều", pic: "⛺" },
          { en: "sing songs", ipa: "/sɪŋ sɒŋz/", vi: "hát", pic: "🎤" },
          { en: "take a photo", ipa: "/teɪk ə ˈfəʊtəʊ/", vi: "chụp ảnh", pic: "📸" },
          { en: "tell a story", ipa: "/tel ə ˈstɔːri/", vi: "kể chuyện", pic: "📖" }
        ],
        sentences: [
          { en: "What are you doing? – I'm putting up a tent.", vi: "Bạn đang làm gì vậy? – Mình đang dựng lều." },
          { en: "What is he doing? – He's building a campfire.", vi: "Bạn ấy đang làm gì? – Bạn ấy đang đốt lửa trại." },
          { en: "What are they doing? – They're singing songs.", vi: "Các bạn ấy đang làm gì? – Các bạn ấy đang hát." }
        ],
        grammar: [
          { q: "What ___ she doing? – She's taking a photo.", options: ["is", "are", "do", "does"], answer: 0, explain: "Hiện tại tiếp diễn, chủ ngữ 'she' → is ... doing?" },
          { q: "They are ___ card games.", options: ["playing", "play", "plays", "played"], answer: 0, explain: "are + V-ing (hiện tại tiếp diễn): are playing." },
          { q: "Look! My brother is ___ a story.", options: ["telling", "tell", "tells", "told"], answer: 0, explain: "'Look!' → việc đang xảy ra → is telling." }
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
  },
  9: {
    name: "Lớp 9",
    book: "Tiếng Anh 9 – Global Success",
    desc: "12 Unit · từ vựng, mẫu câu và ngữ pháp ôn thi vào 10",
    icon: "🏅",
    units: [
      { id: "gs9-u01", title: "Local community", vi: "Cộng đồng địa phương", icon: "🏘️",
        words: [
          { en: "handicraft", ipa: "/ˈhændikrɑːft/", vi: "đồ thủ công", pic: "🧺" },
          { en: "craftsman", ipa: "/ˈkrɑːftsmən/", vi: "thợ thủ công", pic: "🧑‍🔧" },
          { en: "artisan", ipa: "/ˌɑːtɪˈzæn/", vi: "nghệ nhân", pic: "🎨" },
          { en: "pottery", ipa: "/ˈpɒtəri/", vi: "đồ gốm", pic: "🏺" },
          { en: "facility", ipa: "/fəˈsɪləti/", vi: "cơ sở vật chất, tiện ích", pic: "🏟️" },
          { en: "firefighter", ipa: "/ˈfaɪəfaɪtə/", vi: "lính cứu hoả", pic: "🧑‍🚒" },
          { en: "delivery person", ipa: "/dɪˈlɪvəri ˌpɜːsn/", vi: "người giao hàng", pic: "🛵" },
          { en: "suburb", ipa: "/ˈsʌbɜːb/", vi: "vùng ngoại ô", pic: "🏡" }
        ],
        sentences: [
          { en: "What is your neighbourhood famous for? – It is famous for its pottery and handicrafts.", vi: "Khu bạn ở nổi tiếng về gì? – Nó nổi tiếng về đồ gốm và đồ thủ công." },
          { en: "Who looks after the old people in your community? – Volunteers visit them every week.", vi: "Ai chăm sóc người già trong cộng đồng bạn? – Các tình nguyện viên đến thăm họ mỗi tuần." },
          { en: "Do you know where to buy handmade baskets? – Yes, the craft village sells them.", vi: "Bạn có biết mua giỏ đan tay ở đâu không? – Có, làng nghề có bán." }
        ],
        grammar: [
          { q: "I don't know ___ to make a clay pot. Can you show me?", options: ["how", "what", "who", "which"], answer: 0, explain: "Từ để hỏi + to V: how to make = cách làm." },
          { q: "Could you tell me where ___ the bus to the craft village?", options: ["catch", "to catch", "catching", "caught"], answer: 1, explain: "Sau từ để hỏi (where, how, what...) dùng to V: where to catch." },
          { q: "The artisans pass their skills ___ to the next generation.", options: ["down", "up", "off", "over"], answer: 0, explain: "Cụm động từ: pass down = truyền lại (cho thế hệ sau)." },
          { q: "My aunt set ___ a small pottery workshop in the suburbs.", options: ["up", "down", "off", "in"], answer: 0, explain: "Cụm động từ: set up = thành lập, mở (cơ sở, cửa hàng)." }
        ] },
      { id: "gs9-u02", title: "City life", vi: "Cuộc sống thành phố", icon: "🏙️",
        words: [
          { en: "skyscraper", ipa: "/ˈskaɪskreɪpə/", vi: "nhà chọc trời", pic: "🏢" },
          { en: "metro", ipa: "/ˈmetrəʊ/", vi: "tàu điện ngầm", pic: "🚇" },
          { en: "traffic jam", ipa: "/ˈtræfɪk dʒæm/", vi: "tắc đường", pic: "🚗" },
          { en: "crowded", ipa: "/ˈkraʊdɪd/", vi: "đông đúc", pic: "👥" },
          { en: "convenient", ipa: "/kənˈviːniənt/", vi: "tiện lợi", pic: "✅" },
          { en: "entertainment", ipa: "/ˌentəˈteɪnmənt/", vi: "sự giải trí", pic: "🎡" },
          { en: "pollution", ipa: "/pəˈluːʃn/", vi: "sự ô nhiễm", pic: "🏭" },
          { en: "cosmopolitan", ipa: "/ˌkɒzməˈpɒlɪtən/", vi: "mang tính quốc tế, đa văn hoá", pic: "🌍" }
        ],
        sentences: [
          { en: "What do you like about city life? – There are lots of entertainment facilities.", vi: "Bạn thích gì ở cuộc sống thành phố? – Có rất nhiều nơi vui chơi giải trí." },
          { en: "Why do you take the metro to school? – Because it's faster and more convenient than the bus.", vi: "Sao bạn đi tàu điện đến trường? – Vì nó nhanh và tiện hơn xe buýt." },
          { en: "Is the city getting more crowded? – Yes, it's getting more and more crowded every year.", vi: "Thành phố có đông hơn không? – Có, năm nào cũng ngày càng đông hơn." }
        ],
        grammar: [
          { q: "The streets are getting ___ during rush hour.", options: ["busier and busier", "busy and busy", "more busy and busy", "the busier"], answer: 0, explain: "So sánh kép (ngày càng...): tính từ ngắn + er and + tính từ ngắn + er → busier and busier." },
          { q: "Life in the city is becoming ___ expensive.", options: ["more and more", "most and most", "much and much", "the more"], answer: 0, explain: "Tính từ dài dùng more and more + adj: more and more expensive." },
          { q: "The bigger the city is, ___ the traffic becomes.", options: ["the worse", "worse", "the worst", "the bad"], answer: 0, explain: "Cấu trúc the + so sánh hơn..., the + so sánh hơn...: the bigger..., the worse..." },
          { q: "The metro is ___ than the bus during rush hour.", options: ["faster", "fast", "fastest", "more fast"], answer: 0, explain: "So sánh hơn với tính từ ngắn: fast → faster than." }
        ] },
      { id: "gs9-u03", title: "Healthy living for teens", vi: "Lối sống lành mạnh cho tuổi teen", icon: "🥗",
        words: [
          { en: "deadline", ipa: "/ˈdedlaɪn/", vi: "hạn chót", pic: "⏰" },
          { en: "priority", ipa: "/praɪˈɒrəti/", vi: "việc ưu tiên", pic: "📋" },
          { en: "stressed", ipa: "/strest/", vi: "căng thẳng", pic: "😫" },
          { en: "mental health", ipa: "/ˌmentl ˈhelθ/", vi: "sức khoẻ tinh thần", pic: "🧠" },
          { en: "nutrition", ipa: "/njuˈtrɪʃn/", vi: "dinh dưỡng", pic: "🥦" },
          { en: "workout", ipa: "/ˈwɜːkaʊt/", vi: "buổi tập thể dục", pic: "🏋️" },
          { en: "accomplish", ipa: "/əˈkʌmplɪʃ/", vi: "hoàn thành, đạt được", pic: "🏆" },
          { en: "routine", ipa: "/ruːˈtiːn/", vi: "thói quen hằng ngày", pic: "🔁" }
        ],
        sentences: [
          { en: "How do you deal with stress before exams? – I make a study plan and get enough sleep.", vi: "Bạn đối phó với căng thẳng trước kì thi thế nào? – Mình lập kế hoạch học và ngủ đủ giấc." },
          { en: "What should I do if I feel stressed? – You should talk to someone you trust.", vi: "Mình nên làm gì nếu thấy căng thẳng? – Bạn nên nói chuyện với người bạn tin tưởng." },
          { en: "Do you have a daily workout routine? – Yes, I jog for thirty minutes every morning.", vi: "Bạn có thói quen tập thể dục hằng ngày không? – Có, sáng nào mình cũng chạy bộ ba mươi phút." }
        ],
        grammar: [
          { q: "If you eat too much fast food, you ___ put on weight.", options: ["may", "mays", "to may", "maying"], answer: 0, explain: "Câu điều kiện loại 1: If + hiện tại đơn, S + may/can/must/should + V nguyên mẫu." },
          { q: "If you want to stay healthy, you ___ eat more vegetables.", options: ["should", "would", "did", "had"], answer: 0, explain: "Khuyên trong câu điều kiện loại 1: If..., you should + V." },
          { q: "If you finish your homework early, you ___ go out with your friends.", options: ["can", "could have", "will can", "cans"], answer: 0, explain: "can + V diễn tả sự cho phép/khả năng trong câu điều kiện loại 1. Không dùng 'will can'." },
          { q: "If she ___ to bed late, she will feel tired tomorrow.", options: ["goes", "will go", "went", "going"], answer: 0, explain: "Mệnh đề If của câu điều kiện loại 1 dùng thì hiện tại đơn: she goes." }
        ] },
      { id: "gs9-u04", title: "Remembering the past", vi: "Nhớ về quá khứ", icon: "🏯",
        words: [
          { en: "heritage", ipa: "/ˈherɪtɪdʒ/", vi: "di sản", pic: "🏯" },
          { en: "monument", ipa: "/ˈmɒnjumənt/", vi: "đài tưởng niệm, di tích", pic: "🗿" },
          { en: "ancestor", ipa: "/ˈænsestə/", vi: "tổ tiên", pic: "👴" },
          { en: "preserve", ipa: "/prɪˈzɜːv/", vi: "bảo tồn", pic: "🛡️" },
          { en: "generation", ipa: "/ˌdʒenəˈreɪʃn/", vi: "thế hệ", pic: "👨‍👩‍👧" },
          { en: "historical", ipa: "/hɪˈstɒrɪkl/", vi: "thuộc về lịch sử", pic: "📜" },
          { en: "folk tale", ipa: "/ˈfəʊk teɪl/", vi: "truyện dân gian", pic: "📖" },
          { en: "worship", ipa: "/ˈwɜːʃɪp/", vi: "thờ cúng", pic: "🙏" }
        ],
        sentences: [
          { en: "What were you doing at eight last night? – I was reading a folk tale with my grandma.", vi: "Tám giờ tối qua bạn đang làm gì? – Mình đang đọc truyện dân gian với bà." },
          { en: "Why should we preserve historical sites? – Because they are part of our heritage.", vi: "Tại sao ta nên bảo tồn di tích lịch sử? – Vì chúng là một phần di sản của chúng ta." },
          { en: "Do you wish you lived in the past? – Yes, I wish I could see how my ancestors lived.", vi: "Bạn có ước được sống thời xưa không? – Có, mình ước có thể thấy tổ tiên đã sống thế nào." }
        ],
        grammar: [
          { q: "At 9 a.m. yesterday, we ___ the Temple of Literature.", options: ["were visiting", "visit", "are visiting", "have visited"], answer: 0, explain: "Hành động đang diễn ra tại một thời điểm xác định trong quá khứ → quá khứ tiếp diễn: were visiting." },
          { q: "While my grandfather ___ the story, we listened carefully.", options: ["was telling", "tells", "is telling", "has told"], answer: 0, explain: "While + quá khứ tiếp diễn diễn tả hành động đang kéo dài: was telling." },
          { q: "I was walking around the old town when it ___ to rain.", options: ["started", "was starting", "starts", "has started"], answer: 0, explain: "Hành động xen vào hành động đang diễn ra → quá khứ đơn: started." },
          { q: "I wish I ___ more about the history of my village.", options: ["knew", "know", "will know", "knowing"], answer: 0, explain: "Câu ước ở hiện tại: S + wish + S + V quá khứ đơn → knew." }
        ] },
      { id: "gs9-u05", title: "Our experiences", vi: "Những trải nghiệm của chúng ta", icon: "🧗",
        words: [
          { en: "adventure", ipa: "/ədˈventʃə/", vi: "cuộc phiêu lưu", pic: "🧗" },
          { en: "embarrassing", ipa: "/ɪmˈbærəsɪŋ/", vi: "ngượng ngùng, xấu hổ", pic: "😳" },
          { en: "memorable", ipa: "/ˈmemərəbl/", vi: "đáng nhớ", pic: "📸" },
          { en: "explore", ipa: "/ɪkˈsplɔː/", vi: "khám phá", pic: "🧭" },
          { en: "challenging", ipa: "/ˈtʃælɪndʒɪŋ/", vi: "đầy thử thách", pic: "💪" },
          { en: "exhausted", ipa: "/ɪɡˈzɔːstɪd/", vi: "kiệt sức", pic: "😩" },
          { en: "rewarding", ipa: "/rɪˈwɔːdɪŋ/", vi: "bổ ích, đáng làm", pic: "🎁" },
          { en: "overcome", ipa: "/ˌəʊvəˈkʌm/", vi: "vượt qua", pic: "🚧" }
        ],
        sentences: [
          { en: "Have you ever gone camping? – Yes, I have. It was a memorable adventure.", vi: "Bạn đã bao giờ đi cắm trại chưa? – Rồi. Đó là một chuyến phiêu lưu đáng nhớ." },
          { en: "What is the most embarrassing thing that has happened to you? – I once fell over on stage.", vi: "Chuyện xấu hổ nhất từng xảy ra với bạn là gì? – Có lần mình bị ngã trên sân khấu." },
          { en: "How did you feel after the volunteer trip? – I was exhausted, but it was really rewarding.", vi: "Bạn thấy thế nào sau chuyến tình nguyện? – Mình kiệt sức nhưng nó thật sự bổ ích." }
        ],
        grammar: [
          { q: "I ___ to Phong Nha Cave twice.", options: ["have been", "was", "am", "have went"], answer: 0, explain: "Trải nghiệm tính đến hiện tại, có số lần (twice) → hiện tại hoàn thành: have been." },
          { q: "She ___ a hot-air balloon last summer.", options: ["rode", "has ridden", "rides", "has rode"], answer: 0, explain: "Có thời gian xác định trong quá khứ (last summer) → quá khứ đơn: rode." },
          { q: "Have you ever ___ sushi?", options: ["eaten", "ate", "eat", "eating"], answer: 0, explain: "Have you ever + V3 (quá khứ phân từ): eat → eaten." },
          { q: "We have known each other ___ we were in grade 6.", options: ["since", "for", "ago", "already"], answer: 0, explain: "since + mốc thời gian / mệnh đề; for + khoảng thời gian." }
        ] },
      { id: "gs9-u06", title: "Vietnamese lifestyle: then and now", vi: "Lối sống Việt Nam: xưa và nay", icon: "🛖",
        words: [
          { en: "extended family", ipa: "/ɪkˌstendɪd ˈfæməli/", vi: "đại gia đình (nhiều thế hệ)", pic: "👨‍👩‍👧‍👦" },
          { en: "nuclear family", ipa: "/ˌnjuːkliə ˈfæməli/", vi: "gia đình hạt nhân (bố mẹ và con)", pic: "👪" },
          { en: "thatched house", ipa: "/ˌθætʃt ˈhaʊs/", vi: "nhà mái tranh", pic: "🛖" },
          { en: "tram", ipa: "/træm/", vi: "tàu điện (chạy trên phố)", pic: "🚋" },
          { en: "street vendor", ipa: "/ˈstriːt vendə/", vi: "người bán hàng rong", pic: "🛒" },
          { en: "generation gap", ipa: "/ˌdʒenəˈreɪʃn ɡæp/", vi: "khoảng cách thế hệ", pic: "👵" },
          { en: "fashionable", ipa: "/ˈfæʃnəbl/", vi: "hợp thời trang", pic: "👗" },
          { en: "modernise", ipa: "/ˈmɒdənaɪz/", vi: "hiện đại hoá", pic: "🏗️" }
        ],
        sentences: [
          { en: "How did people travel in Ha Noi in the past? – They used to travel by tram.", vi: "Ngày xưa người Hà Nội đi lại bằng gì? – Họ từng đi tàu điện." },
          { en: "Did your grandparents live in an extended family? – Yes, three generations lived under one roof.", vi: "Ông bà bạn có sống trong đại gia đình không? – Có, ba thế hệ sống chung một nhà." },
          { en: "What has changed in your hometown? – Many thatched houses have been replaced by modern ones.", vi: "Quê bạn đã thay đổi gì? – Nhiều nhà tranh đã được thay bằng nhà hiện đại." }
        ],
        grammar: [
          { q: "My grandmother enjoys ___ about her childhood.", options: ["talking", "to talk", "talk", "talked"], answer: 0, explain: "enjoy + V-ing." },
          { q: "Many young people decide ___ in nuclear families.", options: ["to live", "living", "live", "lived"], answer: 0, explain: "decide + to V." },
          { q: "People in the past ___ water from village wells.", options: ["used to get", "use to get", "used to getting", "were used get"], answer: 0, explain: "used to + V: thói quen trong quá khứ nay không còn." },
          { q: "Many families now avoid ___ meals separately; they try to eat together at weekends.", options: ["having", "to have", "have", "had"], answer: 0, explain: "avoid + V-ing." }
        ] },
      { id: "gs9-u07", title: "Natural wonders of the world", vi: "Kỳ quan thiên nhiên thế giới", icon: "🏞️",
        words: [
          { en: "cave", ipa: "/keɪv/", vi: "hang động", pic: "🦇" },
          { en: "waterfall", ipa: "/ˈwɔːtəfɔːl/", vi: "thác nước", pic: "🏞️" },
          { en: "volcano", ipa: "/vɒlˈkeɪnəʊ/", vi: "núi lửa", pic: "🌋" },
          { en: "desert", ipa: "/ˈdezət/", vi: "sa mạc", pic: "🏜️" },
          { en: "glacier", ipa: "/ˈɡlæsiə/", vi: "sông băng", pic: "🧊" },
          { en: "island", ipa: "/ˈaɪlənd/", vi: "hòn đảo", pic: "🏝️" },
          { en: "breathtaking", ipa: "/ˈbreθteɪkɪŋ/", vi: "đẹp ngoạn mục", pic: "😮" },
          { en: "landscape", ipa: "/ˈlændskeɪp/", vi: "phong cảnh", pic: "🖼️" }
        ],
        sentences: [
          { en: "What did the tour guide say about Son Doong? – She said it was the largest cave in the world.", vi: "Hướng dẫn viên nói gì về Sơn Đoòng? – Cô ấy nói đó là hang động lớn nhất thế giới." },
          { en: "Have you ever seen a volcano? – No, but I'd love to visit one in Indonesia.", vi: "Bạn đã bao giờ nhìn thấy núi lửa chưa? – Chưa, nhưng mình rất muốn đến một ngọn ở Indonesia." },
          { en: "Why is Ha Long Bay a natural wonder? – Because its landscape is breathtaking.", vi: "Vì sao vịnh Hạ Long là kỳ quan thiên nhiên? – Vì phong cảnh ở đó đẹp ngoạn mục." }
        ],
        grammar: [
          { q: "Minh said that he ___ the waterfall the day before.", options: ["had visited", "visits", "has visited", "will visit"], answer: 0, explain: "Câu tường thuật: quá khứ đơn (visited) lùi thành quá khứ hoàn thành (had visited); yesterday → the day before." },
          { q: "She said she ___ to climb the volcano the next week.", options: ["was going", "is going", "goes", "will go"], answer: 0, explain: "Tường thuật lùi thì: am/is going → was going; next week → the next week." },
          { q: "The guide told us that the island ___ very beautiful.", options: ["was", "is being", "be", "were"], answer: 0, explain: "Tường thuật lùi thì: is → was (chủ ngữ số ít)." },
          { q: "Lan said, \"I can see the glacier.\" → Lan said that she ___ see the glacier.", options: ["could", "can", "may", "will"], answer: 0, explain: "Tường thuật: can → could." }
        ] },
      { id: "gs9-u08", title: "Tourism", vi: "Du lịch", icon: "✈️",
        words: [
          { en: "package tour", ipa: "/ˈpækɪdʒ tʊə/", vi: "chuyến du lịch trọn gói", pic: "📦" },
          { en: "tour guide", ipa: "/ˈtʊə ɡaɪd/", vi: "hướng dẫn viên du lịch", pic: "🚩" },
          { en: "itinerary", ipa: "/aɪˈtɪnərəri/", vi: "lịch trình chuyến đi", pic: "🗺️" },
          { en: "accommodation", ipa: "/əˌkɒməˈdeɪʃn/", vi: "chỗ ở", pic: "🏨" },
          { en: "souvenir", ipa: "/ˌsuːvəˈnɪə/", vi: "quà lưu niệm", pic: "🎁" },
          { en: "destination", ipa: "/ˌdestɪˈneɪʃn/", vi: "điểm đến", pic: "📍" },
          { en: "sightseeing", ipa: "/ˈsaɪtsiːɪŋ/", vi: "việc ngắm cảnh, tham quan", pic: "📸" },
          { en: "ecotourism", ipa: "/ˈiːkəʊtʊərɪzəm/", vi: "du lịch sinh thái", pic: "🌿" }
        ],
        sentences: [
          { en: "Do you prefer a package tour or a self-guided tour? – I prefer a self-guided tour because it's more flexible.", vi: "Bạn thích tour trọn gói hay tự túc? – Mình thích tự túc vì linh hoạt hơn." },
          { en: "What did the tourist ask you? – She asked me where she could buy souvenirs.", vi: "Vị khách hỏi bạn gì? – Cô ấy hỏi mình có thể mua quà lưu niệm ở đâu." },
          { en: "Which destination would you recommend? – I'd recommend Hoi An for its old town.", vi: "Bạn gợi ý điểm đến nào? – Mình gợi ý Hội An vì có phố cổ." }
        ],
        grammar: [
          { q: "The tourist asked me where the bus station ___.", options: ["was", "is it", "was it", "were"], answer: 0, explain: "Câu hỏi tường thuật không đảo ngữ và lùi thì: where the bus station was." },
          { q: "She asked us ___ we had booked our accommodation.", options: ["if", "that", "what", "do"], answer: 0, explain: "Tường thuật câu hỏi Yes/No dùng if/whether." },
          { q: "He asked me how long I ___ in Da Nang.", options: ["would stay", "will I stay", "would I stay", "stay"], answer: 0, explain: "Câu hỏi tường thuật: will → would, trật tự S + V (I would stay)." },
          { q: "The guide asked us ___ we wanted to go sightseeing in the afternoon.", options: ["whether", "that", "which", "what"], answer: 0, explain: "whether = if, dùng khi tường thuật câu hỏi Yes/No." }
        ] },
      { id: "gs9-u09", title: "World Englishes", vi: "Các biến thể tiếng Anh trên thế giới", icon: "🌐",
        words: [
          { en: "native speaker", ipa: "/ˌneɪtɪv ˈspiːkə/", vi: "người bản ngữ", pic: "🗣️" },
          { en: "official language", ipa: "/əˌfɪʃl ˈlæŋɡwɪdʒ/", vi: "ngôn ngữ chính thức", pic: "📜" },
          { en: "accent", ipa: "/ˈæksənt/", vi: "giọng, ngữ điệu vùng miền", pic: "🎙️" },
          { en: "fluent", ipa: "/ˈfluːənt/", vi: "trôi chảy, lưu loát", pic: "💬" },
          { en: "bilingual", ipa: "/ˌbaɪˈlɪŋɡwəl/", vi: "song ngữ", pic: "🔤" },
          { en: "dictionary", ipa: "/ˈdɪkʃənri/", vi: "từ điển", pic: "📕" },
          { en: "pronunciation", ipa: "/prəˌnʌnsiˈeɪʃn/", vi: "cách phát âm", pic: "👄" },
          { en: "translate", ipa: "/trænsˈleɪt/", vi: "dịch", pic: "🔁" }
        ],
        sentences: [
          { en: "In which countries is English an official language? – In Singapore, India and the Philippines, for example.", vi: "Tiếng Anh là ngôn ngữ chính thức ở nước nào? – Ví dụ như Singapore, Ấn Độ và Philippines." },
          { en: "How can I become a fluent English speaker? – Practise speaking every day and don't be afraid of mistakes.", vi: "Làm sao để nói tiếng Anh trôi chảy? – Luyện nói mỗi ngày và đừng sợ mắc lỗi." },
          { en: "Who is the girl that speaks with an Australian accent? – She's an exchange student who came last month.", vi: "Cô gái nói giọng Úc là ai vậy? – Đó là học sinh trao đổi đến từ tháng trước." }
        ],
        grammar: [
          { q: "The teacher ___ teaches us English comes from Canada.", options: ["who", "which", "whom", "whose"], answer: 0, explain: "who thay cho người, làm chủ ngữ trong mệnh đề quan hệ." },
          { q: "This is the dictionary ___ I bought in London.", options: ["which", "who", "whose", "where"], answer: 0, explain: "which/that thay cho vật. Ở đây có thể lược bỏ vì làm tân ngữ." },
          { q: "English is a language ___ is spoken all over the world.", options: ["that", "who", "whom", "where"], answer: 0, explain: "that thay cho vật (a language), làm chủ ngữ." },
          { q: "Do you know the boy ___ mother teaches French at our school?", options: ["whose", "who", "which", "that"], answer: 0, explain: "whose + danh từ chỉ sự sở hữu: whose mother = mẹ của cậu ấy." }
        ] },
      { id: "gs9-u10", title: "Planet Earth", vi: "Hành tinh Trái Đất", icon: "🌍",
        words: [
          { en: "habitat", ipa: "/ˈhæbɪtæt/", vi: "môi trường sống", pic: "🌳" },
          { en: "species", ipa: "/ˈspiːʃiːz/", vi: "loài", pic: "🐾" },
          { en: "endangered", ipa: "/ɪnˈdeɪndʒəd/", vi: "có nguy cơ tuyệt chủng", pic: "🐼" },
          { en: "ecosystem", ipa: "/ˈiːkəʊsɪstəm/", vi: "hệ sinh thái", pic: "🌿" },
          { en: "climate change", ipa: "/ˈklaɪmət tʃeɪndʒ/", vi: "biến đổi khí hậu", pic: "🌡️" },
          { en: "rainforest", ipa: "/ˈreɪnfɒrɪst/", vi: "rừng mưa nhiệt đới", pic: "🌴" },
          { en: "extinct", ipa: "/ɪkˈstɪŋkt/", vi: "tuyệt chủng", pic: "🦖" },
          { en: "atmosphere", ipa: "/ˈætməsfɪə/", vi: "bầu khí quyển", pic: "☁️" }
        ],
        sentences: [
          { en: "Why are many species endangered? – Because their habitats are being destroyed.", vi: "Vì sao nhiều loài có nguy cơ tuyệt chủng? – Vì môi trường sống của chúng đang bị phá huỷ." },
          { en: "What can we do to fight climate change? – We can plant trees and save energy.", vi: "Ta có thể làm gì để chống biến đổi khí hậu? – Ta có thể trồng cây và tiết kiệm năng lượng." },
          { en: "Where do orangutans live? – They live in the rainforests of Borneo, which are disappearing fast.", vi: "Đười ươi sống ở đâu? – Chúng sống trong rừng mưa ở Borneo, nơi đang biến mất nhanh chóng." }
        ],
        grammar: [
          { q: "The Amazon, ___ is the largest rainforest, is home to millions of species.", options: ["which", "that", "who", "where"], answer: 0, explain: "Mệnh đề quan hệ không xác định (có dấu phẩy) thay cho vật dùng which, không dùng that." },
          { q: "David Attenborough, ___ has made many nature films, loves wildlife.", options: ["who", "that", "which", "whose"], answer: 0, explain: "Mệnh đề không xác định thay cho người dùng who, không dùng that." },
          { q: "Mount Everest, ___ is the highest mountain on Earth, attracts many climbers.", options: ["which", "who", "whom", "that"], answer: 0, explain: "Thay cho vật trong mệnh đề có dấu phẩy → which." },
          { q: "Ha Long Bay, ___ we visited last year, is a natural wonder.", options: ["which", "where", "who", "that"], answer: 0, explain: "Làm tân ngữ của 'visited' → which (mệnh đề không xác định không được lược bỏ đại từ)." }
        ] },
      { id: "gs9-u11", title: "Electronic devices", vi: "Thiết bị điện tử", icon: "📱",
        words: [
          { en: "smartphone", ipa: "/ˈsmɑːtfəʊn/", vi: "điện thoại thông minh", pic: "📱" },
          { en: "laptop", ipa: "/ˈlæptɒp/", vi: "máy tính xách tay", pic: "💻" },
          { en: "tablet", ipa: "/ˈtæblət/", vi: "máy tính bảng", pic: "📲" },
          { en: "smartwatch", ipa: "/ˈsmɑːtwɒtʃ/", vi: "đồng hồ thông minh", pic: "⌚" },
          { en: "headphones", ipa: "/ˈhedfəʊnz/", vi: "tai nghe", pic: "🎧" },
          { en: "charger", ipa: "/ˈtʃɑːdʒə/", vi: "bộ sạc", pic: "🔌" },
          { en: "digital camera", ipa: "/ˌdɪdʒɪtl ˈkæmərə/", vi: "máy ảnh kỹ thuật số", pic: "📷" },
          { en: "printer", ipa: "/ˈprɪntə/", vi: "máy in", pic: "🖨️" }
        ],
        sentences: [
          { en: "What do you use your tablet for? – I use it to read e-books and watch online lessons.", vi: "Bạn dùng máy tính bảng để làm gì? – Mình dùng để đọc sách điện tử và xem bài giảng trực tuyến." },
          { en: "What did your mum tell you? – She told me to turn off my phone before bedtime.", vi: "Mẹ bạn dặn gì? – Mẹ bảo mình tắt điện thoại trước giờ ngủ." },
          { en: "Can a smartwatch help you stay healthy? – Yes, it counts my steps and checks my heart rate.", vi: "Đồng hồ thông minh có giúp bạn khoẻ hơn không? – Có, nó đếm bước chân và đo nhịp tim của mình." }
        ],
        grammar: [
          { q: "The teacher told us ___ our phones during the test.", options: ["not to use", "don't use", "not using", "to not using"], answer: 0, explain: "Tường thuật mệnh lệnh phủ định: tell sb not to V." },
          { q: "My dad asked me ___ the printer for him.", options: ["to fix", "fix", "fixing", "fixed"], answer: 0, explain: "Tường thuật lời yêu cầu: ask sb to V." },
          { q: "She advised me ___ a new charger.", options: ["to buy", "buying", "buy", "bought"], answer: 0, explain: "advise sb to V = khuyên ai làm gì." },
          { q: "\"Please turn down the volume,\" Mum said to me. → Mum ___ me to turn down the volume.", options: ["asked", "said", "talked", "spoke"], answer: 0, explain: "Tường thuật lời đề nghị: ask sb to V. 'said' không đi trực tiếp với tân ngữ chỉ người + to V." }
        ] },
      { id: "gs9-u12", title: "Career choices", vi: "Lựa chọn nghề nghiệp", icon: "💼",
        words: [
          { en: "career", ipa: "/kəˈrɪə/", vi: "sự nghiệp, nghề nghiệp", pic: "💼" },
          { en: "mechanic", ipa: "/məˈkænɪk/", vi: "thợ cơ khí", pic: "🔧" },
          { en: "surgeon", ipa: "/ˈsɜːdʒən/", vi: "bác sĩ phẫu thuật", pic: "🩺" },
          { en: "architect", ipa: "/ˈɑːkɪtekt/", vi: "kiến trúc sư", pic: "📐" },
          { en: "tailor", ipa: "/ˈteɪlə/", vi: "thợ may", pic: "🧵" },
          { en: "vocational school", ipa: "/vəʊˈkeɪʃənl skuːl/", vi: "trường dạy nghề", pic: "🏫" },
          { en: "salary", ipa: "/ˈsæləri/", vi: "tiền lương", pic: "💰" },
          { en: "qualification", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", vi: "bằng cấp, trình độ", pic: "🎓" }
        ],
        sentences: [
          { en: "What do you want to be in the future? – I want to be an architect because I love drawing buildings.", vi: "Sau này bạn muốn làm nghề gì? – Mình muốn làm kiến trúc sư vì thích vẽ các toà nhà." },
          { en: "Why did your brother choose a vocational school? – Because he wanted to become a mechanic quickly.", vi: "Sao anh bạn chọn trường nghề? – Vì anh ấy muốn sớm trở thành thợ cơ khí." },
          { en: "Is a high salary the most important thing? – No, although it matters, I care more about my passion.", vi: "Lương cao có phải điều quan trọng nhất không? – Không, dù nó quan trọng, mình quan tâm đến đam mê hơn." }
        ],
        grammar: [
          { q: "___ the job is tiring, she loves being a nurse.", options: ["Although", "Despite", "Because", "In spite of"], answer: 0, explain: "Although + mệnh đề (S + V); despite / in spite of + danh từ / V-ing." },
          { q: "___ his low salary, he enjoys working as a tailor.", options: ["Despite", "Although", "Even though", "Because"], answer: 0, explain: "Despite + cụm danh từ (his low salary)." },
          { q: "In spite of ___ hard, he didn't pass the exam to the medical school.", options: ["studying", "he studied", "study", "to study"], answer: 0, explain: "In spite of + V-ing / danh từ." },
          { q: "She became an architect ___ her parents wanted her to be a doctor.", options: ["even though", "despite", "in spite of", "so"], answer: 0, explain: "even though + mệnh đề, diễn tả sự tương phản." }
        ] }
    ]
  },
  6: {
    name: "Lớp 6",
    book: "Tiếng Anh 6 – Global Success",
    desc: "12 Unit · từ vựng, mẫu câu và ngữ pháp đầu cấp THCS",
    icon: "📗",
    units: [
      { id: "gs6-u01", title: "My new school", vi: "Trường mới của em", icon: "🏫",
        words: [
          { en: "compass", ipa: "/ˈkʌmpəs/", vi: "com-pa", pic: "🧭" },
          { en: "calculator", ipa: "/ˈkælkjuleɪtə/", vi: "máy tính cầm tay", pic: "🧮" },
          { en: "uniform", ipa: "/ˈjuːnɪfɔːm/", vi: "đồng phục", pic: "👔" },
          { en: "pencil sharpener", ipa: "/ˈpensl ˌʃɑːpnə/", vi: "gọt bút chì", pic: "✏️" },
          { en: "school bag", ipa: "/ˈskuːl bæɡ/", vi: "cặp sách", pic: "🎒" },
          { en: "textbook", ipa: "/ˈtekstbʊk/", vi: "sách giáo khoa", pic: "📚" },
          { en: "playground", ipa: "/ˈpleɪɡraʊnd/", vi: "sân chơi", pic: "🛝" },
          { en: "classmate", ipa: "/ˈklɑːsmeɪt/", vi: "bạn cùng lớp", pic: "🧑‍🤝‍🧑" }
        ],
        sentences: [
          { en: "What subjects do you have today? – I have maths, English and science.", vi: "Hôm nay bạn có những môn gì? – Mình có toán, tiếng Anh và khoa học." },
          { en: "Do you wear a uniform at your new school? – Yes, we wear it every day.", vi: "Ở trường mới bạn có mặc đồng phục không? – Có, ngày nào bọn mình cũng mặc." },
          { en: "What are you doing now? – I'm doing my homework with my classmate.", vi: "Bây giờ bạn đang làm gì? – Mình đang làm bài tập với bạn cùng lớp." }
        ],
        grammar: [
          { q: "My brother ___ to school by bike every day.", options: ["goes", "go", "is going", "going"], answer: 0, explain: "Thói quen hằng ngày → hiện tại đơn; chủ ngữ số ít thêm -es: goes." },
          { q: "Look! The students ___ football in the playground.", options: ["are playing", "play", "plays", "played"], answer: 0, explain: "'Look!' → hành động đang xảy ra → hiện tại tiếp diễn." },
          { q: "___ you have a new compass? – Yes, I do.", options: ["Do", "Does", "Are", "Is"], answer: 0, explain: "Chủ ngữ 'you' → câu hỏi hiện tại đơn dùng Do." },
          { q: "We ___ English on Monday and Thursday.", options: ["study", "studies", "studying", "are study"], answer: 0, explain: "Lịch học cố định → hiện tại đơn; 'we' → study." }
        ] },
      { id: "gs6-u02", title: "My house", vi: "Ngôi nhà của em", icon: "🏠",
        words: [
          { en: "living room", ipa: "/ˈlɪvɪŋ ruːm/", vi: "phòng khách", pic: "🛋️" },
          { en: "kitchen", ipa: "/ˈkɪtʃɪn/", vi: "nhà bếp", pic: "🍳" },
          { en: "bathroom", ipa: "/ˈbɑːθruːm/", vi: "phòng tắm", pic: "🛁" },
          { en: "bedroom", ipa: "/ˈbedruːm/", vi: "phòng ngủ", pic: "🛏️" },
          { en: "fridge", ipa: "/frɪdʒ/", vi: "tủ lạnh", pic: "🧊" },
          { en: "lamp", ipa: "/læmp/", vi: "đèn bàn", pic: "💡" },
          { en: "cupboard", ipa: "/ˈkʌbəd/", vi: "tủ chén, tủ đựng đồ", pic: "🗄️" },
          { en: "apartment", ipa: "/əˈpɑːtmənt/", vi: "căn hộ", pic: "🏢" }
        ],
        sentences: [
          { en: "Where do you live? – I live in an apartment in the city centre.", vi: "Bạn sống ở đâu? – Mình sống ở một căn hộ ở trung tâm thành phố." },
          { en: "How many rooms are there in your house? – There are five rooms.", vi: "Nhà bạn có mấy phòng? – Có năm phòng." },
          { en: "Where is the lamp? – It's next to the bed in my bedroom.", vi: "Cái đèn ở đâu? – Nó ở cạnh giường trong phòng ngủ của mình." }
        ],
        grammar: [
          { q: "There ___ two bedrooms in my house.", options: ["are", "is", "am", "be"], answer: 0, explain: "two bedrooms số nhiều → There are." },
          { q: "The cat is ___ the sofa and the table.", options: ["between", "next", "in front", "behind of"], answer: 0, explain: "between A and B = ở giữa A và B." },
          { q: "This is my ___ room. It's very big.", options: ["parents'", "parent's", "parents", "parent"], answer: 0, explain: "Sở hữu cách của danh từ số nhiều tận cùng -s: parents' (chỉ thêm dấu ')." },
          { q: "Is there a fridge in the kitchen? – Yes, there ___.", options: ["is", "are", "isn't", "aren't"], answer: 0, explain: "Trả lời 'Is there...?' khẳng định: Yes, there is." }
        ] },
      { id: "gs6-u03", title: "My friends", vi: "Bạn bè của em", icon: "👫",
        words: [
          { en: "creative", ipa: "/kriˈeɪtɪv/", vi: "sáng tạo", pic: "🎨" },
          { en: "kind", ipa: "/kaɪnd/", vi: "tốt bụng", pic: "💖" },
          { en: "clever", ipa: "/ˈklevə/", vi: "thông minh, khéo léo", pic: "🧠" },
          { en: "funny", ipa: "/ˈfʌni/", vi: "vui tính", pic: "😂" },
          { en: "confident", ipa: "/ˈkɒnfɪdənt/", vi: "tự tin", pic: "😎" },
          { en: "hard-working", ipa: "/ˌhɑːdˈwɜːkɪŋ/", vi: "chăm chỉ", pic: "📝" },
          { en: "curious", ipa: "/ˈkjʊəriəs/", vi: "tò mò, ham tìm hiểu", pic: "🔍" },
          { en: "friendly", ipa: "/ˈfrendli/", vi: "thân thiện", pic: "🤝" }
        ],
        sentences: [
          { en: "What does your best friend look like? – She has long black hair and big eyes.", vi: "Bạn thân của bạn trông thế nào? – Cậu ấy có tóc đen dài và mắt to." },
          { en: "What is he like? – He's kind and very funny.", vi: "Cậu ấy là người thế nào? – Cậu ấy tốt bụng và rất vui tính." },
          { en: "What are you doing this weekend? – I'm visiting my grandparents on Sunday.", vi: "Cuối tuần này bạn làm gì? – Mình sẽ về thăm ông bà vào Chủ nhật." }
        ],
        grammar: [
          { q: "My best friend ___ short curly hair.", options: ["has", "have", "is", "are"], answer: 0, explain: "Miêu tả ngoại hình dùng have/has; chủ ngữ số ít → has." },
          { q: "Mai ___ very creative. She draws beautiful pictures.", options: ["is", "has", "are", "have"], answer: 0, explain: "Miêu tả tính cách dùng be + tính từ: is creative." },
          { q: "We ___ a picnic in the park next Sunday.", options: ["are having", "has", "is having", "having"], answer: 0, explain: "Kế hoạch đã sắp xếp trong tương lai gần → hiện tại tiếp diễn." },
          { q: "What ___ Nam doing now? – He's reading a book.", options: ["is", "are", "does", "do"], answer: 0, explain: "Hiện tại tiếp diễn, chủ ngữ số ít → is." }
        ] },
      { id: "gs6-u04", title: "My neighbourhood", vi: "Khu phố của em", icon: "🏘️",
        words: [
          { en: "cathedral", ipa: "/kəˈθiːdrəl/", vi: "nhà thờ lớn", pic: "⛪" },
          { en: "temple", ipa: "/ˈtempl/", vi: "đền, chùa", pic: "🛕" },
          { en: "railway station", ipa: "/ˈreɪlweɪ ˌsteɪʃn/", vi: "ga tàu hoả", pic: "🚉" },
          { en: "square", ipa: "/skweə/", vi: "quảng trường", pic: "⛲" },
          { en: "art gallery", ipa: "/ˈɑːt ˌɡæləri/", vi: "phòng tranh", pic: "🖼️" },
          { en: "crossroads", ipa: "/ˈkrɒsrəʊdz/", vi: "ngã tư", pic: "🚦" },
          { en: "noisy", ipa: "/ˈnɔɪzi/", vi: "ồn ào", pic: "🔊" },
          { en: "peaceful", ipa: "/ˈpiːsfl/", vi: "yên bình", pic: "🕊️" }
        ],
        sentences: [
          { en: "What is your neighbourhood like? – It's quiet and peaceful.", vi: "Khu phố của bạn thế nào? – Nó yên tĩnh và thanh bình." },
          { en: "Excuse me, where is the railway station? – Go straight and turn left at the crossroads.", vi: "Xin lỗi, ga tàu ở đâu ạ? – Đi thẳng rồi rẽ trái ở ngã tư." },
          { en: "Is the city noisier than the countryside? – Yes, it's much noisier.", vi: "Thành phố có ồn hơn nông thôn không? – Có, ồn hơn nhiều." }
        ],
        grammar: [
          { q: "The city is ___ than my village.", options: ["noisier", "noisy", "noisiest", "more noisy"], answer: 0, explain: "Tính từ 2 âm tiết tận cùng -y: noisy → noisier than." },
          { q: "This street is ___ than that one.", options: ["narrower", "more narrow", "narrowest", "narrow"], answer: 0, explain: "narrow → narrower (so sánh hơn)." },
          { q: "The art gallery is ___ interesting than the museum.", options: ["more", "most", "much", "very"], answer: 0, explain: "Tính từ dài: more + adj + than." },
          { q: "My neighbourhood is ___ than yours.", options: ["better", "gooder", "more good", "best"], answer: 0, explain: "good → better (bất quy tắc)." }
        ] },
      { id: "gs6-u05", title: "Natural wonders of Viet Nam", vi: "Kỳ quan thiên nhiên Việt Nam", icon: "⛰️",
        words: [
          { en: "mountain", ipa: "/ˈmaʊntən/", vi: "ngọn núi", pic: "⛰️" },
          { en: "waterfall", ipa: "/ˈwɔːtəfɔːl/", vi: "thác nước", pic: "🏞️" },
          { en: "cave", ipa: "/keɪv/", vi: "hang động", pic: "🦇" },
          { en: "island", ipa: "/ˈaɪlənd/", vi: "hòn đảo", pic: "🏝️" },
          { en: "beach", ipa: "/biːtʃ/", vi: "bãi biển", pic: "🏖️" },
          { en: "forest", ipa: "/ˈfɒrɪst/", vi: "khu rừng", pic: "🌲" },
          { en: "desert", ipa: "/ˈdezət/", vi: "sa mạc", pic: "🏜️" },
          { en: "river", ipa: "/ˈrɪvə/", vi: "dòng sông", pic: "🚣" }
        ],
        sentences: [
          { en: "What can we see in Ha Long Bay? – We can see thousands of islands and caves.", vi: "Ở vịnh Hạ Long có thể ngắm gì? – Có thể ngắm hàng nghìn hòn đảo và hang động." },
          { en: "What must we bring for the trip? – We must bring a hat and some water.", vi: "Chuyến đi phải mang gì? – Phải mang mũ và ít nước." },
          { en: "Can I swim near the waterfall? – No, you mustn't. It's dangerous.", vi: "Mình bơi gần thác được không? – Không, không được. Nguy hiểm lắm." }
        ],
        grammar: [
          { q: "You ___ bring a raincoat. It often rains in the forest.", options: ["must", "mustn't", "musts", "to must"], answer: 0, explain: "must + V: phải làm gì." },
          { q: "You ___ throw rubbish on the beach.", options: ["mustn't", "must", "should to", "don't must"], answer: 0, explain: "mustn't + V: không được làm gì (cấm)." },
          { q: "We need some ___ for the trip.", options: ["water", "waters", "a water", "an water"], answer: 0, explain: "water là danh từ không đếm được, không thêm -s, không dùng a/an." },
          { q: "There are many ___ in Ha Long Bay.", options: ["islands", "island", "an island", "a island"], answer: 0, explain: "many + danh từ đếm được số nhiều." }
        ] },
      { id: "gs6-u06", title: "Our Tet holiday", vi: "Ngày Tết của chúng ta", icon: "🧧",
        words: [
          { en: "lucky money", ipa: "/ˌlʌki ˈmʌni/", vi: "tiền lì xì", pic: "🧧" },
          { en: "firework", ipa: "/ˈfaɪəwɜːk/", vi: "pháo hoa", pic: "🎆" },
          { en: "peach flower", ipa: "/ˈpiːtʃ ˌflaʊə/", vi: "hoa đào", pic: "🌸" },
          { en: "apricot blossom", ipa: "/ˈeɪprɪkɒt ˌblɒsəm/", vi: "hoa mai", pic: "🌼" },
          { en: "sticky rice", ipa: "/ˌstɪki ˈraɪs/", vi: "gạo nếp, xôi", pic: "🍙" },
          { en: "celebrate", ipa: "/ˈselɪbreɪt/", vi: "ăn mừng, tổ chức", pic: "🎉" },
          { en: "relative", ipa: "/ˈrelətɪv/", vi: "họ hàng", pic: "👪" },
          { en: "decorate", ipa: "/ˈdekəreɪt/", vi: "trang trí", pic: "🎀" }
        ],
        sentences: [
          { en: "What do you do at Tet? – I visit my relatives and get lucky money.", vi: "Tết bạn làm gì? – Mình đi thăm họ hàng và được lì xì." },
          { en: "What should we do before Tet? – We should clean and decorate our house.", vi: "Trước Tết chúng ta nên làm gì? – Nên dọn dẹp và trang trí nhà cửa." },
          { en: "Do you watch fireworks on New Year's Eve? – Yes, we watch them at the lake.", vi: "Đêm giao thừa bạn có xem pháo hoa không? – Có, nhà mình xem ở hồ." }
        ],
        grammar: [
          { q: "Children ___ say bad words at Tet.", options: ["shouldn't", "should", "shoulds", "don't should"], answer: 0, explain: "shouldn't + V: không nên làm gì." },
          { q: "We ___ wear new clothes on the first day of Tet.", options: ["should", "shouldn't", "should to", "shoulding"], answer: 0, explain: "should + V: nên làm gì." },
          { q: "Would you like ___ banh chung?", options: ["some", "any", "a", "many"], answer: 0, explain: "Câu mời dùng some (Would you like some...?)." },
          { q: "We don't have ___ peach flowers this year.", options: ["any", "some", "a", "an"], answer: 0, explain: "Câu phủ định dùng any." }
        ] },
      { id: "gs6-u07", title: "Television", vi: "Truyền hình", icon: "📺",
        words: [
          { en: "channel", ipa: "/ˈtʃænl/", vi: "kênh truyền hình", pic: "📡" },
          { en: "cartoon", ipa: "/kɑːˈtuːn/", vi: "phim hoạt hình", pic: "🐭" },
          { en: "programme", ipa: "/ˈprəʊɡræm/", vi: "chương trình", pic: "📺" },
          { en: "comedy", ipa: "/ˈkɒmədi/", vi: "phim hài", pic: "🤡" },
          { en: "game show", ipa: "/ˈɡeɪm ʃəʊ/", vi: "trò chơi truyền hình", pic: "🎯" },
          { en: "weather forecast", ipa: "/ˈweðə ˌfɔːkɑːst/", vi: "dự báo thời tiết", pic: "🌦️" },
          { en: "viewer", ipa: "/ˈvjuːə/", vi: "người xem", pic: "👀" },
          { en: "documentary", ipa: "/ˌdɒkjuˈmentri/", vi: "phim tài liệu", pic: "🎥" }
        ],
        sentences: [
          { en: "What is your favourite TV programme? – It's a cartoon about two clever cats.", vi: "Chương trình TV yêu thích của bạn là gì? – Một phim hoạt hình về hai chú mèo thông minh." },
          { en: "When is the weather forecast on? – It's on at seven o'clock.", vi: "Dự báo thời tiết chiếu lúc nào? – Lúc bảy giờ." },
          { en: "Why do you like game shows? – Because they're exciting and I can learn a lot.", vi: "Sao bạn thích trò chơi truyền hình? – Vì chúng hấp dẫn và mình học được nhiều điều." }
        ],
        grammar: [
          { q: "___ do you watch TV? – In the evening.", options: ["When", "What", "Who", "How many"], answer: 0, explain: "Hỏi thời gian → When." },
          { q: "I like cartoons, ___ my sister likes comedies.", options: ["but", "and", "so", "because"], answer: 0, explain: "but nối hai ý trái ngược." },
          { q: "The programme was boring, ___ I turned off the TV.", options: ["so", "but", "or", "because"], answer: 0, explain: "so chỉ kết quả: nên." },
          { q: "___ channel do you like best? – VTV7.", options: ["Which", "Where", "Who", "How"], answer: 0, explain: "Which + danh từ: hỏi chọn cái nào." }
        ] },
      { id: "gs6-u08", title: "Sports and games", vi: "Thể thao và trò chơi", icon: "⚽",
        words: [
          { en: "football", ipa: "/ˈfʊtbɔːl/", vi: "bóng đá", pic: "⚽" },
          { en: "badminton", ipa: "/ˈbædmɪntən/", vi: "cầu lông", pic: "🏸" },
          { en: "swimming", ipa: "/ˈswɪmɪŋ/", vi: "bơi lội", pic: "🏊" },
          { en: "karate", ipa: "/kəˈrɑːti/", vi: "võ karate", pic: "🥋" },
          { en: "chess", ipa: "/tʃes/", vi: "cờ vua", pic: "♟️" },
          { en: "cycling", ipa: "/ˈsaɪklɪŋ/", vi: "đạp xe", pic: "🚴" },
          { en: "table tennis", ipa: "/ˈteɪbl ˌtenɪs/", vi: "bóng bàn", pic: "🏓" },
          { en: "marathon", ipa: "/ˈmærəθən/", vi: "cuộc chạy ma-ra-tông", pic: "🏃" }
        ],
        sentences: [
          { en: "What sports do you play? – I play badminton and table tennis.", vi: "Bạn chơi môn thể thao nào? – Mình chơi cầu lông và bóng bàn." },
          { en: "Did you watch the football match last night? – Yes, I did. It was exciting.", vi: "Tối qua bạn có xem trận bóng không? – Có. Trận đấu rất hấp dẫn." },
          { en: "How often do you go swimming? – Twice a week.", vi: "Bạn đi bơi bao lâu một lần? – Mỗi tuần hai lần." }
        ],
        grammar: [
          { q: "I ___ chess with my dad last Sunday.", options: ["played", "play", "plays", "playing"], answer: 0, explain: "last Sunday → quá khứ đơn: played." },
          { q: "___ you go cycling yesterday? – Yes, I did.", options: ["Did", "Do", "Were", "Are"], answer: 0, explain: "Câu hỏi quá khứ đơn với động từ thường: Did + S + V?" },
          { q: "___ late for the match! Hurry up!", options: ["Don't be", "Not be", "Don't", "Be not"], answer: 0, explain: "Câu mệnh lệnh phủ định: Don't + V." },
          { q: "We ___ the marathon last year. It was hard.", options: ["ran", "run", "runs", "running"], answer: 0, explain: "run → ran (bất quy tắc)." }
        ] },
      { id: "gs6-u09", title: "Cities of the world", vi: "Các thành phố trên thế giới", icon: "🌆",
        words: [
          { en: "capital", ipa: "/ˈkæpɪtl/", vi: "thủ đô", pic: "🏛️" },
          { en: "landmark", ipa: "/ˈlændmɑːk/", vi: "địa danh nổi tiếng", pic: "📍" },
          { en: "tower", ipa: "/ˈtaʊə/", vi: "toà tháp", pic: "🗼" },
          { en: "palace", ipa: "/ˈpæləs/", vi: "cung điện", pic: "🏰" },
          { en: "bridge", ipa: "/brɪdʒ/", vi: "cây cầu", pic: "🌉" },
          { en: "postcard", ipa: "/ˈpəʊstkɑːd/", vi: "bưu thiếp", pic: "💌" },
          { en: "exciting", ipa: "/ɪkˈsaɪtɪŋ/", vi: "thú vị, sôi động", pic: "🎢" },
          { en: "rainy", ipa: "/ˈreɪni/", vi: "có mưa, nhiều mưa", pic: "☔" }
        ],
        sentences: [
          { en: "What is the capital of Japan? – It's Tokyo.", vi: "Thủ đô của Nhật Bản là gì? – Là Tô-ky-ô." },
          { en: "What is London famous for? – It's famous for Big Ben and Tower Bridge.", vi: "Luân Đôn nổi tiếng về gì? – Nổi tiếng với tháp Big Ben và cầu Tháp." },
          { en: "Which is the biggest city in Viet Nam? – Ho Chi Minh City is the biggest.", vi: "Thành phố nào lớn nhất Việt Nam? – Thành phố Hồ Chí Minh lớn nhất." }
        ],
        grammar: [
          { q: "Tokyo is the ___ city I have ever visited.", options: ["busiest", "busier", "busy", "most busy"], answer: 0, explain: "So sánh nhất của tính từ tận cùng -y: busy → the busiest." },
          { q: "This postcard is mine. That one is ___.", options: ["yours", "your", "you", "you're"], answer: 0, explain: "Đại từ sở hữu đứng một mình: yours (= your postcard)." },
          { q: "Sydney is famous for ___ opera house.", options: ["its", "it's", "it", "their"], answer: 0, explain: "Tính từ sở hữu của 'it' là its (không có dấu ')." },
          { q: "Bangkok is one of the ___ cities in Asia.", options: ["most exciting", "more exciting", "excitingest", "exciting"], answer: 0, explain: "one of the + so sánh nhất + danh từ số nhiều; tính từ dài → the most exciting." }
        ] },
      { id: "gs6-u10", title: "Our houses in the future", vi: "Ngôi nhà tương lai", icon: "🏡",
        words: [
          { en: "solar energy", ipa: "/ˌsəʊlər ˈenədʒi/", vi: "năng lượng mặt trời", pic: "☀️" },
          { en: "dishwasher", ipa: "/ˈdɪʃwɒʃə/", vi: "máy rửa bát", pic: "🍽️" },
          { en: "washing machine", ipa: "/ˈwɒʃɪŋ məˌʃiːn/", vi: "máy giặt", pic: "🧺" },
          { en: "wireless TV", ipa: "/ˌwaɪələs tiː ˈviː/", vi: "TV không dây", pic: "📺" },
          { en: "UFO", ipa: "/ˌjuː ef ˈəʊ/", vi: "đĩa bay", pic: "🛸" },
          { en: "houseboat", ipa: "/ˈhaʊsbəʊt/", vi: "nhà thuyền", pic: "⛵" },
          { en: "skyscraper", ipa: "/ˈskaɪskreɪpə/", vi: "nhà chọc trời", pic: "🏢" },
          { en: "appliance", ipa: "/əˈplaɪəns/", vi: "đồ gia dụng", pic: "🔌" }
        ],
        sentences: [
          { en: "Where will you live in the future? – I will live in a houseboat on the sea.", vi: "Sau này bạn sẽ sống ở đâu? – Mình sẽ sống trên một nhà thuyền ngoài biển." },
          { en: "What will your house have? – It will have a robot and a wireless TV.", vi: "Nhà bạn sẽ có gì? – Nó sẽ có rô-bốt và TV không dây." },
          { en: "Will your house use solar energy? – It might. It's clean and cheap.", vi: "Nhà bạn sẽ dùng năng lượng mặt trời chứ? – Có thể. Nó sạch và rẻ." }
        ],
        grammar: [
          { q: "In the future, robots ___ do all the housework.", options: ["will", "are", "did", "was"], answer: 0, explain: "Dự đoán tương lai: will + V." },
          { q: "We ___ live on the Moon one day, but I'm not sure.", options: ["might", "must", "should", "did"], answer: 0, explain: "might + V: có thể (không chắc chắn)." },
          { q: "Our future house ___ be on the sea.", options: ["will", "will to", "wills", "is will"], answer: 0, explain: "will + V nguyên mẫu (không có 'to')." },
          { q: "I think people ___ use cars in 2100. They will fly.", options: ["won't", "will", "don't will", "aren't"], answer: 0, explain: "Phủ định của will là won't (will not)." }
        ] },
      { id: "gs6-u11", title: "Our greener world", vi: "Thế giới xanh hơn", icon: "🌱",
        words: [
          { en: "recycle", ipa: "/ˌriːˈsaɪkl/", vi: "tái chế", pic: "♻️" },
          { en: "reuse", ipa: "/ˌriːˈjuːz/", vi: "tái sử dụng", pic: "🔄" },
          { en: "reduce", ipa: "/rɪˈdjuːs/", vi: "giảm bớt", pic: "📉" },
          { en: "rubbish", ipa: "/ˈrʌbɪʃ/", vi: "rác", pic: "🗑️" },
          { en: "plastic bag", ipa: "/ˌplæstɪk ˈbæɡ/", vi: "túi ni-lông", pic: "🛍️" },
          { en: "environment", ipa: "/ɪnˈvaɪrənmənt/", vi: "môi trường", pic: "🌍" },
          { en: "pollution", ipa: "/pəˈluːʃn/", vi: "sự ô nhiễm", pic: "🏭" },
          { en: "litter", ipa: "/ˈlɪtə/", vi: "xả rác", pic: "🚯" }
        ],
        sentences: [
          { en: "What can we do to protect the environment? – We can reduce, reuse and recycle.", vi: "Ta làm gì để bảo vệ môi trường? – Ta có thể giảm thiểu, tái sử dụng và tái chế." },
          { en: "What will happen if we use too many plastic bags? – The environment will be polluted.", vi: "Điều gì xảy ra nếu ta dùng quá nhiều túi ni-lông? – Môi trường sẽ bị ô nhiễm." },
          { en: "Do you recycle at home? – Yes, we put paper and bottles in a separate bin.", vi: "Nhà bạn có tái chế không? – Có, nhà mình để giấy và chai lọ vào thùng riêng." }
        ],
        grammar: [
          { q: "If we plant more trees, the air ___ cleaner.", options: ["will be", "is", "was", "be"], answer: 0, explain: "Câu điều kiện loại 1: If + hiện tại đơn, will + V." },
          { q: "If you ___ rubbish, you will make the park dirty.", options: ["throw", "will throw", "threw", "throwing"], answer: 0, explain: "Mệnh đề If dùng hiện tại đơn." },
          { q: "I have ___ old bottle. I can reuse it as a vase.", options: ["an", "a", "the", "some"], answer: 0, explain: "an đứng trước từ bắt đầu bằng nguyên âm: an old bottle." },
          { q: "___ environment is very important to us.", options: ["The", "A", "An", "Some"], answer: 0, explain: "the environment: môi trường (cái duy nhất, xác định)." }
        ] },
      { id: "gs6-u12", title: "Robots", vi: "Rô-bốt", icon: "🤖",
        words: [
          { en: "robot", ipa: "/ˈrəʊbɒt/", vi: "rô-bốt", pic: "🤖" },
          { en: "recognise", ipa: "/ˈrekəɡnaɪz/", vi: "nhận ra", pic: "👁️" },
          { en: "guard", ipa: "/ɡɑːd/", vi: "canh gác, bảo vệ", pic: "💂" },
          { en: "lift", ipa: "/lɪft/", vi: "nâng lên", pic: "🏋️" },
          { en: "feeling", ipa: "/ˈfiːlɪŋ/", vi: "cảm xúc", pic: "❤️" },
          { en: "space station", ipa: "/ˈspeɪs ˌsteɪʃn/", vi: "trạm vũ trụ", pic: "🛰️" },
          { en: "iron", ipa: "/ˈaɪən/", vi: "là (ủi) quần áo", pic: "👕" },
          { en: "teaching robot", ipa: "/ˈtiːtʃɪŋ ˌrəʊbɒt/", vi: "rô-bốt dạy học", pic: "👩‍🏫" }
        ],
        sentences: [
          { en: "What can your robot do? – It can clean the floor and water the plants.", vi: "Rô-bốt của bạn làm được gì? – Nó có thể lau sàn và tưới cây." },
          { en: "Could robots talk fifty years ago? – No, they couldn't.", vi: "Năm mươi năm trước rô-bốt nói được không? – Không, chúng không nói được." },
          { en: "What kind of robot would you like to have? – I'd like a teaching robot to help me with English.", vi: "Bạn muốn có loại rô-bốt nào? – Mình muốn có rô-bốt dạy học để giúp mình học tiếng Anh." }
        ],
        grammar: [
          { q: "Robots ___ recognise our faces now.", options: ["can", "could", "cans", "can to"], answer: 0, explain: "can + V: khả năng ở hiện tại." },
          { q: "My grandfather ___ swim when he was five.", options: ["could", "can", "cans", "could to"], answer: 0, explain: "could + V: khả năng trong quá khứ (when he was five)." },
          { q: "Robots ___ understand our feelings yet.", options: ["can't", "can", "couldn't to", "don't can"], answer: 0, explain: "can't + V: không thể (ở hiện tại)." },
          { q: "I'd like ___ a robot to do my homework.", options: ["to have", "having", "have", "has"], answer: 0, explain: "would like + to V." }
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
  "gs4-u01": ["l6A2EFkjXq4", "Maple Leaf Learning"],
  "gs4-u02": ["0Yq_rztquuU", "Dream English Kids"],
  "gs4-u03": ["36n93jvjkDs", "Dream English Kids"],
  "gs4-u04": ["v608v42dKeI", "Dream English Kids"],
  "gs4-u05": ["e6J63bCyuwU", "English Tree"],
  "gs4-u06": ["2i4CbCINjWA", "English Singsing"],
  "gs4-u07": ["JoDm0RC5gk8", "Fun Kids English"],
  "gs4-u08": ["AnZxeX_8mVk", "English Singsing"],
  "gs4-u09": ["Fe9bnYRzFvk", "The Singing Walrus"],
  "gs4-u10": ["B9Pl9wPOaN8", "Little Fox"],
  "gs4-u11": ["ZSQA-V9ybpo", "Planet Pop"],
  "gs4-u12": ["mHwz6ceMNCg", "Fun Kids English"],
  "gs4-u13": ["7zCNjzTEOeI", "English Tree"],
  "gs4-u16": ["KBL5aXSJTlE", "Super Simple Songs"],
  "gs4-u17": ["KhLDO5wH4Yc", "Little Songs"],
  "gs4-u18": ["xERTESWbqhU", "Maple Leaf Learning"],
  "gs4-u19": ["H0xZ9DThon0", "English Singsing"],
  "gs4-u20": ["g5T5lRwehnk", "English Singsing"],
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
