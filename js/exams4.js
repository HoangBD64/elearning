// =====================================================================
// ĐỀ KIỂM TRA ĐỊNH KÌ – LỚP 4 (Tiếng Anh 4 – Global Success)
// Cùng ma trận đề tiểu học với Lớp 5 (BLUEPRINT[4] = BLUEPRINT[5] trong exam.js).
// Bài đọc, bài điền từ, đề viết và chủ đề nói dưới đây soạn mới từ từ vựng
// và mẫu câu của từng Unit, không chép từ đề có sẵn.
// =====================================================================
window.EXAMS[4] = [
  { id: "g4-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 5, time: 35, versions: 20 },
  { id: "g4-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 10, time: 35, versions: 20 },
  { id: "g4-gk2", name: "Kiểm tra giữa học kì II", from: 11, to: 15, time: 35, versions: 20 },
  { id: "g4-ck2", name: "Kiểm tra cuối học kì II", from: 11, to: 20, time: 35, versions: 20 },
  { id: "g4-cn", name: "Ôn tập cả năm", from: 1, to: 20, time: 35, versions: 20, texts: ["g4-ck1", "g4-ck2"] }
];

Object.assign(window.EXAM_TEXTS, {
  "g4-gk1": {
    reading: [
      { text: "Hi, I'm Lucy. I'm from Britain. I get up at six thirty every day. I go to school at seven o'clock. I study at school from Monday to Friday. On Saturdays, I listen to music. My birthday is in April. I can play the piano, but I can't swim.",
        items: [{ s: "Lucy is from Australia.", a: false }, { s: "She goes to school at seven o'clock.", a: true }, { s: "Her birthday is in May.", a: false }, { s: "She can play the piano.", a: true }] },
      { text: "My name is Minh. I'm from Viet Nam. My friend Ken is from Japan. We get up at six o'clock. We have breakfast at six fifteen. On Sundays, we ride our bikes in the park. Ken can roller skate, and I can play the guitar.",
        items: [{ s: "Ken is from Japan.", a: true }, { s: "They have breakfast at six thirty.", a: false }, { s: "They ride their bikes on Sundays.", a: true }, { s: "Minh can roller skate.", a: false }] },
      { text: "Today is Mai's birthday. Her birthday is in March. There is a big party at her house. Her friends eat chips and grapes. Mai would like some lemonade, and her friend Tom would like some juice. After the party, they sing and dance. They go to bed at nine o'clock.",
        items: [{ s: "Mai's birthday is in March.", a: true }, { s: "Her friends eat chips and grapes.", a: true }, { s: "Tom would like some lemonade.", a: false }, { s: "They go to bed at ten o'clock.", a: false }] }
    ],
    cloze: [
      { text: "Hello. I'm Linda. I'm {1} Singapore. I get up at six {2}. I go to school {3} Monday to Friday. My {4} is in February.",
        bank: ["from", "o'clock", "on", "birthday", "piano"], answers: ["from", "o'clock", "on", "birthday"] },
      { text: "– What can you {1}? – I can {2} a horse. – Can you swim? – No, I {3}, but I can {4} the guitar.",
        bank: ["do", "ride", "can't", "play", "juice"], answers: ["do", "ride", "can't", "play"] },
      { text: "– When's your birthday? – It's in {1}. – What would you like to {2}? – I'd like some {3}. – What would you like to drink? – I'd like some {4}.",
        bank: ["January", "eat", "chips", "water", "Tuesday"], answers: ["January", "eat", "chips", "water"] }
    ]
  },
  "g4-ck1": {
    reading: [
      { text: "My school is in a town. It is big and nice. There is a computer room and a playground, but there isn't a garden. I have English on Mondays and Thursdays. My favourite subject is IT because I like computers. Our sports day is in November.",
        items: [{ s: "The school is in a village.", a: false }, { s: "There is a computer room.", a: true }, { s: "The writer's favourite subject is English.", a: false }, { s: "The sports day is in November.", a: true }] },
      { text: "Last summer, I was in Sydney with my family. We were at the beach every morning. In the afternoon, we were at a campsite. Yesterday, I was at home. My friend Ken was in Tokyo. I want to go there next summer.",
        items: [{ s: "The writer was in Bangkok last summer.", a: false }, { s: "They were at the beach every morning.", a: true }, { s: "The writer was at home yesterday.", a: true }, { s: "Ken was in Sydney yesterday.", a: false }] },
      { text: "Hi, I'm Nam. Today is Wednesday. I have maths, Vietnamese and science today. I like science because I like animals and plants. My maths teacher is Mr Long. I don't have PE today. I have it on Fridays.",
        items: [{ s: "Nam has maths today.", a: true }, { s: "He likes science because he likes computers.", a: false }, { s: "His maths teacher is Mr Long.", a: true }, { s: "He has PE on Tuesdays.", a: false }] }
    ],
    cloze: [
      { text: "My school is in the {1}. There is a big {2}, and there is a computer {3}. My favourite {4} is art.",
        bank: ["village", "playground", "room", "subject", "beach"], answers: ["village", "playground", "room", "subject"] },
      { text: "– When do you have music? – I have {1} on Tuesdays. – Why do you like music? – {2} I like singing. – When is your sports day? – It's in {3}. – Where were you last {4}? – I was in the countryside.",
        bank: ["it", "Because", "October", "summer", "Monday"], answers: ["it", "Because", "October", "summer"] },
      { text: "Last summer, my family {1} in Bangkok. We {2} at the beach on Sunday. {3}, I was at home with my {4}.",
        bank: ["was", "were", "Yesterday", "friends", "campsite"], answers: ["was", "were", "Yesterday", "friends"] }
    ]
  },
  "g4-gk2": {
    reading: [
      { text: "I live at 20 Hoa Binh Road. The road is big and busy. My father is a policeman. He works in the town. My mother is a nurse. She works in a hospital. My mother is tall and slim. She has long hair and big eyes.",
        items: [{ s: "The road is quiet.", a: false }, { s: "The writer's father is a policeman.", a: true }, { s: "The writer's mother works in a factory.", a: false }, { s: "The writer's mother has long hair.", a: true }] },
      { text: "My family is busy at the weekend. On Saturday mornings, I clean the floor and my brother washes the clothes. In the afternoon, my mother does yoga at the sports centre. My father plays tennis. On Sundays, we watch films at the cinema.",
        items: [{ s: "The writer cleans the floor on Saturday mornings.", a: true }, { s: "The writer's brother washes the dishes.", a: false }, { s: "The writer's mother does yoga at the sports centre.", a: true }, { s: "They watch films at home on Sundays.", a: false }] },
      { text: "My uncle is a farmer. He works on a farm in the countryside. His house is small and quiet. He is short and strong. He has a round face. At noon, he has lunch with his family. In the evening, he helps with the cooking.",
        items: [{ s: "The writer's uncle works on a farm.", a: true }, { s: "His house is big and noisy.", a: false }, { s: "He has a round face.", a: true }, { s: "He has lunch at the farm at noon.", a: false }] }
    ],
    cloze: [
      { text: "I live in a {1} house in Tran Phu Street. The street is {2} and noisy. My mother is an {3}. She works in an office. She is tall and {4}.",
        bank: ["big", "busy", "office worker", "slim", "hospital"], answers: ["big", "busy", "office worker", "slim"] },
      { text: "– What does your father do? – He's a {1}. – Where does he work? – He works in a {2}. – What does he look {3}? – He's tall. He has short {4}.",
        bank: ["worker", "factory", "like", "hair", "yoga"], answers: ["worker", "factory", "like", "hair"] },
      { text: "On Sundays, my mother {1} meals. My sister and I go to the {2} pool. In the afternoon, my father {3} tennis. In the {4}, we watch films together.",
        bank: ["cooks", "swimming", "plays", "evening", "farm"], answers: ["cooks", "swimming", "plays", "evening"] }
    ]
  },
  "g4-ck2": {
    reading: [
      { text: "It is sunny today. My family wants to go to the shopping centre. The shopping centre is near our house. We go straight and turn left. There is a gift shop between a bookshop and a bakery. My mother buys a T-shirt for me. It is ninety thousand dong.",
        items: [{ s: "It is rainy today.", a: false }, { s: "The shopping centre is near the writer's house.", a: true }, { s: "The gift shop is between a bookshop and a bakery.", a: true }, { s: "The T-shirt is eighty thousand dong.", a: false }] },
      { text: "Today my class is at the zoo. We can see a lion, a hippo and a crocodile. The lion roars loudly. The giraffes walk slowly, but the monkeys run quickly. My favourite animal is the giraffe because it is tall and beautiful.",
        items: [{ s: "The class is at the zoo.", a: true }, { s: "The lion roars loudly.", a: true }, { s: "The monkeys run slowly.", a: false }, { s: "The writer's favourite animal is the lion.", a: false }] },
      { text: "Hi, I'm Tom. I'm at summer camp now. It is windy today. My friends are putting up a tent. My teacher is building a campfire. I'm taking photos. In the evening, we sing songs and tell stories.",
        items: [{ s: "Tom is at summer camp.", a: true }, { s: "It is sunny today.", a: false }, { s: "Tom's teacher is building a campfire.", a: true }, { s: "Tom is putting up a tent.", a: false }] }
    ],
    cloze: [
      { text: "– What's the {1} like today? – It's cloudy. – Where do you want to go? – I want to go to the {2}. – How can I {3} there? – Go straight and turn {4}.",
        bank: ["weather", "bookshop", "get", "right", "tent"], answers: ["weather", "bookshop", "get", "right"] },
      { text: "– How {1} is the skirt? – It's one hundred {2} dong. – Where is the gift shop? – It's {3} the cinema. – Is it near here? – Yes, it is {4} the supermarket.",
        bank: ["much", "thousand", "behind", "opposite", "lion"], answers: ["much", "thousand", "behind", "opposite"] },
      { text: "At summer camp, we are very happy. My brother is {1} up a tent. My sister is taking a {2}. My friends are {3} card games. In the evening, our teacher {4} us a story.",
        bank: ["putting", "photo", "playing", "tells", "quickly"], answers: ["putting", "photo", "playing", "tells"] }
    ]
  }
});

Object.assign(window.WRITE_TASKS, {
  "g4-gk1": [
    { topic: "Write a paragraph of 30-40 words about your day. Use the ideas below.",
      ideas: ["What time do you get up?", "What time do you go to school?", "What do you do on Saturdays?", "What can you do?"],
      model: "I get up at six o'clock. I have breakfast at six fifteen. I go to school at six forty-five. On Saturdays, I listen to music. I can ride a bike and I can swim." },
    { topic: "Write a paragraph of 30-40 words about your best friend. Use the ideas below.",
      ideas: ["What's his/her name?", "Where is he/she from?", "When is his/her birthday?", "What can he/she do?"],
      model: "My best friend is Akiko. She is from Japan. Her birthday is in April. She can play the piano and she can cook. She can't ride a horse, but she can roller skate." }
  ],
  "g4-ck1": [
    { topic: "Write a paragraph of 30-40 words about your school. Use the ideas below.",
      ideas: ["Where is your school?", "What is there at your school?", "What is your favourite subject? Why?", "When is your sports day?"],
      model: "My school is in the town. There is a big playground and a computer room. My favourite subject is IT because I like computers. Our sports day is in October." },
    { topic: "Write a paragraph of 30-40 words about your last summer holiday. Use the ideas below.",
      ideas: ["Where were you last summer?", "Who were you with?", "What was it like?", "Where were you yesterday?"],
      model: "Last summer, I was at the beach with my family. It was sunny and beautiful. We were very happy. Yesterday, I was in the countryside with my grandparents." }
  ],
  "g4-gk2": [
    { topic: "Write a paragraph of 30-40 words about a family member. Use the ideas below.",
      ideas: ["Who is he/she?", "What does he/she do?", "Where does he/she work?", "What does he/she look like?"],
      model: "This is my mother. She is a nurse. She works in a hospital in the city. She is tall and slim. She has long hair and big eyes. I love her very much." },
    { topic: "Write a paragraph of 30-40 words about your family's weekend. Use the ideas below.",
      ideas: ["Where is your father at the weekend?", "What does your mother do?", "What do you do?", "What do you do together?"],
      model: "At the weekend, my father is at the sports centre. He plays tennis. My mother does yoga. I clean the floor and help with the cooking. In the evening, we watch films together." }
  ],
  "g4-ck2": [
    { topic: "Write a paragraph of 30-40 words about a visit to the zoo. Use the ideas below.",
      ideas: ["What animals do you want to see?", "What can they do?", "What is your favourite animal?", "Why do you like it?"],
      model: "I want to see lions, giraffes and hippos at the zoo. Lions roar loudly. Giraffes are very tall. My favourite animal is the hippo because it is big and funny." },
    { topic: "Write a paragraph of 30-40 words about a day at summer camp. Use the ideas below.",
      ideas: ["What's the weather like?", "What are you doing?", "What are your friends doing?", "How do you feel?"],
      model: "Today it is sunny at summer camp. I am putting up a tent. My friends are building a campfire. My teacher is taking photos. We are very happy." }
  ]
});

Object.assign(window.TALK_TOPICS, {
  "g4-gk1": [
    { topic: "Talk about your daily routine.", ideas: ["What time you get up", "What time you go to school", "What you do on Sundays"],
      model: "I get up at six o'clock. I go to school at six thirty. On Sundays, I ride my bike with my friends." },
    { topic: "Talk about your birthday party.", ideas: ["When your birthday is", "What you would like to eat", "What you would like to drink"],
      model: "My birthday is in May. At my party, I'd like to eat chips and grapes. I'd like to drink lemonade." }
  ],
  "g4-ck1": [
    { topic: "Talk about your favourite subject.", ideas: ["What it is", "When you have it", "Why you like it"],
      model: "My favourite subject is English. I have it on Mondays and Wednesdays. I like it because I like singing English songs." },
    { topic: "Talk about your last summer holiday.", ideas: ["Where you were", "Who you were with", "What it was like"],
      model: "Last summer, I was in the countryside with my family. It was quiet and beautiful. I was very happy." }
  ],
  "g4-gk2": [
    { topic: "Talk about a family member's job.", ideas: ["What he or she does", "Where he or she works", "What he or she looks like"],
      model: "My father is a farmer. He works on a farm. He is tall and strong. He has short hair." },
    { topic: "Talk about your weekend.", ideas: ["Where you go", "What you do there", "Who you go with"],
      model: "At the weekend, I go to the swimming pool with my brother. We swim there. Then we watch films at home." }
  ],
  "g4-ck2": [
    { topic: "Talk about the weather and your plans.", ideas: ["What the weather is like today", "Where you want to go", "What you want to do there"],
      model: "Today it is sunny. I want to go to the water park. I want to swim with my friends." },
    { topic: "Talk about your favourite animal.", ideas: ["What animal it is", "What it can do", "Why you like it"],
      model: "My favourite animal is the lion. It can run quickly and roar loudly. I like it because it is strong." }
  ]
});

window.INTERVIEW[4] = [
  { q: "What's your name?", a: "My name is Lan." },
  { q: "Where are you from?", a: "I'm from Viet Nam." },
  { q: "What time do you get up?", a: "I get up at six o'clock." },
  { q: "When's your birthday?", a: "It's in July." },
  { q: "What can you do?", a: "I can ride a bike." },
  { q: "What's your favourite subject?", a: "It's maths." }
];

window.REF_LINKS[4] = [
  { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=4&subject=english" },
  { t: "Hành trang số – Sách giáo khoa & tài liệu Tiếng Anh 4 Global Success", u: "https://hanhtrangso.nxbgd.vn/" },
  { t: "VietJack – Từ vựng, bài tập Tiếng Anh 4 Global Success theo Unit", u: "https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-1-lop-4.jsp" }
];

// Nhóm từ cho dạng "Odd one out" (Lớp 4). u = Unit bắt đầu xuất hiện, t = loại từ.
window.ODD_CATS.push(
  { g: 4, u: 1, t: "n", w: ["America", "Australia", "Japan", "Malaysia", "Thailand"] },
  { g: 4, u: 3, t: "n", w: ["Monday", "Tuesday", "Friday", "Sunday"] },
  { g: 4, u: 4, t: "n", w: ["January", "February", "March", "April"] },
  { g: 4, u: 4, t: "n", w: ["juice", "lemonade", "water", "milk"] },
  { g: 4, u: 4, t: "n", w: ["chips", "grapes", "jam", "bread"] },
  { g: 4, u: 6, t: "n", w: ["city", "town", "village", "mountains"] },
  { g: 4, u: 7, t: "n", w: ["maths", "art", "music", "science", "English"] },
  { g: 4, u: 11, t: "a", w: ["busy", "noisy", "quiet", "big"] },
  { g: 4, u: 12, t: "n", w: ["farmer", "nurse", "actor", "policeman"] },
  { g: 4, u: 12, t: "n", w: ["factory", "farm", "hospital", "office"] },
  { g: 4, u: 13, t: "a", w: ["tall", "short", "slim", "long"] },
  { g: 4, u: 15, t: "n", w: ["cinema", "swimming pool", "sports centre", "shopping centre"] },
  { g: 4, u: 16, t: "a", w: ["sunny", "rainy", "cloudy", "windy"] },
  { g: 4, u: 16, t: "n", w: ["bakery", "bookshop", "supermarket", "food stall"] },
  { g: 4, u: 18, t: "p", w: ["behind", "between", "near", "opposite"] },
  { g: 4, u: 19, t: "n", w: ["lion", "giraffe", "hippo", "crocodile"] },
  { g: 4, u: 19, t: "d", w: ["loudly", "quickly", "beautifully", "merrily"] }
);

// Viết câu từ gợi ý (Lớp 4)
window.CLUES.push(
  { g: 4, u: 1, c: "Where / you / be / from?", a: ["Where are you from?"] },
  { g: 4, u: 1, c: "She / be / from / Malaysia.", a: ["She is from Malaysia.", "She's from Malaysia."] },
  { g: 4, u: 2, c: "I / get up / at / six o'clock / every day.", a: ["I get up at six o'clock every day."] },
  { g: 4, u: 2, c: "He / go / to school / at / seven fifteen.", a: ["He goes to school at seven fifteen."] },
  { g: 4, u: 3, c: "What / you / do / on Saturdays?", a: ["What do you do on Saturdays?"] },
  { g: 4, u: 4, c: "My birthday / be / in / April.", a: ["My birthday is in April."] },
  { g: 4, u: 4, c: "I / would like / some / lemonade.", a: ["I would like some lemonade.", "I'd like some lemonade."] },
  { g: 4, u: 5, c: "She / can / play / the piano.", a: ["She can play the piano."] },
  { g: 4, u: 6, c: "My school / be / in / the village.", a: ["My school is in the village."] },
  { g: 4, u: 7, c: "We / have / science / on / Tuesdays.", a: ["We have science on Tuesdays."] },
  { g: 4, u: 8, c: "My favourite subject / be / IT.", a: ["My favourite subject is IT."] },
  { g: 4, u: 9, c: "Our sports day / be / in / October.", a: ["Our sports day is in October."] },
  { g: 4, u: 10, c: "I / be / at / the beach / last summer.", a: ["I was at the beach last summer."] },
  { g: 4, u: 11, c: "She / live / in / Tran Phu Street.", a: ["She lives in Tran Phu Street."] },
  { g: 4, u: 11, c: "The street / be / busy / and / noisy.", a: ["The street is busy and noisy."] },
  { g: 4, u: 12, c: "My father / work / in / a factory.", a: ["My father works in a factory."] },
  { g: 4, u: 13, c: "My sister / have / long hair.", a: ["My sister has long hair."] },
  { g: 4, u: 14, c: "My mother / wash / the clothes / in the morning.", a: ["My mother washes the clothes in the morning."] },
  { g: 4, u: 15, c: "He / play / tennis / at the sports centre.", a: ["He plays tennis at the sports centre."] },
  { g: 4, u: 16, c: "It / be / sunny / today.", a: ["It is sunny today.", "It's sunny today."] },
  { g: 4, u: 16, c: "I / want / go / to / the water park.", a: ["I want to go to the water park."] },
  { g: 4, u: 17, c: "Go / straight / and / turn / left.", a: ["Go straight and turn left."] },
  { g: 4, u: 18, c: "How much / be / the T-shirt?", a: ["How much is the T-shirt?"] },
  { g: 4, u: 19, c: "The lion / roar / loudly.", a: ["The lion roars loudly."] },
  { g: 4, u: 20, c: "They / be / sing / songs / now.", a: ["They are singing songs now.", "They're singing songs now."] }
);
