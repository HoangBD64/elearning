// Ngân hàng đề Lớp 6 (Tiếng Anh 6 – Global Success), soạn mới theo chủ đề từng Unit, cùng khuôn G8_BANK / G9_BANK.
// Bài nghe/đọc (listen_tf, listen_mc, cloze, reading) có u là mảng Unit; các câu lẻ có u là số Unit.
window.G6_BANK = { pron: [], stress: [], vocab: [], comm: [], listen_tf: [], listen_mc: [], cloze: [], reading: [], error: [], rewrite: [], reorder: [], clues: [], talk: {} };
function g6add(u, o) {
  const B = window.G6_BANK;
  for (const k of Object.keys(o)) for (const x of o[k]) B[k].push({ u: ["listen_tf", "listen_mc", "cloze", "reading"].includes(k) ? [u] : u, ...x });
}

// ---------- Unit 1. My new school ----------
g6add(1, {
  pron: [
    { opts: ["sch[oo]l", "b[oo]k", "r[oo]m", "f[oo]d"], ans: 1 },
    { opts: ["c[o]mpass", "M[o]nday", "br[o]ther", "h[o]mework"], ans: 3 },
    { opts: ["[c]alculator", "[c]lassmate", "[c]ompass", "[c]ity"], ans: 3 },
    { opts: ["book[s]", "map[s]", "desk[s]", "pen[s]"], ans: 3 }
  ],
  stress: [
    { opts: ["compass", "uniform", "textbook", "canteen"], ans: 3 },
    { opts: ["subject", "science", "lesson", "about"], ans: 3 },
    { opts: ["computer", "calculator", "library", "history"], ans: 0 },
    { opts: ["excited", "classmate", "playground", "homework"], ans: 0 }
  ],
  vocab: [
    { q: "We use a ___ to draw circles in maths lessons.", options: ["compass", "calculator", "uniform", "textbook"], answer: 0, explain: "compass = com-pa, dùng để vẽ hình tròn." },
    { q: "Students at my school wear a ___ every Monday.", options: ["uniform", "compass", "playground", "classmate"], answer: 0, explain: "wear a uniform = mặc đồng phục." },
    { q: "My sister ___ her homework every evening.", options: ["does", "do", "is doing", "doing"], answer: 0, explain: "every evening → hiện tại đơn; chủ ngữ số ít → does." },
    { q: "Listen! The teacher ___ a story.", options: ["is telling", "tells", "tell", "told"], answer: 0, explain: "'Listen!' → hành động đang diễn ra → hiện tại tiếp diễn." },
    { q: "Nam ___ English on Tuesdays and Fridays.", options: ["has", "have", "is having", "having"], answer: 0, explain: "Lịch học cố định → hiện tại đơn; Nam (số ít) → has." },
    { q: "My friends and I often play in the ___ at break time.", options: ["playground", "kitchen", "textbook", "calculator"], answer: 0, explain: "playground = sân chơi." },
    { q: "___ she like science? – Yes, she does.", options: ["Does", "Do", "Is", "Are"], answer: 0, explain: "Chủ ngữ 'she' → câu hỏi hiện tại đơn dùng Does." },
    { q: "I'm very ___ about my first day at the new school.", options: ["excited", "exciting", "excite", "excitement"], answer: 0, explain: "Cảm xúc của người dùng tính từ -ed: excited (háo hức)." }
  ],
  comm: [
    { q: "Mai: \"Hi, I'm Mai. I'm new here.\" – Nam: \"___\"", options: ["Hi Mai. Nice to meet you.", "Goodbye.", "I'm fine, thanks.", "You're welcome."], answer: 0, explain: "Chào người mới gặp: Nice to meet you." },
    { q: "Teacher: \"How do you go to school?\" – Lan: \"___\"", options: ["I go by bike.", "At seven o'clock.", "With my friend.", "Yes, I do."], answer: 0, explain: "How → phương tiện: by bike." },
    { q: "Nam: \"Can I borrow your calculator?\" – Hoa: \"___\"", options: ["Sure. Here you are.", "No, I'm not.", "Thank you.", "It's red."], answer: 0, explain: "Đồng ý cho mượn: Sure. Here you are." }
  ],
  error: [
    { s: "My brother {A:go} to school {B:by} bus {C:every} {D:morning}.", ans: "A", fix: "goes", explain: "Chủ ngữ số ít (my brother) → động từ thêm -es: goes." },
    { s: "Look! The children {A:play} football {B:in} the {C:playground} {D:now}.", ans: "A", fix: "are playing", explain: "'Look!', 'now' → hiện tại tiếp diễn: are playing." },
    { s: "{A:Do} your sister {B:study} at {C:this} school {D:too}?", ans: "A", fix: "Does", explain: "Chủ ngữ số ít (your sister) → Does." }
  ],
  rewrite: [
    { q: "My school has a big library.", cue: "There is", a: ["There is a big library in my school.", "There is a big library at my school."] },
    { q: "Nam walks to school every day.", cue: "Nam goes", a: ["Nam goes to school on foot every day."] },
    { q: "What is your favourite subject?", cue: "Which subject", a: ["Which subject do you like best?", "Which subject do you like most?", "Which subject do you like the most?"] },
    { q: "Mai is my classmate.", cue: "Mai and I", a: ["Mai and I are classmates.", "Mai and I are in the same class."] }
  ],
  reorder: [
    { s: "We have English on Mondays and Fridays." },
    { s: "My new school has a big playground." },
    { s: "She is doing her homework in her room." }
  ],
  clues: [
    { c: "I / go / school / by bike / every day.", a: ["I go to school by bike every day."] },
    { c: "My classmates / be / very friendly.", a: ["My classmates are very friendly."] },
    { c: "Look! / The teacher / come.", a: ["Look! The teacher is coming."] }
  ],
  listen_tf: [
    { lines: [
      "Phong: Hi Vy! How's your new school?",
      "Vy: It's great, Phong. It's bigger than my old school. There are thirty classrooms and a big library.",
      "Phong: Do you wear a uniform?",
      "Vy: Yes, we wear a white shirt and a blue skirt or trousers from Monday to Friday.",
      "Phong: What's your favourite subject?",
      "Vy: I love science. We do experiments in the lab every Wednesday.",
      "Phong: Have you got any new friends?",
      "Vy: Yes, I sit next to a girl called Lan. She's very kind and helps me with maths."
    ], items: [
      { s: "Vy's new school is bigger than her old one.", a: true },
      { s: "There are twenty classrooms in her new school.", a: false },
      { s: "Students wear a uniform from Monday to Friday.", a: true },
      { s: "Vy's favourite subject is maths.", a: false },
      { s: "Lan helps Vy with maths.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Hello, my name is Minh. I'm in grade 6 at Nguyen Du School.",
      "Every day, I get up at six o'clock and have breakfast with my family.",
      "I go to school by bus with my sister. It takes about twenty minutes.",
      "School starts at seven. In the morning, we have four lessons.",
      "At break time, I usually play football with my classmates in the playground.",
      "In the afternoon, I go to the art club. I love drawing.",
      "I come home at five and do my homework before dinner."
    ], items: [
      { q: "What grade is Minh in?", options: ["Grade 5", "Grade 6", "Grade 7", "Grade 8"], answer: 1 },
      { q: "How does Minh go to school?", options: ["By bike", "On foot", "By bus", "By car"], answer: 2 },
      { q: "What time does school start?", options: ["At six", "At half past six", "At seven", "At eight"], answer: 2 },
      { q: "What does Minh do at break time?", options: ["Reads books", "Plays football", "Eats snacks", "Draws pictures"], answer: 1 },
      { q: "Which club does Minh go to?", options: ["The art club", "The music club", "The English club", "The football club"], answer: 0 }
    ] }
  ],
  cloze: [
    { text: "My name is Lan, and I'm a new student at Kim Dong Secondary School. My school is in the city centre. It {1} three floors and a big playground. My classroom is on the second floor. I {2} English, maths, science and many other subjects. My favourite subject is art because I love drawing. Every morning, I wear my {3} and ride my bike to school. Right now, I {4} for my first English test.", blanks: [
      { options: ["has", "have", "is having", "having"], answer: 0 },
      { options: ["study", "studies", "studying", "am study"], answer: 0 },
      { options: ["uniform", "compass", "calculator", "textbook"], answer: 0 },
      { options: ["am studying", "study", "studies", "studied"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Hi, I'm Tom and I'm eleven years old. I go to a boarding school in England. At a boarding school, students study and live there. They only go home at the weekend or in the holidays. My school is in the countryside, so it's very quiet and green. There are about four hundred students. We have lessons from nine o'clock to half past three. After lessons, we can join clubs like football, swimming or music. I'm in the drama club, and we're practising for a play now. I share a bedroom with two other boys, Jack and Ben. They are funny and friendly. I miss my family sometimes, but I really enjoy my school life.", items: [
      { q: "What is a boarding school?", options: ["A school where students study and live", "A school for adults", "A school on a boat", "A school in the city only"], answer: 0 },
      { q: "Where is Tom's school?", options: ["In the city centre", "In the countryside", "Near the sea", "In London"], answer: 1 },
      { q: "How many students are there at the school?", options: ["About 40", "About 140", "About 400", "About 4,000"], answer: 2 },
      { q: "When do lessons finish?", options: ["At 3:00", "At 3:30", "At 9:00", "At 4:30"], answer: 1 },
      { q: "Which club is Tom in?", options: ["Football", "Swimming", "Music", "Drama"], answer: 3 },
      { q: "The word 'share' is closest in meaning to ___.", options: ["use together", "clean", "buy", "leave"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 2. My house ----------
g6add(2, {
  pron: [
    { opts: ["l[a]mp", "c[a]t", "b[a]throom", "f[a]mily"], ans: 2 },
    { opts: ["h[ou]se", "c[ou]ch", "m[ou]se", "c[ou]ntry"], ans: 3 },
    { opts: ["desk[s]", "lamp[s]", "sink[s]", "room[s]"], ans: 3 },
    { opts: ["ba[th]room", "[th]ree", "[th]ere", "[th]ink"], ans: 2 }
  ],
  stress: [
    { opts: ["kitchen", "bedroom", "bathroom", "behind"], ans: 3 },
    { opts: ["apartment", "furniture", "wardrobe", "cupboard"], ans: 0 },
    { opts: ["between", "under", "sofa", "poster"], ans: 0 },
    { opts: ["dishwasher", "television", "microwave", "machine"], ans: 3 }
  ],
  vocab: [
    { q: "We cook meals in the ___.", options: ["kitchen", "bedroom", "bathroom", "living room"], answer: 0, explain: "kitchen = nhà bếp, nơi nấu ăn." },
    { q: "My family watches TV together in the ___.", options: ["living room", "bathroom", "kitchen", "garage"], answer: 0, explain: "living room = phòng khách." },
    { q: "We keep milk and vegetables in the ___ to keep them cold.", options: ["fridge", "lamp", "cupboard", "sofa"], answer: 0, explain: "fridge = tủ lạnh." },
    { q: "There ___ a big lamp on my desk.", options: ["is", "are", "am", "be"], answer: 0, explain: "a big lamp số ít → There is." },
    { q: "The cat is sleeping ___ the bed.", options: ["under", "between", "next", "in front"], answer: 0, explain: "under = ở dưới; 'next' và 'in front' thiếu giới từ đi kèm (to/of)." },
    { q: "My bedroom is next ___ the bathroom.", options: ["to", "of", "at", "in"], answer: 0, explain: "next to = bên cạnh." },
    { q: "This is ___ bedroom. It belongs to my sister.", options: ["my sister's", "my sisters", "my sister", "my's sister"], answer: 0, explain: "Sở hữu cách: my sister's bedroom = phòng của chị/em gái mình." },
    { q: "There aren't ___ chairs in the kitchen.", options: ["any", "some", "a", "an"], answer: 0, explain: "Câu phủ định dùng any." }
  ],
  comm: [
    { q: "Nam: \"Where do you live?\" – Mai: \"___\"", options: ["I live in a town house in Hue.", "I'm eleven.", "It's big.", "Yes, I do."], answer: 0, explain: "Where → nơi chốn." },
    { q: "Lan: \"What a beautiful bedroom!\" – Hoa: \"___\"", options: ["Thanks. I decorated it myself.", "Yes, it's a bedroom.", "No problem.", "You're welcome."], answer: 0, explain: "Đáp lại lời khen: Thanks..." },
    { q: "Mum: \"Can you help me tidy the living room?\" – Minh: \"___\"", options: ["Sure, Mum.", "It's in the kitchen.", "I'm tidy.", "No, it isn't."], answer: 0, explain: "Đồng ý giúp: Sure." }
  ],
  error: [
    { s: "There {A:is} two {B:lamps} {C:in} my {D:bedroom}.", ans: "A", fix: "are", explain: "two lamps số nhiều → There are." },
    { s: "The sofa is {A:between} the TV {B:or} the {C:window} {D:now}.", ans: "B", fix: "and", explain: "between A and B." },
    { s: "My {A:parent's} house {B:is} {C:in} the {D:countryside}.", ans: "A", fix: "parents'", explain: "Nhà của bố mẹ (hai người) → parents'." }
  ],
  rewrite: [
    { q: "My house has four rooms.", cue: "There are", a: ["There are four rooms in my house."] },
    { q: "The lamp is on the left of the bed.", cue: "The bed is on the right", a: ["The bed is on the right of the lamp."] },
    { q: "This is the room of my brother.", cue: "This is my", a: ["This is my brother's room."] },
    { q: "The bathroom is behind the kitchen.", cue: "The kitchen is in", a: ["The kitchen is in front of the bathroom."] }
  ],
  reorder: [
    { s: "There is a big fridge in the kitchen." },
    { s: "My bedroom is next to the bathroom." },
    { s: "We live in an apartment in the city." }
  ],
  clues: [
    { c: "There / be / three bedrooms / my house.", a: ["There are three bedrooms in my house."] },
    { c: "The cat / be / under / the table.", a: ["The cat is under the table."] },
    { c: "My grandparents / live / a country house.", a: ["My grandparents live in a country house."] }
  ],
  listen_tf: [
    { lines: [
      "Mai: Hi Tom. Can you tell me about your new house?",
      "Tom: Sure. It's a town house in the city. It has three floors.",
      "Mai: How many bedrooms are there?",
      "Tom: There are three. My bedroom is on the third floor, next to my sister's room.",
      "Mai: What's in your bedroom?",
      "Tom: There's a bed, a desk and a big wardrobe. There's also a poster of my favourite football team on the wall.",
      "Mai: Is there a garden?",
      "Tom: No, there isn't, but there's a small balcony with some flowers."
    ], items: [
      { s: "Tom lives in a town house.", a: true },
      { s: "The house has two floors.", a: false },
      { s: "Tom's bedroom is next to his sister's room.", a: true },
      { s: "There is a poster of a pop singer on his wall.", a: false },
      { s: "Tom's house doesn't have a garden.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Mum: Nam, where are you?",
      "Nam: I'm in my bedroom, Mum. I'm looking for my school bag.",
      "Mum: Is it under your bed?",
      "Nam: No, it isn't. I looked there.",
      "Mum: Maybe it's in the living room. I saw a blue bag on the sofa.",
      "Nam: No, my bag is black. Oh wait, I remember now. It's behind the door in the kitchen.",
      "Mum: OK. Hurry up! The bus comes at half past six."
    ], items: [
      { q: "Where is Nam at the beginning?", options: ["In the kitchen", "In his bedroom", "In the living room", "In the bathroom"], answer: 1 },
      { q: "What is Nam looking for?", options: ["His shoes", "His school bag", "His book", "His phone"], answer: 1 },
      { q: "What colour is Nam's bag?", options: ["Blue", "Black", "Red", "Brown"], answer: 1 },
      { q: "Where is the bag in the end?", options: ["Under the bed", "On the sofa", "Behind the kitchen door", "In the wardrobe"], answer: 2 },
      { q: "What time does the bus come?", options: ["At 6:00", "At 6:30", "At 7:00", "At 7:30"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "I live in an apartment on the tenth floor of a tall building. It's small but comfortable. There {1} a living room, a kitchen, two bedrooms and a bathroom. The living room is my favourite room. There is a big sofa {2} the TV and the window. My {3} bedroom is bigger than mine, and it has a large wardrobe. In my room, there is a desk, a bed and a lamp. I don't have {4} posters, but I have many photos of my family on the wall.", blanks: [
      { options: ["are", "is", "am", "be"], answer: 0 },
      { options: ["between", "under", "next", "on"], answer: 0 },
      { options: ["parents'", "parent", "parents", "parent's"], answer: 0 },
      { options: ["any", "some", "a", "an"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Have you ever seen a stilt house? Many ethnic groups in the mountains of Viet Nam, like the Thai and the Tay, live in stilt houses. A stilt house stands on tall wooden posts, so it is about two metres above the ground. People build them this way to stay safe from floods and wild animals. Under the house, families often keep their tools, firewood and sometimes animals like chickens and pigs. The house usually has one big room where the whole family eats, talks and sleeps. In the middle of the room, there is a fireplace for cooking and keeping warm in winter. Today, many tourists visit villages in Mai Chau to stay in stilt houses and learn about local life.", items: [
      { q: "What is the passage mainly about?", options: ["Stilt houses", "Apartments in cities", "Wild animals", "Cooking in winter"], answer: 0 },
      { q: "How high is a stilt house above the ground?", options: ["About one metre", "About two metres", "About five metres", "About ten metres"], answer: 1 },
      { q: "Why do people build stilt houses?", options: ["To see the view", "To stay safe from floods and wild animals", "Because they are cheap", "To keep their cars"], answer: 1 },
      { q: "What do families keep under the house?", options: ["Their beds", "Tools, firewood and animals", "Their TV", "Their clothes"], answer: 1 },
      { q: "What is the fireplace used for?", options: ["Cooking and keeping warm", "Drying clothes", "Making tools", "Lighting the road"], answer: 0 },
      { q: "Where do many tourists go to stay in stilt houses?", options: ["Ha Noi", "Mai Chau", "Da Nang", "Hue"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 3. My friends ----------
g6add(3, {
  pron: [
    { opts: ["k[i]nd", "n[i]ce", "l[i]ke", "s[i]ster"], ans: 3 },
    { opts: ["f[u]nny", "c[u]rious", "s[u]nny", "l[u]nch"], ans: 1 },
    { opts: ["[ch]eek", "[ch]in", "[ch]emistry", "[ch]at"], ans: 2 },
    { opts: ["friend[s]", "eye[s]", "ear[s]", "lip[s]"], ans: 3 }
  ],
  stress: [
    { opts: ["creative", "confident", "curious", "friendly"], ans: 0 },
    { opts: ["clever", "funny", "patient", "polite"], ans: 3 },
    { opts: ["helpful", "sporty", "careful", "together"], ans: 3 },
    { opts: ["picnic", "birthday", "museum", "festival"], ans: 2 }
  ],
  vocab: [
    { q: "Lan always helps other people. She is very ___.", options: ["kind", "lazy", "shy", "boring"], answer: 0, explain: "kind = tốt bụng." },
    { q: "Nam tells funny stories and makes us laugh. He's ___.", options: ["funny", "serious", "quiet", "curious"], answer: 0, explain: "funny = vui tính." },
    { q: "Mai has a lot of new ideas. She is ___.", options: ["creative", "lazy", "shy", "rude"], answer: 0, explain: "creative = sáng tạo." },
    { q: "My best friend ___ long black hair.", options: ["has", "is", "have", "are"], answer: 0, explain: "Miêu tả ngoại hình: has + tóc/mắt..." },
    { q: "He ___ very confident. He isn't afraid of speaking in front of the class.", options: ["is", "has", "does", "have"], answer: 0, explain: "be + tính từ chỉ tính cách." },
    { q: "We ___ to the cinema tomorrow evening. I've got the tickets.", options: ["are going", "go", "goes", "went"], answer: 0, explain: "Kế hoạch đã sắp xếp → hiện tại tiếp diễn." },
    { q: "What ___ your best friend like? – She's friendly and hard-working.", options: ["is", "does", "do", "are"], answer: 0, explain: "What is she like? = Cô ấy là người thế nào?" },
    { q: "Hoa always asks questions and wants to learn new things. She is ___.", options: ["curious", "lazy", "careless", "noisy"], answer: 0, explain: "curious = tò mò, ham học hỏi." }
  ],
  comm: [
    { q: "Nam: \"What does your best friend look like?\" – Mai: \"___\"", options: ["She's tall and has short hair.", "She likes reading.", "She's eleven.", "She's my classmate."], answer: 0, explain: "look like → hỏi ngoại hình." },
    { q: "Lan: \"Would you like to come to my birthday party on Saturday?\" – Hoa: \"___\"", options: ["I'd love to. What time?", "Yes, I like.", "No, I'm not.", "Happy birthday!"], answer: 0, explain: "Nhận lời mời: I'd love to." },
    { q: "Minh: \"What are you doing this weekend?\" – Nam: \"___\"", options: ["I'm visiting my grandparents.", "I visit my grandparents yesterday.", "I'm fine.", "On foot."], answer: 0, explain: "Kế hoạch → hiện tại tiếp diễn." }
  ],
  error: [
    { s: "My best friend {A:is} short hair and {B:big} {C:brown} {D:eyes}.", ans: "A", fix: "has", explain: "Miêu tả tóc, mắt dùng has." },
    { s: "We {A:have} a picnic {B:in} the park {C:next} Sunday. I've already {D:packed} the food.", ans: "A", fix: "are having", explain: "Kế hoạch đã sắp xếp → hiện tại tiếp diễn." },
    { s: "{A:What} does she {B:looks} {C:like}? – She's {D:tall}.", ans: "B", fix: "look", explain: "Sau does dùng động từ nguyên mẫu: look." }
  ],
  rewrite: [
    { q: "Mai's hair is long and black.", cue: "Mai has", a: ["Mai has long black hair.", "Mai has long, black hair."] },
    { q: "Nam is a hard-working student.", cue: "Nam studies", a: ["Nam studies hard."] },
    { q: "My plan for tomorrow is to visit the museum.", cue: "I am", a: ["I am visiting the museum tomorrow."] },
    { q: "What is your friend's appearance?", cue: "What does", a: ["What does your friend look like?"] }
  ],
  reorder: [
    { s: "My best friend has short curly hair." },
    { s: "She is kind and always helps others." },
    { s: "We are having a party next Saturday." }
  ],
  clues: [
    { c: "Lan / have / big eyes / and / long hair.", a: ["Lan has big eyes and long hair."] },
    { c: "He / be / funny / and / creative.", a: ["He is funny and creative."] },
    { c: "We / visit / museum / tomorrow morning.", a: ["We are visiting the museum tomorrow morning."] }
  ],
  listen_tf: [
    { lines: [
      "Linh: Hi Mark! Who's that boy in the photo?",
      "Mark: That's Duc, my best friend. We've known each other since grade 1.",
      "Linh: He's tall! And he has short black hair.",
      "Mark: Yes. He's very sporty. He plays basketball for the school team.",
      "Linh: What's he like?",
      "Mark: He's friendly and funny. He always tells jokes. But he's also hard-working. He gets good marks in maths.",
      "Linh: Are you doing anything together this weekend?",
      "Mark: Yes, we're going to the science museum on Sunday morning."
    ], items: [
      { s: "Duc is Mark's best friend.", a: true },
      { s: "Duc has long black hair.", a: false },
      { s: "Duc plays basketball for the school team.", a: true },
      { s: "Duc gets bad marks in maths.", a: false },
      { s: "They are going to the science museum on Sunday.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Teacher: Today, Mai is going to talk about her best friend.",
      "Mai: My best friend is Hanh. She's twelve years old and lives near my house.",
      "Mai: She has a round face, big eyes and a lovely smile.",
      "Mai: Hanh is very creative. She can draw and make beautiful cards.",
      "Mai: She is also kind. Last week, when I was ill, she brought me her notes from every lesson.",
      "Mai: Next month, we're joining a drawing competition together."
    ], items: [
      { q: "How old is Hanh?", options: ["Ten", "Eleven", "Twelve", "Thirteen"], answer: 2 },
      { q: "What does Hanh look like?", options: ["She has a long face.", "She has a round face and big eyes.", "She has small eyes.", "She is very tall."], answer: 1 },
      { q: "What can Hanh do well?", options: ["Sing", "Dance", "Draw and make cards", "Play football"], answer: 2 },
      { q: "What did Hanh do when Mai was ill?", options: ["She cooked for Mai.", "She brought Mai her notes.", "She bought Mai a gift.", "She called the doctor."], answer: 1 },
      { q: "What are they doing next month?", options: ["Going on a trip", "Joining a drawing competition", "Having a party", "Visiting a museum"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "I have many friends, but my best friend is Nga. She {1} short curly hair and a big smile. Nga is very {2}. She always helps her classmates with their homework. She is also funny, so everyone likes her. We often play badminton together after school. This Saturday, we {3} a picnic in the park with some other friends. I'm going to bring sandwiches, and Nga {4} going to bring some fruit.", blanks: [
      { options: ["has", "is", "have", "are"], answer: 0 },
      { options: ["kind", "lazy", "rude", "boring"], answer: 0 },
      { options: ["are having", "have", "has", "had"], answer: 0 },
      { options: ["is", "are", "am", "be"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Every summer, Ha Noi Youth Club organises a camp for students aged ten to fourteen. This year, the camp is taking place at Ba Vi National Park from July 10th to July 14th. Campers will join many exciting activities. In the mornings, they will go hiking, learn how to put up tents and play team games. In the afternoons, there are art and music workshops. In the evenings, everyone sits around a campfire, sings songs and tells stories. The camp is a great way to make new friends and become more confident. The price is two million dong per person, including food and transport. Students can sign up on the club's website before June 30th.", items: [
      { q: "Who can join the camp?", options: ["Students aged 10 to 14", "Adults only", "Children under 10", "University students"], answer: 0 },
      { q: "Where is the camp this year?", options: ["Ha Long Bay", "Ba Vi National Park", "Cuc Phuong", "Sa Pa"], answer: 1 },
      { q: "How long does the camp last?", options: ["Three days", "Four days", "Five days", "A week"], answer: 2 },
      { q: "What do campers do in the evenings?", options: ["Go hiking", "Sing and tell stories around a campfire", "Watch TV", "Do homework"], answer: 1 },
      { q: "The word 'confident' is closest in meaning to ___.", options: ["sure of yourself", "tired", "hungry", "lazy"], answer: 0 },
      { q: "What is included in the price?", options: ["Only food", "Food and transport", "Only transport", "Clothes"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 4. My neighbourhood ----------
g6add(4, {
  pron: [
    { opts: ["c[a]thedral", "[a]bout", "b[a]nana", "s[a]d"], ans: 3 },
    { opts: ["n[oi]sy", "b[oy]", "t[oi]let", "p[o]st"], ans: 3 },
    { opts: ["p[ea]ceful", "str[ee]t", "b[ea]ch", "gr[ea]t"], ans: 3 },
    { opts: ["street[s]", "museum[s]", "temple[s]", "square[s]"], ans: 0 }
  ],
  stress: [
    { opts: ["temple", "gallery", "peaceful", "cathedral"], ans: 3 },
    { opts: ["noisy", "modern", "historic", "narrow"], ans: 2 },
    { opts: ["museum", "convenient", "exciting", "crossroads"], ans: 3 },
    { opts: ["polluted", "expensive", "beautiful", "important"], ans: 2 }
  ],
  vocab: [
    { q: "There are a lot of paintings in the ___.", options: ["art gallery", "railway station", "crossroads", "cathedral"], answer: 0, explain: "art gallery = phòng tranh." },
    { q: "We take the train at the ___.", options: ["railway station", "art gallery", "temple", "square"], answer: 0, explain: "railway station = ga tàu hoả." },
    { q: "Turn right at the ___ and the post office is on your left.", options: ["crossroads", "cathedral", "gallery", "temple"], answer: 0, explain: "crossroads = ngã tư." },
    { q: "My village is quiet and ___.", options: ["peaceful", "noisy", "crowded", "polluted"], answer: 0, explain: "peaceful = yên bình (đi cùng quiet)." },
    { q: "The city is ___ than the countryside.", options: ["noisier", "noisy", "more noisy", "noisiest"], answer: 0, explain: "noisy → noisier than." },
    { q: "This street is ___ than my street.", options: ["wider", "more wide", "wide", "widest"], answer: 0, explain: "wide → wider (thêm -r)." },
    { q: "Living in the city is ___ convenient than living in a village.", options: ["more", "most", "much", "many"], answer: 0, explain: "Tính từ dài: more + adj + than." },
    { q: "The food here is ___ than in my hometown.", options: ["better", "gooder", "more good", "best"], answer: 0, explain: "good → better." }
  ],
  comm: [
    { q: "Tourist: \"Excuse me, how can I get to the art gallery?\" – Nam: \"___\"", options: ["Go straight and turn left. It's on your right.", "It's very beautiful.", "I like art.", "Yes, you can."], answer: 0, explain: "Hỏi đường → chỉ đường." },
    { q: "Mai: \"What do you like about your neighbourhood?\" – Lan: \"___\"", options: ["It's peaceful and the people are friendly.", "I live there.", "It's on Le Loi Street.", "No, I don't."], answer: 0, explain: "Nêu điều mình thích." },
    { q: "Tourist: \"Thank you very much!\" – Minh: \"___\"", options: ["You're welcome.", "Yes, please.", "I'm sorry.", "Good idea."], answer: 0, explain: "Đáp lại lời cảm ơn: You're welcome." }
  ],
  error: [
    { s: "The city is {A:more noisy} {B:than} my {C:village} {D:at night}.", ans: "A", fix: "noisier", explain: "noisy (tận cùng -y) → noisier." },
    { s: "My street is {A:narrow} {B:than} {C:yours} {D:is}.", ans: "A", fix: "narrower", explain: "Có 'than' → cần so sánh hơn: narrower." },
    { s: "{A:Go} straight and {B:turn} left {C:on} the {D:crossroads}.", ans: "C", fix: "at", explain: "at the crossroads = ở ngã tư." }
  ],
  rewrite: [
    { q: "My village is quieter than the city.", cue: "The city is", a: ["The city is noisier than my village."] },
    { q: "The museum is not as big as the cathedral.", cue: "The cathedral is", a: ["The cathedral is bigger than the museum."] },
    { q: "Hoi An is more peaceful than Ha Noi.", cue: "Ha Noi is", a: ["Ha Noi is noisier than Hoi An.", "Ha Noi is less peaceful than Hoi An."] },
    { q: "Where is the railway station?", cue: "Can you tell me", a: ["Can you tell me where the railway station is?"] }
  ],
  reorder: [
    { s: "My neighbourhood is quieter than the city centre." },
    { s: "Turn left at the crossroads." },
    { s: "There is a beautiful cathedral in my town." }
  ],
  clues: [
    { c: "The countryside / be / peaceful / than / the city.", a: ["The countryside is more peaceful than the city."] },
    { c: "My street / be / wide / than / your street.", a: ["My street is wider than your street.", "My street is wider than yours."] },
    { c: "Go / straight / and / turn / right / at / crossroads.", a: ["Go straight and turn right at the crossroads."] }
  ],
  listen_tf: [
    { lines: [
      "Guide: Welcome to the old quarter of Hoi An. Let me tell you about this neighbourhood.",
      "Guide: The streets here are narrow, and there are lots of old yellow houses.",
      "Guide: On your left is the Japanese Covered Bridge. It's about four hundred years old.",
      "Guide: Cars can't come into the old town, so it's quieter and safer than other parts of the city.",
      "Guide: In the evening, people hang colourful lanterns in front of their shops.",
      "Guide: Please be careful at the crossroads. There are a lot of bicycles."
    ], items: [
      { s: "The streets in the old quarter are narrow.", a: true },
      { s: "The Japanese Covered Bridge is about two hundred years old.", a: false },
      { s: "Cars cannot come into the old town.", a: true },
      { s: "The old town is noisier than other parts of the city.", a: false },
      { s: "People hang lanterns in front of their shops in the evening.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Tourist: Excuse me. Is there a post office near here?",
      "Lan: Yes, there is. Go straight along this street for about two hundred metres.",
      "Lan: Then turn left at the crossroads. The post office is next to the bank.",
      "Tourist: Is it far?",
      "Lan: No, it's only a five-minute walk.",
      "Tourist: Great. And is there a good place to eat near the post office?",
      "Lan: Yes, there's a small restaurant opposite the post office. Their noodle soup is delicious.",
      "Tourist: Thank you so much!"
    ], items: [
      { q: "What is the tourist looking for?", options: ["A bank", "A post office", "A restaurant", "A railway station"], answer: 1 },
      { q: "How far should the tourist go straight?", options: ["About 100 m", "About 200 m", "About 500 m", "About 2 km"], answer: 1 },
      { q: "Where should the tourist turn left?", options: ["At the bank", "At the crossroads", "At the restaurant", "At the park"], answer: 1 },
      { q: "How long does it take to walk there?", options: ["Two minutes", "Five minutes", "Ten minutes", "Twenty minutes"], answer: 1 },
      { q: "Where is the restaurant?", options: ["Next to the bank", "Opposite the post office", "Behind the school", "At the crossroads"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "I live in a small neighbourhood in Da Lat. It's very beautiful and {1}. There are many flower gardens and pine trees. The air is fresh and cool all year round. My neighbourhood is {2} than the city centre because there aren't many cars. There is a market, a temple and a small art {3} near my house. The only problem is that the roads are narrow and hilly, so cycling is {4} difficult than walking.", blanks: [
      { options: ["peaceful", "noisy", "polluted", "crowded"], answer: 0 },
      { options: ["quieter", "quiet", "more quiet", "quietest"], answer: 0 },
      { options: ["gallery", "station", "crossroads", "square"], answer: 0 },
      { options: ["more", "most", "much", "very"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Hello, I'm Lucy. I live in York, a small city in the north of England. My neighbourhood is in the old part of the city. It's famous for its beautiful cathedral, York Minster, which is more than eight hundred years old. The streets around my house are narrow and made of stone. There are many small shops, cafés and a big square where people meet at weekends. I love my neighbourhood because it's historic and interesting. Tourists from all over the world come here every day. However, there are some disadvantages. In summer, the streets are very crowded, and the shops are more expensive than in other parts of the city. Still, I wouldn't like to live anywhere else.", items: [
      { q: "Where is York?", options: ["In the south of England", "In the north of England", "In Scotland", "In London"], answer: 1 },
      { q: "How old is York Minster?", options: ["About 100 years", "About 300 years", "More than 800 years", "About 80 years"], answer: 2 },
      { q: "What are the streets around Lucy's house like?", options: ["Wide and modern", "Narrow and made of stone", "Long and busy", "Dirty and noisy"], answer: 1 },
      { q: "Where do people meet at weekends?", options: ["In the cathedral", "In a big square", "In the park", "At the station"], answer: 1 },
      { q: "Which is a disadvantage of Lucy's neighbourhood?", options: ["It's boring.", "It's crowded in summer.", "There are no shops.", "It's very new."], answer: 1 },
      { q: "The word 'historic' is closest in meaning to ___.", options: ["important in history", "modern", "cheap", "small"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 5. Natural wonders of Viet Nam ----------
g6add(5, {
  pron: [
    { opts: ["c[a]ve", "l[a]ke", "w[a]terfall", "pl[a]ce"], ans: 2 },
    { opts: ["isl[a]nd", "b[a]ckpack", "m[a]p", "s[a]nd"], ans: 0 },
    { opts: ["f[o]rest", "r[o]ck", "h[o]t", "c[o]ld"], ans: 3 },
    { opts: ["mountain[s]", "cave[s]", "lake[s]", "river[s]"], ans: 2 }
  ],
  stress: [
    { opts: ["mountain", "forest", "island", "amazing"], ans: 3 },
    { opts: ["desert", "river", "waterfall", "canoe"], ans: 3 },
    { opts: ["backpack", "compass", "scissors", "explore"], ans: 3 },
    { opts: ["wonderful", "dangerous", "scissors", "exciting"], ans: 3 }
  ],
  vocab: [
    { q: "Fansipan is the highest ___ in Viet Nam.", options: ["mountain", "river", "beach", "desert"], answer: 0, explain: "mountain = ngọn núi." },
    { q: "Son Doong is a very large ___.", options: ["cave", "island", "waterfall", "beach"], answer: 0, explain: "cave = hang động." },
    { q: "Phu Quoc is a beautiful ___ in the south of Viet Nam.", options: ["island", "desert", "mountain", "cave"], answer: 0, explain: "island = hòn đảo." },
    { q: "You ___ bring a map when you go hiking.", options: ["must", "mustn't", "musts", "must to"], answer: 0, explain: "must + V: phải." },
    { q: "You ___ swim in this river. It's very deep.", options: ["mustn't", "must", "can", "should"], answer: 0, explain: "mustn't: không được (cấm, nguy hiểm)." },
    { q: "We need some ___ to cut the rope.", options: ["scissors", "sun cream", "water", "plaster"], answer: 0, explain: "scissors = cái kéo, dùng để cắt." },
    { q: "How ___ water do we need for the trip?", options: ["much", "many", "a", "any"], answer: 0, explain: "water không đếm được → How much." },
    { q: "There are a lot of beautiful ___ in Ha Long Bay.", options: ["islands", "island", "an island", "a island"], answer: 0, explain: "a lot of + danh từ đếm được số nhiều." }
  ],
  comm: [
    { q: "Mai: \"What should I bring to Ba Be Lake?\" – Nam: \"___\"", options: ["You must bring a raincoat.", "It's in Bac Kan.", "Yes, you should.", "It's beautiful."], answer: 0, explain: "Đưa lời khuyên về đồ cần mang." },
    { q: "Lan: \"Wow! The waterfall is so beautiful!\" – Hoa: \"___\"", options: ["Yes, it's amazing!", "No, thanks.", "You're welcome.", "I'm sorry."], answer: 0, explain: "Đồng tình với lời cảm thán." },
    { q: "Tourist: \"Can I swim here?\" – Guard: \"___\"", options: ["No, you mustn't. The water is dangerous.", "Yes, I can.", "It's a lake.", "Thank you."], answer: 0, explain: "Trả lời việc được phép hay không." }
  ],
  error: [
    { s: "You {A:must} {B:to bring} a {C:compass} {D:for the trip}.", ans: "B", fix: "bring", explain: "must + V nguyên mẫu (không có 'to')." },
    { s: "We {A:need} {B:a} water {C:and} some {D:food}.", ans: "B", fix: "some", explain: "water không đếm được → không dùng 'a'." },
    { s: "There {A:are} {B:many} {C:island} in {D:Ha Long Bay}.", ans: "C", fix: "islands", explain: "many + danh từ số nhiều: islands." }
  ],
  rewrite: [
    { q: "Don't swim near the waterfall.", cue: "You mustn't", a: ["You mustn't swim near the waterfall.", "You must not swim near the waterfall."] },
    { q: "It's necessary to bring a map.", cue: "You must", a: ["You must bring a map."] },
    { q: "Ha Long Bay has thousands of islands.", cue: "There are", a: ["There are thousands of islands in Ha Long Bay."] },
    { q: "Fansipan is higher than all the other mountains in Viet Nam.", cue: "Fansipan is the", a: ["Fansipan is the highest mountain in Viet Nam."] }
  ],
  reorder: [
    { s: "You must bring a map and a compass." },
    { s: "Ha Long Bay is a natural wonder of Viet Nam." },
    { s: "You mustn't throw rubbish in the cave." }
  ],
  clues: [
    { c: "We / must / take / some water / with us.", a: ["We must take some water with us."] },
    { c: "You / not / must / climb / the rocks.", a: ["You mustn't climb the rocks.", "You must not climb the rocks."] },
    { c: "Phong Nha / be / famous / for / its caves.", a: ["Phong Nha is famous for its caves."] }
  ],
  listen_tf: [
    { lines: [
      "Teacher: Class, next Saturday we're going to Ba Be Lake. Here is some important information.",
      "Teacher: We'll meet at the school gate at six o'clock in the morning. The bus leaves at half past six.",
      "Teacher: The trip takes about five hours, so bring some snacks and plenty of water.",
      "Teacher: You must wear comfortable shoes because we'll walk to a waterfall.",
      "Teacher: You mustn't swim in the lake without a teacher.",
      "Teacher: We'll come back on Sunday afternoon. Any questions?"
    ], items: [
      { s: "The class is going to Ba Be Lake next Saturday.", a: true },
      { s: "The bus leaves at six o'clock.", a: false },
      { s: "The trip takes about five hours.", a: true },
      { s: "Students can swim in the lake alone.", a: false },
      { s: "They will come back on Sunday afternoon.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Hi everyone! I'm Lan, and this is my vlog about Phong Nha Cave.",
      "We started our trip in Dong Hoi city and took a boat along the Son River for about one hour.",
      "The cave is about eight kilometres long, but tourists can only visit the first fifteen hundred metres.",
      "Inside, it's cool and dark, and there are beautiful rocks of different shapes.",
      "Our guide said we mustn't touch the rocks.",
      "After the cave, we had lunch by the river. The grilled fish was delicious!"
    ], items: [
      { q: "Which city did Lan start her trip from?", options: ["Hue", "Dong Hoi", "Da Nang", "Vinh"], answer: 1 },
      { q: "How did they get to the cave?", options: ["By bus", "By boat", "By bike", "On foot"], answer: 1 },
      { q: "How long is the cave?", options: ["About 1.5 km", "About 5 km", "About 8 km", "About 15 km"], answer: 2 },
      { q: "What mustn't tourists do inside?", options: ["Take photos", "Touch the rocks", "Talk", "Walk"], answer: 1 },
      { q: "What did Lan eat for lunch?", options: ["Noodles", "Grilled fish", "Rice and chicken", "Sandwiches"], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "Viet Nam has many natural wonders. Ha Long Bay has nearly two thousand {1}. Phong Nha – Ke Bang has many beautiful caves. Ban Gioc is a famous {2} on the border between Viet Nam and China. If you visit these places, you {3} follow some rules. For example, you mustn't leave rubbish or write on the rocks. You should also bring {4} water and a hat, because it is often hot and sunny.", blanks: [
      { options: ["islands", "deserts", "rivers", "mountains"], answer: 0 },
      { options: ["waterfall", "desert", "forest", "beach"], answer: 0 },
      { options: ["must", "mustn't", "can't", "don't"], answer: 0 },
      { options: ["some", "a", "an", "many"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Mui Ne is a small fishing village in Binh Thuan Province, about two hundred kilometres from Ho Chi Minh City. It is famous for its sand dunes, which look like a small desert by the sea. There are two kinds of sand dunes: the white sand dunes and the red sand dunes. Visitors can slide down the dunes on plastic boards or ride a jeep across the sand. The best time to visit is early in the morning, when the sand is cool and the sunrise is beautiful. Mui Ne also has long beaches, so it is great for swimming and kitesurfing. If you go there, you must bring sun cream and sunglasses, because the sun is very strong.", items: [
      { q: "Where is Mui Ne?", options: ["In Binh Thuan Province", "In Ha Noi", "In Quang Binh", "In Da Lat"], answer: 0 },
      { q: "What is Mui Ne famous for?", options: ["Caves", "Sand dunes", "Mountains", "Waterfalls"], answer: 1 },
      { q: "How many kinds of sand dunes are mentioned?", options: ["One", "Two", "Three", "Four"], answer: 1 },
      { q: "When is the best time to visit the dunes?", options: ["At noon", "In the afternoon", "Early in the morning", "At night"], answer: 2 },
      { q: "Which activity is NOT mentioned?", options: ["Sliding down the dunes", "Riding a jeep", "Kitesurfing", "Climbing mountains"], answer: 3 },
      { q: "Why must visitors bring sun cream?", options: ["The sun is very strong.", "It is cold.", "It often rains.", "The sand is wet."], answer: 0 }
    ] }
  ]
});

// ---------- Unit 6. Our Tet holiday ----------
g6add(6, {
  pron: [
    { opts: ["p[ea]ch", "f[ea]st", "y[ea]r", "m[ea]t"], ans: 2 },
    { opts: ["l[u]cky", "m[o]ney", "c[u]stom", "r[u]le"], ans: 3 },
    { opts: ["celebrat[ed]", "decorat[ed]", "visit[ed]", "clean[ed]"], ans: 3 },
    { opts: ["relative[s]", "flower[s]", "card[s]", "wish[es]"], ans: 3 }
  ],
  stress: [
    { opts: ["celebrate", "decorate", "relative", "together"], ans: 3 },
    { opts: ["lucky", "money", "flower", "receive"], ans: 3 },
    { opts: ["festival", "firework", "family", "tradition"], ans: 3 },
    { opts: ["apricot", "important", "special", "holiday"], ans: 1 }
  ],
  vocab: [
    { q: "Children receive ___ from adults at Tet.", options: ["lucky money", "fireworks", "sticky rice", "relatives"], answer: 0, explain: "lucky money = tiền lì xì." },
    { q: "In the north, people often buy ___ to decorate their houses at Tet.", options: ["peach flowers", "apricot blossoms", "roses", "sunflowers"], answer: 0, explain: "Miền Bắc chơi hoa đào (peach flowers); miền Nam chơi hoa mai." },
    { q: "We watch ___ at midnight on New Year's Eve.", options: ["fireworks", "lucky money", "calendars", "relatives"], answer: 0, explain: "watch fireworks = xem pháo hoa." },
    { q: "People make banh chung from ___, pork and green beans.", options: ["sticky rice", "noodles", "bread", "potatoes"], answer: 0, explain: "Bánh chưng làm từ gạo nếp (sticky rice)." },
    { q: "You ___ clean your house before Tet.", options: ["should", "shouldn't", "should to", "shoulds"], answer: 0, explain: "should + V: nên." },
    { q: "You ___ break things at Tet. People think it brings bad luck.", options: ["shouldn't", "should", "must", "can"], answer: 0, explain: "shouldn't + V: không nên." },
    { q: "Would you like ___ candied fruit?", options: ["some", "any", "an", "many"], answer: 0, explain: "Lời mời: Would you like some...?" },
    { q: "We visit our ___ on the second day of Tet.", options: ["relatives", "relations", "relationship", "related"], answer: 0, explain: "relatives = họ hàng." }
  ],
  comm: [
    { q: "Nam: \"Happy New Year!\" – Mai: \"___\"", options: ["Happy New Year! I wish you good health.", "Thank you. Goodbye.", "Yes, it's new.", "Congratulations!"], answer: 0, explain: "Đáp lại lời chúc năm mới bằng lời chúc." },
    { q: "Grandma: \"Here's some lucky money for you.\" – Minh: \"___\"", options: ["Thank you, Grandma. I wish you a long life.", "It's not enough.", "No, thanks.", "You're welcome."], answer: 0, explain: "Cảm ơn và chúc khi nhận lì xì." },
    { q: "Lan: \"Would you like some banh chung?\" – Tom: \"___\"", options: ["Yes, please. It looks delicious.", "Yes, I would like.", "No, I don't.", "Here you are."], answer: 0, explain: "Nhận lời mời ăn: Yes, please." }
  ],
  error: [
    { s: "You {A:should} {B:to visit} your grandparents {C:on} the first day {D:of Tet}.", ans: "B", fix: "visit", explain: "should + V nguyên mẫu." },
    { s: "Would you like {A:any} {B:candied} fruit? – Yes, {C:please}. It {D:looks} nice.", ans: "A", fix: "some", explain: "Câu mời dùng some." },
    { s: "We {A:don't} have {B:some} {C:peach} flowers {D:this year}.", ans: "B", fix: "any", explain: "Câu phủ định dùng any." }
  ],
  rewrite: [
    { q: "It's a good idea to clean the house before Tet.", cue: "You should", a: ["You should clean the house before Tet."] },
    { q: "It's not a good idea to argue at Tet.", cue: "You shouldn't", a: ["You shouldn't argue at Tet.", "You should not argue at Tet."] },
    { q: "Do you want some sticky rice?", cue: "Would you like", a: ["Would you like some sticky rice?"] },
    { q: "Tet is my favourite holiday.", cue: "I like Tet", a: ["I like Tet best.", "I like Tet the best.", "I like Tet most."] }
  ],
  reorder: [
    { s: "Children receive lucky money at Tet." },
    { s: "We should decorate our house before Tet." },
    { s: "People shouldn't break anything during Tet." }
  ],
  clues: [
    { c: "We / should / visit / our relatives / at Tet.", a: ["We should visit our relatives at Tet."] },
    { c: "My mum / buy / some peach flowers / yesterday.", a: ["My mum bought some peach flowers yesterday."] },
    { c: "You / not / should / say / bad words / at Tet.", a: ["You shouldn't say bad words at Tet.", "You should not say bad words at Tet."] }
  ],
  listen_tf: [
    { lines: [
      "Tom: Mai, what does your family do before Tet?",
      "Mai: We clean and decorate the house. My dad buys a peach tree, and my mum makes banh chung.",
      "Tom: How long does it take to cook banh chung?",
      "Mai: About ten hours! We stay up and watch the pot together.",
      "Tom: What do you do on the first day of Tet?",
      "Mai: We wear new clothes and visit my grandparents. They give me lucky money in a red envelope.",
      "Tom: Is there anything you shouldn't do?",
      "Mai: Yes, we shouldn't sweep the floor on the first day. People believe it sweeps away good luck."
    ], items: [
      { s: "Mai's father buys a peach tree before Tet.", a: true },
      { s: "It takes about two hours to cook banh chung.", a: false },
      { s: "Mai visits her grandparents on the first day of Tet.", a: true },
      { s: "Lucky money is put in a yellow envelope.", a: false },
      { s: "Mai's family doesn't sweep the floor on the first day.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Interviewer: Kenji, you're from Japan. How do Japanese people celebrate the New Year?",
      "Kenji: Our New Year is on January first. Before that, we clean our houses carefully.",
      "Kenji: On New Year's Eve, we eat long noodles called toshikoshi soba for a long life.",
      "Kenji: At midnight, temples ring their bells one hundred and eight times.",
      "Kenji: On New Year's Day, children get money in small envelopes, like lucky money in Viet Nam.",
      "Kenji: We also send New Year postcards to our friends and relatives."
    ], items: [
      { q: "When is the New Year in Japan?", options: ["January 1st", "February 1st", "December 31st", "In spring"], answer: 0 },
      { q: "Why do Japanese people eat long noodles?", options: ["For good luck in school", "For a long life", "Because they are cheap", "For money"], answer: 1 },
      { q: "How many times do temple bells ring?", options: ["12", "100", "108", "180"], answer: 2 },
      { q: "What do children get on New Year's Day?", options: ["Toys", "Money in envelopes", "New clothes", "Sweets"], answer: 1 },
      { q: "What do people send to friends?", options: ["Flowers", "Cakes", "Postcards", "Fruit"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Tet is the most important holiday in Viet Nam. Before Tet, people clean and {1} their houses. They buy peach flowers or apricot blossoms and make banh chung. On New Year's Eve, many families watch {2} together. During Tet, children wear new clothes and receive {3} money from their grandparents and parents. People believe that you {4} say bad words or argue, because it may bring bad luck for the whole year.", blanks: [
      { options: ["decorate", "decorative", "decoration", "decorator"], answer: 0 },
      { options: ["fireworks", "relatives", "flowers", "envelopes"], answer: 0 },
      { options: ["lucky", "luck", "luckily", "unlucky"], answer: 0 },
      { options: ["shouldn't", "should", "must", "can"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "In many families in Viet Nam, an important custom at Tet is called \"xong dat\", or first-footing. People believe that the first person who enters a house after midnight on New Year's Eve brings luck for the whole year. So families often choose a person carefully. It should be someone kind, healthy and successful. This person usually brings a small gift, like a bag of salt or some fruit, and says good wishes to the family. Children also have their own traditions. They wear new clothes, say Happy New Year to their grandparents, and receive lucky money in red envelopes. Red is a popular colour at Tet because people think it brings happiness and good luck.", items: [
      { q: "What is 'xong dat'?", options: ["A kind of food", "The first person to enter a house in the New Year", "A Tet song", "A flower"], answer: 1 },
      { q: "When does first-footing happen?", options: ["Before Tet", "After midnight on New Year's Eve", "On the tenth day of Tet", "At noon"], answer: 1 },
      { q: "What kind of person do families choose?", options: ["Someone kind, healthy and successful", "Someone young and rich", "A stranger", "A child"], answer: 0 },
      { q: "What gift might the first-footer bring?", options: ["A bag of salt or some fruit", "A TV", "Clothes", "Flowers only"], answer: 0 },
      { q: "Why is red popular at Tet?", options: ["It's cheap.", "People think it brings happiness and luck.", "It's the colour of the flag only.", "Children like it."], answer: 1 },
      { q: "The word 'custom' is closest in meaning to ___.", options: ["tradition", "shop", "price", "rule of a game"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 7. Television ----------
g6add(7, {
  pron: [
    { opts: ["ch[a]nnel", "c[a]mera", "f[a]mily", "g[a]me"], ans: 3 },
    { opts: ["[ch]annel", "[ch]ildren", "[ch]ess", "[ch]aracter"], ans: 3 },
    { opts: ["c[o]medy", "d[o]cumentary", "pr[o]gramme", "h[o]t"], ans: 2 },
    { opts: ["watch[ed]", "laugh[ed]", "start[ed]", "finish[ed]"], ans: 2 }
  ],
  stress: [
    { opts: ["cartoon", "channel", "comedy", "viewer"], ans: 0 },
    { opts: ["programme", "animal", "funny", "event"], ans: 3 },
    { opts: ["documentary", "educational", "competition", "favourite"], ans: 3 },
    { opts: ["boring", "exciting", "popular", "clever"], ans: 1 }
  ],
  vocab: [
    { q: "My little brother loves watching ___ like Tom and Jerry.", options: ["cartoons", "documentaries", "weather forecasts", "game shows"], answer: 0, explain: "Tom and Jerry là phim hoạt hình (cartoon)." },
    { q: "I always watch the ___ to know if it will rain tomorrow.", options: ["weather forecast", "comedy", "cartoon", "game show"], answer: 0, explain: "weather forecast = dự báo thời tiết." },
    { q: "VTV3 is my favourite TV ___.", options: ["channel", "viewer", "comedy", "remote"], answer: 0, explain: "channel = kênh." },
    { q: "This ___ about animals is very educational.", options: ["documentary", "comedy", "cartoon", "channel"], answer: 0, explain: "documentary = phim tài liệu." },
    { q: "___ is your favourite programme? – It's 'Children are always right'.", options: ["What", "Who", "Where", "When"], answer: 0, explain: "Hỏi cái gì → What." },
    { q: "I was tired, ___ I went to bed early.", options: ["so", "but", "and", "or"], answer: 0, explain: "so chỉ kết quả." },
    { q: "The film is long, ___ it is very interesting.", options: ["but", "so", "because", "or"], answer: 0, explain: "but nối hai ý trái ngược." },
    { q: "___ programmes do you watch every day? – Two or three.", options: ["How many", "How much", "What", "Which"], answer: 0, explain: "Hỏi số lượng (đếm được) → How many." }
  ],
  comm: [
    { q: "Nam: \"What's on TV tonight?\" – Mai: \"___\"", options: ["There's a football match at eight.", "I'm watching TV.", "It's a TV.", "Yes, it is."], answer: 0, explain: "Trả lời có chương trình gì." },
    { q: "Lan: \"Do you like game shows?\" – Hoa: \"___\"", options: ["Yes, they're fun and exciting.", "Yes, I watch.", "No, I'm not.", "At seven."], answer: 0, explain: "Trả lời Yes/No kèm lý do." },
    { q: "Mum: \"Turn off the TV and do your homework.\" – Minh: \"___\"", options: ["OK, Mum.", "You're welcome.", "Me too.", "Good idea, thanks."], answer: 0, explain: "Đồng ý làm theo: OK." }
  ],
  error: [
    { s: "I like cartoons {A:so} my brother {B:likes} {C:sports} {D:programmes}.", ans: "A", fix: "but", explain: "Hai ý trái ngược → but." },
    { s: "{A:Who} channel {B:do} you {C:like} {D:best}?", ans: "A", fix: "Which", explain: "Which + danh từ: Which channel." },
    { s: "The programme {A:was} boring, {B:because} I {C:turned} off the {D:TV}.", ans: "B", fix: "so", explain: "Chỉ kết quả → so." }
  ],
  rewrite: [
    { q: "The film was funny. We laughed a lot.", cue: "The film was funny, so", a: ["The film was funny, so we laughed a lot."] },
    { q: "My favourite programme is the weather forecast.", cue: "I like", a: ["I like the weather forecast best.", "I like the weather forecast most.", "I like the weather forecast the best."] },
    { q: "I wanted to watch TV. I had a lot of homework.", cue: "I wanted to watch TV, but", a: ["I wanted to watch TV, but I had a lot of homework."] },
    { q: "When does the cartoon start?", cue: "What time", a: ["What time does the cartoon start?"] }
  ],
  reorder: [
    { s: "My favourite programme is a cartoon." },
    { s: "I like comedies because they are funny." },
    { s: "What time does the game show start?" }
  ],
  clues: [
    { c: "I / watch / weather forecast / every evening.", a: ["I watch the weather forecast every evening."] },
    { c: "The film / be / long, / but / it / be / interesting.", a: ["The film is long, but it is interesting.", "The film was long, but it was interesting."] },
    { c: "Which / channel / you / like / best?", a: ["Which channel do you like best?"] }
  ],
  listen_tf: [
    { lines: [
      "Host: Welcome to 'Kids' Corner'. Today we asked students about their favourite TV programmes.",
      "Phong: I love 'Animal World'. It's a documentary about wild animals. It's on VTV2 every Tuesday at eight p.m.",
      "Host: Why do you like it?",
      "Phong: Because I can learn a lot about animals. Last week, there was an episode about elephants in Africa.",
      "Host: Do you watch TV every day?",
      "Phong: No. I only watch about one hour a day, because I have a lot of homework.",
      "Host: Thanks, Phong!"
    ], items: [
      { s: "Phong's favourite programme is a documentary.", a: true },
      { s: "'Animal World' is on every Thursday.", a: false },
      { s: "Last week's episode was about elephants in Africa.", a: true },
      { s: "Phong watches TV for three hours a day.", a: false },
      { s: "Phong has a lot of homework.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Here is tonight's TV guide.",
      "At six o'clock on VTV7, there's 'Science Fun', a programme for children about easy science experiments.",
      "At seven, don't miss the weather forecast and the news on VTV1.",
      "At half past seven, on VTV3, there's the game show 'Who wants to be a millionaire?'.",
      "At nine o'clock, there's an American comedy called 'Happy Family'. It's about a funny family with four children.",
      "Enjoy your evening!"
    ], items: [
      { q: "What is 'Science Fun' about?", options: ["Animals", "Easy science experiments", "Sports", "Music"], answer: 1 },
      { q: "Which channel is the news on?", options: ["VTV1", "VTV3", "VTV7", "VTV6"], answer: 0 },
      { q: "What time is the game show?", options: ["At 6:00", "At 7:00", "At 7:30", "At 9:00"], answer: 2 },
      { q: "What kind of programme is 'Happy Family'?", options: ["A cartoon", "A documentary", "A comedy", "A game show"], answer: 2 },
      { q: "How many children are there in the 'Happy Family'?", options: ["Two", "Three", "Four", "Five"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Television is a popular form of entertainment for children. There are many kinds of programmes, such as cartoons, game shows and {1}. Some programmes are educational, {2} children can learn a lot from them. For example, 'The Little Scientist' teaches children about the world around them. However, watching too much TV is not good for your eyes, {3} you should only watch about one hour a day. {4} programme do you like best?", blanks: [
      { options: ["documentaries", "channels", "viewers", "remotes"], answer: 0 },
      { options: ["so", "but", "or", "because"], answer: 0 },
      { options: ["so", "but", "or", "although"], answer: 0 },
      { options: ["Which", "Who", "Where", "How"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "'Đường lên đỉnh Olympia' (The Road to Mount Olympia) is one of the most popular TV game shows in Viet Nam. It started in 1999 on VTV3. In the show, four high school students answer questions about many subjects, such as maths, science, history and English. There are four rounds: Warm-up, Obstacle, Acceleration and Finish. The student with the highest score wins the week's competition. The best students then take part in the final at the end of the year. The winner of the final gets a scholarship to study at a university abroad. Many viewers, both young and old, watch the show every Sunday because it is both exciting and educational.", items: [
      { q: "When did the show start?", options: ["In 1989", "In 1999", "In 2009", "In 2019"], answer: 1 },
      { q: "Which channel shows the programme?", options: ["VTV1", "VTV3", "VTV6", "VTV7"], answer: 1 },
      { q: "How many students take part in each show?", options: ["Two", "Three", "Four", "Five"], answer: 2 },
      { q: "How many rounds are there?", options: ["Three", "Four", "Five", "Six"], answer: 1 },
      { q: "What does the winner of the final get?", options: ["A car", "A scholarship to study abroad", "A house", "A trip to Mount Olympia"], answer: 1 },
      { q: "The word 'educational' is closest in meaning to ___.", options: ["helping you learn", "boring", "very long", "funny"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 8. Sports and games ----------
g6add(8, {
  pron: [
    { opts: ["f[oo]tball", "g[oo]d", "l[oo]k", "f[oo]d"], ans: 3 },
    { opts: ["b[a]dminton", "m[a]rathon", "r[a]cket", "t[a]ble"], ans: 3 },
    { opts: ["play[ed]", "watch[ed]", "kick[ed]", "jump[ed]"], ans: 0 },
    { opts: ["s[w]imming", "[w]in", "[w]rite", "[w]eek"], ans: 2 }
  ],
  stress: [
    { opts: ["football", "badminton", "cycling", "karate"], ans: 3 },
    { opts: ["marathon", "equipment", "gymnastics", "together"], ans: 0 },
    { opts: ["racket", "goggles", "volleyball", "guitar"], ans: 3 },
    { opts: ["champion", "competition", "member", "sporty"], ans: 1 }
  ],
  vocab: [
    { q: "You need a racket and a shuttlecock to play ___.", options: ["badminton", "football", "chess", "swimming"], answer: 0, explain: "Cầu lông (badminton) cần vợt và quả cầu." },
    { q: "My brother does ___ at the club. He wears a white uniform and a black belt.", options: ["karate", "chess", "cycling", "swimming"], answer: 0, explain: "Võ karate có võ phục trắng và đai." },
    { q: "Thousands of people ran in the Ha Noi ___ last Sunday.", options: ["marathon", "chess", "badminton", "karate"], answer: 0, explain: "marathon = cuộc chạy đường dài." },
    { q: "We ___ volleyball on the beach last summer.", options: ["played", "play", "plays", "playing"], answer: 0, explain: "last summer → quá khứ đơn." },
    { q: "___ you go swimming yesterday? – No, I didn't.", options: ["Did", "Do", "Were", "Are"], answer: 0, explain: "Câu hỏi quá khứ đơn: Did..." },
    { q: "___ your shoes before you go into the gym.", options: ["Take off", "Takes off", "Taking off", "To take off"], answer: 0, explain: "Câu mệnh lệnh: V nguyên mẫu đứng đầu câu." },
    { q: "Our team ___ the match yesterday. We were very happy.", options: ["won", "win", "wins", "winning"], answer: 0, explain: "win → won (bất quy tắc)." },
    { q: "Chess is a game for two ___.", options: ["players", "plays", "playing", "played"], answer: 0, explain: "player = người chơi; two + danh từ số nhiều." }
  ],
  comm: [
    { q: "Nam: \"Let's play table tennis after school.\" – Mai: \"___\"", options: ["Great idea!", "Yes, I play.", "I'm fine.", "Thank you."], answer: 0, explain: "Đồng ý lời rủ: Great idea!" },
    { q: "Lan: \"We won the match!\" – Hoa: \"___\"", options: ["Congratulations!", "Never mind.", "That's too bad.", "Sorry."], answer: 0, explain: "Chúc mừng chiến thắng." },
    { q: "Coach: \"How often do you practise?\" – Minh: \"___\"", options: ["Three times a week.", "For an hour.", "At the sports centre.", "With my friends."], answer: 0, explain: "How often → tần suất." }
  ],
  error: [
    { s: "I {A:play} {B:chess} with my {C:grandfather} {D:last night}.", ans: "A", fix: "played", explain: "last night → quá khứ đơn: played." },
    { s: "{A:Did} you {B:watched} the {C:football} match {D:yesterday}?", ans: "B", fix: "watch", explain: "Sau Did dùng động từ nguyên mẫu." },
    { s: "{A:Not} {B:run} {C:near} the {D:swimming pool}!", ans: "A", fix: "Don't", explain: "Mệnh lệnh phủ định: Don't + V." }
  ],
  rewrite: [
    { q: "Please don't be late for the match.", cue: "Don't", a: ["Don't be late for the match."] },
    { q: "My favourite sport is badminton.", cue: "I like", a: ["I like badminton best.", "I like badminton most.", "I like badminton the best."] },
    { q: "Nam is good at swimming.", cue: "Nam swims", a: ["Nam swims well."] },
    { q: "Let's play football after school.", cue: "Why don't we", a: ["Why don't we play football after school?"] }
  ],
  reorder: [
    { s: "I played badminton with my sister yesterday." },
    { s: "Did you watch the football match last night?" },
    { s: "Don't forget to bring your racket." }
  ],
  clues: [
    { c: "We / play / football / in the park / last Saturday.", a: ["We played football in the park last Saturday."] },
    { c: "you / go / swimming / yesterday?", a: ["Did you go swimming yesterday?"] },
    { c: "Not / forget / bring / your goggles.", a: ["Don't forget to bring your goggles."] }
  ],
  listen_tf: [
    { lines: [
      "Mai: Hi Duc. You look tired. What did you do yesterday?",
      "Duc: I took part in the school sports day. I ran in the 400-metre race.",
      "Mai: Wow! Did you win?",
      "Duc: No, I didn't. I came second. My friend Long won the race.",
      "Mai: That's still great. What other sports did people play?",
      "Duc: There were football, badminton and tug of war. My class won the tug of war!",
      "Mai: Congratulations! I couldn't go because I was ill."
    ], items: [
      { s: "Duc took part in the school sports day yesterday.", a: true },
      { s: "Duc won the 400-metre race.", a: false },
      { s: "Long won the race.", a: true },
      { s: "Duc's class lost the tug of war.", a: false },
      { s: "Mai didn't go because she was ill.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Hello, I'm Coach Hung from the Star Sports Centre.",
      "This summer, we're opening three new classes for children aged eight to fourteen.",
      "The swimming class is on Monday and Wednesday mornings.",
      "The karate class is on Tuesday and Thursday evenings, from six to seven thirty.",
      "The chess class is on Saturday afternoons.",
      "Each class costs five hundred thousand dong a month. Please remember: bring a water bottle and don't be late!"
    ], items: [
      { q: "How many new classes are there?", options: ["Two", "Three", "Four", "Five"], answer: 1 },
      { q: "Who can join the classes?", options: ["Children aged 8 to 14", "Adults", "Children under 6", "Everyone"], answer: 0 },
      { q: "When is the swimming class?", options: ["Monday and Wednesday mornings", "Tuesday and Thursday evenings", "Saturday afternoons", "Every day"], answer: 0 },
      { q: "What time does the karate class finish?", options: ["At 6:00", "At 6:30", "At 7:00", "At 7:30"], answer: 3 },
      { q: "How much does each class cost per month?", options: ["300,000 dong", "400,000 dong", "500,000 dong", "600,000 dong"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Sport is good for our health. At my school, students can join many sports clubs. Last year, I {1} the badminton club. We practised twice a week after school. In December, our club took part in a competition, and I {2} a silver medal. My best friend prefers {3}. It's a quiet game, but it helps her think carefully. Our teacher always tells us: \"{4} forget to warm up before you play any sport!\"", blanks: [
      { options: ["joined", "join", "joins", "joining"], answer: 0 },
      { options: ["won", "win", "wins", "winning"], answer: 0 },
      { options: ["chess", "marathon", "karate", "cycling"], answer: 0 },
      { options: ["Don't", "Not", "No", "Doesn't"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "The Olympic Games are the biggest sports event in the world. The first Olympic Games took place in Olympia, Greece, about 2,800 years ago. In those days, there were only a few events, like running and wrestling, and only men could take part. The modern Olympic Games started in Athens in 1896. Today, the Summer Olympics and the Winter Olympics are held every four years. Athletes from more than two hundred countries compete in many sports, such as swimming, gymnastics, cycling and football. The winners receive gold, silver and bronze medals. Viet Nam won its first Olympic gold medal in 2016, when Hoang Xuan Vinh won the shooting competition in Rio de Janeiro.", items: [
      { q: "Where did the first Olympic Games take place?", options: ["In Athens", "In Olympia, Greece", "In Rome", "In Rio de Janeiro"], answer: 1 },
      { q: "Who could take part in the first Olympic Games?", options: ["Only women", "Only men", "Children", "Everyone"], answer: 1 },
      { q: "When did the modern Olympic Games start?", options: ["In 1886", "In 1896", "In 1906", "In 2016"], answer: 1 },
      { q: "How often are the Summer Olympics held?", options: ["Every year", "Every two years", "Every four years", "Every five years"], answer: 2 },
      { q: "The word 'compete' is closest in meaning to ___.", options: ["take part to win", "watch", "teach", "help"], answer: 0 },
      { q: "In which sport did Viet Nam win its first Olympic gold medal?", options: ["Swimming", "Shooting", "Football", "Gymnastics"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 9. Cities of the world ----------
g6add(9, {
  pron: [
    { opts: ["c[a]pital", "l[a]ndmark", "p[a]lace", "r[a]iny"], ans: 3 },
    { opts: ["t[ow]er", "t[ow]n", "d[ow]n", "sn[ow]"], ans: 3 },
    { opts: ["[s]ydney", "[s]treet", "[s]ure", "[s]ea"], ans: 2 },
    { opts: ["citi[es]", "palac[es]", "bridg[es]", "hous[es]"], ans: 0 }
  ],
  stress: [
    { opts: ["capital", "landmark", "palace", "exciting"], ans: 3 },
    { opts: ["tower", "postcard", "museum", "rainy"], ans: 2 },
    { opts: ["delicious", "fantastic", "important", "beautiful"], ans: 3 },
    { opts: ["Paris", "London", "Japan", "Tokyo"], ans: 2 }
  ],
  vocab: [
    { q: "Ha Noi is the ___ of Viet Nam.", options: ["capital", "palace", "tower", "landmark"], answer: 0, explain: "capital = thủ đô." },
    { q: "The Eiffel Tower is a famous ___ in Paris.", options: ["landmark", "postcard", "capital", "bridge"], answer: 0, explain: "landmark = địa danh nổi tiếng." },
    { q: "I sent my grandparents a ___ from London.", options: ["postcard", "palace", "tower", "capital"], answer: 0, explain: "send a postcard = gửi bưu thiếp." },
    { q: "Tokyo is one of the ___ cities in the world.", options: ["largest", "larger", "large", "most large"], answer: 0, explain: "one of the + so sánh nhất: the largest." },
    { q: "This is my postcard. Where is ___?", options: ["yours", "your", "you", "you're"], answer: 0, explain: "Đại từ sở hữu: yours = your postcard." },
    { q: "London is famous for ___ red buses.", options: ["its", "it's", "it", "their"], answer: 0, explain: "Tính từ sở hữu của it là its." },
    { q: "Bangkok is ___ city I have visited.", options: ["the most exciting", "more exciting", "the excitingest", "exciting"], answer: 0, explain: "Tính từ dài: the most + adj." },
    { q: "It's often ___ in London, so take an umbrella.", options: ["rainy", "rain", "rains", "raining"], answer: 0, explain: "be + tính từ: rainy (có mưa)." }
  ],
  comm: [
    { q: "Nam: \"Have you ever been to Singapore?\" – Mai: \"___\"", options: ["Yes, I went there last summer.", "Yes, I go.", "No, I'm not.", "It's a city."], answer: 0, explain: "Trả lời đã từng đến và nêu thời gian." },
    { q: "Tom: \"What's Sydney like?\" – Lan: \"___\"", options: ["It's beautiful and clean.", "I like it.", "It's in Australia.", "Yes, it is."], answer: 0, explain: "What's ... like? → hỏi đặc điểm." },
    { q: "Hoa: \"Here's a postcard from Paris for you.\" – Minh: \"___\"", options: ["How lovely! Thank you.", "You're welcome.", "Not at all.", "Never mind."], answer: 0, explain: "Cảm ơn khi nhận quà." }
  ],
  error: [
    { s: "Tokyo is {A:the most busy} city {B:I} have {C:ever} {D:visited}.", ans: "A", fix: "the busiest", explain: "busy (tận cùng -y) → the busiest." },
    { s: "Sydney is famous {A:for} {B:it's} {C:opera house} and {D:beaches}.", ans: "B", fix: "its", explain: "Tính từ sở hữu: its (it's = it is)." },
    { s: "This book is {A:my}. {B:That one} is {C:yours}, {D:right}?", ans: "A", fix: "mine", explain: "Đứng một mình sau be → đại từ sở hữu: mine." }
  ],
  rewrite: [
    { q: "No city in Viet Nam is bigger than Ho Chi Minh City.", cue: "Ho Chi Minh City is the", a: ["Ho Chi Minh City is the biggest city in Viet Nam."] },
    { q: "This is my camera.", cue: "This camera is", a: ["This camera is mine."] },
    { q: "These are their postcards.", cue: "These postcards are", a: ["These postcards are theirs."] },
    { q: "Paris is more beautiful than any other city I know.", cue: "Paris is the", a: ["Paris is the most beautiful city I know."] }
  ],
  reorder: [
    { s: "London is famous for its red buses." },
    { s: "Tokyo is one of the biggest cities in the world." },
    { s: "Is this postcard yours or mine?" }
  ],
  clues: [
    { c: "Ha Noi / be / capital / of / Viet Nam.", a: ["Ha Noi is the capital of Viet Nam."] },
    { c: "This / be / the / old / building / in my town.", a: ["This is the oldest building in my town."] },
    { c: "That umbrella / be / not / mine. / It / be / hers.", a: ["That umbrella is not mine. It is hers.", "That umbrella isn't mine. It's hers."] }
  ],
  listen_tf: [
    { lines: [
      "Lan: Hi Jack. I saw your photos. Where did you go last summer?",
      "Jack: I went to Seoul, the capital of South Korea, with my family.",
      "Lan: How was it?",
      "Jack: Amazing! It's a modern city, but it also has old palaces. We visited Gyeongbokgung Palace and wore traditional clothes there.",
      "Lan: What about the food?",
      "Jack: It was delicious. My favourite dish was kimchi fried rice. But it was the hottest week of the year!",
      "Lan: Did you buy any souvenirs?",
      "Jack: Yes, I bought some postcards and a small fan for my grandma."
    ], items: [
      { s: "Jack went to Seoul last summer.", a: true },
      { s: "Seoul is the capital of Japan.", a: false },
      { s: "Jack wore traditional clothes at the palace.", a: true },
      { s: "It was the coldest week of the year.", a: false },
      { s: "Jack bought a fan for his grandma.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Guide: Good morning and welcome to London! I'm Emma, your guide today.",
      "Guide: First, we'll visit Big Ben. It's one of the most famous clocks in the world.",
      "Guide: Then we'll take a boat on the River Thames to Tower Bridge.",
      "Guide: At twelve o'clock, we'll have lunch. You can try fish and chips, a traditional British dish.",
      "Guide: In the afternoon, we'll go to Buckingham Palace, where the King lives.",
      "Guide: Please remember, London is often rainy, so keep your umbrella with you."
    ], items: [
      { q: "What is the guide's name?", options: ["Anna", "Emma", "Ella", "Mary"], answer: 1 },
      { q: "What is Big Ben?", options: ["A bridge", "A palace", "A famous clock", "A river"], answer: 2 },
      { q: "How will they get to Tower Bridge?", options: ["By bus", "By boat", "On foot", "By taxi"], answer: 1 },
      { q: "What traditional dish can they try?", options: ["Fish and chips", "Pizza", "Noodles", "Burgers"], answer: 0 },
      { q: "Why should visitors keep their umbrellas?", options: ["It's sunny.", "London is often rainy.", "It's windy.", "It's snowy."], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "Singapore is a small country in Southeast Asia, and it is also a city. It is one of the {1} cities in the world. There are many parks and trees, so people call it a \"garden city\". Singapore is famous for {2} Merlion, a statue with the head of a lion and the body of a fish. The weather there is hot and {3} all year round. Last year, my family visited Singapore. My sister bought a lot of souvenirs, but I only bought one postcard. Hers were more expensive than {4}.", blanks: [
      { options: ["cleanest", "cleaner", "clean", "most clean"], answer: 0 },
      { options: ["its", "it's", "it", "their"], answer: 0 },
      { options: ["rainy", "snowy", "cold", "dry"], answer: 0 },
      { options: ["mine", "my", "me", "I"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Dear Nga, I'm writing to you from Paris! It's the capital of France and one of the most beautiful cities in the world. The weather is cool and sunny. Yesterday, we went to the top of the Eiffel Tower. It's more than three hundred metres tall, and the view of the city was fantastic. Today, we visited the Louvre, the biggest art museum in the world. I saw the famous painting of Mona Lisa. It's smaller than I thought! French food is delicious. I love the croissants, but they're more expensive than banh mi at home. Tomorrow, we're taking a boat trip on the River Seine. I'll send you a postcard. See you soon! Love, Mai", items: [
      { q: "Where is Mai now?", options: ["In London", "In Paris", "In Rome", "In Ha Noi"], answer: 1 },
      { q: "What is the weather like?", options: ["Cold and rainy", "Hot and sunny", "Cool and sunny", "Snowy"], answer: 2 },
      { q: "How tall is the Eiffel Tower?", options: ["About 100 m", "About 200 m", "More than 300 m", "About 500 m"], answer: 2 },
      { q: "What did Mai think about the Mona Lisa?", options: ["It was bigger than she thought.", "It was smaller than she thought.", "It was very old.", "It was boring."], answer: 1 },
      { q: "What will Mai do tomorrow?", options: ["Visit the Louvre", "Take a boat trip", "Go home", "Climb the Eiffel Tower"], answer: 1 },
      { q: "The word 'fantastic' is closest in meaning to ___.", options: ["wonderful", "terrible", "small", "boring"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 10. Our houses in the future ----------
g6add(10, {
  pron: [
    { opts: ["h[ou]seboat", "cl[ou]d", "m[ou]ntain", "y[ou]th"], ans: 3 },
    { opts: ["s[o]lar", "h[o]me", "p[o]lar", "h[o]t"], ans: 3 },
    { opts: ["washing ma[ch]ine", "di[sh]washer", "[sh]ip", "[ch]air"], ans: 3 },
    { opts: ["appliance[s]", "house[s]", "fridge[s]", "robot[s]"], ans: 3 }
  ],
  stress: [
    { opts: ["houseboat", "skyscraper", "solar", "machine"], ans: 3 },
    { opts: ["appliance", "computer", "electric", "wireless"], ans: 3 },
    { opts: ["future", "robot", "comfort", "design"], ans: 3 },
    { opts: ["energy", "underwater", "mountain", "ocean"], ans: 1 }
  ],
  vocab: [
    { q: "A ___ washes the dishes for you.", options: ["dishwasher", "washing machine", "fridge", "wireless TV"], answer: 0, explain: "dishwasher = máy rửa bát." },
    { q: "A ___ washes your clothes.", options: ["washing machine", "dishwasher", "lamp", "fridge"], answer: 0, explain: "washing machine = máy giặt." },
    { q: "Our future house will use ___ from the sun.", options: ["solar energy", "wind", "water", "coal"], answer: 0, explain: "solar energy = năng lượng mặt trời." },
    { q: "In the future, I will live in a ___ on the river.", options: ["houseboat", "skyscraper", "palace", "UFO"], answer: 0, explain: "houseboat = nhà thuyền." },
    { q: "Robots ___ help us with the housework in the future.", options: ["will", "are", "do", "did"], answer: 0, explain: "Dự đoán tương lai: will + V." },
    { q: "We ___ have a house on Mars, but I'm not sure.", options: ["might", "must", "should", "do"], answer: 0, explain: "might: có thể (không chắc)." },
    { q: "There ___ be any cars on the roads in 2100. People will fly.", options: ["won't", "will", "aren't", "don't"], answer: 0, explain: "won't = will not." },
    { q: "My dream house will be ___ the sea.", options: ["by", "at", "of", "for"], answer: 0, explain: "by the sea = gần biển, bên bờ biển." }
  ],
  comm: [
    { q: "Nam: \"What will your future house be like?\" – Mai: \"___\"", options: ["It'll be big and have a swimming pool.", "I like my house.", "It was small.", "Yes, it will."], answer: 0, explain: "Miêu tả nhà tương lai bằng will." },
    { q: "Lan: \"Do you think we'll live on the Moon?\" – Hoa: \"___\"", options: ["Maybe. We might live there one day.", "Yes, I do it.", "No, we didn't.", "It's the Moon."], answer: 0, explain: "Trả lời phỏng đoán: might." },
    { q: "Teacher: \"What appliance would you like in your house?\" – Minh: \"___\"", options: ["I'd like a robot that cooks.", "I like apples.", "It's in the kitchen.", "Yes, please."], answer: 0, explain: "Nêu mong muốn: I'd like..." }
  ],
  error: [
    { s: "In the future, robots {A:will} {B:does} all the {C:housework} {D:for us}.", ans: "B", fix: "do", explain: "will + V nguyên mẫu: will do." },
    { s: "We {A:might} {B:to live} {C:under} {D:the sea}.", ans: "B", fix: "live", explain: "might + V nguyên mẫu." },
    { s: "My future house {A:will} {B:has} a {C:wireless} TV {D:in every room}.", ans: "B", fix: "have", explain: "will + V nguyên mẫu: will have." }
  ],
  rewrite: [
    { q: "Perhaps we will live on another planet.", cue: "We might", a: ["We might live on another planet."] },
    { q: "My future house will have a pool.", cue: "There will", a: ["There will be a pool in my future house.", "There will be a pool at my future house."] },
    { q: "I'm sure robots will clean our houses.", cue: "Robots will", a: ["Robots will clean our houses."] },
    { q: "People will not use petrol cars in the future.", cue: "People won't", a: ["People won't use petrol cars in the future."] }
  ],
  reorder: [
    { s: "My future house will be by the sea." },
    { s: "We might live on the Moon one day." },
    { s: "A robot will help me with the housework." }
  ],
  clues: [
    { c: "My future house / will / have / a big garden.", a: ["My future house will have a big garden."] },
    { c: "We / might / live / in / UFO.", a: ["We might live in a UFO."] },
    { c: "There / will / be / solar panels / on the roof.", a: ["There will be solar panels on the roof."] }
  ],
  listen_tf: [
    { lines: [
      "Teacher: Phong, tell us about your future house.",
      "Phong: My future house will be on an island in the middle of the sea.",
      "Phong: It will be a large house with ten rooms and a big garden.",
      "Phong: It will use solar energy, so it will be very green.",
      "Phong: There will be a robot to cook and clean. I might also have a small helicopter to fly to school!",
      "Phong: But there won't be a TV in my bedroom, because I want to sleep well."
    ], items: [
      { s: "Phong's future house will be on an island.", a: true },
      { s: "The house will have five rooms.", a: false },
      { s: "It will use solar energy.", a: true },
      { s: "Phong will cook and clean himself.", a: false },
      { s: "There won't be a TV in his bedroom.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Host: Welcome to 'Future Homes'. Today we're at a smart house in Da Nang.",
      "Owner: Hello! In this house, everything works with my voice or my phone.",
      "Owner: When I wake up at six, the curtains open and the coffee machine starts automatically.",
      "Owner: The fridge can check what food we have and order more from the supermarket.",
      "Owner: The roof has solar panels, so our electricity bill is very low.",
      "Owner: In the future, I think most houses in Viet Nam will be like this."
    ], items: [
      { q: "Where is the smart house?", options: ["Ha Noi", "Da Nang", "Hue", "Can Tho"], answer: 1 },
      { q: "How does the owner control the house?", options: ["With buttons", "With his voice or phone", "With a key", "With a remote only"], answer: 1 },
      { q: "What happens at six o'clock?", options: ["The TV turns on.", "The curtains open and the coffee machine starts.", "The lights go off.", "The robot cooks breakfast."], answer: 1 },
      { q: "What can the fridge do?", options: ["Cook food", "Order more food", "Wash dishes", "Play music"], answer: 1 },
      { q: "Why is the electricity bill low?", options: ["They don't use electricity.", "The roof has solar panels.", "The house is small.", "They live alone."], answer: 1 }
    ] }
  ],
  cloze: [
    { text: "What will our houses be like in the future? Many people think they {1} be smart and green. Houses will use {2} energy from the sun and the wind. They will have many modern appliances, such as wireless TVs, smart fridges and robot cleaners. Some people {3} even live in houseboats or underwater houses. With all these machines, we will have more free time {4} our families.", blanks: [
      { options: ["will", "are", "did", "was"], answer: 0 },
      { options: ["solar", "sun", "sunny", "solarly"], answer: 0 },
      { options: ["might", "must", "should", "do"], answer: 0 },
      { options: ["with", "of", "at", "on"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Imagine a house that can move! Some architects are designing \"tiny houses on wheels\". These small houses are usually only about twenty square metres, but they have everything a family needs: a bed, a small kitchen, a bathroom and a living area. Because they are on wheels, people can take them anywhere: to the mountains in summer or to the beach in winter. Many tiny houses use solar energy and collect rainwater, so they are good for the environment. They are also much cheaper than normal houses. However, they are not perfect. There isn't much space, so you can't have many things. In the future, more young people might choose to live in tiny houses.", items: [
      { q: "What is special about these houses?", options: ["They are very big.", "They can move.", "They are underwater.", "They are made of glass."], answer: 1 },
      { q: "How big is a tiny house usually?", options: ["About 20 m²", "About 50 m²", "About 100 m²", "About 200 m²"], answer: 0 },
      { q: "Why are tiny houses good for the environment?", options: ["They use solar energy and collect rainwater.", "They have gardens.", "They are painted green.", "They have no lights."], answer: 0 },
      { q: "Which is a disadvantage of tiny houses?", options: ["They are expensive.", "There isn't much space.", "They can't move.", "They don't have a kitchen."], answer: 1 },
      { q: "The word 'cheaper' is closest in meaning to ___.", options: ["less expensive", "bigger", "older", "more beautiful"], answer: 0 },
      { q: "Who might choose tiny houses in the future?", options: ["Old people", "More young people", "Only children", "Nobody"], answer: 1 }
    ] }
  ]
});

// ---------- Unit 11. Our greener world ----------
g6add(11, {
  pron: [
    { opts: ["r[e]cycle", "r[e]use", "[e]vening", "r[e]st"], ans: 3 },
    { opts: ["r[u]bbish", "pl[u]g", "s[u]n", "p[u]t"], ans: 3 },
    { opts: ["recycl[ed]", "reus[ed]", "reduc[ed]", "plann[ed]"], ans: 2 },
    { opts: ["bottle[s]", "bag[s]", "can[s]", "plant[s]"], ans: 3 }
  ],
  stress: [
    { opts: ["rubbish", "plastic", "litter", "recycle"], ans: 3 },
    { opts: ["reduce", "reuse", "protect", "garbage"], ans: 3 },
    { opts: ["environment", "pollution", "energy", "electric"], ans: 2 },
    { opts: ["bottle", "paper", "glasses", "instead"], ans: 3 }
  ],
  vocab: [
    { q: "We should ___ paper, glass and plastic so they can be made into new things.", options: ["recycle", "throw", "burn", "waste"], answer: 0, explain: "recycle = tái chế." },
    { q: "Don't throw ___ in the street. Put it in the bin.", options: ["rubbish", "energy", "water", "trees"], answer: 0, explain: "rubbish = rác." },
    { q: "We can ___ old bottles as flower vases.", options: ["reuse", "reduce", "pollute", "litter"], answer: 0, explain: "reuse = tái sử dụng." },
    { q: "Use cloth bags instead of ___ bags.", options: ["plastic", "paper", "school", "tea"], answer: 0, explain: "plastic bags = túi ni-lông." },
    { q: "If we ___ more trees, the air will be fresher.", options: ["plant", "will plant", "planted", "planting"], answer: 0, explain: "Câu điều kiện loại 1: If + hiện tại đơn." },
    { q: "If we recycle more, there ___ less rubbish.", options: ["will be", "is", "was", "be"], answer: 0, explain: "Mệnh đề chính: will + V." },
    { q: "I've got ___ idea! Let's make a robot from old boxes.", options: ["an", "a", "the", "some"], answer: 0, explain: "an + từ bắt đầu bằng nguyên âm: an idea." },
    { q: "We must protect ___ environment.", options: ["the", "a", "an", "some"], answer: 0, explain: "the environment (xác định, duy nhất)." }
  ],
  comm: [
    { q: "Mai: \"Let's use our own bottles instead of buying water.\" – Nam: \"___\"", options: ["Good idea! It saves plastic.", "No problem, thanks.", "I'm thirsty.", "You're welcome."], answer: 0, explain: "Đồng ý với đề nghị." },
    { q: "Teacher: \"What will happen if we cut down all the trees?\" – Lan: \"___\"", options: ["Animals will lose their homes.", "Trees are green.", "I like trees.", "Yes, we will."], answer: 0, explain: "Nêu hậu quả bằng will." },
    { q: "Hoa: \"Can you help me sort the rubbish?\" – Minh: \"___\"", options: ["Of course. Paper goes in this bin.", "No, I'm not.", "It's rubbish.", "Thank you."], answer: 0, explain: "Đồng ý giúp." }
  ],
  error: [
    { s: "If we {A:will recycle} paper, we {B:will} {C:save} many {D:trees}.", ans: "A", fix: "recycle", explain: "Mệnh đề If của câu điều kiện loại 1 dùng hiện tại đơn." },
    { s: "I bought {A:a} {B:eco-friendly} bag {C:and} {D:a} umbrella.", ans: "D", fix: "an", explain: "an + từ bắt đầu bằng nguyên âm: an umbrella." },
    { s: "If you {A:throw} rubbish {B:in} the river, the water {C:is} {D:polluted}.", ans: "C", fix: "will be", explain: "Mệnh đề chính của câu điều kiện loại 1: will + V." }
  ],
  rewrite: [
    { q: "Plant more trees and the air will be cleaner.", cue: "If we", a: ["If we plant more trees, the air will be cleaner."] },
    { q: "Don't use plastic bags or the environment will be polluted.", cue: "If we use", a: ["If we use plastic bags, the environment will be polluted."] },
    { q: "Let's turn off the lights to save energy.", cue: "Why don't we", a: ["Why don't we turn off the lights to save energy?"] },
    { q: "We should not throw rubbish on the street.", cue: "We shouldn't", a: ["We shouldn't throw rubbish on the street."] }
  ],
  reorder: [
    { s: "We should reduce, reuse and recycle." },
    { s: "If we recycle paper, we will save trees." },
    { s: "Please put the rubbish in the bin." }
  ],
  clues: [
    { c: "If / we / walk / to school, / we / will / reduce / air pollution.", a: ["If we walk to school, we will reduce air pollution."] },
    { c: "We / should / use / cloth bags / instead of / plastic bags.", a: ["We should use cloth bags instead of plastic bags."] },
    { c: "If / you / turn off / the tap, / you / will / save / water.", a: ["If you turn off the tap, you will save water."] }
  ],
  listen_tf: [
    { lines: [
      "Host: Today we're talking to Ngoc, the leader of her school's Green Club.",
      "Ngoc: Hello! Our club has about forty members. We meet every Friday afternoon.",
      "Host: What do you do?",
      "Ngoc: We collect old paper and plastic bottles from every class and sell them to a recycling centre.",
      "Ngoc: With the money, we buy trees and plant them around the school. Last year, we planted fifty trees.",
      "Host: What's your next project?",
      "Ngoc: We're going to make shopping bags from old clothes and give them to people at the market."
    ], items: [
      { s: "Ngoc is the leader of the Green Club.", a: true },
      { s: "The club meets every Monday afternoon.", a: false },
      { s: "They sell paper and bottles to a recycling centre.", a: true },
      { s: "They planted fifteen trees last year.", a: false },
      { s: "They will make shopping bags from old clothes.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Welcome to our talk about the 3Rs: reduce, reuse and recycle.",
      "First, reduce. That means use less. For example, turn off the lights when you leave a room.",
      "Second, reuse. Use things again. You can use old jars to keep pens and pencils.",
      "Third, recycle. Paper, glass and cans can become new products. One recycled can saves enough energy to run a TV for three hours.",
      "If every family in our town recycles, we will have much less rubbish.",
      "Remember: a greener world starts with you!"
    ], items: [
      { q: "What are the 3Rs?", options: ["Read, write, run", "Reduce, reuse, recycle", "Rest, relax, repeat", "Run, ride, rest"], answer: 1 },
      { q: "What does 'reduce' mean?", options: ["Use less", "Use again", "Make new things", "Throw away"], answer: 0 },
      { q: "What can old jars be used for?", options: ["Keeping pens and pencils", "Cooking", "Growing trees", "Making cans"], answer: 0 },
      { q: "How long can one recycled can run a TV?", options: ["One hour", "Two hours", "Three hours", "Five hours"], answer: 2 },
      { q: "What will happen if every family recycles?", options: ["There will be less rubbish.", "There will be more cans.", "TVs will be cheaper.", "Nothing will change."], answer: 0 }
    ] }
  ],
  cloze: [
    { text: "Our planet is in danger because of pollution. Every day, people throw away tons of {1}. Plastic bags can take hundreds of years to break down. If we {2} using them, our rivers and seas will be cleaner. There are many simple things we can do. We can use {3} cloth bag when we go shopping. We can reuse old bottles and recycle paper. If everyone {4} a little, we will have a greener world.", blanks: [
      { options: ["rubbish", "energy", "water", "air"], answer: 0 },
      { options: ["stop", "will stop", "stopped", "stopping"], answer: 0 },
      { options: ["a", "an", "the", "some"], answer: 0 },
      { options: ["helps", "help", "will help", "helped"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Every year, on a Saturday in late March, millions of people around the world turn off their lights for one hour, from 8:30 to 9:30 p.m. This event is called Earth Hour. It started in Sydney, Australia, in 2007, and now more than one hundred and ninety countries take part. Viet Nam joined Earth Hour in 2009. During that hour, famous buildings like the Opera House in Ha Noi also switch off their lights. Earth Hour is not only about saving electricity for one hour. Its main goal is to remind people that we need to protect the environment every day. If we save energy, use less plastic and plant more trees, our planet will be healthier for future generations.", items: [
      { q: "When does Earth Hour happen?", options: ["On a Saturday in late March", "Every Sunday", "On New Year's Eve", "In December"], answer: 0 },
      { q: "How long do people turn off their lights?", options: ["30 minutes", "One hour", "Two hours", "All night"], answer: 1 },
      { q: "Where did Earth Hour start?", options: ["In Ha Noi", "In London", "In Sydney", "In Tokyo"], answer: 2 },
      { q: "When did Viet Nam join Earth Hour?", options: ["In 2007", "In 2008", "In 2009", "In 2010"], answer: 2 },
      { q: "What is the main goal of Earth Hour?", options: ["To save money", "To remind people to protect the environment every day", "To sleep early", "To see the stars"], answer: 1 },
      { q: "The word 'remind' is closest in meaning to ___.", options: ["help someone remember", "forget", "decide", "describe"], answer: 0 }
    ] }
  ]
});

// ---------- Unit 12. Robots ----------
g6add(12, {
  pron: [
    { opts: ["r[o]bot", "h[o]me", "c[o]ld", "s[o]ft"], ans: 3 },
    { opts: ["g[u]ard", "g[u]ess", "g[u]itar", "g[u]n"], ans: 3 },
    { opts: ["l[i]ft", "f[ee]ling", "s[ee]", "t[ea]ch"], ans: 0 },
    { opts: ["help[ed]", "work[ed]", "clean[ed]", "cook[ed]"], ans: 2 }
  ],
  stress: [
    { opts: ["robot", "feeling", "iron", "machine"], ans: 3 },
    { opts: ["recognise", "understand", "gardening", "laundry"], ans: 1 },
    { opts: ["teaching", "guarding", "station", "repair"], ans: 3 },
    { opts: ["housework", "doctor", "worker", "complete"], ans: 3 }
  ],
  vocab: [
    { q: "This robot can ___ heavy boxes in the factory.", options: ["lift", "iron", "guard", "feel"], answer: 0, explain: "lift = nâng lên." },
    { q: "Home robots can ___ our clothes.", options: ["iron", "guard", "recognise", "lift"], answer: 0, explain: "iron clothes = là (ủi) quần áo." },
    { q: "Robots can ___ our faces and voices.", options: ["recognise", "iron", "lift", "water"], answer: 0, explain: "recognise = nhận ra." },
    { q: "A ___ robot helps students learn English.", options: ["teaching", "worker", "space", "home"], answer: 0, explain: "teaching robot = rô-bốt dạy học." },
    { q: "Robots ___ do the dishes now.", options: ["can", "could", "cans", "can to"], answer: 0, explain: "can + V: khả năng ở hiện tại." },
    { q: "My grandma ___ ride a bike when she was six.", options: ["could", "can", "cans", "could to"], answer: 0, explain: "could: khả năng trong quá khứ." },
    { q: "Robots ___ understand our feelings yet.", options: ["can't", "can", "could", "must"], answer: 0, explain: "can't: chưa thể." },
    { q: "I'd like ___ a robot to help me tidy my room.", options: ["to have", "having", "have", "had"], answer: 0, explain: "would like + to V." }
  ],
  comm: [
    { q: "Nam: \"What can your robot do?\" – Mai: \"___\"", options: ["It can clean the floor and make coffee.", "It's a robot.", "Yes, it can.", "It's very big."], answer: 0, explain: "Trả lời khả năng: It can..." },
    { q: "Lan: \"Would you like a robot at home?\" – Tom: \"___\"", options: ["Yes, I'd love one.", "Yes, I like.", "No, I'm not.", "It's at home."], answer: 0, explain: "Trả lời câu hỏi mong muốn: Yes, I'd love one." },
    { q: "Hoa: \"Can robots play football?\" – Minh: \"___\"", options: ["Yes, some can, but not very well.", "Yes, they do.", "Football is fun.", "No, thanks."], answer: 0, explain: "Trả lời câu hỏi về khả năng." }
  ],
  error: [
    { s: "Robots {A:can} {B:understands} what we {C:say} {D:now}.", ans: "B", fix: "understand", explain: "can + V nguyên mẫu." },
    { s: "My dad {A:can} swim {B:when} he {C:was} five {D:years old}.", ans: "A", fix: "could", explain: "Quá khứ (when he was five) → could." },
    { s: "I {A:would} like {B:having} a {C:home} robot {D:in the future}.", ans: "B", fix: "to have", explain: "would like + to V." }
  ],
  rewrite: [
    { q: "This robot is able to talk.", cue: "This robot can", a: ["This robot can talk."] },
    { q: "Robots were not able to walk fifty years ago.", cue: "Robots couldn't", a: ["Robots couldn't walk fifty years ago."] },
    { q: "I want to have a teaching robot.", cue: "I'd like", a: ["I'd like to have a teaching robot.", "I'd like a teaching robot."] },
    { q: "My robot cleans the house very well.", cue: "My robot can", a: ["My robot can clean the house very well."] }
  ],
  reorder: [
    { s: "Robots can help us with the housework." },
    { s: "Could robots talk fifty years ago?" },
    { s: "I would like to have a robot." }
  ],
  clues: [
    { c: "My robot / can / water / the plants / and / iron / clothes.", a: ["My robot can water the plants and iron clothes."] },
    { c: "Robots / not / can / understand / our feelings.", a: ["Robots can't understand our feelings.", "Robots cannot understand our feelings."] },
    { c: "I / would like / have / robot / help / me / homework.", a: ["I would like to have a robot to help me with my homework.", "I'd like to have a robot to help me with my homework."] }
  ],
  listen_tf: [
    { lines: [
      "Reporter: Today we're at the International Robot Show in Ho Chi Minh City.",
      "Reporter: This is Bobby, a home robot from Japan. Bobby can cook simple meals, iron clothes and water the plants.",
      "Reporter: Next is Max, a worker robot. Max can lift heavy things and work in dangerous places.",
      "Reporter: And here is Lily, a teaching robot. Lily can speak five languages and tell stories to children.",
      "Reporter: But none of these robots can understand our feelings yet.",
      "Reporter: The show is open until Sunday, and tickets are free for students."
    ], items: [
      { s: "The robot show is in Ho Chi Minh City.", a: true },
      { s: "Bobby comes from Korea.", a: false },
      { s: "Max can work in dangerous places.", a: true },
      { s: "Lily can speak three languages.", a: false },
      { s: "Tickets are free for students.", a: true }
    ] }
  ],
  listen_mc: [
    { lines: [
      "Student: Excuse me, Professor. Can I ask you some questions about robots?",
      "Professor: Of course.",
      "Student: When did people make the first robots?",
      "Professor: The first modern robots appeared in factories in the 1960s. They could only do one simple job.",
      "Student: What can robots do now?",
      "Professor: Many things! They can build cars, help doctors in hospitals and even explore Mars.",
      "Student: Will robots replace teachers?",
      "Professor: I don't think so. Robots can help teachers, but they can't care about students like people do."
    ], items: [
      { q: "When did the first modern robots appear?", options: ["In the 1940s", "In the 1960s", "In the 1980s", "In the 2000s"], answer: 1 },
      { q: "Where did the first modern robots work?", options: ["In hospitals", "In schools", "In factories", "In space"], answer: 2 },
      { q: "Which job of robots today is mentioned?", options: ["Cooking in restaurants", "Exploring Mars", "Driving buses", "Singing"], answer: 1 },
      { q: "Does the professor think robots will replace teachers?", options: ["Yes, very soon", "No, he doesn't", "Yes, in ten years", "He doesn't know"], answer: 1 },
      { q: "What can't robots do, according to the professor?", options: ["Build cars", "Help doctors", "Care about students like people do", "Explore Mars"], answer: 2 }
    ] }
  ],
  cloze: [
    { text: "Robots are becoming more and more popular. In factories, worker robots {1} lift heavy things and build cars. At home, robots can clean the floor and {2} clothes. Fifty years ago, robots {3} only do very simple jobs. Today, some robots can talk and recognise people's faces. However, they still can't understand our feelings. In the future, I would like {4} a robot that can help me with my homework.", blanks: [
      { options: ["can", "could to", "cans", "can to"], answer: 0 },
      { options: ["iron", "guard", "lift", "feel"], answer: 0 },
      { options: ["could", "can", "will", "should"], answer: 0 },
      { options: ["to have", "have", "having", "had"], answer: 0 }
    ] }
  ],
  reading: [
    { text: "Sophia is one of the most famous robots in the world. She was made by a company in Hong Kong in 2016. Sophia looks like a woman, and she can make more than sixty facial expressions, such as smiling and frowning. She can see people with the cameras in her eyes, recognise faces and answer simple questions. Sophia has visited many countries and talked on TV shows. In 2018, she even came to Viet Nam and spoke at a conference in Ha Noi, wearing an ao dai. However, Sophia is not like a real person. She cannot walk very well, and she cannot really understand feelings. Scientists say robots like Sophia will get cleverer in the future, but they will need many more years of work.", items: [
      { q: "Where was Sophia made?", options: ["In Japan", "In Hong Kong", "In the USA", "In Viet Nam"], answer: 1 },
      { q: "How many facial expressions can Sophia make?", options: ["About 16", "About 40", "More than 60", "Over 100"], answer: 2 },
      { q: "How can Sophia see people?", options: ["With cameras in her eyes", "With glasses", "With a phone", "She can't see."], answer: 0 },
      { q: "What did Sophia wear in Viet Nam?", options: ["A dress", "An ao dai", "A uniform", "Jeans"], answer: 1 },
      { q: "What can't Sophia do well?", options: ["Answer questions", "Recognise faces", "Walk", "Smile"], answer: 2 },
      { q: "The word 'cleverer' is closest in meaning to ___.", options: ["more intelligent", "bigger", "slower", "cheaper"], answer: 0 }
    ] }
  ]
});

// ---------- Bài nói theo chủ đề (Speaking Task 3) cho từng kì ----------
window.G6_BANK.talk = {
  "g6-gk1": [
    { topic: "Talk about your new school.", ideas: ["What its name is and where it is", "What it has (classrooms, library, playground...)", "What you like about it"], model: "My new school is Le Quy Don Secondary School. It's in the centre of my town. It has three buildings, thirty classrooms, a big library and a large playground. I like my school because the teachers are kind and my classmates are friendly. My favourite subject is English, and I often read books in the library at break time." },
    { topic: "Talk about your best friend.", ideas: ["Who he/she is", "What he/she looks like", "What he/she is like and what you do together"], model: "My best friend is Mai. She is twelve years old and she is my classmate. She has long black hair, big eyes and a lovely smile. Mai is kind, funny and very creative. She can draw beautiful pictures. We often do our homework together and play badminton after school. This weekend, we are going to the cinema together." }
  ],
  "g6-ck1": [
    { topic: "Talk about a natural wonder of Viet Nam.", ideas: ["What and where it is", "What you can see and do there", "What visitors must or mustn't do"], model: "I'd like to talk about Ha Long Bay. It's in Quang Ninh Province, in the north of Viet Nam. There are nearly two thousand islands and many beautiful caves there. Visitors can take a boat trip, swim and go kayaking. You must bring sun cream and a hat, and you mustn't throw rubbish into the sea. It is a really amazing place." },
    { topic: "Talk about what your family does at Tet.", ideas: ["What you do before Tet", "What you do during Tet", "What you like most about Tet"], model: "Tet is my favourite holiday. Before Tet, my family cleans and decorates the house. My mum buys peach flowers, and we make banh chung together. On the first day of Tet, we wear new clothes and visit our grandparents. I wish them good health, and they give me lucky money. I like Tet most because all my relatives get together." }
  ],
  "g6-gk2": [
    { topic: "Talk about your favourite TV programme.", ideas: ["What it is and what channel it is on", "When it is on", "Why you like it"], model: "My favourite TV programme is 'Animal World'. It's a documentary on VTV2. It's on every Tuesday at eight o'clock in the evening. I like it because I can learn a lot about wild animals around the world. The pictures are beautiful and the presenter is very funny. I usually watch it with my dad." },
    { topic: "Talk about a sport or game you like.", ideas: ["What it is", "When, where and who you play it with", "Why you like it"], model: "I like badminton very much. I usually play it with my sister in the park near my house on Saturday and Sunday mornings. You need a racket and a shuttlecock to play. I like badminton because it is fun and it keeps me fit. Last month, I took part in a school competition and won a silver medal." }
  ],
  "g6-ck2": [
    { topic: "Talk about your house in the future.", ideas: ["Where it will be", "What it will look like", "What appliances it will have"], model: "In the future, my house will be by the sea. It will be a big house with a beautiful garden and a swimming pool. It will use solar energy, so it will be very green. There will be a robot to cook and clean, a smart fridge and a wireless TV. I might also have a small helicopter to travel around." },
    { topic: "Talk about what you do to protect the environment.", ideas: ["What problems the environment has", "What you do at home and at school", "What will happen if everyone helps"], model: "Our environment is polluted because people throw away a lot of rubbish and use too many plastic bags. To help, I always reuse old bottles and use a cloth bag when I go shopping. At school, I join the Green Club, and we recycle paper and plant trees. If everyone reduces, reuses and recycles, our world will be greener." }
  ]
};
