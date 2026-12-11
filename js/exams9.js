// Ngân hàng đề Lớp 9 (Tiếng Anh 9 – Global Success), soạn mới theo chủ đề từng Unit, cùng khuôn G8_BANK.
// Bài nghe/đọc (listen_tf, listen_mc, cloze, reading) có u là mảng Unit; các câu lẻ có u là số Unit.
window.G9_BANK = { pron: [], stress: [], vocab: [], comm: [], listen_tf: [], listen_mc: [], cloze: [], reading: [], error: [], rewrite: [], reorder: [], clues: [], talk: {} };
function g9add(u, o) {
  const B = window.G9_BANK;
  for (const k of Object.keys(o)) for (const x of o[k]) B[k].push({ u: ["listen_tf", "listen_mc", "cloze", "reading"].includes(k) ? [u] : u, ...x });
}

// ---------- Unit 1. Local community ----------
g9add(1, {
  pron: [
    { opts: ["h[ea]lth", "br[ea]d", "h[ea]vy", "t[ea]ch"], ans: 3 },
    { opts: ["c[a]rve", "p[a]rk", "m[a]rket", "c[a]re"], ans: 3 },
    { opts: ["work[ed]", "help[ed]", "pass[ed]", "need[ed]"], ans: 3 },
    { opts: ["craft[s]", "shop[s]", "street[s]", "job[s]"], ans: 3 }
  ],
  stress: [
    { opts: ["pottery", "basket", "suburb", "facility"], ans: 3 },
    { opts: ["community", "delivery", "attraction", "volunteer"], ans: 3 },
    { opts: ["museum", "workshop", "market", "garden"], ans: 0 },
    { opts: ["firefighter", "police", "library", "neighbour"], ans: 1 }
  ],
  vocab: [
    { q: "My village is famous for its ___ such as bamboo baskets and conical hats.", options: ["handicrafts", "skyscrapers", "facilities", "firefighters"], answer: 0, explain: "handicrafts = đồ thủ công (giỏ tre, nón lá)." },
    { q: "A ___ is a person who makes beautiful things by hand.", options: ["craftsman", "mechanic", "surgeon", "tour guide"], answer: 0, explain: "craftsman = thợ thủ công, làm đồ bằng tay." },
    { q: "Our neighbourhood has good ___ such as a library, a sports centre and a park.", options: ["facilities", "artisans", "suburbs", "handicrafts"], answer: 0, explain: "facilities = cơ sở vật chất, tiện ích công cộng." },
    { q: "Could you tell me ___ to get to the pottery village?", options: ["how", "what", "who", "which"], answer: 0, explain: "how to get to = cách đi đến." },
    { q: "I can't decide ___ souvenir to buy for my aunt.", options: ["which", "how", "where", "why"], answer: 0, explain: "which + danh từ + to V: which souvenir to buy = mua món quà nào." },
    { q: "The volunteers take care ___ the community garden every morning.", options: ["of", "for", "after", "with"], answer: 0, explain: "take care of = chăm sóc." },
    { q: "When I grow up, I want to ___ my parents' pottery business.", options: ["take over", "take off", "take after", "take in"], answer: 0, explain: "take over = tiếp quản (công việc kinh doanh)." },
    { q: "Thanks to volunteers, the streets in our ___ are always clean.", options: ["community", "communicate", "communication", "communal"], answer: 0, explain: "Sau 'our' cần danh từ: community = cộng đồng." }
  ],
  comm: [
    { q: "Lan: \"Could you show me how to make this paper fan?\" – Nam: \"___\"", options: ["Sure. Let me show you.", "No, thanks.", "You're welcome.", "Not at all."], answer: 0, explain: "Đáp lại lời nhờ giúp: Sure. Let me show you." },
    { q: "Tourist: \"Excuse me, where can I buy some handmade souvenirs?\" – Mai: \"___\"", options: ["There's a craft shop at the end of this street.", "Yes, I can.", "I'm a craftsman.", "It's very expensive."], answer: 0, explain: "Câu hỏi 'where' → trả lời về nơi chốn." },
    { q: "Minh: \"What a beautiful vase you made!\" – Hoa: \"___\"", options: ["Thank you. I'm glad you like it.", "Yes, I do.", "Don't mention it.", "Never mind."], answer: 0, explain: "Đáp lại lời khen: Thank you. I'm glad you like it." }
  ],
  error: [
    { s: "Can you tell me {A:where} {B:buying} {C:the} handmade baskets {D:in this town}?", ans: "B", fix: "to buy", explain: "Sau từ để hỏi (where) dùng to V: where to buy." },
    { s: "The artisans {A:in my village} {B:have passed} their skills {C:up} {D:to their children}.", ans: "C", fix: "down", explain: "pass down = truyền lại cho thế hệ sau." },
    { s: "There {A:are} many {B:facility} {C:in} our {D:neighbourhood}.", ans: "B", fix: "facilities", explain: "many + danh từ số nhiều: facilities." }
  ],
  rewrite: [
    { q: "My grandmother taught me how I should weave baskets.", cue: "My grandmother taught me how", a: ["My grandmother taught me how to weave baskets."] },
    { q: "I don't know what I should say to the tourists.", cue: "I don't know what", a: ["I don't know what to say to the tourists.", "I do not know what to say to the tourists."] },
    { q: "Mr Tuan started this pottery workshop in 2010.", cue: "Mr Tuan set", a: ["Mr Tuan set up this pottery workshop in 2010."] },
    { q: "Nam looks after his younger brother after school.", cue: "Nam takes", a: ["Nam takes care of his younger brother after school."] }
  ],
  reorder: [
    { s: "My village is famous for its traditional pottery." },
    { s: "Could you tell me where to buy conical hats?" },
    { s: "Volunteers often look after the elderly in our community." }
  ],
  clues: [
    { c: "I / not know / how / make / paper lanterns.", a: ["I don't know how to make paper lanterns.", "I do not know how to make paper lanterns."] },
    { c: "The artisans / pass down / their skills / their children.", a: ["The artisans pass down their skills to their children.", "The artisans pass their skills down to their children."] },
    { c: "Our neighbourhood / have / many / useful / facilities.", a: ["Our neighbourhood has many useful facilities."] }
  ],
  listen_tf: [
    { lines: [
      "Nam: Hi Mai! How was your weekend? I heard you went to Bat Trang.",
      "Mai: Yes, I went there with my class on Sunday. It's a pottery village about fifteen kilometres from the centre of Ha Noi.",
      "Nam: What did you do there?",
      "Mai: An old artisan showed us how to make a bowl on a potter's wheel. He has been making pottery for over forty years.",
      "Nam: Wow! Did you make anything yourself?",
      "Mai: I made a small vase, but it wasn't very round. The artisan said I could paint it and take it home next week, after it is fired in the kiln.",
      "Nam: That sounds fun. I'd like to go there with my family one day."
    ], items: [
      { s: "Mai visited Bat Trang with her class on Sunday.", a: true },
      { s: "Bat Trang is about fifty kilometres from the centre of Ha Noi.", a: false },
      { s: "The artisan has been making pottery for more than forty years.", a: true },
      { s: "Mai's vase was perfectly round.", a: false },
      { s: "Mai can take her vase home next week.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Reporter: Today we're talking to Mr Hung, a firefighter in our district. Mr Hung, how long have you worked as a firefighter?",
      "Mr Hung: For twelve years. I joined the fire station when I was twenty-three.",
      "Reporter: What do you do when there is no fire?",
      "Mr Hung: We check our equipment every morning and visit schools to teach students about fire safety.",
      "Reporter: What is the most important advice for families?",
      "Mr Hung: Never leave cooking unattended, and keep a small fire extinguisher in the kitchen.",
      "Reporter: Thank you. And what do you like most about your job?",
      "Mr Hung: Helping people in my community. It makes me feel useful every day."
    ], items: [
      { q: "How long has Mr Hung worked as a firefighter?", options: ["Ten years", "Twelve years", "Twenty years", "Twenty-three years"], answer: 1 },
      { q: "What do the firefighters do every morning?", options: ["Visit schools", "Clean the street", "Check their equipment", "Cook breakfast"], answer: 2 },
      { q: "Why do they visit schools?", options: ["To teach fire safety", "To find new firefighters", "To repair the buildings", "To sell fire extinguishers"], answer: 0 },
      { q: "Where should families keep a small fire extinguisher?", options: ["In the bedroom", "In the garage", "In the living room", "In the kitchen"], answer: 3 },
      { q: "What does Mr Hung like most about his job?", options: ["The high salary", "Helping people in his community", "Driving the fire engine", "Working at night"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "Many villages in Viet Nam are famous for their traditional {1}. In these places, skilful artisans make beautiful products such as silk, pottery and bamboo baskets. They usually learn their skills from their parents and grandparents, and then they pass them {2} to their children. Today, craft villages also {3} many tourists, who come to watch the artisans at work and buy souvenirs. However, some young people are not interested in learning the crafts, so the villages are trying to find new ways {4} keep them alive.", blanks: [
      { options: ["handicrafts", "skyscrapers", "facilities", "suburbs"], answer: 0 },
      { options: ["up", "down", "off", "over"], answer: 1 },
      { options: ["attract", "attraction", "attractive", "attracting"], answer: 0 },
      { options: ["for", "to", "of", "with"], answer: 1 }
    ] }
  ],
  reading: [
    { text: "Every Saturday morning, a group of students in Thanh Xuan district gather at the community centre to help their neighbourhood. The idea started two years ago when Linh, a ninth-grader, noticed that the small park near her house was full of rubbish. She asked her classmates to join her, and soon more than thirty teenagers became volunteers. Now they not only clean the park but also teach younger children to read, help elderly people with their shopping, and repair old bicycles for poor students. Local shops support the group by giving them free drinks and tools. Linh says volunteering has made her more confident and responsible. \"I used to be shy, but now I can talk to anyone,\" she explains. The group plans to open a small library at the community centre next year, where everyone can borrow books for free.", items: [
      { q: "What is the passage mainly about?", options: ["A new park in Thanh Xuan", "A group of teenage volunteers", "How to repair bicycles", "A famous library"], answer: 1 },
      { q: "Why did Linh start the group?", options: ["The park near her house was dirty.", "Her teacher asked her to.", "She wanted to earn money.", "She needed a new bicycle."], answer: 0 },
      { q: "How many teenagers are in the group now?", options: ["Fewer than ten", "About twenty", "More than thirty", "Exactly two"], answer: 2 },
      { q: "Which activity is NOT mentioned in the passage?", options: ["Teaching children to read", "Helping old people shop", "Repairing bicycles", "Cooking meals for the poor"], answer: 3 },
      { q: "The word 'confident' is closest in meaning to ___.", options: ["sure of yourself", "tired", "lazy", "angry"], answer: 0 },
      { q: "What does the group plan to do next year?", options: ["Clean another park", "Open a small library", "Sell old books", "Build a new community centre"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 2. City life ----------
g9add(2, {
  pron: [
    { opts: ["cr[ow]ded", "t[ow]n", "d[ow]ntown", "kn[ow]"], ans: 3 },
    { opts: ["m[e]tro", "b[e]tter", "c[e]ntre", "th[e]se"], ans: 3 },
    { opts: ["[c]ity", "[c]entre", "[c]ycle", "[c]rowded"], ans: 3 },
    { opts: ["stopp[ed]", "watch[ed]", "visit[ed]", "fix[ed]"], ans: 2 }
  ],
  stress: [
    { opts: ["skyscraper", "pollution", "convenient", "polluted"], ans: 0 },
    { opts: ["metro", "traffic", "crowded", "downtown"], ans: 3 },
    { opts: ["entertainment", "cosmopolitan", "population", "communication"], ans: 3 },
    { opts: ["noisy", "modern", "exciting", "busy"], ans: 2 }
  ],
  vocab: [
    { q: "There are many ___ in the city centre; some of them have more than fifty floors.", options: ["skyscrapers", "villages", "orchards", "paddy fields"], answer: 0, explain: "skyscrapers = nhà chọc trời, nhiều tầng." },
    { q: "We were late because we got stuck in a ___ on the way to school.", options: ["traffic jam", "metro", "skyscraper", "suburb"], answer: 0, explain: "get stuck in a traffic jam = bị kẹt xe." },
    { q: "Ho Chi Minh City is a ___ city with people from many different countries.", options: ["cosmopolitan", "peaceful", "rural", "quiet"], answer: 0, explain: "cosmopolitan = mang tính quốc tế, nhiều người nước ngoài." },
    { q: "Living near a supermarket is very ___ for my family.", options: ["convenient", "crowded", "polluted", "noisy"], answer: 0, explain: "convenient = tiện lợi." },
    { q: "The air in big cities is getting ___ because of the traffic.", options: ["more and more polluted", "polluted and polluted", "most polluted", "the more polluted"], answer: 0, explain: "So sánh kép với tính từ dài: more and more + adj." },
    { q: "The more people move to the city, ___ the streets become.", options: ["the more crowded", "more crowded", "the most crowded", "crowded"], answer: 0, explain: "The + so sánh hơn ..., the + so sánh hơn ..." },
    { q: "The metro is ___ than taking a taxi.", options: ["cheaper", "cheap", "cheapest", "more cheap"], answer: 0, explain: "cheap là tính từ ngắn → cheaper than." },
    { q: "Cities offer a lot of ___ such as cinemas, theatres and shopping malls.", options: ["entertainment", "entertain", "entertaining", "entertainer"], answer: 0, explain: "Sau 'a lot of' cần danh từ: entertainment = sự giải trí." }
  ],
  comm: [
    { q: "Mai: \"Do you think city life is better than country life?\" – Tom: \"___\"", options: ["Yes, there are more things to do in the city.", "No, thanks.", "That's right, I'm from Ha Noi.", "I'm sorry to hear that."], answer: 0, explain: "Trả lời câu hỏi ý kiến bằng quan điểm và lý do." },
    { q: "Tourist: \"How can I get to the Opera House?\" – Nam: \"___\"", options: ["Take the metro and get off at the second stop.", "It's very beautiful.", "Yes, you can.", "It was built in 1911."], answer: 0, explain: "Câu hỏi 'How can I get to...?' → chỉ đường." },
    { q: "Linh: \"The traffic is terrible today!\" – Hoa: \"___\"", options: ["I agree. We should leave home earlier.", "You're welcome.", "Good idea.", "Me neither."], answer: 0, explain: "Đồng tình với một nhận xét: I agree." }
  ],
  error: [
    { s: "Life in {A:the city} is getting {B:more expensive and expensive} {C:every} {D:year}.", ans: "B", fix: "more and more expensive", explain: "So sánh kép với tính từ dài: more and more expensive." },
    { s: "The {A:bigger} the city is, {B:the most} {C:polluted} the air {D:becomes}.", ans: "B", fix: "the more", explain: "Cấu trúc the + so sánh hơn..., the + so sánh hơn... → the more polluted." },
    { s: "My new flat {A:is} {B:more near} {C:to} the metro station {D:than} my old one.", ans: "B", fix: "nearer", explain: "near là tính từ ngắn → nearer." }
  ],
  rewrite: [
    { q: "The city is becoming busier. It happens every year.", cue: "The city is becoming busier and", a: ["The city is becoming busier and busier every year."] },
    { q: "If the city grows bigger, the traffic becomes worse.", cue: "The bigger", a: ["The bigger the city grows, the worse the traffic becomes."] },
    { q: "The bus is not as fast as the metro.", cue: "The metro is", a: ["The metro is faster than the bus."] },
    { q: "Living in the city is more expensive than living in the countryside.", cue: "Living in the countryside is", a: ["Living in the countryside is cheaper than living in the city.", "Living in the countryside is less expensive than living in the city."] }
  ],
  reorder: [
    { s: "The streets are getting more and more crowded." },
    { s: "Taking the metro is faster than going by bus." },
    { s: "There are many entertainment facilities in big cities." }
  ],
  clues: [
    { c: "Air pollution / get / bad / and / bad / in big cities.", a: ["Air pollution is getting worse and worse in big cities.", "Air pollution gets worse and worse in big cities."] },
    { c: "The / early / we / leave, / the / soon / we / arrive.", a: ["The earlier we leave, the sooner we arrive.", "The earlier we leave, the sooner we will arrive."] },
    { c: "Ha Noi / be / more / crowded / than / my hometown.", a: ["Ha Noi is more crowded than my hometown."] }
  ],
  listen_tf: [
    { lines: [
      "Tom: Hi Lan! I've just moved to Ho Chi Minh City with my parents. Everything is so busy here.",
      "Lan: Welcome! How do you go to school every day?",
      "Tom: My dad drives me, but there are always traffic jams, so it takes about forty-five minutes.",
      "Lan: You should try the new metro. It only takes me twenty minutes from my flat to the city centre.",
      "Tom: Really? Is it expensive?",
      "Lan: Not at all. A ticket for students is cheaper than a bus ticket on some routes. The trains are also clean and air-conditioned.",
      "Tom: Great! I'll try it tomorrow. The more I explore the city, the more I like it."
    ], items: [
      { s: "Tom has just moved to Ho Chi Minh City.", a: true },
      { s: "Tom goes to school by bus.", a: false },
      { s: "It takes Tom about forty-five minutes to get to school.", a: true },
      { s: "Lan's trip on the metro takes more than half an hour.", a: false },
      { s: "Tom likes the city more as he explores it.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Guide: Good morning, everyone. Welcome to our city tour. Today we will visit three famous places in the city centre.",
      "Guide: First, we'll go to the Opera House, which was built more than a hundred years ago.",
      "Guide: After that, we'll walk along the river to the night market. It opens at five p.m., so we'll only see the stalls being set up.",
      "Guide: Then we'll have lunch at a street food restaurant. You can try banh mi and fresh spring rolls there.",
      "Guide: In the afternoon, we'll go to the top of the tallest skyscraper in the city. From the sixty-eighth floor, you can see the whole city.",
      "Guide: Please stay together because the streets are very crowded. The tour will finish at four thirty."
    ], items: [
      { q: "How many places will they visit on the tour?", options: ["Two", "Three", "Four", "Five"], answer: 1 },
      { q: "What is said about the Opera House?", options: ["It is the tallest building.", "It opens at five p.m.", "It is over a hundred years old.", "It sells street food."], answer: 2 },
      { q: "What food can the tourists try for lunch?", options: ["Pho and noodles", "Banh mi and spring rolls", "Pizza and pasta", "Rice and fish"], answer: 1 },
      { q: "Which floor of the skyscraper will they go to?", options: ["The 18th", "The 48th", "The 60th", "The 68th"], answer: 3 },
      { q: "When will the tour finish?", options: ["At 4:30", "At 5:00", "At 3:30", "At 6:00"], answer: 0 }
    ] }
  ],
  cloze: [
    { text: "More and more young people are moving from the countryside to big cities. Cities offer better jobs, good schools and a lot of {1}, such as shopping malls, cinemas and parks. However, city life also has some disadvantages. The streets are often {2}, especially during rush hour, and traffic jams can last for hours. The air is also {3} polluted than in the countryside. To solve these problems, many cities are building metro lines and planting more trees. The more people use public transport, {4} the air will become.", blanks: [
      { options: ["entertainment", "entertain", "entertaining", "entertainer"], answer: 0 },
      { options: ["crowded", "peaceful", "empty", "quiet"], answer: 0 },
      { options: ["more", "most", "much", "many"], answer: 0 },
      { options: ["the cleaner", "cleaner", "the cleanest", "clean"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Singapore is often described as one of the most liveable cities in the world. Although it is a small island with more than five million people, it does not feel overcrowded. One reason is its excellent public transport system. The MRT, Singapore's metro, connects almost every part of the city, and trains arrive every few minutes. Because owning a car is very expensive, most people prefer to travel by train or bus. Singapore is also famous for being a \"city in a garden\". There are green parks, rooftop gardens and even plants growing on the walls of skyscrapers. These help to keep the air fresh and the temperature cooler. Finally, the city is very clean and safe, so people can walk around even late at night. Many other cities in Asia are now learning from Singapore's example.", items: [
      { q: "What is the passage mainly about?", options: ["Why Singapore is a great place to live", "The history of Singapore", "How to buy a car in Singapore", "Problems of big cities"], answer: 0 },
      { q: "How many people live in Singapore?", options: ["Fewer than one million", "About two million", "More than five million", "Fifty million"], answer: 2 },
      { q: "Why do most people in Singapore not drive cars?", options: ["The roads are too narrow.", "Cars are very expensive to own.", "They are not allowed to drive.", "There are no petrol stations."], answer: 1 },
      { q: "The word 'connects' is closest in meaning to ___.", options: ["links", "separates", "closes", "builds"], answer: 0 },
      { q: "According to the passage, plants on buildings help to ___.", options: ["make the city noisier", "keep the air fresh", "attract more cars", "make buildings taller"], answer: 1 },
      { q: "What can be inferred about Singapore?", options: ["It is dangerous at night.", "Other cities see it as a good model.", "Its metro is very slow.", "It has very few parks."], answer: 1 }
    ] }
  ]
});

// ---------- Unit 3. Healthy living for teens ----------
g9add(3, {
  pron: [
    { opts: ["str[e]ss", "h[e]lp", "m[e]ntal", "r[e]lax"], ans: 3 },
    { opts: ["r[ou]tine", "f[oo]d", "sch[oo]l", "g[oo]d"], ans: 3 },
    { opts: ["d[ie]t", "qu[ie]t", "fr[ie]nd", "sc[ie]nce"], ans: 2 },
    { opts: ["relax[ed]", "stress[ed]", "focus[ed]", "manag[ed]"], ans: 3 }
  ],
  stress: [
    { opts: ["nutrition", "priority", "accomplish", "exercise"], ans: 3 },
    { opts: ["healthy", "balance", "routine", "workout"], ans: 2 },
    { opts: ["deadline", "relax", "stressful", "schedule"], ans: 1 },
    { opts: ["vegetable", "energy", "pressure", "delicious"], ans: 3 }
  ],
  vocab: [
    { q: "I have to finish this project before Friday. That's the ___.", options: ["deadline", "routine", "workout", "priority"], answer: 0, explain: "deadline = hạn chót." },
    { q: "Getting enough sleep should be your top ___ before exams.", options: ["priority", "deadline", "nutrition", "workout"], answer: 0, explain: "top priority = việc ưu tiên hàng đầu." },
    { q: "Good ___ is important for teenagers because their bodies are still growing.", options: ["nutrition", "pollution", "accent", "salary"], answer: 0, explain: "nutrition = dinh dưỡng." },
    { q: "If you feel stressed, you ___ talk to your parents or teachers.", options: ["should", "shouldn't", "mustn't", "would"], answer: 0, explain: "should + V: lời khuyên trong câu điều kiện loại 1." },
    { q: "If you don't sleep enough, you ___ feel tired in class.", options: ["may", "may to", "mays", "maying"], answer: 0, explain: "may + V nguyên mẫu: có thể (khả năng xảy ra)." },
    { q: "You ___ eat so much junk food if you want to stay healthy.", options: ["shouldn't", "should", "must", "can"], answer: 0, explain: "Khuyên không nên: shouldn't + V." },
    { q: "Making a to-do list helps me ___ my tasks on time.", options: ["accomplish", "accomplishment", "accomplished", "accomplishing"], answer: 0, explain: "help sb + V nguyên mẫu: accomplish = hoàn thành." },
    { q: "My daily ___ includes jogging, studying and reading before bed.", options: ["routine", "deadline", "priority", "nutrition"], answer: 0, explain: "daily routine = thói quen hằng ngày." }
  ],
  comm: [
    { q: "Nam: \"I'm so stressed about the exam next week.\" – Mai: \"___\"", options: ["Don't worry. Let's study together.", "Congratulations!", "That's a great idea.", "You're welcome."], answer: 0, explain: "Động viên bạn khi lo lắng: Don't worry." },
    { q: "Hoa: \"How often do you work out?\" – Minh: \"___\"", options: ["Three times a week.", "For two hours.", "At the gym.", "With my brother."], answer: 0, explain: "How often → tần suất: three times a week." },
    { q: "Lan: \"Should I drink coffee to stay awake?\" – Doctor: \"___\"", options: ["No, you'd better get enough sleep instead.", "Yes, please.", "Here you are.", "It doesn't matter."], answer: 0, explain: "Lời khuyên của bác sĩ: you'd better + V." }
  ],
  error: [
    { s: "If you {A:want} to stay healthy, you {B:should} {C:to eat} more {D:vegetables}.", ans: "C", fix: "eat", explain: "should + V nguyên mẫu, không có 'to'." },
    { s: "If she {A:will go} to bed {B:early}, she {C:can} get up {D:on time}.", ans: "A", fix: "goes", explain: "Mệnh đề If của câu điều kiện loại 1 dùng hiện tại đơn." },
    { s: "Teenagers {A:need} {B:a balanced} diet {C:because} their bodies are still {D:grow}.", ans: "D", fix: "growing", explain: "Thì hiện tại tiếp diễn: are still growing." }
  ],
  rewrite: [
    { q: "Don't stay up late, or you will feel tired.", cue: "If you", a: ["If you stay up late, you will feel tired.", "If you stay up late, you may feel tired."] },
    { q: "It's a good idea for you to drink more water.", cue: "You should", a: ["You should drink more water."] },
    { q: "It's not a good idea to skip breakfast.", cue: "You shouldn't", a: ["You shouldn't skip breakfast.", "You should not skip breakfast."] },
    { q: "Exercise regularly and you will be fitter.", cue: "If you", a: ["If you exercise regularly, you will be fitter."] }
  ],
  reorder: [
    { s: "You should make a plan to manage your time." },
    { s: "If you exercise every day, you will feel better." },
    { s: "Teenagers need at least eight hours of sleep." }
  ],
  clues: [
    { c: "If / you / feel / stressed, / you / should / talk / your parents.", a: ["If you feel stressed, you should talk to your parents."] },
    { c: "You / not / should / eat / too much / fast food.", a: ["You should not eat too much fast food.", "You shouldn't eat too much fast food."] },
    { c: "If / she / not / sleep / enough, / she / may / feel / tired.", a: ["If she doesn't sleep enough, she may feel tired.", "If she does not sleep enough, she may feel tired."] }
  ],
  listen_tf: [
    { lines: [
      "Doctor: Hello, Minh. What's the problem?",
      "Minh: I often feel tired and I can't concentrate in class, especially in the afternoon.",
      "Doctor: What time do you usually go to bed?",
      "Minh: Around midnight. I play games on my phone after doing my homework.",
      "Doctor: That's the problem. Teenagers need eight to ten hours of sleep. If you go to bed at ten, you'll feel much better.",
      "Minh: What about breakfast? I usually skip it because I get up late.",
      "Doctor: You shouldn't skip breakfast. Eat something light, like bread and milk, and drink plenty of water during the day."
    ], items: [
      { s: "Minh often feels tired and can't concentrate in class.", a: true },
      { s: "Minh usually goes to bed at around ten o'clock.", a: false },
      { s: "Minh plays games on his phone before going to bed.", a: true },
      { s: "The doctor says teenagers need six hours of sleep.", a: false },
      { s: "The doctor advises Minh not to skip breakfast.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Teacher: Good morning, class. Today I'll give you some tips to stay healthy during exam time.",
      "Teacher: First, make a study timetable. Study for forty-five minutes, then take a ten-minute break.",
      "Teacher: Second, don't forget to exercise. Even a twenty-minute walk can help reduce stress.",
      "Teacher: Third, eat healthy snacks like fruit and nuts instead of crisps and sweets.",
      "Teacher: Finally, if you feel worried, talk to someone. Our school counsellor is in Room 105 every afternoon."
    ], items: [
      { q: "What is the talk mainly about?", options: ["How to pass the exam", "Staying healthy during exam time", "How to cook healthy food", "Sports at school"], answer: 1 },
      { q: "How long should students study before taking a break?", options: ["Ten minutes", "Twenty minutes", "Forty-five minutes", "An hour"], answer: 2 },
      { q: "How long a walk can help reduce stress?", options: ["Ten minutes", "Twenty minutes", "Forty-five minutes", "Two hours"], answer: 1 },
      { q: "Which snack does the teacher recommend?", options: ["Crisps", "Sweets", "Fruit and nuts", "Cakes"], answer: 2 },
      { q: "Where can students find the school counsellor?", options: ["In Room 105", "In Room 150", "In the library", "In the canteen"], answer: 0 }
    ] }
  ],
  cloze: [
    { text: "Many teenagers today feel stressed because of homework, exams and {1} from their parents. To stay healthy, you should first have a balanced diet with plenty of fruit and vegetables. You {2} also do some exercise every day, such as jogging, cycling or swimming. Sleep is another important {3}. If you go to bed late every night, you {4} feel tired and find it hard to focus in class. Finally, remember to take short breaks and do things you enjoy.", blanks: [
      { options: ["pressure", "press", "pressing", "pressed"], answer: 0 },
      { options: ["should", "would", "mustn't", "needn't"], answer: 0 },
      { options: ["priority", "deadline", "workout", "nutrition"], answer: 0 },
      { options: ["may", "should", "mustn't", "needn't"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Screen time has become a big part of teenagers' lives. A recent survey of 500 students in Ha Noi found that they spent an average of seven hours a day looking at screens, not including time for online lessons. Doctors warn that too much screen time can cause poor sleep, sore eyes and back pain. It may also make young people feel lonely, because they spend less time talking to friends face to face. However, experts do not say that teenagers should give up their phones. Instead, they suggest a few simple rules. For example, turn off all devices one hour before bed, keep your phone outside the bedroom, and follow the \"20-20-20 rule\": every 20 minutes, look at something 20 feet away for 20 seconds. If teenagers follow these tips, they will be able to enjoy technology without harming their health.", items: [
      { q: "What is the best title for the passage?", options: ["Teenagers and Screen Time", "How to Buy a Phone", "Online Lessons in Ha Noi", "Why Doctors Love Technology"], answer: 0 },
      { q: "How many students took part in the survey?", options: ["50", "500", "700", "5,000"], answer: 1 },
      { q: "Which problem is NOT mentioned as a result of too much screen time?", options: ["Poor sleep", "Sore eyes", "Back pain", "Bad grades"], answer: 3 },
      { q: "The word 'lonely' is closest in meaning to ___.", options: ["sad because you are alone", "very busy", "healthy", "excited"], answer: 0 },
      { q: "What do experts suggest doing one hour before bed?", options: ["Using the phone in bed", "Turning off all devices", "Doing online lessons", "Playing games"], answer: 1 },
      { q: "What is the writer's attitude towards technology?", options: ["It should be banned.", "It can be enjoyed if used wisely.", "It is completely harmless.", "Only adults should use it."], answer: 1 }
    ] }
  ]
});

// ---------- Unit 4. Remembering the past ----------
g9add(4, {
  pron: [
    { opts: ["anc[e]stor", "h[e]ritage", "pres[e]rve", "g[e]neration"], ans: 2 },
    { opts: ["[h]istorical", "[h]eritage", "[h]onest", "[h]ouse"], ans: 2 },
    { opts: ["w[or]ship", "w[or]k", "w[or]ld", "sp[or]t"], ans: 3 },
    { opts: ["play[ed]", "visit[ed]", "travell[ed]", "preserv[ed]"], ans: 1 }
  ],
  stress: [
    { opts: ["heritage", "monument", "ancestor", "historic"], ans: 3 },
    { opts: ["preserve", "worship", "custom", "village"], ans: 0 },
    { opts: ["generation", "historical", "traditional", "museum"], ans: 0 },
    { opts: ["memory", "festival", "ancient", "important"], ans: 3 }
  ],
  vocab: [
    { q: "Hue Imperial City is a World ___ Site recognised by UNESCO.", options: ["Heritage", "Habitat", "Facility", "Destination"], answer: 0, explain: "World Heritage Site = Di sản Thế giới." },
    { q: "Vietnamese people often worship their ___ at home.", options: ["ancestors", "artisans", "tourists", "neighbours"], answer: 0, explain: "worship ancestors = thờ cúng tổ tiên." },
    { q: "We must ___ our historical sites for future generations.", options: ["preserve", "destroy", "pollute", "translate"], answer: 0, explain: "preserve = bảo tồn." },
    { q: "My grandpa told me a ___ about Thanh Giong when I was small.", options: ["folk tale", "deadline", "workout", "salary"], answer: 0, explain: "folk tale = truyện dân gian." },
    { q: "When I arrived, my grandmother ___ rice cakes in the kitchen.", options: ["was making", "made", "makes", "has made"], answer: 0, explain: "Hành động đang diễn ra thì một hành động khác xen vào (arrived) → quá khứ tiếp diễn." },
    { q: "While we ___ the museum, it started to rain.", options: ["were visiting", "visited", "are visiting", "visit"], answer: 0, explain: "While + quá khứ tiếp diễn." },
    { q: "I wish I ___ in the past to see the old Ha Noi.", options: ["lived", "live", "will live", "living"], answer: 0, explain: "wish + quá khứ đơn: ước điều không có thật ở hiện tại." },
    { q: "The One Pillar Pagoda is a famous ___ site in Ha Noi.", options: ["historical", "history", "historian", "historically"], answer: 0, explain: "Trước danh từ 'site' cần tính từ: historical." }
  ],
  comm: [
    { q: "Nam: \"What were you doing at 8 p.m. yesterday?\" – Lan: \"___\"", options: ["I was watching a documentary about Hue.", "I watch TV every day.", "I'll watch a film.", "Yes, I was."], answer: 0, explain: "Hỏi bằng quá khứ tiếp diễn → trả lời bằng quá khứ tiếp diễn." },
    { q: "Mai: \"I wish I could visit the ancient town of Hoi An.\" – Tom: \"___\"", options: ["Why don't you go there this summer?", "Yes, I do.", "You're right, it's new.", "No problem."], answer: 0, explain: "Đáp lại một mong ước bằng một gợi ý." },
    { q: "Grandpa: \"Life in the past was very hard.\" – Minh: \"___\"", options: ["Really? Can you tell me more about it?", "Congratulations!", "Never mind.", "Good luck!"], answer: 0, explain: "Thể hiện sự quan tâm, muốn nghe thêm." }
  ],
  error: [
    { s: "While I {A:walked} {B:along} the old street, I {C:saw} an {D:ancient} temple.", ans: "A", fix: "was walking", explain: "While + quá khứ tiếp diễn cho hành động đang diễn ra." },
    { s: "I wish I {A:can} {B:speak} to my great-grandparents {C:about} their {D:childhood}.", ans: "A", fix: "could", explain: "wish + quá khứ: can → could." },
    { s: "We {A:must} {B:preserve} {C:our} {D:history} sites for future generations.", ans: "D", fix: "historical", explain: "Trước danh từ 'sites' cần tính từ: historical." }
  ],
  rewrite: [
    { q: "I'm sorry I don't know much about my family's history.", cue: "I wish", a: ["I wish I knew more about my family's history.", "I wish I knew much about my family's history."] },
    { q: "My grandma was cooking. Then the phone rang.", cue: "While my grandma", a: ["While my grandma was cooking, the phone rang."] },
    { q: "It's a pity I can't visit Hue this summer.", cue: "I wish", a: ["I wish I could visit Hue this summer."] },
    { q: "We were listening to the guide when the lights went out.", cue: "The lights went out while", a: ["The lights went out while we were listening to the guide."] }
  ],
  reorder: [
    { s: "We should preserve our historical sites." },
    { s: "I was reading a folk tale when my mother came home." },
    { s: "I wish I knew more about my ancestors." }
  ],
  clues: [
    { c: "At 9 p.m. / yesterday / I / watch / a film / about / Hue.", a: ["At 9 p.m. yesterday I was watching a film about Hue.", "At 9 p.m. yesterday, I was watching a film about Hue."] },
    { c: "I / wish / I / can / visit / Hoi An Ancient Town.", a: ["I wish I could visit Hoi An Ancient Town."] },
    { c: "Many people / worship / their ancestors / at home.", a: ["Many people worship their ancestors at home."] }
  ],
  listen_tf: [
    { lines: [
      "Linh: Grandpa, what was your life like when you were my age?",
      "Grandpa: Well, it was very different. We lived in a small thatched house in the village, and there was no electricity.",
      "Linh: How did you study at night?",
      "Grandpa: We used an oil lamp. My brothers and I were studying around the lamp every evening while my mother was sewing.",
      "Linh: Did you have any toys?",
      "Grandpa: Not really. We made kites from bamboo and paper, and we played folk games like tug of war.",
      "Linh: I wish I could go back in time and play with you!"
    ], items: [
      { s: "Grandpa lived in a thatched house when he was young.", a: true },
      { s: "There was electricity in his village.", a: false },
      { s: "He studied with his brothers around an oil lamp.", a: true },
      { s: "His mother was cooking while they were studying.", a: false },
      { s: "They made kites from bamboo and paper.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Guide: Welcome to the Imperial Citadel of Thang Long. This site was recognised as a World Heritage Site in 2010.",
      "Guide: For more than thirteen centuries, it was the political centre of the country.",
      "Guide: Over there you can see Doan Mon Gate, the main entrance to the palace.",
      "Guide: Archaeologists started digging here in 2002, and they found many old objects such as bowls, bricks and coins.",
      "Guide: You can see these objects in the exhibition hall. Please do not touch them.",
      "Guide: We'll spend about an hour here, and then we'll walk to the Temple of Literature."
    ], items: [
      { q: "When was the Imperial Citadel recognised as a World Heritage Site?", options: ["In 2002", "In 2010", "In 2012", "In 2020"], answer: 1 },
      { q: "For how long was it the political centre of the country?", options: ["Three centuries", "Ten centuries", "More than thirteen centuries", "Thirty years"], answer: 2 },
      { q: "What is Doan Mon Gate?", options: ["A museum", "The main entrance to the palace", "A temple", "A school"], answer: 1 },
      { q: "What did archaeologists find?", options: ["Bowls, bricks and coins", "Books and paintings", "Gold and silver", "Clothes and shoes"], answer: 0 },
      { q: "Where will the group go next?", options: ["Hoan Kiem Lake", "The One Pillar Pagoda", "The Temple of Literature", "The Opera House"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Viet Nam has a long history and many beautiful {1} sites. Some of them, such as Hue Imperial City and Hoi An Ancient Town, are recognised by UNESCO. These places help young people learn about the lives of their {2}. However, many old buildings are in danger because of time, weather and tourism. Last year, while workers {3} an old temple in my hometown, they found some ancient paintings on the walls. Everyone hopes that the local government will {4} them for future generations.", blanks: [
      { options: ["historical", "history", "historian", "historically"], answer: 0 },
      { options: ["ancestors", "neighbours", "tourists", "artisans"], answer: 0 },
      { options: ["were repairing", "repaired", "are repairing", "repair"], answer: 0 },
      { options: ["preserve", "destroy", "worship", "translate"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "In the past, most Vietnamese children did not have many toys, but they were never bored. After school, they gathered in the village yard to play folk games. Popular games included tug of war, hopscotch, mandarin square capturing and blind man's buff. These games needed only simple things such as a rope, some small stones or a piece of cloth. They helped children become strong, quick and good at working in teams. Today, children spend more time on phones and computers, and many of them have never played these games. To keep them alive, some schools in Ha Noi now hold a \"Folk Games Day\" every spring. Students learn the rules from their grandparents and compete in teams. Many grandparents say they feel happy because they can share their childhood memories with the younger generation.", items: [
      { q: "What is the passage mainly about?", options: ["Traditional folk games", "Modern computer games", "Toys in the past", "Sports competitions"], answer: 0 },
      { q: "Which game is NOT mentioned?", options: ["Tug of war", "Hopscotch", "Blind man's buff", "Kite flying"], answer: 3 },
      { q: "What did children need to play these games?", options: ["Expensive toys", "Simple things like a rope or stones", "A computer", "A big stadium"], answer: 1 },
      { q: "The word 'compete' is closest in meaning to ___.", options: ["try to win", "give up", "watch", "help"], answer: 0 },
      { q: "When do some Ha Noi schools hold 'Folk Games Day'?", options: ["Every spring", "Every summer", "Every month", "Every Sunday"], answer: 0 },
      { q: "Why do grandparents feel happy about the event?", options: ["They win prizes.", "They can share their childhood memories.", "They can use computers.", "They don't have to work."], answer: 1 }
    ] }
  ]
});

// ---------- Unit 5. Our experiences ----------
g9add(5, {
  pron: [
    { opts: ["adv[e]nture", "ch[e]ss", "[e]xplore", "m[e]morable"], ans: 2 },
    { opts: ["[ex]plore", "[ex]hausted", "[ex]ample", "[ex]ist"], ans: 0 },
    { opts: ["c[a]mp", "ch[a]llenging", "emb[a]rrassing", "m[a]ke"], ans: 3 },
    { opts: ["tri[ed]", "climb[ed]", "explor[ed]", "jump[ed]"], ans: 3 }
  ],
  stress: [
    { opts: ["adventure", "embarrassing", "exhausted", "memorable"], ans: 3 },
    { opts: ["explore", "overcome", "reward", "achieve"], ans: 1 },
    { opts: ["challenging", "volunteer", "interesting", "wonderful"], ans: 1 },
    { opts: ["experience", "unforgettable", "competition", "opportunity"], ans: 0 }
  ],
  vocab: [
    { q: "Climbing Fansipan was a real ___ for me and my friends.", options: ["adventure", "deadline", "accent", "salary"], answer: 0, explain: "adventure = cuộc phiêu lưu, trải nghiệm mạo hiểm." },
    { q: "I forgot my lines on stage. It was so ___!", options: ["embarrassing", "embarrassed", "embarrass", "embarrassment"], answer: 0, explain: "Tính từ -ing mô tả tính chất của sự việc: embarrassing = gây xấu hổ." },
    { q: "After walking for ten hours, we were completely ___.", options: ["exhausted", "exhausting", "exhaust", "exhaustion"], answer: 0, explain: "Tính từ -ed mô tả cảm giác của người: exhausted = kiệt sức." },
    { q: "Teaching children in the mountains was a very ___ experience.", options: ["rewarding", "boring", "crowded", "polluted"], answer: 0, explain: "rewarding = bổ ích, đáng làm." },
    { q: "Have you ever ___ a horse?", options: ["ridden", "rode", "ride", "riding"], answer: 0, explain: "Have you ever + V3: ride → ridden." },
    { q: "She ___ to Japan three times so far.", options: ["has been", "went", "goes", "was"], answer: 0, explain: "so far + số lần → hiện tại hoàn thành." },
    { q: "I ___ my first marathon last year.", options: ["ran", "have run", "run", "has run"], answer: 0, explain: "last year → quá khứ đơn: ran." },
    { q: "He has learnt to ___ his fear of heights.", options: ["overcome", "explore", "reward", "embarrass"], answer: 0, explain: "overcome one's fear = vượt qua nỗi sợ." }
  ],
  comm: [
    { q: "Mai: \"Have you ever tried bungee jumping?\" – Nam: \"___\"", options: ["No, never. It looks too scary.", "Yes, I try.", "I'll try it yesterday.", "It's my pleasure."], answer: 0, explain: "Trả lời câu hỏi kinh nghiệm: No, never / Yes, I have." },
    { q: "Lan: \"How was your trip to Sa Pa?\" – Hoa: \"___\"", options: ["It was amazing! I'll never forget it.", "By coach.", "Last weekend.", "With my family."], answer: 0, explain: "How was...? hỏi cảm nhận → It was amazing." },
    { q: "Tom: \"I won the school singing contest!\" – Linh: \"___\"", options: ["Congratulations! You deserve it.", "Never mind.", "Don't worry.", "Same to you."], answer: 0, explain: "Chúc mừng thành tích: Congratulations!" }
  ],
  error: [
    { s: "I {A:have visited} Ha Long Bay {B:two times} {C:last} {D:year}.", ans: "A", fix: "visited", explain: "Có 'last year' (thời gian xác định) → quá khứ đơn." },
    { s: "{A:Have} you ever {B:went} camping {C:in} the {D:forest}?", ans: "B", fix: "gone", explain: "Have + V3: go → gone." },
    { s: "The trip was so {A:exhausted} that we {B:fell} asleep {C:as soon as} we {D:got} home.", ans: "A", fix: "exhausting", explain: "Mô tả chuyến đi (sự việc) dùng tính từ -ing: exhausting." }
  ],
  rewrite: [
    { q: "This is the first time I have seen snow.", cue: "I have never", a: ["I have never seen snow before."] },
    { q: "I started learning English five years ago.", cue: "I have learnt English for", a: ["I have learnt English for five years.", "I have learned English for five years."] },
    { q: "The last time I went camping was in 2023.", cue: "I haven't", a: ["I haven't gone camping since 2023.", "I haven't been camping since 2023."] },
    { q: "We have never had such a memorable trip.", cue: "This is the most", a: ["This is the most memorable trip we have ever had."] }
  ],
  reorder: [
    { s: "Have you ever climbed a mountain?" },
    { s: "It was the most memorable trip of my life." },
    { s: "I have never felt so embarrassed before." }
  ],
  clues: [
    { c: "I / never / try / rock climbing / before.", a: ["I have never tried rock climbing before.", "I've never tried rock climbing before."] },
    { c: "We / visit / Hue / last summer.", a: ["We visited Hue last summer."] },
    { c: "She / be / volunteer / since / 2022.", a: ["She has been a volunteer since 2022."] }
  ],
  listen_tf: [
    { lines: [
      "Host: Welcome to 'Young Explorers'. Today our guest is Phong, who has just come back from a volunteer trip to Ha Giang.",
      "Phong: Thank you. I went there with twenty other students from my school for two weeks.",
      "Host: What did you do there?",
      "Phong: We taught English and maths to children in a small village, and we also helped repair the school roof.",
      "Host: Was it difficult?",
      "Phong: Yes, it was challenging. We had to walk for an hour every day because there was no road. But the children were so friendly that I forgot how tired I was.",
      "Host: Would you go again?",
      "Phong: Definitely. It was the most rewarding experience I've ever had."
    ], items: [
      { s: "Phong has just returned from a trip to Ha Giang.", a: true },
      { s: "He went there with twenty other students for one week.", a: false },
      { s: "They taught English and maths to the village children.", a: true },
      { s: "They went to the village by bus every day.", a: false },
      { s: "Phong would like to go on another volunteer trip.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Mai: Nam, what's the most embarrassing thing that has ever happened to you?",
      "Nam: Oh, it was at my cousin's wedding last year. I was carrying a big tray of drinks and I tripped over a cable.",
      "Mai: Oh no! Did you drop everything?",
      "Nam: Yes, all twelve glasses! Orange juice went all over the floor and on the bride's shoes.",
      "Mai: What did you do?",
      "Nam: I said sorry many times and helped clean everything up. Luckily, the bride just laughed.",
      "Mai: That's a funny story now.",
      "Nam: It is, but my face was as red as a tomato at that time!"
    ], items: [
      { q: "When did Nam's embarrassing experience happen?", options: ["Last week", "Last month", "Last year", "Two years ago"], answer: 2 },
      { q: "Where was Nam?", options: ["At a birthday party", "At his cousin's wedding", "At school", "At a restaurant"], answer: 1 },
      { q: "What did Nam trip over?", options: ["A chair", "A cable", "A bag", "A step"], answer: 1 },
      { q: "How many glasses did he drop?", options: ["Two", "Ten", "Twelve", "Twenty"], answer: 2 },
      { q: "How did the bride react?", options: ["She was angry.", "She cried.", "She laughed.", "She left the party."], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Last summer, I joined a two-week camp in the mountains. It was my first time {1} from home. On the first day, we had to put up our own tents, which was more {2} than I expected. Every morning, we went hiking and learnt how to find our way with a map and a compass. I {3} never seen so many stars as I did at night there. Although I was often tired, it was a really {4} experience, and I made many new friends.", blanks: [
      { options: ["away", "out", "off", "over"], answer: 0 },
      { options: ["challenging", "challenged", "challenge", "challenges"], answer: 0 },
      { options: ["had", "have", "has", "was"], answer: 0 },
      { options: ["rewarding", "exhausted", "embarrassed", "bored"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Have you ever wanted to try something completely new? Last year, Nguyen Thu Trang, a 15-year-old student from Da Nang, decided to learn to surf. At first, it was very hard. She fell into the water again and again, and she swallowed a lot of salty seawater. \"I felt embarrassed because younger kids were standing on their boards while I was still falling,\" she remembers. But Trang did not give up. She practised every weekend for six months with a local coach. Slowly, she learnt how to balance and how to read the waves. Last month, she took part in her first surfing competition and finished third in the junior group. Trang says that surfing has taught her an important lesson: if you keep trying, you can overcome almost any difficulty. Now she is planning to teach surfing to children in her neighbourhood.", items: [
      { q: "What is the passage mainly about?", options: ["A girl's experience of learning to surf", "The best beaches in Da Nang", "How to become a coach", "A famous surfing competition"], answer: 0 },
      { q: "How old is Trang?", options: ["13", "14", "15", "16"], answer: 2 },
      { q: "Why did Trang feel embarrassed?", options: ["She lost her board.", "Younger kids could surf better than her.", "Her coach shouted at her.", "She was afraid of water."], answer: 1 },
      { q: "How long did she practise with a coach?", options: ["Six weeks", "Six months", "One year", "Two years"], answer: 1 },
      { q: "The word 'overcome' is closest in meaning to ___.", options: ["deal with successfully", "create", "avoid", "forget"], answer: 0 },
      { q: "What does Trang plan to do now?", options: ["Stop surfing", "Move to another city", "Teach surfing to local children", "Become a swimmer"], answer: 2 }
    ] }
  ]
});

// ---------- Unit 6. Vietnamese lifestyle: then and now ----------
g9add(6, {
  pron: [
    { opts: ["tr[a]m", "f[a]mily", "f[a]shionable", "m[o]dernise"], ans: 3 },
    { opts: ["thatch[ed]", "chang[ed]", "us[ed]", "liv[ed]"], ans: 0 },
    { opts: ["[g]ap", "[g]eneration", "[g]ame", "[g]rocery"], ans: 1 },
    { opts: ["n[u]clear", "c[u]te", "m[u]sic", "b[u]s"], ans: 3 }
  ],
  stress: [
    { opts: ["fashionable", "modernise", "lifestyle", "convenient"], ans: 3 },
    { opts: ["nuclear", "extended", "vendor", "housework"], ans: 1 },
    { opts: ["tradition", "generation", "electricity", "transportation"], ans: 0 },
    { opts: ["prefer", "enjoy", "avoid", "bicycle"], ans: 3 }
  ],
  vocab: [
    { q: "In the past, three generations often lived together in an ___ family.", options: ["extended", "nuclear", "fashionable", "convenient"], answer: 0, explain: "extended family = đại gia đình nhiều thế hệ." },
    { q: "Today, most young couples prefer to live in ___ families with only parents and children.", options: ["nuclear", "extended", "thatched", "street"], answer: 0, explain: "nuclear family = gia đình hạt nhân." },
    { q: "People in Ha Noi ___ travel by tram in the 1980s.", options: ["used to", "use to", "were used to", "using to"], answer: 0, explain: "used to + V: thói quen trong quá khứ." },
    { q: "Many ___ sell fruit and snacks on the streets of Ha Noi.", options: ["street vendors", "surgeons", "tour guides", "architects"], answer: 0, explain: "street vendors = người bán hàng rong." },
    { q: "My grandparents enjoy ___ about their childhood.", options: ["talking", "to talk", "talk", "talked"], answer: 0, explain: "enjoy + V-ing." },
    { q: "Young people today want ___ their own lifestyle.", options: ["to choose", "choosing", "choose", "chose"], answer: 0, explain: "want + to V." },
    { q: "Differences between parents and children are often called the generation ___.", options: ["gap", "change", "group", "game"], answer: 0, explain: "generation gap = khoảng cách thế hệ." },
    { q: "My mum doesn't mind ___ the housework with my dad.", options: ["sharing", "to share", "share", "shared"], answer: 0, explain: "mind + V-ing." }
  ],
  comm: [
    { q: "Grandma: \"We used to cook with firewood.\" – Lan: \"___\"", options: ["Really? That must have been hard work.", "Yes, I used to.", "You're welcome.", "Have a nice day!"], answer: 0, explain: "Phản hồi thể hiện sự ngạc nhiên và đồng cảm." },
    { q: "Nam: \"Do you prefer living in an extended family or a nuclear family?\" – Mai: \"___\"", options: ["An extended family, because I love my grandparents.", "Yes, I do.", "No, thanks.", "That's a good idea."], answer: 0, explain: "Câu hỏi lựa chọn → chọn một và nêu lý do." },
    { q: "Minh: \"Let's ask Grandpa about Ha Noi in the past.\" – Hoa: \"___\"", options: ["Good idea! He knows a lot of stories.", "I'm sorry to hear that.", "Same to you.", "Not at all."], answer: 0, explain: "Đồng ý với lời đề nghị: Good idea!" }
  ],
  error: [
    { s: "My grandfather {A:used to} {B:riding} a bicycle {C:to work} {D:every day}.", ans: "B", fix: "ride", explain: "used to + V nguyên mẫu." },
    { s: "Many teenagers {A:enjoy} {B:to spend} time {C:with} their {D:grandparents}.", ans: "B", fix: "spending", explain: "enjoy + V-ing." },
    { s: "People {A:decided} {B:moving} to the city {C:because} there were {D:more jobs}.", ans: "B", fix: "to move", explain: "decide + to V." }
  ],
  rewrite: [
    { q: "My grandma often told us stories in the evening, but she doesn't now.", cue: "My grandma used", a: ["My grandma used to tell us stories in the evening."] },
    { q: "People don't live in thatched houses any more.", cue: "People used", a: ["People used to live in thatched houses."] },
    { q: "I like reading about the old days very much.", cue: "I enjoy", a: ["I enjoy reading about the old days very much."] },
    { q: "\"Let's visit the old quarter,\" said Minh.", cue: "Minh suggested", a: ["Minh suggested visiting the old quarter."] }
  ],
  reorder: [
    { s: "People used to travel around Ha Noi by tram." },
    { s: "My grandparents enjoy telling stories about the past." },
    { s: "Most young couples prefer living in nuclear families." }
  ],
  clues: [
    { c: "In the past / people / use to / cook / with firewood.", a: ["In the past people used to cook with firewood.", "In the past, people used to cook with firewood."] },
    { c: "My parents / want / I / help / with the housework.", a: ["My parents want me to help with the housework."] },
    { c: "Teenagers / today / enjoy / wear / fashionable clothes.", a: ["Teenagers today enjoy wearing fashionable clothes."] }
  ],
  listen_tf: [
    { lines: [
      "Interviewer: Mrs Hoa, how was life in Ha Noi when you were young?",
      "Mrs Hoa: It was very simple. I grew up in the 1970s. There weren't many motorbikes. Most people used to ride bicycles or take the tram.",
      "Interviewer: What about food?",
      "Mrs Hoa: We used a ration book to buy rice, meat and sugar, so we couldn't buy as much as we wanted.",
      "Interviewer: How has life changed?",
      "Mrs Hoa: Now everything is more convenient. We have supermarkets, the internet and air conditioners. But I think people spend less time with their neighbours than before.",
      "Interviewer: Do you miss the old days?",
      "Mrs Hoa: Sometimes. I miss the friendly chats with my neighbours in the evening."
    ], items: [
      { s: "Mrs Hoa grew up in the 1970s.", a: true },
      { s: "Most people used to travel by motorbike at that time.", a: false },
      { s: "People used ration books to buy food.", a: true },
      { s: "Mrs Hoa thinks people talk to their neighbours more today.", a: false },
      { s: "She misses chatting with her neighbours in the evening.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Teacher: Today, Lan will present her project about changes in Vietnamese family life.",
      "Lan: Thank you. I interviewed thirty families in my neighbourhood. Fifty years ago, most of them lived in extended families with three or four generations.",
      "Lan: Now, only eight out of thirty families still live with their grandparents.",
      "Lan: Another big change is housework. In the past, women did almost all the housework. Today, in many families, husbands and wives share the chores.",
      "Lan: Finally, children used to play folk games in the street. Now they spend about three hours a day on electronic devices.",
      "Lan: In my opinion, we should keep the good values of the past, like respect for grandparents."
    ], items: [
      { q: "How many families did Lan interview?", options: ["Eight", "Thirteen", "Thirty", "Fifty"], answer: 2 },
      { q: "How many families still live with their grandparents?", options: ["Three", "Four", "Eight", "Thirty"], answer: 2 },
      { q: "What change in housework does Lan mention?", options: ["Children do all the chores.", "Husbands and wives share the chores.", "Grandparents do the housework.", "Families hire helpers."], answer: 1 },
      { q: "How long do children spend on devices each day?", options: ["One hour", "Two hours", "Three hours", "Four hours"], answer: 2 },
      { q: "What does Lan think we should keep from the past?", options: ["Ration books", "Respect for grandparents", "Thatched houses", "Trams"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "Vietnamese lifestyle has changed a lot over the last fifty years. In the past, people {1} live in small houses with their grandparents, parents and children. Most of them worked on farms and travelled by bicycle. Today, many families have moved to cities, and more young couples prefer {2} in nuclear families. Modern devices make housework {3} and save a lot of time. However, some old people feel lonely because their children are too busy {4} visit them often.", blanks: [
      { options: ["used to", "use to", "are used to", "using"], answer: 0 },
      { options: ["living", "live", "lived", "lives"], answer: 0 },
      { options: ["easier", "easy", "easiest", "more easy"], answer: 0 },
      { options: ["to", "for", "with", "of"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Before the 1990s, most Vietnamese families did not have a refrigerator. Housewives had to go to the market every morning to buy fresh vegetables and meat for the day. Markets were not only places for shopping but also places to meet neighbours and share news. Today, life is very different. Many families in cities shop at supermarkets once or twice a week and keep food in large fridges. Some people even buy groceries online and have them delivered to their door. This saves time, but it also means fewer chances to chat with people in the neighbourhood. Interestingly, traditional markets have not disappeared. Many people, especially older ones, still prefer them because the food is fresher and they can bargain with the sellers. For them, going to the market is still an important part of daily life.", items: [
      { q: "What is the passage mainly about?", options: ["Changes in how Vietnamese people shop for food", "How to use a refrigerator", "The history of supermarkets in the world", "Fresh vegetables"], answer: 0 },
      { q: "Why did housewives go to the market every morning before the 1990s?", options: ["They liked walking.", "They had no refrigerators to keep food.", "Supermarkets were too expensive.", "They sold vegetables there."], answer: 1 },
      { q: "Besides shopping, markets in the past were places to ___.", options: ["meet neighbours and share news", "watch films", "study", "repair bicycles"], answer: 0 },
      { q: "The word 'delivered' is closest in meaning to ___.", options: ["brought", "cooked", "sold", "thrown"], answer: 0 },
      { q: "Why do some older people still prefer traditional markets?", options: ["They are open at night.", "The food is fresher and they can bargain.", "They are closer to their homes.", "They accept credit cards."], answer: 1 },
      { q: "Which statement is TRUE according to the passage?", options: ["Traditional markets have disappeared.", "Online shopping gives more chances to chat.", "Some people buy groceries online.", "Nobody uses fridges today."], answer: 2 }
    ] }
  ]
});

// ---------- Unit 7. Natural wonders of the world ----------
g9add(7, {
  pron: [
    { opts: ["c[a]ve", "l[a]ke", "l[a]ndscape", "pl[a]ce"], ans: 2 },
    { opts: ["gl[a]cier", "h[a]bitat", "l[a]ndscape", "w[a]terfall"], ans: 3 },
    { opts: ["brea[th]taking", "[th]ink", "nor[th]", "[th]ese"], ans: 3 },
    { opts: ["wonder[s]", "cave[s]", "lake[s]", "island[s]"], ans: 2 }
  ],
  stress: [
    { opts: ["volcano", "desert", "island", "landscape"], ans: 0 },
    { opts: ["waterfall", "glacier", "breathtaking", "amazing"], ans: 3 },
    { opts: ["natural", "wonderful", "magnificent", "beautiful"], ans: 2 },
    { opts: ["explore", "protect", "admire", "visit"], ans: 3 }
  ],
  vocab: [
    { q: "Son Doong is the largest ___ in the world.", options: ["cave", "desert", "glacier", "volcano"], answer: 0, explain: "cave = hang động." },
    { q: "The Sahara is a huge ___ with very little rain.", options: ["desert", "waterfall", "rainforest", "glacier"], answer: 0, explain: "desert = sa mạc." },
    { q: "The view from the top of the mountain was ___.", options: ["breathtaking", "boring", "crowded", "polluted"], answer: 0, explain: "breathtaking = đẹp ngoạn mục." },
    { q: "Ban Gioc is one of the most beautiful ___ in Viet Nam.", options: ["waterfalls", "deserts", "volcanoes", "glaciers"], answer: 0, explain: "Ban Gioc là thác nước (waterfall)." },
    { q: "The guide said that Ha Long Bay ___ nearly 2,000 islands.", options: ["had", "has had", "having", "have"], answer: 0, explain: "Tường thuật lùi thì: has → had." },
    { q: "Nam said he ___ the Grand Canyon the year before.", options: ["had visited", "visits", "has visited", "visiting"], answer: 0, explain: "Tường thuật: quá khứ đơn → quá khứ hoàn thành." },
    { q: "Mai told me that she ___ go to Phong Nha the following week.", options: ["would", "will", "shall", "can"], answer: 0, explain: "Tường thuật: will → would." },
    { q: "We should ___ natural wonders so that future generations can enjoy them.", options: ["protect", "destroy", "pollute", "waste"], answer: 0, explain: "protect = bảo vệ." }
  ],
  comm: [
    { q: "Lan: \"Wow! Look at that waterfall!\" – Tom: \"___\"", options: ["It's breathtaking!", "Yes, I'm looking.", "Thanks a lot.", "You're welcome."], answer: 0, explain: "Đáp lại lời cảm thán bằng một lời nhận xét: It's breathtaking!" },
    { q: "Nam: \"Which natural wonder would you most like to visit?\" – Mai: \"___\"", options: ["The Amazon rainforest.", "Yes, I would.", "Last summer.", "By plane."], answer: 0, explain: "Which...? → nêu một lựa chọn cụ thể." },
    { q: "Tourist: \"Is it safe to swim here?\" – Guide: \"___\"", options: ["No, the water is too deep and the current is strong.", "Yes, you're welcome.", "It's very beautiful.", "I don't swim."], answer: 0, explain: "Trả lời trực tiếp câu hỏi có nêu lý do." }
  ],
  error: [
    { s: "Nam {A:said} me that he {B:had} {C:never} seen a volcano {D:before}.", ans: "A", fix: "told", explain: "Có tân ngữ chỉ người ngay sau động từ → told me (said không đi trực tiếp với tân ngữ chỉ người)." },
    { s: "She told me that she {A:will} {B:visit} the {C:famous} waterfall {D:the next day}.", ans: "A", fix: "would", explain: "Tường thuật: will → would." },
    { s: "Mount Fuji is {A:one of} {B:the most} beautiful {C:mountain} {D:in} the world.", ans: "C", fix: "mountains", explain: "one of the + so sánh nhất + danh từ số nhiều." }
  ],
  rewrite: [
    { q: "\"I'm going to visit Ha Long Bay,\" Nam said.", cue: "Nam said that he", a: ["Nam said that he was going to visit Ha Long Bay."] },
    { q: "\"The cave is very large,\" the guide said.", cue: "The guide said that", a: ["The guide said that the cave was very large."] },
    { q: "\"I can see the volcano from here,\" Lan said.", cue: "Lan said that she", a: ["Lan said that she could see the volcano from there."] },
    { q: "\"We will climb the mountain tomorrow,\" they said.", cue: "They said that they", a: ["They said that they would climb the mountain the next day.", "They said that they would climb the mountain the following day."] }
  ],
  reorder: [
    { s: "Ha Long Bay is a famous natural wonder." },
    { s: "She said that the waterfall was breathtaking." },
    { s: "We should protect natural wonders for future generations." }
  ],
  clues: [
    { c: "The guide / say / the cave / be / millions of years old.", a: ["The guide said the cave was millions of years old.", "The guide said that the cave was millions of years old."] },
    { c: "Ban Gioc / be / one / the most beautiful waterfalls / Viet Nam.", a: ["Ban Gioc is one of the most beautiful waterfalls in Viet Nam."] },
    { c: "Nam / tell / me / he / want / see / a volcano.", a: ["Nam told me he wanted to see a volcano.", "Nam told me that he wanted to see a volcano."] }
  ],
  listen_tf: [
    { lines: [
      "Guide: Welcome to Phong Nha – Ke Bang National Park. It became a World Heritage Site in 2003.",
      "Guide: The park has more than three hundred caves. The most famous one is Son Doong, the largest cave in the world.",
      "Guide: Son Doong was found by a local man, Ho Khanh, in 1991, but scientists didn't explore it until 2009.",
      "Guide: Inside the cave, there is a jungle and a river. Some parts are so big that a forty-floor building could fit inside.",
      "Guide: Only about one thousand visitors can enter Son Doong each year, so you have to book many months in advance.",
      "Guide: Today, we will visit Paradise Cave, which is much easier to reach."
    ], items: [
      { s: "Phong Nha – Ke Bang became a World Heritage Site in 2003.", a: true },
      { s: "The park has fewer than one hundred caves.", a: false },
      { s: "Ho Khanh found Son Doong in 1991.", a: true },
      { s: "Thousands of visitors can enter Son Doong every month.", a: false },
      { s: "The group will visit Paradise Cave today.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Tom: Hi Mai. What are you reading?",
      "Mai: An article about the Great Barrier Reef in Australia. It's the world's largest coral reef.",
      "Tom: How big is it?",
      "Mai: It's over 2,300 kilometres long. You can even see it from space!",
      "Tom: Amazing. Is it in danger?",
      "Mai: Yes. The article says that rising sea temperatures have killed a lot of coral. Pollution and too many tourists also harm it.",
      "Tom: What can people do?",
      "Mai: Scientists are planting new coral, and tourists are asked not to touch or stand on the reef.",
      "Tom: I hope I can see it one day."
    ], items: [
      { q: "Where is the Great Barrier Reef?", options: ["In Viet Nam", "In Australia", "In Japan", "In America"], answer: 1 },
      { q: "How long is the reef?", options: ["Over 230 km", "Over 2,300 km", "Over 23,000 km", "About 300 km"], answer: 1 },
      { q: "What has killed a lot of coral?", options: ["Rising sea temperatures", "Volcanoes", "Fishing boats only", "Cold water"], answer: 0 },
      { q: "What are scientists doing to help?", options: ["Closing the reef forever", "Planting new coral", "Building hotels", "Catching fish"], answer: 1 },
      { q: "What are tourists asked to do?", options: ["Swim faster", "Take coral home", "Not touch or stand on the reef", "Feed the fish"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Ha Long Bay is one of the most famous natural {1} in Viet Nam. It has nearly 2,000 limestone islands of different shapes and sizes. Many of them have beautiful caves inside. Visitors can take a boat trip, go kayaking or {2} the caves. Last year, our tour guide told us that the bay {3} recognised as a World Heritage Site in 1994. However, the bay is facing problems from rubbish and too many boats. We all need to {4} it so that future generations can still enjoy its beauty.", blanks: [
      { options: ["wonders", "wonder", "wonderful", "wonderfully"], answer: 0 },
      { options: ["explore", "exploration", "explorer", "exploring"], answer: 0 },
      { options: ["had been", "has been", "is", "will be"], answer: 0 },
      { options: ["protect", "pollute", "destroy", "waste"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "The Amazon rainforest in South America is often called \"the lungs of the Earth\". It covers about 5.5 million square kilometres in nine countries, and more than half of it is in Brazil. The forest produces a large amount of oxygen and absorbs carbon dioxide, which helps to slow down climate change. The Amazon is also home to about ten per cent of all known species on Earth, including jaguars, pink river dolphins and thousands of kinds of birds and insects. Many of its plants are used to make medicines. Sadly, the rainforest is shrinking. Every year, large areas are cut down for farming, mining and roads. Scientists warn that if the destruction continues, many species will disappear forever. Several organisations are now working with local people to protect the forest and plant new trees.", items: [
      { q: "Why is the Amazon called 'the lungs of the Earth'?", options: ["It is very large.", "It produces oxygen and absorbs carbon dioxide.", "It has many rivers.", "It is in Brazil."], answer: 1 },
      { q: "How many countries does the Amazon cover?", options: ["Five", "Seven", "Nine", "Ten"], answer: 2 },
      { q: "Which animal is mentioned in the passage?", options: ["Elephants", "Pink river dolphins", "Pandas", "Kangaroos"], answer: 1 },
      { q: "The word 'shrinking' is closest in meaning to ___.", options: ["getting smaller", "getting bigger", "moving", "growing"], answer: 0 },
      { q: "Which is NOT a reason why the forest is cut down?", options: ["Farming", "Mining", "Roads", "Tourism"], answer: 3 },
      { q: "What are some organisations doing?", options: ["Building new roads", "Protecting the forest with local people", "Selling medicines", "Catching animals"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 8. Tourism ----------
g9add(8, {
  pron: [
    { opts: ["t[ou]r", "t[ou]rism", "t[ou]rist", "c[ou]ntry"], ans: 3 },
    { opts: ["s[i]ghtseeing", "[i]tinerary", "gu[i]de", "v[i]sit"], ans: 3 },
    { opts: ["book[ed]", "stay[ed]", "travell[ed]", "arriv[ed]"], ans: 0 },
    { opts: ["tour[s]", "hotel[s]", "trip[s]", "guide[s]"], ans: 2 }
  ],
  stress: [
    { opts: ["destination", "population", "information", "ecotourism"], ans: 3 },
    { opts: ["souvenir", "tourist", "journey", "luggage"], ans: 0 },
    { opts: ["itinerary", "affordable", "experience", "sightseeing"], ans: 3 },
    { opts: ["hotel", "abroad", "explore", "passport"], ans: 3 }
  ],
  vocab: [
    { q: "We bought a ___ that included flights, hotels and meals.", options: ["package tour", "souvenir", "destination", "landscape"], answer: 0, explain: "package tour = tour trọn gói." },
    { q: "Our ___ showed us around the old town and told us its history.", options: ["tour guide", "street vendor", "surgeon", "mechanic"], answer: 0, explain: "tour guide = hướng dẫn viên." },
    { q: "Hoi An is a popular tourist ___ in central Viet Nam.", options: ["destination", "accommodation", "itinerary", "souvenir"], answer: 0, explain: "tourist destination = điểm đến du lịch." },
    { q: "Before the trip, the travel agent sent us the ___ for each day.", options: ["itinerary", "souvenir", "accent", "habitat"], answer: 0, explain: "itinerary = lịch trình." },
    { q: "She asked me where I ___ for my holiday.", options: ["was going", "am going", "was I going", "am I going"], answer: 0, explain: "Câu hỏi tường thuật: lùi thì, không đảo ngữ." },
    { q: "The receptionist asked ___ we had booked a room.", options: ["if", "that", "what", "do"], answer: 0, explain: "Tường thuật câu hỏi Yes/No: if/whether." },
    { q: "He asked me how much the tickets ___.", options: ["cost", "did cost", "do cost", "costs"], answer: 0, explain: "Câu hỏi tường thuật dùng trật tự câu kể: the tickets cost (quá khứ)." },
    { q: "___ helps protect nature and supports local communities.", options: ["Ecotourism", "A package tour", "A traffic jam", "Sightseeing"], answer: 0, explain: "ecotourism = du lịch sinh thái." }
  ],
  comm: [
    { q: "Receptionist: \"How can I help you?\" – Tourist: \"___\"", options: ["I'd like to book a double room for two nights.", "I'm fine, thanks.", "Yes, you can.", "Have a nice trip."], answer: 0, explain: "Nói rõ yêu cầu: I'd like to book..." },
    { q: "Mai: \"Have a nice trip to Da Lat!\" – Nam: \"___\"", options: ["Thanks. I'll send you some photos.", "You too.", "Same here.", "No, I won't."], answer: 0, explain: "Đáp lại lời chúc: Thanks." },
    { q: "Tourist: \"Could you recommend a good place to eat?\" – Guide: \"___\"", options: ["Try the restaurant by the river. Their seafood is great.", "No, I can't eat.", "I'm a tour guide.", "Yes, it's 5 o'clock."], answer: 0, explain: "Đưa ra gợi ý cụ thể." }
  ],
  error: [
    { s: "She asked me {A:where} {B:did I buy} {C:the} {D:souvenirs}.", ans: "B", fix: "I had bought", explain: "Câu hỏi tường thuật không đảo ngữ và lùi thì: where I had bought." },
    { s: "The guide asked us {A:that} we {B:wanted} {C:to visit} the {D:museum}.", ans: "A", fix: "if", explain: "Tường thuật câu hỏi Yes/No dùng if/whether, không dùng that." },
    { s: "Many {A:tourist} {B:come} to Hoi An {C:to see} its {D:ancient} houses.", ans: "A", fix: "tourists", explain: "Many + danh từ số nhiều." }
  ],
  rewrite: [
    { q: "\"Where do you want to go?\" the travel agent asked me.", cue: "The travel agent asked me where", a: ["The travel agent asked me where I wanted to go."] },
    { q: "\"Have you booked a hotel?\" Mai asked Nam.", cue: "Mai asked Nam if", a: ["Mai asked Nam if he had booked a hotel."] },
    { q: "\"How long will you stay in Da Nang?\" she asked me.", cue: "She asked me how long", a: ["She asked me how long I would stay in Da Nang."] },
    { q: "\"Is the museum open on Monday?\" the tourist asked.", cue: "The tourist asked whether", a: ["The tourist asked whether the museum was open on Monday."] }
  ],
  reorder: [
    { s: "We booked a package tour to Da Lat." },
    { s: "She asked me where I had bought the souvenirs." },
    { s: "Hoi An is a popular destination for foreign tourists." }
  ],
  clues: [
    { c: "The guide / ask / us / if / we / be / tired.", a: ["The guide asked us if we were tired."] },
    { c: "Ecotourism / help / protect / the environment.", a: ["Ecotourism helps protect the environment.", "Ecotourism helps to protect the environment."] },
    { c: "She / ask / me / how much / the tour / cost.", a: ["She asked me how much the tour cost.", "She asked me how much the tour had cost."] }
  ],
  listen_tf: [
    { lines: [
      "Agent: Good morning, Sunshine Travel. How can I help you?",
      "Mr Long: Hello. I'd like some information about your package tour to Phu Quoc.",
      "Agent: Certainly. It's a four-day, three-night tour. The price is six million dong per person, including flights, hotel and breakfast.",
      "Mr Long: Are lunch and dinner included?",
      "Agent: No, they aren't. But there are many seafood restaurants near the hotel.",
      "Mr Long: What activities are there?",
      "Agent: You can go snorkelling, visit a pearl farm and watch the sunset at the night market. The next tour leaves on the fifteenth of June.",
      "Mr Long: Great. I'll book it for my wife and me."
    ], items: [
      { s: "Mr Long wants information about a tour to Phu Quoc.", a: true },
      { s: "The tour lasts for five days.", a: false },
      { s: "Breakfast is included in the price.", a: true },
      { s: "Lunch and dinner are also included.", a: false },
      { s: "Mr Long will book the tour for two people.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Radio host: Today on 'Travel Tips', we're talking about how to be a responsible tourist.",
      "Expert: First, learn a few words of the local language, like 'hello' and 'thank you'. People really appreciate it.",
      "Expert: Second, buy souvenirs from local artisans instead of big shops. That way, your money helps the community.",
      "Expert: Third, bring a reusable water bottle. A tourist can use up to two plastic bottles a day.",
      "Expert: And finally, always follow the rules at historical sites. Don't write on walls or touch old objects.",
      "Radio host: Thank you. Next week, we'll talk about travelling on a small budget."
    ], items: [
      { q: "What is the programme about today?", options: ["Cheap flights", "Being a responsible tourist", "Learning languages", "Cooking local food"], answer: 1 },
      { q: "Which words does the expert suggest learning?", options: ["'Hello' and 'thank you'", "'Yes' and 'no'", "Numbers", "Food names"], answer: 0 },
      { q: "Why should tourists buy from local artisans?", options: ["It's cheaper.", "The money helps the community.", "The shops are bigger.", "They can bargain."], answer: 1 },
      { q: "How many plastic bottles can a tourist use a day?", options: ["Up to two", "Up to five", "Ten", "Twenty"], answer: 0 },
      { q: "What will next week's programme be about?", options: ["Ecotourism", "Historical sites", "Travelling on a small budget", "Package tours"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Tourism is an important industry in Viet Nam. Every year, millions of foreign visitors come to enjoy our beautiful beaches, delicious food and friendly people. Tourism creates jobs for local people, such as tour guides, hotel staff and {1} who sell handicrafts. However, too many tourists can also cause problems like pollution and damage to historical sites. That is why {2} is becoming more popular. It encourages tourists to respect nature and local culture. Last summer, a visitor asked me {3} I could recommend a quiet place to stay. I suggested a homestay in a village, where she could {4} the real life of the local people.", blanks: [
      { options: ["artisans", "surgeons", "pilots", "architects"], answer: 0 },
      { options: ["ecotourism", "package tour", "sightseeing", "itinerary"], answer: 0 },
      { options: ["if", "that", "what", "which"], answer: 0 },
      { options: ["experience", "experienced", "experiencing", "to experience"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Homestays are becoming a popular choice for tourists in Viet Nam, especially in mountainous areas like Sa Pa, Ha Giang and Mai Chau. Instead of staying in a hotel, visitors live in a local family's house, often a traditional stilt house. They eat meals with the family, help to cook local dishes and sometimes work in the rice fields. Many tourists say that this is the best way to understand the local culture. For the host families, homestays bring extra income, so young people do not have to move to cities to find work. However, homestays also have some problems. Some houses do not have hot water or comfortable beds, and the internet connection is often weak. Tourists who want a quiet, simple and real experience will love homestays, but those who need modern comforts may prefer a hotel.", items: [
      { q: "What is the passage mainly about?", options: ["Hotels in big cities", "Homestays in Viet Nam", "Rice farming", "Mountain climbing"], answer: 1 },
      { q: "Where are homestays especially popular?", options: ["In big cities", "In mountainous areas", "On islands", "Near airports"], answer: 1 },
      { q: "What do visitors often do at a homestay?", options: ["Watch films", "Cook local dishes with the family", "Go shopping", "Play computer games"], answer: 1 },
      { q: "How do homestays help young local people?", options: ["They don't have to move to cities for work.", "They can study abroad.", "They get free hotels.", "They learn to drive."], answer: 0 },
      { q: "The word 'weak' is closest in meaning to ___.", options: ["not strong", "fast", "expensive", "free"], answer: 0 },
      { q: "Who may prefer a hotel to a homestay?", options: ["People who want a real experience", "People who need modern comforts", "People who love local food", "People who like quiet places"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 9. World Englishes ----------
g9add(9, {
  pron: [
    { opts: ["[a]ccent", "l[a]nguage", "tr[a]nslate", "n[a]tive"], ans: 3 },
    { opts: ["bil[i]ngual", "d[i]ctionary", "f[i]nish", "wr[i]te"], ans: 3 },
    { opts: ["fl[u]ent", "r[u]le", "J[u]ne", "b[u]s"], ans: 3 },
    { opts: ["speak[s]", "learn[s]", "read[s]", "sing[s]"], ans: 0 }
  ],
  stress: [
    { opts: ["accent", "fluent", "translate", "language"], ans: 2 },
    { opts: ["dictionary", "bilingual", "official", "pronounce"], ans: 0 },
    { opts: ["pronunciation", "communication", "vocabulary", "examination"], ans: 2 },
    { opts: ["native", "English", "global", "improve"], ans: 3 }
  ],
  vocab: [
    { q: "English is an ___ language in Singapore and India.", options: ["official", "officer", "office", "officially"], answer: 0, explain: "official language = ngôn ngữ chính thức (tính từ trước danh từ)." },
    { q: "A ___ speaker is someone who learnt the language as a child.", options: ["native", "fluent", "bilingual", "foreign"], answer: 0, explain: "native speaker = người bản ngữ." },
    { q: "She speaks English with a strong Scottish ___.", options: ["accent", "dictionary", "translation", "grammar"], answer: 0, explain: "accent = giọng vùng miền." },
    { q: "Lan can speak both Vietnamese and English very well. She is ___.", options: ["bilingual", "monolingual", "native", "official"], answer: 0, explain: "bilingual = song ngữ." },
    { q: "The man ___ is talking to our teacher is from New Zealand.", options: ["who", "which", "whose", "where"], answer: 0, explain: "who thay cho người, làm chủ ngữ." },
    { q: "This is the book ___ helped me improve my English.", options: ["that", "who", "whom", "whose"], answer: 0, explain: "that/which thay cho vật." },
    { q: "I met a girl ___ father is an English teacher.", options: ["whose", "who", "which", "that"], answer: 0, explain: "whose + danh từ (sở hữu)." },
    { q: "If you don't know a word, you can look it ___ in a dictionary.", options: ["up", "for", "after", "out"], answer: 0, explain: "look up = tra cứu (từ điển)." }
  ],
  comm: [
    { q: "Tom: \"Your English is really good!\" – Mai: \"___\"", options: ["Thank you. I practise every day.", "No, it isn't good.", "You're welcome.", "Me too."], answer: 0, explain: "Đáp lại lời khen một cách lịch sự." },
    { q: "Nam: \"Sorry, could you say that again more slowly?\" – Foreigner: \"___\"", options: ["Of course. I said I'm from Australia.", "No, I won't.", "That's all right.", "Yes, it is."], answer: 0, explain: "Đồng ý nhắc lại: Of course." },
    { q: "Linh: \"What's the best way to learn English?\" – Teacher: \"___\"", options: ["Practise speaking it as much as possible.", "It's the best.", "Yes, it is.", "I'm learning."], answer: 0, explain: "Đưa ra lời khuyên cụ thể." }
  ],
  error: [
    { s: "The girl {A:which} {B:sits} next to me {C:can speak} three {D:languages}.", ans: "A", fix: "who", explain: "Thay cho người dùng who/that, không dùng which." },
    { s: "English is {A:the} language {B:who} {C:is} spoken {D:in many countries}.", ans: "B", fix: "which", explain: "Thay cho vật (language) dùng which/that." },
    { s: "She {A:speaks} English {B:fluent} because she {C:lived} in Canada {D:for five years}.", ans: "B", fix: "fluently", explain: "Bổ nghĩa cho động từ 'speaks' cần trạng từ: fluently." }
  ],
  rewrite: [
    { q: "I have a friend. He speaks four languages.", cue: "I have a friend who", a: ["I have a friend who speaks four languages."] },
    { q: "This is the dictionary. I bought it in London.", cue: "This is the dictionary which", a: ["This is the dictionary which I bought in London."] },
    { q: "I know a boy. His mother is a translator.", cue: "I know a boy whose", a: ["I know a boy whose mother is a translator."] },
    { q: "She speaks English very well.", cue: "She is a very", a: ["She is a very good English speaker.", "She is a very fluent English speaker."] }
  ],
  reorder: [
    { s: "English is an official language in many countries." },
    { s: "The teacher who teaches us English comes from Canada." },
    { s: "You can look up new words in a dictionary." }
  ],
  clues: [
    { c: "The man / who / live / next door / be / native speaker.", a: ["The man who lives next door is a native speaker."] },
    { c: "English / be / speak / in / many countries / around the world.", a: ["English is spoken in many countries around the world."] },
    { c: "I / want / become / bilingual / like / my cousin.", a: ["I want to become bilingual like my cousin."] }
  ],
  listen_tf: [
    { lines: [
      "Teacher: Today, Nam will tell us about his summer course in Singapore.",
      "Nam: Thanks. I studied English there for three weeks. My classmates came from eight different countries.",
      "Nam: At first, I found it hard to understand Singaporean English. People speak quickly and use some words from Malay and Chinese.",
      "Nam: For example, they often add 'lah' at the end of a sentence. My host family explained that it's part of 'Singlish'.",
      "Nam: But in class, our teachers spoke standard English, so I could understand them easily.",
      "Nam: The best thing was that I had to speak English all the time. Now I feel much more confident."
    ], items: [
      { s: "Nam studied English in Singapore for three weeks.", a: true },
      { s: "His classmates came from five different countries.", a: false },
      { s: "Some Singaporeans use words from Malay and Chinese.", a: true },
      { s: "Nam couldn't understand his teachers in class.", a: false },
      { s: "Nam feels more confident about speaking English now.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Host: Today we're talking about English around the world. Dr Brown, how many people speak English?",
      "Dr Brown: About one and a half billion people speak English, but only around four hundred million are native speakers.",
      "Host: So most English speakers are not native speakers?",
      "Dr Brown: That's right. English is an official language in more than fifty countries, such as India, Nigeria and the Philippines.",
      "Host: Is there one 'correct' English?",
      "Dr Brown: No. There are many varieties, like British, American and Australian English. They have different accents and some different words. For example, Americans say 'apartment', but British people say 'flat'.",
      "Host: What advice do you have for learners?",
      "Dr Brown: Don't worry about your accent. Focus on speaking clearly so that people can understand you."
    ], items: [
      { q: "How many people speak English?", options: ["About 400 million", "About one billion", "About 1.5 billion", "About 5 billion"], answer: 2 },
      { q: "How many native speakers of English are there?", options: ["Around 50 million", "Around 400 million", "Around 1 billion", "Around 1.5 billion"], answer: 1 },
      { q: "In how many countries is English an official language?", options: ["Fewer than ten", "About twenty", "More than fifty", "Over a hundred"], answer: 2 },
      { q: "What do British people call an 'apartment'?", options: ["A house", "A flat", "A room", "A block"], answer: 1 },
      { q: "What is Dr Brown's advice for learners?", options: ["Copy an American accent", "Speak clearly", "Learn only British English", "Speak very fast"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "English is now used all over the world. It is the first language of people in countries like the UK, the USA and Australia, and it is an {1} language in many others, such as India and Singapore. People {2} speak English as a second language often have their own accents and use some local words. This is why we talk about \"World Englishes\". For Vietnamese students, learning English opens many doors. If you want to become {3} in English, you should practise every day, read English books and {4} up new words in a dictionary.", blanks: [
      { options: ["official", "office", "officer", "officially"], answer: 0 },
      { options: ["who", "which", "whose", "where"], answer: 0 },
      { options: ["fluent", "fluency", "fluently", "influence"], answer: 0 },
      { options: ["look", "find", "see", "take"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Nguyen Minh Anh, a student from Hai Phong, became bilingual without ever living abroad. Her secret was a simple daily habit. When she was eleven, she started keeping a diary in English. At first, she could only write two or three short sentences, and she had to look up almost every word in a dictionary. But she wrote every single night. After a year, she could write a whole page. Anh also watched cartoons in English with subtitles and later without them. She joined an online club where she talked with teenagers from India, the Philippines and Australia. \"I learnt that English has many accents, and that's fine,\" she says. \"The important thing is that people understand each other.\" Last month, Anh won first prize in a national English speaking contest. She hopes to become a translator in the future.", items: [
      { q: "What is the passage mainly about?", options: ["How a girl became bilingual", "Life in Hai Phong", "How to write a diary", "An online club"], answer: 0 },
      { q: "When did Anh start keeping a diary in English?", options: ["At seven", "At nine", "At eleven", "At fifteen"], answer: 2 },
      { q: "The word 'abroad' is closest in meaning to ___.", options: ["in a foreign country", "at school", "in the countryside", "at home"], answer: 0 },
      { q: "Where did the members of the online club come from?", options: ["Only Viet Nam", "India, the Philippines and Australia", "The UK and the USA", "Japan and Korea"], answer: 1 },
      { q: "What does Anh think about different accents?", options: ["They are a problem.", "They are fine if people understand each other.", "Only British accents are correct.", "Learners should avoid them."], answer: 1 },
      { q: "What job does Anh want to do in the future?", options: ["Teacher", "Translator", "Writer", "Tour guide"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 10. Planet Earth ----------
g9add(10, {
  pron: [
    { opts: ["sp[e]cies", "[e]cosystem", "r[e]cycle", "pr[e]tty"], ans: 3 },
    { opts: ["cl[i]mate", "ext[i]nct", "l[i]fe", "w[i]ld"], ans: 1 },
    { opts: ["[ch]ange", "[ch]emical", "[ch]oose", "[ch]eap"], ans: 1 },
    { opts: ["destroy[ed]", "protect[ed]", "recycl[ed]", "sav[ed]"], ans: 1 }
  ],
  stress: [
    { opts: ["habitat", "species", "rainforest", "extinct"], ans: 3 },
    { opts: ["endangered", "environment", "ecosystem", "pollution"], ans: 2 },
    { opts: ["atmosphere", "temperature", "disappear", "animal"], ans: 2 },
    { opts: ["planet", "climate", "protect", "ocean"], ans: 2 }
  ],
  vocab: [
    { q: "Forests are the natural ___ of many animals.", options: ["habitat", "atmosphere", "salary", "itinerary"], answer: 0, explain: "habitat = môi trường sống." },
    { q: "Pandas are an ___ species, so we must protect them.", options: ["endangered", "extinct", "dangerous", "endanger"], answer: 0, explain: "endangered = có nguy cơ tuyệt chủng." },
    { q: "Dinosaurs became ___ millions of years ago.", options: ["extinct", "endangered", "alive", "wild"], answer: 0, explain: "extinct = đã tuyệt chủng." },
    { q: "Climate ___ is causing more floods and droughts.", options: ["change", "changing", "changed", "changeable"], answer: 0, explain: "climate change = biến đổi khí hậu." },
    { q: "The Earth, ___ is the third planet from the Sun, is our only home.", options: ["which", "that", "who", "where"], answer: 0, explain: "Mệnh đề quan hệ không xác định thay cho vật: which (không dùng that sau dấu phẩy)." },
    { q: "Jane Goodall, ___ studied chimpanzees for many years, is a famous scientist.", options: ["who", "which", "that", "whose"], answer: 0, explain: "Thay cho người trong mệnh đề không xác định: who." },
    { q: "Cuc Phuong, ___ is Viet Nam's first national park, is home to many rare animals.", options: ["which", "where", "who", "that"], answer: 0, explain: "Thay cho vật, làm chủ ngữ: which." },
    { q: "The ozone layer protects the Earth from the Sun's harmful ___.", options: ["rays", "roads", "rains", "rocks"], answer: 0, explain: "harmful rays = tia có hại." }
  ],
  comm: [
    { q: "Mai: \"We should use less plastic to protect the oceans.\" – Nam: \"___\"", options: ["I couldn't agree more.", "No, thanks.", "Good luck!", "It's my pleasure."], answer: 0, explain: "Đồng ý hoàn toàn: I couldn't agree more." },
    { q: "Teacher: \"What can we do to save energy?\" – Student: \"___\"", options: ["We can turn off the lights when we leave a room.", "Energy is important.", "Yes, we can.", "I like the planet."], answer: 0, explain: "Đưa ra việc làm cụ thể." },
    { q: "Lan: \"Let's plant some trees at school this weekend.\" – Hoa: \"___\"", options: ["That's a great idea!", "I'm sorry.", "You're welcome.", "Not at all."], answer: 0, explain: "Đồng ý với lời đề nghị." }
  ],
  error: [
    { s: "The Amazon, {A:that} is the {B:largest} rainforest {C:in} the world, {D:is shrinking}.", ans: "A", fix: "which", explain: "Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng that." },
    { s: "Many {A:species} are {B:endangering} because their {C:habitats} {D:are destroyed}.", ans: "B", fix: "endangered", explain: "be endangered = bị đe doạ tuyệt chủng." },
    { s: "David, {A:who} {B:works} for WWF, {C:have} visited many {D:national parks}.", ans: "C", fix: "has", explain: "Chủ ngữ David (số ít) → has visited." }
  ],
  rewrite: [
    { q: "Mount Everest is the highest mountain in the world. It is in the Himalayas.", cue: "Mount Everest, which", a: ["Mount Everest, which is the highest mountain in the world, is in the Himalayas.", "Mount Everest, which is in the Himalayas, is the highest mountain in the world."] },
    { q: "Ms Lan is our biology teacher. She loves nature.", cue: "Ms Lan, who", a: ["Ms Lan, who is our biology teacher, loves nature.", "Ms Lan, who loves nature, is our biology teacher."] },
    { q: "There are very few tigers left in the wild.", cue: "Tigers are", a: ["Tigers are endangered.", "Tigers are an endangered species."] },
    { q: "People are cutting down the forests. Animals lose their homes.", cue: "Because people", a: ["Because people are cutting down the forests, animals lose their homes.", "Because people are cutting down the forests, animals are losing their homes."] }
  ],
  reorder: [
    { s: "Many animals are losing their natural habitats." },
    { s: "We should reduce plastic waste to protect the oceans." },
    { s: "Climate change is a serious problem for our planet." }
  ],
  clues: [
    { c: "The Mekong Delta, / which / be / home / millions of people, / face / flooding.", a: ["The Mekong Delta, which is home to millions of people, faces flooding.", "The Mekong Delta, which is home to millions of people, is facing flooding."] },
    { c: "We / should / plant / more trees / fight / climate change.", a: ["We should plant more trees to fight climate change."] },
    { c: "Many species / become / extinct / if / we / not / protect / them.", a: ["Many species will become extinct if we don't protect them.", "Many species will become extinct if we do not protect them."] }
  ],
  listen_tf: [
    { lines: [
      "Ranger: Welcome to Cuc Phuong National Park. It was opened in 1962, and it's the first national park in Viet Nam.",
      "Ranger: The park covers about twenty-two thousand hectares and is home to nearly two thousand kinds of plants.",
      "Ranger: Our most famous centre is the Endangered Primate Rescue Center. It looks after monkeys that were caught by hunters.",
      "Ranger: When the monkeys are healthy, we return them to the forest.",
      "Ranger: Please remember three rules. Don't feed the animals, don't leave rubbish, and stay on the paths.",
      "Ranger: Now, let's walk to the thousand-year-old tree, which is about two kilometres from here."
    ], items: [
      { s: "Cuc Phuong is the first national park in Viet Nam.", a: true },
      { s: "The park was opened in 1992.", a: false },
      { s: "The rescue centre looks after monkeys.", a: true },
      { s: "Visitors are allowed to feed the animals.", a: false },
      { s: "The thousand-year-old tree is about two kilometres away.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Student: Good morning. My presentation is about plastic pollution in the oceans.",
      "Student: Every year, about eleven million tonnes of plastic go into the sea.",
      "Student: Sea turtles often eat plastic bags because they look like jellyfish. This can kill them.",
      "Student: Scientists say that by 2050, there could be more plastic than fish in the ocean.",
      "Student: So what can we do? First, bring your own bag when you go shopping. Second, say no to plastic straws. Third, join beach clean-ups.",
      "Student: Last month, my class collected over fifty kilograms of rubbish from Do Son beach."
    ], items: [
      { q: "What is the presentation about?", options: ["Air pollution", "Plastic pollution in the oceans", "Sea turtles' food", "Beach holidays"], answer: 1 },
      { q: "How much plastic goes into the sea every year?", options: ["About 1 million tonnes", "About 11 million tonnes", "About 50 million tonnes", "About 100 million tonnes"], answer: 1 },
      { q: "Why do sea turtles eat plastic bags?", options: ["They are hungry.", "The bags look like jellyfish.", "The bags taste good.", "They play with them."], answer: 1 },
      { q: "What could happen by 2050?", options: ["All fish will disappear.", "There could be more plastic than fish.", "Turtles will be extinct.", "The sea will be clean."], answer: 1 },
      { q: "How much rubbish did the class collect?", options: ["Over 5 kg", "Over 15 kg", "Over 50 kg", "Over 500 kg"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Our planet is facing many serious problems. One of the biggest is climate {1}. Because of global warming, glaciers are melting and sea levels are rising. Many animals are losing their {2} because people cut down forests to build farms and cities. The Javan rhino, {3} once lived in Cat Tien National Park, is now extinct in Viet Nam. If we do not act now, more species will become {4}. Everyone can help by saving energy, reducing waste and planting trees.", blanks: [
      { options: ["change", "changing", "changed", "changes"], answer: 0 },
      { options: ["habitats", "habits", "inhabitants", "habitable"], answer: 0 },
      { options: ["which", "who", "that", "whose"], answer: 0 },
      { options: ["extinct", "extinction", "endanger", "safe"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Coral reefs cover less than one per cent of the ocean floor, but they are home to about a quarter of all marine species. For this reason, they are often called \"the rainforests of the sea\". Coral may look like rocks or plants, but it is actually made of tiny animals called polyps. These animals live together with very small plants that give coral its bright colours and food. When the water becomes too warm, the plants leave, and the coral turns white. This is called coral bleaching. If the water does not cool down soon, the coral dies. In recent years, rising sea temperatures caused by climate change have led to serious bleaching around the world, including in Nha Trang and Con Dao. To protect coral reefs, many countries have created marine protected areas, where fishing and diving are strictly controlled.", items: [
      { q: "Why are coral reefs called 'the rainforests of the sea'?", options: ["They are green.", "They are home to many marine species.", "They grow very tall.", "They are near forests."], answer: 1 },
      { q: "What is coral actually made of?", options: ["Rocks", "Plants", "Tiny animals called polyps", "Sand"], answer: 2 },
      { q: "What gives coral its bright colours?", options: ["Very small plants", "Sunlight", "Fish", "Salt"], answer: 0 },
      { q: "What happens during coral bleaching?", options: ["The coral grows faster.", "The coral turns white.", "The water gets colder.", "More fish arrive."], answer: 1 },
      { q: "The word 'strictly' is closest in meaning to ___.", options: ["carefully and firmly", "freely", "rarely", "quickly"], answer: 0 },
      { q: "Which places in Viet Nam are mentioned?", options: ["Ha Long and Phu Quoc", "Nha Trang and Con Dao", "Da Nang and Hoi An", "Sa Pa and Ha Giang"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 11. Electronic devices ----------
g9add(11, {
  pron: [
    { opts: ["l[a]ptop", "t[a]blet", "c[a]mera", "sm[a]rtphone"], ans: 3 },
    { opts: ["[ch]arger", "wat[ch]", "[ch]eck", "te[ch]nology"], ans: 3 },
    { opts: ["dev[i]ce", "pr[i]nter", "d[i]gital", "b[i]llion"], ans: 0 },
    { opts: ["download[ed]", "print[ed]", "charg[ed]", "connect[ed]"], ans: 2 }
  ],
  stress: [
    { opts: ["laptop", "tablet", "device", "printer"], ans: 2 },
    { opts: ["digital", "camera", "computer", "headphones"], ans: 2 },
    { opts: ["technology", "photography", "biology", "calculator"], ans: 3 },
    { opts: ["connect", "upload", "charger", "install"], ans: 2 }
  ],
  vocab: [
    { q: "My phone's battery is dead. Can I borrow your ___?", options: ["charger", "printer", "headphones", "tablet"], answer: 0, explain: "charger = bộ sạc." },
    { q: "I wear ___ so that I don't disturb others when I listen to music.", options: ["headphones", "chargers", "printers", "smartwatches"], answer: 0, explain: "headphones = tai nghe." },
    { q: "A ___ can count your steps and check your heart rate.", options: ["smartwatch", "printer", "digital camera", "charger"], answer: 0, explain: "smartwatch = đồng hồ thông minh." },
    { q: "The teacher told us ___ our phones off during the lesson.", options: ["to turn", "turn", "turning", "turned"], answer: 0, explain: "tell sb to V." },
    { q: "My mum asked me ___ too much time on my laptop.", options: ["not to spend", "don't spend", "not spending", "to not spending"], answer: 0, explain: "Tường thuật mệnh lệnh phủ định: ask sb not to V." },
    { q: "Dad told me ___ the printer because it was broken.", options: ["not to use", "not use", "don't use", "no using"], answer: 0, explain: "tell sb not to V." },
    { q: "You can ___ photos from your phone to your computer.", options: ["transfer", "transform", "translate", "transport"], answer: 0, explain: "transfer photos = chuyển ảnh." },
    { q: "Thanks to the internet, we can attend online lessons ___ home.", options: ["from", "on", "in", "with"], answer: 0, explain: "attend lessons from home = học từ nhà." }
  ],
  comm: [
    { q: "Nam: \"Can I borrow your laptop for a moment?\" – Mai: \"___\"", options: ["Sure, here you are.", "Yes, I can.", "No, it isn't.", "You're welcome."], answer: 0, explain: "Đồng ý cho mượn: Sure, here you are." },
    { q: "Lan: \"My computer keeps freezing. What should I do?\" – Tom: \"___\"", options: ["Why don't you restart it?", "It's a new computer.", "Me too.", "Congratulations!"], answer: 0, explain: "Đưa ra gợi ý: Why don't you...?" },
    { q: "Customer: \"How long does the battery last?\" – Seller: \"___\"", options: ["About two days if you use it normally.", "It's black and silver.", "It costs five million dong.", "Yes, it does."], answer: 0, explain: "How long → khoảng thời gian." }
  ],
  error: [
    { s: "The teacher {A:told} us {B:not using} our phones {C:during} the {D:test}.", ans: "B", fix: "not to use", explain: "tell sb not to V." },
    { s: "My brother {A:asked} me {B:help} him {C:fix} his {D:laptop}.", ans: "B", fix: "to help", explain: "ask sb to V." },
    { s: "She {A:said} me {B:to charge} the tablet {C:before} {D:going out}.", ans: "A", fix: "told", explain: "Có tân ngữ chỉ người + to V → told me (không dùng said me)." }
  ],
  rewrite: [
    { q: "\"Turn off your laptop,\" Dad said to me.", cue: "Dad told me", a: ["Dad told me to turn off my laptop.", "Dad told me to turn my laptop off."] },
    { q: "\"Don't play games before bed,\" Mum said to Nam.", cue: "Mum told Nam", a: ["Mum told Nam not to play games before bed."] },
    { q: "\"Please lend me your headphones,\" Nam said to Minh.", cue: "Nam asked Minh", a: ["Nam asked Minh to lend him his headphones."] },
    { q: "\"You should buy a new printer,\" the shop assistant said to us.", cue: "The shop assistant advised us", a: ["The shop assistant advised us to buy a new printer."] }
  ],
  reorder: [
    { s: "My mother told me to turn off my phone." },
    { s: "I use my tablet to read e-books every night." },
    { s: "A smartwatch can check your heart rate." }
  ],
  clues: [
    { c: "The teacher / tell / us / not / use / phones / in class.", a: ["The teacher told us not to use phones in class.", "The teacher told us not to use our phones in class."] },
    { c: "I / use / laptop / do / my homework / every day.", a: ["I use my laptop to do my homework every day.", "I use a laptop to do my homework every day."] },
    { c: "My sister / ask / me / lend / her / my headphones.", a: ["My sister asked me to lend her my headphones."] }
  ],
  listen_tf: [
    { lines: [
      "Seller: Good afternoon. Can I help you?",
      "Minh: Yes, I'm looking for a tablet for online lessons. My budget is about seven million dong.",
      "Seller: This one is very popular with students. It costs six and a half million dong and has a ten-inch screen.",
      "Minh: How long does the battery last?",
      "Seller: About twelve hours. It also comes with a free case and a stylus pen.",
      "Minh: Can I use it to take notes during lessons?",
      "Seller: Yes, of course. And there's a one-year warranty. If anything goes wrong, just bring it back here."
    ], items: [
      { s: "Minh wants a tablet for online lessons.", a: true },
      { s: "His budget is about ten million dong.", a: false },
      { s: "The tablet costs six and a half million dong.", a: true },
      { s: "The battery lasts about twenty hours.", a: false },
      { s: "The tablet comes with a one-year warranty.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Host: Welcome to 'Tech Talk'. Today, we're looking at robot vacuum cleaners.",
      "Expert: These small round machines clean the floor by themselves. You can control them with an app on your phone.",
      "Expert: Most models can clean for about ninety minutes, then they go back to their charging station automatically.",
      "Expert: They are great for busy families, but they can't clean stairs, and they sometimes get stuck under sofas.",
      "Expert: Prices range from three to fifteen million dong. My advice is to check reviews before you buy.",
      "Host: Thank you. Next week, we'll test the newest smartwatches."
    ], items: [
      { q: "What device is the programme about today?", options: ["Smartwatches", "Robot vacuum cleaners", "Laptops", "Phones"], answer: 1 },
      { q: "How can people control the machine?", options: ["With a remote control", "With an app on their phone", "With their voice only", "With a button on the wall"], answer: 1 },
      { q: "How long can most models clean?", options: ["About 30 minutes", "About 60 minutes", "About 90 minutes", "About 3 hours"], answer: 2 },
      { q: "What CAN'T the machines do?", options: ["Clean floors", "Go back to charge", "Clean stairs", "Be controlled by phone"], answer: 2 },
      { q: "What will they test next week?", options: ["Tablets", "Printers", "Robot vacuums", "Smartwatches"], answer: 3 }
    ] }
  ],
  cloze: [
    { text: "Electronic devices have changed the way teenagers study and relax. With a laptop or a {1}, students can attend online lessons, search for information and do homework together. Smartwatches help them track their health. However, using devices for too long can cause problems. Last week, our teacher told us {2} take a break every thirty minutes. She also advised us not {3} our phones in bed, because the blue light makes it hard to sleep. If we use our devices {4}, they can be very helpful.", blanks: [
      { options: ["tablet", "charger", "printer", "headphone"], answer: 0 },
      { options: ["to", "for", "that", "of"], answer: 0 },
      { options: ["to use", "using", "use", "used"], answer: 0 },
      { options: ["wisely", "wise", "wisdom", "wiser"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Many of us change our phones every two or three years, but what happens to the old ones? Electronic waste, or e-waste, is the fastest-growing type of rubbish in the world. In 2022, people threw away about sixty-two million tonnes of old phones, computers, televisions and other devices. Only about one fifth of this was recycled properly. E-waste is dangerous because it contains harmful materials like lead and mercury. If it is burned or buried, these materials can pollute the air, soil and water. On the other hand, old devices also contain valuable metals such as gold, silver and copper, which can be reused. Experts suggest that we should use our devices for longer, repair them when they break, and take them to official collection points instead of putting them in the rubbish bin.", items: [
      { q: "What is the passage mainly about?", options: ["How to buy a new phone", "Electronic waste", "Gold mining", "Television programmes"], answer: 1 },
      { q: "How much e-waste was thrown away in 2022?", options: ["About 6.2 million tonnes", "About 26 million tonnes", "About 62 million tonnes", "About 620 million tonnes"], answer: 2 },
      { q: "How much e-waste was recycled properly?", options: ["About half", "About one fifth", "Almost all", "None"], answer: 1 },
      { q: "The word 'harmful' is closest in meaning to ___.", options: ["dangerous", "useful", "cheap", "heavy"], answer: 0 },
      { q: "Which valuable metal is NOT mentioned?", options: ["Gold", "Silver", "Copper", "Iron"], answer: 3 },
      { q: "What do experts suggest?", options: ["Changing phones every year", "Repairing devices and using them longer", "Burning old devices", "Burying e-waste"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 12. Career choices ----------
g9add(12, {
  pron: [
    { opts: ["s[a]lary", "m[a]nager", "f[a]ctory", "p[a]per"], ans: 3 },
    { opts: ["me[ch]anic", "ar[ch]itect", "[ch]emist", "tea[ch]er"], ans: 3 },
    { opts: ["s[ur]geon", "n[ur]se", "j[our]nalist", "t[our]ist"], ans: 3 },
    { opts: ["work[s]", "job[s]", "chef[s]", "pilot[s]"], ans: 1 }
  ],
  stress: [
    { opts: ["career", "surgeon", "tailor", "salary"], ans: 0 },
    { opts: ["mechanic", "vocational", "architect", "assistant"], ans: 2 },
    { opts: ["university", "engineer", "volunteer", "economy"], ans: 3 },
    { opts: ["doctor", "pilot", "lawyer", "designer"], ans: 3 }
  ],
  vocab: [
    { q: "A ___ repairs cars and machines.", options: ["mechanic", "surgeon", "tailor", "architect"], answer: 0, explain: "mechanic = thợ cơ khí." },
    { q: "An ___ designs houses and buildings.", options: ["architect", "mechanic", "surgeon", "tailor"], answer: 0, explain: "architect = kiến trúc sư." },
    { q: "After grade 9, my cousin went to a ___ school to learn to be a chef.", options: ["vocational", "primary", "kindergarten", "boarding"], answer: 0, explain: "vocational school = trường dạy nghề." },
    { q: "You need good ___ to get a well-paid job.", options: ["qualifications", "qualify", "qualified", "qualifying"], answer: 0, explain: "Sau tính từ 'good' cần danh từ: qualifications = bằng cấp." },
    { q: "___ the work is hard, the salary is very good.", options: ["Although", "Despite", "Because of", "In spite of"], answer: 0, explain: "Although + mệnh đề." },
    { q: "___ his low salary, he loves his job as a teacher.", options: ["Despite", "Although", "Even though", "Because"], answer: 0, explain: "Despite + cụm danh từ." },
    { q: "She became a surgeon in spite of ___ many difficulties.", options: ["facing", "she faced", "face", "to face"], answer: 0, explain: "in spite of + V-ing." },
    { q: "Choosing a ___ is one of the most important decisions in your life.", options: ["career", "salary", "deadline", "habitat"], answer: 0, explain: "choose a career = chọn nghề." }
  ],
  comm: [
    { q: "Teacher: \"What do you want to be in the future?\" – Nam: \"___\"", options: ["I'd like to be a pilot.", "I'm fifteen.", "I like the future.", "Yes, I want."], answer: 0, explain: "Nói về nghề mơ ước: I'd like to be..." },
    { q: "Mai: \"I'm not sure whether to go to high school or a vocational school.\" – Mum: \"___\"", options: ["Think about what you're good at and what you enjoy.", "Never mind.", "You're welcome.", "Congratulations!"], answer: 0, explain: "Lời khuyên khi bạn còn phân vân." },
    { q: "Linh: \"I passed the entrance exam to the medical college!\" – Hoa: \"___\"", options: ["Well done! You'll be a great doctor.", "That's too bad.", "I'm sorry to hear that.", "Don't mention it."], answer: 0, explain: "Chúc mừng: Well done!" }
  ],
  error: [
    { s: "{A:Despite} the job {B:is} {C:tiring}, she {D:enjoys} it.", ans: "A", fix: "Although", explain: "Trước một mệnh đề (S + V) dùng Although/Even though, không dùng Despite." },
    { s: "{A:Although} {B:his} low salary, he {C:works} very {D:hard}.", ans: "A", fix: "Despite", explain: "Trước cụm danh từ dùng Despite/In spite of." },
    { s: "My brother {A:wants} {B:becoming} an architect {C:because} he {D:loves} drawing.", ans: "B", fix: "to become", explain: "want + to V." }
  ],
  rewrite: [
    { q: "Although the job was difficult, she accepted it.", cue: "Despite", a: ["Despite the difficult job, she accepted it.", "Despite the job being difficult, she accepted it."] },
    { q: "Despite his young age, he is a good mechanic.", cue: "Although he", a: ["Although he is young, he is a good mechanic."] },
    { q: "He didn't have good qualifications, but he got the job.", cue: "Although he", a: ["Although he didn't have good qualifications, he got the job.", "Although he did not have good qualifications, he got the job."] },
    { q: "She was tired, but she continued studying.", cue: "In spite of", a: ["In spite of being tired, she continued studying.", "In spite of her tiredness, she continued studying."] }
  ],
  reorder: [
    { s: "I want to become an architect in the future." },
    { s: "Although the job is hard, the salary is good." },
    { s: "My cousin is studying at a vocational school." }
  ],
  clues: [
    { c: "Although / the work / be / hard, / he / enjoy / it.", a: ["Although the work is hard, he enjoys it."] },
    { c: "Despite / low salary, / many people / want / be / teachers.", a: ["Despite the low salary, many people want to be teachers.", "Despite low salary, many people want to be teachers."] },
    { c: "She / decide / study / at / vocational school.", a: ["She decided to study at a vocational school.", "She has decided to study at a vocational school."] }
  ],
  listen_tf: [
    { lines: [
      "Counsellor: Hi Hung. You said you wanted to talk about your future career.",
      "Hung: Yes. My parents want me to become a doctor, but I'm not good at biology.",
      "Counsellor: What subjects do you enjoy?",
      "Hung: I love physics and fixing things. I've repaired my family's motorbike many times.",
      "Counsellor: Then maybe you could become an engineer or a mechanic. Have you thought about a vocational school?",
      "Hung: Not really. I thought vocational schools were only for weak students.",
      "Counsellor: That's not true. Many skilled workers earn good salaries, and there's a big need for them now. Why don't you visit the open day at the technical college next Saturday?",
      "Hung: Good idea. I'll ask my parents to come with me."
    ], items: [
      { s: "Hung's parents want him to become a doctor.", a: true },
      { s: "Hung is very good at biology.", a: false },
      { s: "Hung has repaired his family's motorbike many times.", a: true },
      { s: "The counsellor says vocational schools are only for weak students.", a: false },
      { s: "There is an open day at the technical college next Saturday.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Host: Today on 'Dream Jobs', we're talking to Ms Thu, an architect. Ms Thu, why did you choose this career?",
      "Ms Thu: When I was a child, I loved drawing houses and building models with paper boxes.",
      "Host: How long did you study?",
      "Ms Thu: Five years at university, and then I worked as an assistant for two years before designing my own buildings.",
      "Host: What is the most difficult part of your job?",
      "Ms Thu: Meeting deadlines. Sometimes I have to work late at night to finish a design.",
      "Host: What advice would you give students?",
      "Ms Thu: Be good at maths and drawing, and visit as many buildings as you can. Learn from them."
    ], items: [
      { q: "What is Ms Thu's job?", options: ["Engineer", "Architect", "Teacher", "Artist"], answer: 1 },
      { q: "What did she love doing as a child?", options: ["Reading books", "Drawing houses and building models", "Playing football", "Cooking"], answer: 1 },
      { q: "How long did she study at university?", options: ["Two years", "Four years", "Five years", "Seven years"], answer: 2 },
      { q: "What is the most difficult part of her job?", options: ["Meeting deadlines", "Talking to customers", "Drawing", "Travelling"], answer: 0 },
      { q: "Which subjects does she advise students to be good at?", options: ["Biology and chemistry", "Maths and drawing", "History and geography", "Music and art"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "Choosing a career is not easy for ninth-graders. Some students want to go to high school and then university, while others prefer a {1} school where they can learn practical skills. {2} many parents still think a university degree is the only way to success, this is not always true. Today, skilled workers such as mechanics, electricians and chefs are in high demand. When choosing a job, you should think about your interests, your abilities and the {3} you need. Most importantly, choose a job you love, {4} the salary is not very high at first.", blanks: [
      { options: ["vocational", "vocation", "vocationally", "vocal"], answer: 0 },
      { options: ["Although", "Despite", "Because of", "In spite of"], answer: 0 },
      { options: ["qualifications", "qualify", "qualified", "qualifying"], answer: 0 },
      { options: ["even if", "despite", "because", "so"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "In the past, most young Vietnamese dreamed of becoming doctors, engineers or teachers. Today, the list of dream jobs is much longer. Thanks to technology, new careers such as app developer, digital marketer and data analyst have appeared. Many teenagers are also interested in creative jobs like video editing and game design. However, career experts warn that following trends is not always a good idea. \"A job may be popular now, but it may not suit you,\" says Ms Phuong, a school counsellor in Da Nang. She advises students to try different activities, such as joining clubs, doing part-time jobs in the summer, or talking to people who work in the fields they like. \"When you know your strengths and interests, you can make a better decision,\" she says. She also reminds students that it is never too late to change careers, as many people do several different jobs during their lives.", items: [
      { q: "What is the passage mainly about?", options: ["Choosing a career today", "How to become a doctor", "Life in Da Nang", "Part-time jobs"], answer: 0 },
      { q: "Which is a NEW career mentioned in the passage?", options: ["Doctor", "Teacher", "Data analyst", "Engineer"], answer: 2 },
      { q: "Why do experts warn against following trends?", options: ["Trendy jobs are badly paid.", "A popular job may not suit you.", "Trendy jobs need no skills.", "They are too difficult."], answer: 1 },
      { q: "Who is Ms Phuong?", options: ["A game designer", "A school counsellor", "A doctor", "A video editor"], answer: 1 },
      { q: "The word 'strengths' is closest in meaning to ___.", options: ["things you are good at", "weaknesses", "salaries", "hobbies"], answer: 0 },
      { q: "What does Ms Phuong say about changing careers?", options: ["It is impossible.", "It is never too late.", "Only young people can do it.", "It is a bad idea."], answer: 1 }
    ] }
  ]
});

// ---------- Bài nói theo chủ đề (Speaking Task 3) cho từng kì ----------
window.G9_BANK.talk = {
  "g9-gk1": [
    { topic: "Talk about your local community.", ideas: ["Where you live and what it is famous for", "What facilities and services it has", "What you do to help your community"], model: "I live in a small neighbourhood in the suburbs of Ha Noi. It is famous for its bamboo handicrafts, which are made by skilful artisans. There is a library, a sports centre and a market near my house, so life is very convenient. At weekends, I join other volunteers to clean the park and help elderly people with their shopping." },
    { topic: "Talk about the advantages and disadvantages of city life.", ideas: ["What you like about living in a city", "What problems cities have", "Where you would prefer to live and why"], model: "City life has many advantages. There are good schools, hospitals and lots of entertainment facilities such as cinemas and shopping malls. However, cities are getting more and more crowded, and traffic jams and pollution are serious problems. In my opinion, the city is a great place for young people to study, but I would prefer to live in a quiet suburb when I am older." }
  ],
  "g9-ck1": [
    { topic: "Talk about a memorable experience you have had.", ideas: ["What the experience was and when it happened", "Who you were with and what you did", "How you felt and what you learnt"], model: "The most memorable experience I have ever had was a volunteer trip to Ha Giang last summer. I went there with my classmates for one week. We taught English to children and helped repair their school. It was challenging because we had to walk for hours every day, but it was really rewarding. I learnt to be more patient and to appreciate what I have." },
    { topic: "Talk about how Vietnamese lifestyle has changed.", ideas: ["How people used to live in the past", "How life is different now", "Which changes you think are good or bad"], model: "Vietnamese lifestyle has changed a lot. In the past, people used to live in extended families and travel by bicycle or tram. Today, many young couples prefer living in nuclear families, and most people use motorbikes and smartphones. Life is more convenient now, but I think people spend less time with their families and neighbours. We should keep the good traditions, like respecting our grandparents." }
  ],
  "g9-gk2": [
    { topic: "Talk about a natural wonder you would like to visit.", ideas: ["What and where it is", "What is special about it", "What you would do there"], model: "I would love to visit Son Doong Cave in Quang Binh. It is the largest cave in the world, and it even has its own jungle and river inside. The landscape is breathtaking. If I had the chance, I would join a guided tour, take lots of photos and camp inside the cave. I think we should protect such natural wonders for future generations." },
    { topic: "Talk about a tourist destination in Viet Nam.", ideas: ["Where it is and how to get there", "What tourists can see and do there", "Why you would recommend it"], model: "I would recommend Hoi An Ancient Town in Quang Nam. You can get there by plane to Da Nang and then by taxi for about forty minutes. Tourists can walk around the old streets, visit ancient houses, buy souvenirs from local artisans and enjoy the colourful lanterns at night. It is a peaceful and beautiful destination where you can learn a lot about Vietnamese culture." }
  ],
  "g9-ck2": [
    { topic: "Talk about what we can do to protect our planet.", ideas: ["What environmental problems the Earth is facing", "What causes these problems", "What you and your family do to help"], model: "Our planet is facing serious problems such as climate change, pollution and the loss of habitats. Many species are endangered because people cut down forests and throw plastic into the sea. To help, my family saves electricity, uses reusable bags and sorts our rubbish for recycling. I also join tree-planting activities at school. If everyone does a little, we can protect the Earth." },
    { topic: "Talk about the job you would like to do in the future.", ideas: ["What the job is", "Why you want to do it", "What you need to do to achieve it"], model: "In the future, I would like to become an architect. I have loved drawing houses since I was a child, and I want to design beautiful and eco-friendly buildings. Although it is a challenging job with many deadlines, I think it is very rewarding. To achieve my dream, I need to study hard at maths and art, and then go to a university of architecture." }
  ]
};
