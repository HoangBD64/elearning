// =====================================================================
// ĐỀ KIỂM TRA ĐỊNH KÌ — cấu hình và bài đọc
//
// Cấu trúc đề tham khảo theo các đề kiểm tra định kì Tiếng Anh Global Success
// hiện hành (giữa kì / cuối kì, đánh giá theo Thông tư 27/2020/TT-BGDĐT):
//   Lớp 1: Nghe 8 câu (4đ) · Đọc–Viết 8 câu (4đ) · Nói 4 câu (2đ)
//   Lớp 5: Nghe 10 câu (2,5đ) · Đọc 8 câu (2,5đ) · Viết 10 câu (2,5đ) · Nói 4 câu (2,5đ)
// Điểm bài kiểm tra cho theo thang 10, làm tròn thành số nguyên, không cho điểm 0.
//
// Mỗi kì có 20 đề (Đề 1 … Đề 20). Câu hỏi được chọn từ ngân hàng
// từ vựng / mẫu câu / ngữ pháp của các Unit trong phạm vi kiểm tra, cố định
// theo số đề (làm lại Đề 1 vẫn ra đúng Đề 1).
// Bài đọc và bài điền từ dưới đây là nội dung soạn mới, không chép từ đề có sẵn.
// =====================================================================
window.EXAMS = {
  1: [
    { id: "g1-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 4, time: 35, versions: 20 },
    { id: "g1-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 8, time: 35, versions: 20 },
    { id: "g1-gk2", name: "Kiểm tra giữa học kì II", from: 9, to: 12, time: 35, versions: 20 },
    { id: "g1-ck2", name: "Kiểm tra cuối học kì II", from: 9, to: 16, time: 35, versions: 20 },
    { id: "g1-cn", name: "Ôn tập cả năm", from: 1, to: 16, time: 35, versions: 20 }
  ],
  5: [
    { id: "g5-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 5, time: 35, versions: 20 },
    { id: "g5-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 10, time: 35, versions: 20 },
    { id: "g5-gk2", name: "Kiểm tra giữa học kì II", from: 11, to: 15, time: 35, versions: 20 },
    { id: "g5-ck2", name: "Kiểm tra cuối học kì II", from: 11, to: 20, time: 35, versions: 20 },
    { id: "g5-cn", name: "Ôn tập cả năm", from: 1, to: 20, time: 35, versions: 20, texts: ["g5-ck1", "g5-ck2"] }
  ],
  8: [
    { id: "g8-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 3, time: 60, versions: 20 },
    { id: "g8-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 6, time: 60, versions: 20 },
    { id: "g8-gk2", name: "Kiểm tra giữa học kì II", from: 7, to: 9, time: 60, versions: 20 },
    { id: "g8-ck2", name: "Kiểm tra cuối học kì II", from: 7, to: 12, time: 60, versions: 20 },
    { id: "g8-cn", name: "Ôn tập cả năm", from: 1, to: 12, time: 60, versions: 20, texts: ["g8-ck1", "g8-ck2"] }
  ],
  9: [
    { id: "g9-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 3, time: 60, versions: 20 },
    { id: "g9-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 6, time: 60, versions: 20 },
    { id: "g9-gk2", name: "Kiểm tra giữa học kì II", from: 7, to: 9, time: 60, versions: 20 },
    { id: "g9-ck2", name: "Kiểm tra cuối học kì II", from: 7, to: 12, time: 60, versions: 20 },
    { id: "g9-cn", name: "Ôn tập cả năm", from: 1, to: 12, time: 60, versions: 20, texts: ["g9-ck1", "g9-ck2"] }
  ],
  6: [
    { id: "g6-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 3, time: 60, versions: 20 },
    { id: "g6-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 6, time: 60, versions: 20 },
    { id: "g6-gk2", name: "Kiểm tra giữa học kì II", from: 7, to: 9, time: 60, versions: 20 },
    { id: "g6-ck2", name: "Kiểm tra cuối học kì II", from: 7, to: 12, time: 60, versions: 20 },
    { id: "g6-cn", name: "Ôn tập cả năm", from: 1, to: 12, time: 60, versions: 20, texts: ["g6-ck1", "g6-ck2"] }
  ]
};

// Bài đọc (True/False) và bài điền từ cho Lớp 5. Chỗ trống viết là {1}, {2}...
window.EXAM_TEXTS = {
  "g5-gk1": {
    reading: [
      { text: "My name is Linh. I am in class 5B. I live in a flat in a tall building in Ha Noi. My best friend is Akiko. She is from Japan. She is friendly and clever. In our free time, we often play table tennis. Akiko would like to be a writer because she would like to write stories.",
        items: [
          { s: "Linh lives in a house.", a: false },
          { s: "Akiko is Japanese.", a: true },
          { s: "Linh and Akiko often play table tennis.", a: true },
          { s: "Akiko would like to be a reporter.", a: false }
        ] },
      { text: "Hi, I'm Tom. I'm Australian. I live in a small house in the countryside. I am active and helpful. In my free time, I usually water the flowers with my mum. I sometimes play the violin. In the future, I'd like to be a firefighter because I'd like to help people.",
        items: [
          { s: "Tom is American.", a: false },
          { s: "Tom lives in the countryside.", a: true },
          { s: "He never plays the violin.", a: false },
          { s: "He would like to be a firefighter.", a: true }
        ] },
      {"text": "Hello, my name is Minh. I'm in class 5C. I live in a small house in a village in the countryside. My favourite food is sandwiches, and my favourite colour is pink. I'm active, so I often go for a walk after dinner. In the future, I'd like to be a gardener because I love growing flowers.", "items": [{"s": "Minh lives in a flat in the city.", "a": false}, {"s": "His favourite colour is pink.", "a": true}, {"s": "He often goes for a walk after dinner.", "a": true}, {"s": "He would like to be a writer.", "a": false}]},
      {"text": "This is my friend Ali. He is Malaysian. He lives in a tall tower in Kuala Lumpur. Ali is clever and helpful. He always helps his friends. In his free time, he usually surfs the Internet. He would like to be a reporter because he wants to report the news.", "items": [{"s": "Ali is from Malaysia.", "a": true}, {"s": "He lives in a small house.", "a": false}, {"s": "He never helps his friends.", "a": false}, {"s": "He wants to report the news.", "a": true}]},
      {"text": "Hi! I'm Emma. I'm American. I live in a flat in a tall tower in New York. I'm friendly and active. I sometimes play the violin, and I often water the flowers with my grandma. My favourite sport is table tennis. In the future, I'd like to be a teacher because I'd like to teach children.", "items": [{"s": "Emma is Australian.", "a": false}, {"s": "She lives in a flat.", "a": true}, {"s": "Her favourite sport is badminton.", "a": false}, {"s": "She would like to teach children.", "a": true}]},
      {"text": "My name is Kenta. I'm Japanese. I'm in class 5A at a school in Ha Noi. My Vietnamese friend is Phong. He is clever and friendly. After school, we usually play table tennis. At weekends, Phong always writes stories. He would like to be a writer. I would like to be a firefighter.", "items": [{"s": "Kenta is Japanese.", "a": true}, {"s": "Phong is not friendly.", "a": false}, {"s": "Phong always writes stories at weekends.", "a": true}, {"s": "Kenta would like to be a writer.", "a": false}]}
    ],
    cloze: [
      { text: "I live in a {1} in the city. My friend Mai is very {2}. She always helps me. We {3} play badminton after school. Mai would like to be a {4} because she likes teaching children.",
        bank: ["flat", "helpful", "often", "teacher", "dolphin"], answers: ["flat", "helpful", "often", "teacher"] },
      { text: "My name is Nam. I'm in {1} 5A. My favourite animal is the {2}. In my free time, I {3} the Internet. I'd like to be a {4} because I'd like to report the news.",
        bank: ["class", "dolphin", "surf", "reporter", "house"], answers: ["class", "dolphin", "surf", "reporter"] },
      {"text": "Akiko is my {1} friend. She is from Japan. She is very {2} and clever. She lives in a {3} in the city. In her free time, she {4} plays the violin.", "bank": ["foreign", "friendly", "flat", "often", "village"], "answers": ["foreign", "friendly", "flat", "often"]},
      {"text": "My father is a {1}. He grows flowers in the park. My mother is a {2}. She reports the news on TV. I would like to be a {3} because I'd like to {4} stories.", "bank": ["gardener", "reporter", "writer", "write", "teacher"], "answers": ["gardener", "reporter", "writer", "write"]},
      {"text": "– Where do you {1}? – I live in a {2} in the countryside. – What's your favourite {3}? – It's table tennis. – How often do you play it? – I {4} play it on Sundays.", "bank": ["live", "house", "sport", "usually", "pink"], "answers": ["live", "house", "sport", "usually"]},
      {"text": "Tom is {1}. He is from Australia. He is {2} and active. He {3} goes for a walk in the morning. He would like to be a {4} because he wants to help people.", "bank": ["Australian", "helpful", "always", "firefighter", "sandwich"], "answers": ["Australian", "helpful", "always", "firefighter"]}
    ]
  },
  "g5-ck1": {
    reading: [
      { text: "Last month, my class went on a school trip to Ba Na Hills. We went there by bus. In the morning, we visited the buildings and played games. In the afternoon, we planted trees. It was fun! At school, my favourite activity is doing projects because it is good for group work. Our classroom is on the second floor.",
        items: [
          { s: "The class went to Ba Na Hills last month.", a: true },
          { s: "They planted trees in the morning.", a: false },
          { s: "The writer likes doing projects.", a: true },
          { s: "The classroom is on the third floor.", a: false }
        ] },
      { text: "Hello, I'm Mary. Last Sunday, I was at the aquarium with my family. We watched the fish and listened to music there. In the evening, my brother played chess with my dad. At school, I like reading books because it is interesting and useful.",
        items: [
          { s: "Mary was at the aquarium last Sunday.", a: true },
          { s: "They watched a film at the aquarium.", a: false },
          { s: "Her brother played chess with her mum.", a: false },
          { s: "Mary thinks reading books is useful.", a: true }
        ] },
      {"text": "Our school has three floors. The library is on the ground floor. The computer room is on the second floor, and the art room is on the third floor. I like the library because I like reading books. Reading books is interesting and useful. Yesterday, I was at the library with my friends.", "items": [{"s": "The library is on the ground floor.", "a": true}, {"s": "The art room is on the second floor.", "a": false}, {"s": "The writer likes reading books.", "a": true}, {"s": "Yesterday, the writer was at the theatre.", "a": false}]},
      {"text": "Last weekend, Nam and his family were at a campsite near a lake. In the morning, they walked around the lake. In the afternoon, Nam played chess with his father. In the evening, they listened to music and danced. Nam thinks camping is fun.", "items": [{"s": "Nam was at a campsite last weekend.", "a": true}, {"s": "They walked around the lake in the afternoon.", "a": false}, {"s": "Nam played chess with his father.", "a": true}, {"s": "Nam thinks camping is not fun.", "a": false}]},
      {"text": "Look at my desk. There is a set square above my books. My crayons are beside the pencil sharpener. My glue stick is under the desk. Where is my pencil? Oh, it's in front of my bag.", "items": [{"s": "The set square is above the books.", "a": true}, {"s": "The crayons are under the desk.", "a": false}, {"s": "The glue stick is under the desk.", "a": true}, {"s": "The pencil is beside the set square.", "a": false}]},
      {"text": "Last month, my class went on a school trip to Hoan Kiem Lake. We went there by bus. We walked around the lake and visited the buildings near it. Then we played games in a park. My favourite activity was playing games because it was fun. We had a great time.", "items": [{"s": "The class went to Hoan Kiem Lake.", "a": true}, {"s": "They went there by bicycle.", "a": false}, {"s": "They played games in a park.", "a": true}, {"s": "The writer didn't like playing games.", "a": false}]}
    ],
    cloze: [
      { text: "Our school has three floors. The library is on the {1} floor. The computer room is {2}, on the second floor. Go {3} the corridor and you can see it. My {4} school activity is solving maths problems.",
        bank: ["ground", "upstairs", "along", "favourite", "crayon"], answers: ["ground", "upstairs", "along", "favourite"] },
      { text: "Where were you yesterday? I {1} at the campsite with my class. We {2} around the campfire. Last month, we {3} to Hoan Kiem Lake. We walked {4} the lake.",
        bank: ["was", "danced", "went", "around", "under"], answers: ["was", "danced", "went", "around"] },
      {"text": "– Where's the music room? – It's on the {1} floor. Go {2} and go {3} the corridor. It's {4} the art room.", "bank": ["second", "upstairs", "along", "past", "under"], "answers": ["second", "upstairs", "along", "past"]},
      {"text": "– What's your favourite school {1}? – I like doing {2}. – Why? – Because it's good for group {3}. And it's {4}, too.", "bank": ["activity", "projects", "work", "fun", "crayon"], "answers": ["activity", "projects", "work", "fun"]},
      {"text": "Last Sunday, I {1} at the aquarium with my family. We {2} the fish. Then we went to the {3} and watched a show. We {4} a great time.", "bank": ["was", "watched", "theatre", "had", "were"], "answers": ["was", "watched", "theatre", "had"]},
      {"text": "My pencil sharpener is {1} the desk. My crayons are {2} the book. – {3} glue stick is this? – It's {4}.", "bank": ["under", "beside", "Whose", "Mai's", "What"], "answers": ["under", "beside", "Whose", "Mai's"]}
    ]
  },
  "g5-gk2": {
    reading: [
      { text: "Last summer, my family went to Nha Trang. We walked on the beach and collected seashells. We ate seafood. It was delicious! At Tet, we decorate the house and make banh chung. This year, I will buy a branch of peach blossoms with my dad. To stay healthy, I do morning exercise every day.",
        items: [
          { s: "The family went to Nha Trang last summer.", a: true },
          { s: "They didn't eat seafood.", a: false },
          { s: "The writer will buy peach blossoms with Mum.", a: false },
          { s: "The writer does morning exercise every day.", a: true }
        ] },
      { text: "Hi, I'm Lan. Yesterday, I had a sore throat, so I didn't go to school. My mother said, \"You should drink warm water and have a rest.\" Today I feel better. On Children's Day, I will go to a party with my friends. We will eat pizza and drink milk tea. I play sports three times a week to stay healthy.",
        items: [
          { s: "Lan had a headache yesterday.", a: false },
          { s: "Her mother said she should have a rest.", a: true },
          { s: "Lan will drink apple juice at the party.", a: false },
          { s: "Lan plays sports three times a week.", a: true }
        ] },
      {"text": "On Teachers' Day, our class had a party. We gave flowers to our teacher. We ate pizza and burgers and drank apple juice. Then we sang songs. Next week, we will have a party on Sports Day. I will play football with my friends.", "items": [{"s": "The class gave flowers to their teacher.", "a": true}, {"s": "They drank milk tea.", "a": false}, {"s": "They sang songs at the party.", "a": true}, {"s": "The writer will play badminton on Sports Day.", "a": false}]},
      {"text": "My name is Duc. I want to stay healthy, so I do morning exercise every day. I eat vegetables and drink fresh juice. I play sports three times a week. My sister does yoga twice a week. My father doesn't eat much healthy food, so he sometimes has a stomach ache.", "items": [{"s": "Duc does morning exercise every day.", "a": true}, {"s": "Duc plays sports once a week.", "a": false}, {"s": "His sister does yoga twice a week.", "a": true}, {"s": "His father eats a lot of healthy food.", "a": false}]},
      {"text": "Last summer, my family went to Ha Long Bay. We took a boat trip around the bay and saw some interesting places. Then we walked on the beach and collected seashells. In the evening, we ate seafood and bought souvenirs.", "items": [{"s": "They took a boat trip around the bay.", "a": true}, {"s": "They collected seashells in the evening.", "a": false}, {"s": "They saw some interesting places.", "a": true}, {"s": "They didn't buy souvenirs.", "a": false}]},
      {"text": "Tet is coming! This year, my family will decorate the house and make banh chung. My mother will do the shopping and buy roses. My father will buy a branch of peach blossoms. On New Year's Eve, we will have a New Year party and watch the fireworks show.", "items": [{"s": "The family will make banh chung.", "a": true}, {"s": "The father will buy roses.", "a": false}, {"s": "The mother will do the shopping.", "a": true}, {"s": "They will go to a flower festival on New Year's Eve.", "a": false}]}
    ],
    cloze: [
      { text: "– What's the {1} with you? – I have a toothache. – You should go to the {2}. You shouldn't eat too many sweets. Eat {3} food and drink fresh {4} every day.",
        bank: ["matter", "dentist", "healthy", "juice", "yoga"], answers: ["matter", "dentist", "healthy", "juice"] },
      { text: "At Tet, my family will {1} the house. My mother will make spring {2}. On New Year's Eve, we will watch the fireworks {3}. We {4} a great time last Tet.",
        bank: ["decorate", "rolls", "show", "had", "pizza"], answers: ["decorate", "rolls", "show", "had"] },
      {"text": "– What's the matter? – I have a {1} throat. – You should drink {2} water and have a {3}. You should take some {4}, too.", "bank": ["sore", "warm", "rest", "medicine", "yoga"], "answers": ["sore", "warm", "rest", "medicine"]},
      {"text": "To stay healthy, I {1} morning exercise. I eat {2} and drink fresh {3} every day. My brother does {4} twice a week.", "bank": ["do", "vegetables", "juice", "yoga", "rest"], "answers": ["do", "vegetables", "juice", "yoga"]},
      {"text": "Last summer, we walked on the {1}. We collected {2} and ate {3}. Before going home, we bought some {4} for our friends.", "bank": ["beach", "seashells", "seafood", "souvenirs", "roses"], "answers": ["beach", "seashells", "seafood", "souvenirs"]},
      {"text": "– What will you do {1} Children's Day? – I'll go to a party. – What will you eat? – I'll eat {2} and burgers. – What will you {3}? – I'll drink milk {4}.", "bank": ["on", "pizza", "drink", "tea", "at"], "answers": ["on", "pizza", "drink", "tea"]}
    ]
  },
  "g5-ck2": {
    reading: [
      { text: "My name is Hoa. Next summer, I will go to Phu Quoc Island with my family. We will go there by plane. I will practise swimming and visit an eco-farm. In summer, it is hot and sunny there. I love stories, too. My favourite story is about a hare and a tortoise. The tortoise is slow, but it works hard.",
        items: [
          { s: "Hoa will go to Phu Quoc Island by bus.", a: false },
          { s: "She will practise swimming.", a: true },
          { s: "It is cold in Phu Quoc in summer.", a: false },
          { s: "In her favourite story, the tortoise works hard.", a: true }
        ] },
      { text: "Hello, I'm Peter. Last month, I visited Da Nang. I went to Dragon Bridge by taxi. It was fantastic! The city is beautiful and exciting. In autumn, the weather there is cool. This summer, I will go camping with my friends and join a music club.",
        items: [
          { s: "Peter went to Dragon Bridge on foot.", a: false },
          { s: "He thinks Dragon Bridge is fantastic.", a: true },
          { s: "The weather in Da Nang is cool in autumn.", a: true },
          { s: "He will join an art club this summer.", a: false }
        ] },
      {"text": "In my hometown, there are four seasons. Spring is warm. Summer is hot. Autumn is cool, and winter is cold. In winter, I wear a jumper, a warm blouse and jeans. My favourite season is spring because I like flowers.", "items": [{"s": "Summer is hot.", "a": true}, {"s": "Autumn is cold.", "a": false}, {"s": "The writer wears a jumper in winter.", "a": true}, {"s": "Her favourite season is winter.", "a": false}]},
      {"text": "Last weekend, Lan and her family visited Ho Chi Minh City. They went to Ho Chi Minh City Museum by taxi. It was interesting. Then they went to Dam Sen Aquarium by bus. Lan thinks the aquarium is exciting. In the evening, they walked back to the hotel on foot.", "items": [{"s": "They went to the museum by taxi.", "a": true}, {"s": "They went to the aquarium by bicycle.", "a": false}, {"s": "Lan thinks the aquarium is exciting.", "a": true}, {"s": "They took a taxi back to the hotel.", "a": false}]},
      {"text": "My favourite story is Snow White. Snow White is beautiful and kind. She lives with seven dwarfs in a small house. She cooks well, and the dwarfs work hard. I also like the story of the ant and the grasshopper. The ant works hard, but the grasshopper only sings.", "items": [{"s": "Snow White lives with seven dwarfs.", "a": true}, {"s": "The dwarfs don't work.", "a": false}, {"s": "Snow White cooks well.", "a": true}, {"s": "The grasshopper works hard.", "a": false}]},
      {"text": "This summer, Mai will go to Hue with her family. They will go there by train. They will take a boat trip on the Huong River. After that, they will visit Phong Nha Cave. Mai thinks Hue is a peaceful and beautiful city.", "items": [{"s": "Mai will go to Hue by plane.", "a": false}, {"s": "They will take a boat trip on the Huong River.", "a": true}, {"s": "They will visit Phong Nha Cave.", "a": true}, {"s": "Mai thinks Hue is noisy.", "a": false}]}
    ],
    cloze: [
      { text: "– What's the weather {1} in winter? – It's cold. I wear a {2} and jeans. I go to school {3} bicycle. – How {4} is your school? – It's about two kilometres from my house.",
        bank: ["like", "jumper", "by", "far", "on"], answers: ["like", "jumper", "by", "far"] },
      { text: "Snow White can {1} well. The hare can run {2}. The ant works {3}. – What do you think {4} the grasshopper? – It sings beautifully.",
        bank: ["cook", "fast", "hard", "of", "by"], answers: ["cook", "fast", "hard", "of"] },
      {"text": "– Where will you go this summer? – I'll go to Phu Quoc {1}. – How will you get there? – I'll go {2} plane. – What will you do there? – I'll practise {3} and go {4}.", "bank": ["Island", "by", "swimming", "camping", "on"], "answers": ["Island", "by", "swimming", "camping"]},
      {"text": "– What do you think {1} Ngo Mon Square? – It's {2}! – How {3} is it from your house? – It's about {4} kilometres.", "bank": ["of", "beautiful", "far", "forty", "by"], "answers": ["of", "beautiful", "far", "forty"]},
      {"text": "In {1}, it's very cold. I wear a {2} and {3}. In autumn, the weather is {4}.", "bank": ["winter", "jumper", "jeans", "cool", "summer"], "answers": ["winter", "jumper", "jeans", "cool"]},
      {"text": "The tortoise and the hare had a race. The hare can run {1}, but it stopped to sleep. The tortoise is slow, but it works {2}. In the end, the {3} won. What do you think {4} the hare?", "bank": ["fast", "hard", "tortoise", "of", "dwarfs"], "answers": ["fast", "hard", "tortoise", "of"]}
    ]
  },
  "g8-gk1": {
    reading: [
      { text: "Minh is an eighth-grade student who lives in a peaceful village. After finishing his homework, he adores cycling along the river with his friends. During the harvest, he helps his parents dry rice and pick oranges in the orchard. Although school exams sometimes give him pressure, joining the school football club helps him relax.",
        items: [
          { s: "Minh lives in a noisy city.", a: false },
          { s: "He enjoys cycling with his friends after homework.", a: true },
          { s: "He helps his parents pick fruit during the harvest.", a: true },
          { s: "He never feels pressure from school exams.", a: false }
        ] },
      { text: "Linh is keen on doing origami and knitting in her leisure time. She detests spending hours scrolling through social media because notifications distract her from studying. Last month, she joined an arts club at school. She made many hospitable friends, and she now feels happier and more confident.",
        items: [
          { s: "Linh loves doing origami in her free time.", a: true },
          { s: "She enjoys checking phone notifications while studying.", a: false },
          { s: "She joined a school arts club last month.", a: true },
          { s: "Joining the club made her feel more stressful.", a: false }
        ] }
    ],
    cloze: [
      { text: "In my leisure time, I {1} doing puzzles with my brother. At weekends, we often go {2} in the countryside because the air is fresh and {3}. I turn off phone {4} so I can enjoy the trip.",
        bank: ["adore", "cycling", "peaceful", "notifications", "harvest"], answers: ["adore", "cycling", "peaceful", "notifications"] },
      { text: "Life in the village moves {1} slowly than in the city. During the {2}, farmers work harder to collect rice. Many teenagers also join a school {3} to reduce exam {4}.",
        bank: ["more", "harvest", "club", "pressure", "buffalo"], answers: ["more", "harvest", "club", "pressure"] }
    ]
  },
  "g8-ck1": {
    reading: [
      { text: "Last winter, Hoa's family visited a highland village of an ethnic minority group. The villagers live in stilt houses made of bamboo and wood. They grow rice on terraced fields and weave colourful costumes by hand. In the evening, everyone gathered around a fire to listen to traditional gong music.",
        items: [
          { s: "Hoa's family visited a highland village last winter.", a: true },
          { s: "The villagers live in modern tall buildings.", a: false },
          { s: "Local people weave colourful costumes by hand.", a: true },
          { s: "They played piano music around the fire.", a: false }
        ] },
      { text: "At Tet, Vietnamese families have a warm reunion and prepare offerings to worship their ancestors. Streets are bright with red lanterns and flowers. Meanwhile, in snowy Alaska, people have a very different lifestyle: they sometimes travel by dogsled and eat warm seafood soup. If you visit new places, you will learn many interesting customs.",
        items: [
          { s: "Vietnamese families worship their ancestors at Tet.", a: true },
          { s: "People in Alaska never use dogsleds.", a: false },
          { s: "Red lanterns are hung during the festival.", a: true },
          { s: "Travelling helps you learn about different customs.", a: true }
        ] }
    ],
    cloze: [
      { text: "Many ethnic groups in the {1} live in a {2} house. Before Tet, families prepare {3} to worship their {4}.",
        bank: ["highland", "stilt", "offerings", "ancestors", "igloo"], answers: ["highland", "stilt", "offerings", "ancestors"] },
      { text: "If you visit Japan, you {1} enjoy its healthy {2}. People have different {3}, and many students now study {4} at home.",
        bank: ["will", "cuisine", "lifestyles", "online", "bamboo"], answers: ["will", "cuisine", "lifestyles", "online"] }
    ]
  },
  "g8-gk2": {
    reading: [
      { text: "Protecting the environment starts with small daily habits. Before we leave a room, we should switch off the lights to reduce our carbon footprint. We should also recycle plastic bottles instead of throwing them into rivers, because plastic pollution harms marine habitats and endangered sea animals.",
        items: [
          { s: "Turning off lights helps lower our carbon footprint.", a: true },
          { s: "Throwing plastic into rivers is good for marine habitats.", a: false },
          { s: "Plastic pollution harms endangered sea animals.", a: true },
          { s: "Daily habits cannot help protect the environment.", a: false }
        ] },
      { text: "Last Saturday, a strong storm hit a coastal town while residents were preparing dinner. Heavy rain caused a landslide on the nearby hill. Fortunately, rescue workers arrived quickly with emergency kits and helped every victim reach a safe shelter before midnight.",
        items: [
          { s: "The storm hit the town while people were having breakfast.", a: false },
          { s: "Heavy rain caused a landslide on a hill.", a: true },
          { s: "Rescue workers brought emergency kits to help victims.", a: true },
          { s: "Nobody reached a safe shelter before midnight.", a: false }
        ] }
    ],
    cloze: [
      { text: "We must protect coral reefs because they are the {1} of many sea creatures. Remember to {2} bottles {3} you throw rubbish away to reduce {4} pollution.",
        bank: ["habitat", "recycle", "before", "plastic", "receipt"], answers: ["habitat", "recycle", "before", "plastic"] },
      { text: "My sister rarely {1} at the supermarket because prices are fixed, but she likes to {2} for a discount at the open-air market. Always keep your {3} if you need to make a {4}.",
        bank: ["bargains", "browse", "receipt", "complaint", "tornado"], answers: ["bargains", "browse", "receipt", "complaint"] }
    ]
  },
  "g8-ck2": {
    reading: [
      { text: "In the next thirty years, technology will change how people communicate and learn. Instead of simple video calls with a webcam, people might use holography to meet friends as 3D images. Instant translators will remove language barriers, and biometric scanners will check school attendance in seconds.",
        items: [
          { s: "Holography could let people meet as 3D images.", a: true },
          { s: "Instant translators will make language barriers worse.", a: false },
          { s: "Biometric scanners can help check school attendance.", a: true },
          { s: "Technology will not change communication in the future.", a: false }
        ] },
      { text: "Last night, Phong looked through his uncle's telescope and saw craters on the Moon. He asked his uncle if humans would live on another planet one day. His uncle said that astronauts were doing many experiments in space, and that future spaceships might travel much further across the galaxy.",
        items: [
          { s: "Phong used a telescope to look at the Moon.", a: true },
          { s: "He saw craters on the Moon.", a: true },
          { s: "His uncle said astronauts had stopped doing experiments.", a: false },
          { s: "Future spaceships might travel further across the galaxy.", a: true }
        ] }
    ],
    cloze: [
      { text: "Our teacher said that a smart {1} could help students do a science {2}. She also told us that the new learning {3} would start {4} ten minutes.",
        bank: ["robot", "experiment", "platform", "in", "crater"], answers: ["robot", "experiment", "platform", "in"] },
      { text: "Astronauts float inside a {1} because there is little {2} in space. Scientists use a powerful {3} to look for life on another {4}.",
        bank: ["spaceship", "gravity", "telescope", "planet", "webcam"], answers: ["spaceship", "gravity", "telescope", "planet"] }
    ]
  }
};

// ---------------------------------------------------------------------
// Ngân hàng phân biệt âm (Lớp 5 – "Listen to the sounds and circle"):
// mỗi nhóm 3 từ khác nhau đúng một âm, không có cặp đồng âm.
// ---------------------------------------------------------------------
window.PHONICS = [
  ["ship", "sheep", "chip"], ["bat", "bet", "bit"], ["pen", "pan", "pin"], ["sit", "seat", "set"],
  ["fan", "van", "pan"], ["three", "tree", "free"], ["think", "sink", "thank"], ["light", "right", "night"],
  ["cap", "cup", "cop"], ["hat", "hot", "hut"], ["fox", "box", "rocks"], ["big", "bag", "beg"],
  ["fish", "dish", "wish"], ["sheep", "jeep", "cheap"], ["bed", "bad", "bird"], ["boat", "coat", "goat"],
  ["fine", "five", "fire"], ["pear", "bear", "hair"], ["walk", "work", "woke"], ["ten", "den", "pen"],
  ["mouse", "house", "mouth"], ["clock", "block", "flock"], ["she", "sea", "tea"], ["thin", "tin", "fin"],
  ["vest", "west", "best"], ["peach", "beach", "teach"], ["sing", "sang", "song"], ["rice", "rise", "nice"],
  ["cold", "gold", "old"], ["day", "they", "may"], ["coach", "couch", "catch"], ["wet", "vet", "yet"]
];

// Nhóm từ cho dạng "Odd one out" (Lớp 5). u = Unit bắt đầu xuất hiện, t = loại từ.
window.ODD_CATS = [
  { u: 1, t: "n", w: ["city", "countryside", "village", "town"] },
  { u: 3, t: "n", w: ["American", "Australian", "Malaysian", "Japanese"] },
  { u: 3, t: "a", w: ["friendly", "clever", "helpful", "active"] },
  { u: 4, t: "d", w: ["always", "usually", "often", "sometimes"] },
  { u: 5, t: "n", w: ["firefighter", "gardener", "reporter", "writer", "teacher"] },
  { u: 8, t: "n", w: ["crayon", "glue stick", "set square", "pencil sharpener"] },
  { u: 8, t: "p", w: ["above", "under", "beside", "behind"] },
  { u: 9, t: "n", w: ["aquarium", "campsite", "funfair", "theatre"] },
  { u: 13, t: "n", w: ["pizza", "burgers", "sandwiches", "noodles"] },
  { u: 13, t: "n", w: ["milk tea", "apple juice", "water", "lemonade"] },
  { u: 15, t: "n", w: ["headache", "toothache", "sore throat", "stomach ache"] },
  { u: 16, t: "n", w: ["spring", "summer", "autumn", "winter"] },
  { u: 16, t: "a", w: ["hot", "cold", "warm", "wet"] },
  { u: 16, t: "n", w: ["jeans", "jumper", "trousers", "blouse"] },
  { u: 17, t: "n", w: ["ant", "fox", "crow", "hare", "tortoise"] },
  { u: 18, t: "n", w: ["bus", "taxi", "bicycle", "train", "plane"] },
  { u: 19, t: "a", w: ["beautiful", "exciting", "fantastic", "peaceful"] }
];

// Câu hỏi giáo viên hỏi học sinh (phần Nói). a = câu trả lời mẫu cho người chấm.
window.INTERVIEW = {
  1: [
    { q: "Hello. What's your name?", a: "My name is Mai." },
    { q: "How old are you?", a: "I'm six." },
    { q: "How are you?", a: "I'm fine, thank you." }
  ],
  5: [
    { q: "What's your name?", a: "My name is Nam." },
    { q: "How old are you?", a: "I'm ten years old." },
    { q: "Where do you live?", a: "I live in Ha Noi." },
    { q: "What class are you in?", a: "I'm in class 5A." },
    { q: "What's your favourite subject?", a: "It's English." },
    { q: "What do you do in your free time?", a: "I play badminton." }
  ],
  8: [
    { q: "What do you enjoy doing in your leisure time?", a: "I enjoy cycling and doing puzzles with my friends." },
    { q: "Do you prefer living in the countryside or in the city?", a: "I prefer the countryside because it is peaceful." },
    { q: "Which school club would you like to join?", a: "I would like to join the science club." },
    { q: "What do you do to protect the environment?", a: "I recycle plastic bottles and turn off unused lights." },
    { q: "How do you usually communicate with your friends?", a: "I usually send instant messages or make video calls." },
    { q: "Would you like to travel into space one day?", a: "Yes, I would love to see other planets from a spaceship." }
  ],
  9: [
    { q: "What is your neighbourhood famous for?", a: "It is famous for its traditional handicrafts and friendly people." },
    { q: "What do you do to stay healthy?", a: "I eat a balanced diet, exercise every day and get enough sleep." },
    { q: "What is the most memorable experience you have had?", a: "It was a volunteer trip to Ha Giang last summer." },
    { q: "Which place in Viet Nam would you recommend to foreign tourists?", a: "I would recommend Hoi An because of its ancient town." },
    { q: "How do you use electronic devices for studying?", a: "I use my laptop to attend online lessons and look up information." },
    { q: "What job would you like to do in the future?", a: "I would like to be an architect because I love drawing buildings." }
  ],
  6: [
    { q: "What is the name of your school?", a: "My school is Le Quy Don Secondary School." },
    { q: "What is your favourite subject? Why?", a: "My favourite subject is English because it is interesting." },
    { q: "Who is your best friend? What is he or she like?", a: "My best friend is Mai. She is kind and funny." },
    { q: "What do you usually do at Tet?", a: "I visit my relatives and get lucky money." },
    { q: "What sports or games do you like?", a: "I like badminton and chess." },
    { q: "What can you do to protect the environment?", a: "I can reuse bottles and use cloth bags." }
  ]
};

// Link tới các bộ đề trên mạng (mở trang gốc; nội dung thuộc về các trang đó).
window.REF_LINKS = {
  1: [
    { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=1&subject=english" },
    { t: "⭐ Đề kiểm tra minh họa chính thức – thư mục Google Drive của Học liệu", u: "https://drive.google.com/drive/folders/1EWJO4rwaHktsHoI8GLdpTw1sNmkvBXZF" },
    { t: "Thư viện Học liệu – Đề ôn tập học kì 2 Tiếng Anh 1 Global Success, có file nghe (Đề 1)", u: "https://thuvienhoclieu.com/de-on-tap-hoc-ky-2-tieng-anh-lop-1-global-success-co-dap-an-file-nghe-de-1/" },
    { t: "Thư viện Học liệu – Đề ôn tập kì 2 Tiếng Anh 1 Global Success, có file nghe (Đề 2)", u: "https://thuvienhoclieu.com/de-on-tap-ky-2-tieng-anh-lop-1-global-success-co-dap-an-file-nghe-de-2/" },
    { t: "Tiếng Anh Global Success – Đề kiểm tra lớp 1 theo Unit (có PDF, đáp án, MP3)", u: "https://tienganhglobalsuccess.net/de-kiem-tra-tieng-anh-lop-1-global-success-unit-10-co-file-nghe-va-dap-an-100/" },
    { t: "Sachhoc.com – Bộ đề kiểm tra Tiếng Anh 1 Global Success", u: "https://sachhoc.com/bo-de-kiem-tra-tieng-anh-1-global-success" },
    { t: "VietJack Khoá học – 101 đề Tiếng Anh 1 Global Success (làm online)", u: "https://khoahoc.vietjack.com/trac-nghiem/lop-1/mon-tieng-anh?book=6" },
    { t: "VietJack – 50 đề thi Tiếng Anh lớp 1 Global Success (có đáp án)", u: "https://vietjack.com/de-kiem-tra-lop-1/bo-de-thi-tieng-anh-lop-1-ket-noi.jsp" },
    { t: "VietJack Khoá học – Đề thi trắc nghiệm Tiếng Anh 1 Global Success", u: "https://khoahoc.vietjack.com/trac-nghiem/lop-1/mon-tieng-anh?type=test&book=6" },
    { t: "Tiếng Anh Global Success – đề kiểm tra lớp 1 (có file nghe, ma trận)", u: "https://tienganhglobalsuccess.net/tai-lieu/de-thi-tieng-anh-1-global-success/" },
    { t: "Global Success Files – tài liệu, đề kiểm tra Tiếng Anh 1", u: "https://globalsuccessfiles.com/" },
    { t: "HoaTieu – Bộ đề thi học kì 1 Tiếng Anh lớp 1 Global Success", u: "https://hoatieu.vn/bo-de-thi-hoc-ki-1-tieng-anh-lop-1-global-success-243375" },
    { t: "HoaTieu – Đề thi học kì 2 Tiếng Anh lớp 1", u: "https://hoatieu.vn/de-thi-hoc-ki-2-tieng-anh-1-225162" }
  ],
  5: [
    { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=5&subject=english" },
    { t: "⭐ Đề kiểm tra minh họa chính thức – thư mục Google Drive của Học liệu", u: "https://drive.google.com/drive/folders/1YrNh3NnFLNbzzPciOGpckDexRTDqNRex" },
    { t: "VnDoc – Bộ 5 đề thi học kì 1 Tiếng Anh 5 Global Success, có đáp án và file nghe", u: "https://vndoc.com/bo-de-thi-hoc-ki-1-tieng-anh-5-global-success-so-1-332711" },
    { t: "Thư viện Học liệu – Các đề kiểm tra cuối học kì 1 Tiếng Anh 5 (2025-2026), có file nghe", u: "https://thuvienhoclieu.com/series/cac-de-kiem-tra-cuoi-hoc-ky-1-tieng-anh-lop-5-co-dap-an-file-nghe/" },
    { t: "Thư viện Học liệu – Đề kiểm tra cuối HK1 Tiếng Anh 5 Global 2025-2026 (Đề 3), có file nghe", u: "https://thuvienhoclieu.com/de-kiem-tra-cuoi-hk1-tieng-anh-5-global-2025-2026-co-dap-an-va-file-nghe-de-3/" },
    { t: "LoiGiaiHay – Đề thi học kì 1 Tiếng Anh 5 Global Success (Đề số 1), có bài nghe và lời giải", u: "https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-5-global-success-de-so-1-a177636.html" },
    { t: "Download.vn – Đề thi học kì 1 Tiếng Anh 5 (trả phí)", u: "https://download.vn/de-thi-hoc-ki-1-mon-tieng-anh-5-sach-ket-noi-tri-thuc-79087" },
    { t: "Yopo.vn – Bộ 5 đề kiểm tra Tiếng Anh 5 Global Success, có file nghe (trả phí)", u: "https://yopo.vn/threads/bo-5-de-kiem-tra-mon-tieng-anh-lop-5-global-success-co-dap-an-file-nghe-nam-2025-2026-tang-kem-de-cuong-on-tap.184556/" },
    { t: "VietJack – Đề thi Học kì 1 Tiếng Anh lớp 5 Global Success", u: "https://vietjack.com/de-kiem-tra-lop-5/de-thi-tieng-anh-lop-5-hoc-ki-1-global-success.jsp" },
    { t: "VietJack – Đề thi Giữa kì 2 Tiếng Anh lớp 5 Global Success", u: "https://vietjack.com/de-kiem-tra-lop-5/de-thi-tieng-anh-lop-5-giua-ki-2-global-success.jsp" },
    { t: "VietJack – Đề thi Học kì 2 Tiếng Anh lớp 5 Global Success", u: "https://www.vietjack.com/de-kiem-tra-lop-5/de-thi-tieng-anh-lop-5-hoc-ki-2-global-success.jsp" },
    { t: "VUS – 20+ đề thi tiếng Anh lớp 5 cuối kì 1 (có file nghe)", u: "https://vus.edu.vn/blog-vus/de-thi-tieng-anh-lop-5-cuoi-ki-1" },
    { t: "LoiGiaiHay – Đề thi học kì 2 Tiếng Anh 5 Global Success", u: "https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-5-global-success-de-so-5-a182919.html" },
    { t: "Thư viện Học liệu – Ma trận đề kiểm tra học kì 2 Tiếng Anh 5 Global Success", u: "https://thuvienhoclieu.com/ma-tran-de-kiem-tra-hoc-ky-2-tieng-anh-lop-5-global-success-2024-2025/" },
    { t: "Onthi.app – Đề thi Tiếng Anh lớp 5 học kì 1 (làm online)", u: "https://onthi.app/de-thi/tieng-anh-lop-5-cuoi-ki-1" },
    { t: "Onthi.app – Đề thi Tiếng Anh lớp 5 học kì 2 (làm online)", u: "https://onthi.app/de-thi/tieng-anh-lop-5-cuoi-nam" },
    { t: "HoaTieu – Đề thi cuối kì 2 Tiếng Anh 5 Global Success", u: "https://hoatieu.vn/de-thi-cuoi-ki-2-tieng-anh-5-global-success-249206" }
  ],
  8: [
    { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=8&subject=english" },
    { t: "Hành trang số – Sách giáo khoa & tài liệu Tiếng Anh 8 Global Success", u: "https://hanhtrangso.nxbgd.vn/" }
  ],
  9: [
    { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=9&subject=english" },
    { t: "Hành trang số – Sách giáo khoa & tài liệu Tiếng Anh 9 Global Success", u: "https://hanhtrangso.nxbgd.vn/" }
  ],
  6: [
    { t: "⭐ Ngân hàng đề kiểm tra chính thức – hoclieu.vn (NXB Giáo dục, cần đăng nhập)", u: "https://hoclieu.vn/test-bank?grade=6&subject=english" },
    { t: "Hành trang số – Sách giáo khoa & tài liệu Tiếng Anh 6 Global Success", u: "https://hanhtrangso.nxbgd.vn/" }
  ]
};

// Viết đoạn văn 30-40 từ (WRITING Task 2, 4 điểm) và nói theo chủ đề (SPEAKING Task 3, 4 điểm) – soạn mới theo chủ đề từng kì.
window.WRITE_TASKS = {
  "g5-gk1": [
    {
      "topic": "Write a paragraph of 30-40 words about your best friend. Use the ideas below.",
      "ideas": [
        "What's his/her name? Which class is he/she in?",
        "Where is he/she from? What is he/she like?",
        "What does he/she like doing in his/her free time?",
        "What would he/she like to be in the future?"
      ],
      "model": "My best friend is Mai. She is in class 5A. She is from Ha Noi. She is friendly and clever. In her free time, she likes reading books. She would like to be a teacher because she loves children."
    },
    {
      "topic": "Write a paragraph of 30-40 words about your free time. Use the ideas below.",
      "ideas": [
        "What do you like doing in your free time?",
        "How often do you do it?",
        "Who do you do it with?",
        "Why do you like it?"
      ],
      "model": "In my free time, I like playing the violin. I usually play it after dinner. I sometimes play it with my brother. I like it because it is fun and it makes me happy."
    }
  ],
  "g5-ck1": [
    {
      "topic": "Write a paragraph of 30-40 words about your school. Use the ideas below.",
      "ideas": [
        "Where is your school?",
        "How many floors does it have?",
        "Where is your classroom?",
        "What is your favourite school activity? Why?"
      ],
      "model": "My school is in Ha Noi. It has three floors. My classroom is on the second floor. My favourite school activity is doing projects because it is good for group work. I love my school."
    },
    {
      "topic": "Write a paragraph of 30-40 words about your last school trip. Use the ideas below.",
      "ideas": [
        "Where did you go?",
        "How did you get there?",
        "What did you do there?",
        "Was it fun?"
      ],
      "model": "Last month, my class went on a school trip to Hoan Kiem Lake. We went there by bus. We walked around the lake and visited the buildings. We played games, too. It was really fun."
    }
  ],
  "g5-gk2": [
    {
      "topic": "Write a paragraph of 30-40 words about your last summer holiday. Use the ideas below.",
      "ideas": [
        "Where did you go? Who did you go with?",
        "What did you do there?",
        "What did you eat or buy?",
        "How did you feel?"
      ],
      "model": "Last summer, I went to Nha Trang with my family. We walked on the beach and collected seashells. We ate seafood and bought souvenirs. We took a boat trip around the bay. It was great!"
    },
    {
      "topic": "Write a paragraph of 30-40 words about how you stay healthy. Use the ideas below.",
      "ideas": [
        "What do you do in the morning?",
        "What do you eat and drink?",
        "How often do you play sports?",
        "What shouldn't you do?"
      ],
      "model": "I want to stay healthy. I do morning exercise every day. I eat vegetables and drink fresh juice. I play badminton three times a week. I don't eat too many sweets."
    }
  ],
  "g5-ck2": [
    {
      "topic": "Write a short letter (about 30-40 words) to your friend about your plan for this summer.",
      "ideas": [
        "Where are you going to go?",
        "How are you going to get there?",
        "What are you going to do there?"
      ],
      "model": "Dear Tom, This summer, I'm going to go to Phu Quoc Island with my family. We are going to go there by plane. I'm going to practise swimming and visit an eco-farm. Best wishes, Nam"
    },
    {
      "topic": "Write a paragraph of 30-40 words about your favourite season. Use the ideas below.",
      "ideas": [
        "What is your favourite season?",
        "How's the weather?",
        "What do you usually wear?",
        "What do you often do?"
      ],
      "model": "My favourite season is autumn. The weather is cool and sunny. I usually wear a jumper and jeans. I often ride a bike in the park with my friends. I love autumn very much."
    }
  ],
  "g8-gk1": [
    {
      "topic": "Write a paragraph (60-80 words) about your favourite leisure activity.",
      "ideas": [
        "What is the activity?",
        "When and with whom do you do it?",
        "Why do you enjoy it?",
        "How does it help you reduce school pressure?"
      ],
      "model": "In my leisure time, I adore cycling in the park near my house. I usually ride my bike with my best friends every Saturday afternoon. Cycling is great because the fresh air makes me feel relaxed and healthy. After a stressful week of exams, riding together helps me forget all my pressure and stay active."
    }
  ],
  "g8-ck1": [
    {
      "topic": "Write a paragraph (60-80 words) about a custom or tradition in your family.",
      "ideas": [
        "What is the custom or tradition?",
        "When does your family practise it?",
        "What do family members do together?",
        "Why is it meaningful to you?"
      ],
      "model": "One important tradition in my family is having a big reunion dinner on New Year's Eve. Every year, my grandparents, aunts, and uncles gather at our house. We prepare traditional offerings to worship our ancestors and hang red lanterns at the gate. I love this tradition because it brings everyone closer and reminds us of our roots."
    }
  ],
  "g8-gk2": [
    {
      "topic": "Write a paragraph (60-80 words) about what students can do to protect the environment.",
      "ideas": [
        "What environmental problems do you see?",
        "What should students do at school and at home?",
        "What should you avoid using?",
        "How will these actions help?"
      ],
      "model": "Plastic pollution is a serious problem in many cities today. As students, we can help protect the environment through simple habits. At home, we should turn off lights before leaving a room and recycle paper and bottles. When shopping, we should bring cloth bags instead of single-use plastic bags. Small actions will protect animal habitats and keep our planet clean."
    }
  ],
  "g8-ck2": [
    {
      "topic": "Write a paragraph (60-80 words) about how technology will change learning in the future.",
      "ideas": [
        "What new devices or platforms will students use?",
        "How will robots or applications help?",
        "What is one advantage and one disadvantage?",
        "Do you look forward to it?"
      ],
      "model": "In the future, science and technology will make learning much more interactive. Students will use online platforms, smart applications, and even holography to attend lessons from anywhere. Robots may help teachers prepare experiments and check attendance with biometric scanners. Although spending too much time on screens can be tiring, I think future technology will help students learn faster and more creatively."
    }
  ]
};
window.TALK_TOPICS = {
  "g5-gk1": [
    {
      "topic": "Talk about your future job.",
      "ideas": [
        "What would you like to be?",
        "Why?",
        "Where would you like to work?"
      ],
      "model": "I'd like to be a teacher because I'd like to teach children. I'd like to work in a primary school."
    },
    {
      "topic": "Talk about yourself.",
      "ideas": [
        "Your name, class and address",
        "Your favourite subject or animal",
        "What you do in your free time"
      ],
      "model": "My name is Nam. I'm in class 5A. I live in a flat in Ha Noi. My favourite animal is the dolphin. In my free time, I play table tennis."
    }
  ],
  "g5-ck1": [
    {
      "topic": "Talk about your favourite school activity.",
      "ideas": [
        "What is it?",
        "When do you do it?",
        "Why do you like it?"
      ],
      "model": "My favourite school activity is reading books. I read books in the library at break time. I like it because it is interesting and useful."
    },
    {
      "topic": "Talk about your last weekend.",
      "ideas": [
        "Where were you?",
        "What did you do?",
        "Was it fun?"
      ],
      "model": "Last weekend, I was at the aquarium with my family. We watched the fish and listened to music. It was really fun."
    }
  ],
  "g5-gk2": [
    {
      "topic": "Talk about your Tet holiday.",
      "ideas": [
        "What will you do before Tet?",
        "What will you eat?",
        "What will you do on New Year's Eve?"
      ],
      "model": "Before Tet, I will decorate the house with my family. We will make banh chung. On New Year's Eve, we will watch the fireworks show."
    },
    {
      "topic": "Talk about how you stay healthy.",
      "ideas": [
        "What do you do every day?",
        "What do you eat?",
        "How often do you play sports?"
      ],
      "model": "I do morning exercise every day. I eat vegetables and fruit. I play sports three times a week."
    }
  ],
  "g5-ck2": [
    {
      "topic": "Talk about your plan for this summer.",
      "ideas": [
        "Where are you going to go?",
        "How are you going to get there?",
        "What are you going to do?"
      ],
      "model": "This summer, I'm going to go to Ha Long Bay. I'm going to go there by coach. I'm going to take a boat trip and swim in the sea."
    },
    {
      "topic": "Talk about a place of interest in Viet Nam.",
      "ideas": [
        "What is it?",
        "Where is it?",
        "What do you think of it?"
      ],
      "model": "I want to talk about Hoan Kiem Lake. It is in Ha Noi. I think it is beautiful and peaceful."
    }
  ],
  "g8-gk1": [
    {
      "topic": "Talk about life in the countryside.",
      "ideas": [
        "What is the scenery like?",
        "What are the local people like?",
        "What activities can you do there?"
      ],
      "model": "Life in the countryside is peaceful and picturesque. The local people are very hospitable and helpful. During the harvest, people work harder in the fields and pick fruit in the orchards. I love visiting my grandparents' village because the air is fresh."
    }
  ],
  "g8-ck1": [
    {
      "topic": "Talk about an ethnic group in Viet Nam or a lifestyle you find interesting.",
      "ideas": [
        "Where do they live?",
        "What is special about their houses or costumes?",
        "Why do you find it interesting?"
      ],
      "model": "I find the lifestyle of ethnic minority groups in the northern highlands very interesting. Many families live in stilt houses and grow rice on terraced fields. They weave colourful traditional costumes and play gong music during festivals."
    }
  ],
  "g8-gk2": [
    {
      "topic": "Talk about how to stay safe during a natural disaster.",
      "ideas": [
        "Which natural disaster is common in Viet Nam?",
        "What should you prepare beforehand?",
        "What should you do when it happens?"
      ],
      "model": "Storms and floods are common natural disasters in Viet Nam. Before a storm hits, we should prepare an emergency kit with water, food, and a flashlight. During the storm, we must stay indoors and listen to rescue updates on the radio."
    }
  ],
  "g8-ck2": [
    {
      "topic": "Talk about a useful invention or a way of communication in the future.",
      "ideas": [
        "What is the invention or communication method?",
        "How does it work?",
        "Why will it be useful?"
      ],
      "model": "I think instant voice translators will be one of the most useful inventions in the future. They can translate speech from one language to another in real time. With this technology, people from different countries will communicate easily without language barriers."
    }
  ]
};

// Viết câu từ các từ gợi ý (chia động từ đúng thì) – u = Unit, c = gợi ý, a = các đáp án chấp nhận.
window.CLUES = [
 {
  "u": 2,
  "c": "She / live / in a flat / in Ha Noi.",
  "a": [
   "She lives in a flat in Ha Noi."
  ]
 },
 {
  "u": 2,
  "c": "What / be / your address?",
  "a": [
   "What is your address?",
   "What's your address?"
  ]
 },
 {
  "u": 3,
  "c": "Akiko / be / from Japan.",
  "a": [
   "Akiko is from Japan."
  ]
 },
 {
  "u": 4,
  "c": "My brother / often / surf / the Internet.",
  "a": [
   "My brother often surfs the Internet."
  ]
 },
 {
  "u": 4,
  "c": "What / you / like / do / in your free time?",
  "a": [
   "What do you like doing in your free time?",
   "What do you like to do in your free time?"
  ]
 },
 {
  "u": 5,
  "c": "I / would like / be / a doctor / in the future.",
  "a": [
   "I would like to be a doctor in the future.",
   "I'd like to be a doctor in the future."
  ]
 },
 {
  "u": 5,
  "c": "Why / he / would like / be / a pilot?",
  "a": [
   "Why would he like to be a pilot?"
  ]
 },
 {
  "u": 6,
  "c": "The library / be / on / the second floor.",
  "a": [
   "The library is on the second floor."
  ]
 },
 {
  "u": 7,
  "c": "She / like / read / books / because / it / be / interesting.",
  "a": [
   "She likes reading books because it is interesting.",
   "She likes reading books because it's interesting.",
   "She likes to read books because it is interesting.",
   "She likes to read books because it's interesting."
  ]
 },
 {
  "u": 8,
  "c": "Whose / crayons / be / these?",
  "a": [
   "Whose crayons are these?"
  ]
 },
 {
  "u": 9,
  "c": "Where / you / be / last weekend?",
  "a": [
   "Where were you last weekend?"
  ]
 },
 {
  "u": 9,
  "c": "We / watch / the fish / at the aquarium / yesterday.",
  "a": [
   "We watched the fish at the aquarium yesterday."
  ]
 },
 {
  "u": 10,
  "c": "My class / go / to Ba Na Hills / last month.",
  "a": [
   "My class went to Ba Na Hills last month."
  ]
 },
 {
  "u": 10,
  "c": "you / plant / trees / on your school trip?",
  "a": [
   "Did you plant trees on your school trip?"
  ]
 },
 {
  "u": 11,
  "c": "We / collect / seashells / on the beach / last summer.",
  "a": [
   "We collected seashells on the beach last summer."
  ]
 },
 {
  "u": 11,
  "c": "What / you / do / in Nha Trang / last summer?",
  "a": [
   "What did you do in Nha Trang last summer?"
  ]
 },
 {
  "u": 12,
  "c": "My family / make / banh chung / next Tet.",
  "a": [
   "My family will make banh chung next Tet."
  ]
 },
 {
  "u": 12,
  "c": "you / watch / the fireworks / this Tet?",
  "a": [
   "Will you watch the fireworks this Tet?"
  ]
 },
 {
  "u": 13,
  "c": "We / have / a party / on Children's Day / next week.",
  "a": [
   "We will have a party on Children's Day next week.",
   "We'll have a party on Children's Day next week."
  ]
 },
 {
  "u": 14,
  "c": "How often / she / do / yoga?",
  "a": [
   "How often does she do yoga?"
  ]
 },
 {
  "u": 14,
  "c": "He / play / sports / three times a week.",
  "a": [
   "He plays sports three times a week."
  ]
 },
 {
  "u": 15,
  "c": "You / should / drink / warm water.",
  "a": [
   "You should drink warm water."
  ]
 },
 {
  "u": 15,
  "c": "What / be / the matter / with you?",
  "a": [
   "What is the matter with you?",
   "What's the matter with you?"
  ]
 },
 {
  "u": 16,
  "c": "It / be / cold / in winter.",
  "a": [
   "It is cold in winter.",
   "It's cold in winter."
  ]
 },
 {
  "u": 16,
  "c": "What / you / usually / wear / in summer?",
  "a": [
   "What do you usually wear in summer?"
  ]
 },
 {
  "u": 17,
  "c": "The ant / work / hard / every day.",
  "a": [
   "The ant works hard every day."
  ]
 },
 {
  "u": 17,
  "c": "The hare / run / fast / yesterday.",
  "a": [
   "The hare ran fast yesterday."
  ]
 },
 {
  "u": 18,
  "c": "How / I / can / get / to the museum?",
  "a": [
   "How can I get to the museum?"
  ]
 },
 {
  "u": 18,
  "c": "She / go / to school / on foot / every day.",
  "a": [
   "She goes to school on foot every day."
  ]
 },
 {
  "u": 19,
  "c": "How far / it / be / from Ha Noi / to Hai Phong?",
  "a": [
   "How far is it from Ha Noi to Hai Phong?"
  ]
 },
 {
  "u": 20,
  "c": "I / be going to / visit / Phong Nha Cave / this summer.",
  "a": [
   "I am going to visit Phong Nha Cave this summer.",
   "I'm going to visit Phong Nha Cave this summer."
  ]
 },
 {
  "u": 20,
  "c": "What / you / be going to / do / next summer?",
  "a": [
   "What are you going to do next summer?"
  ]
 },
 { "g": 8, "u": 1, "c": "She / adore / do / origami / in her free time.", "a": ["She adores doing origami in her free time."] },
 { "g": 8, "u": 2, "c": "Farmers / work / hard / during the harvest / than usual.", "a": ["Farmers work harder during the harvest than usual."] },
 { "g": 8, "u": 3, "c": "He / study / hard, / so / he / pass / the exam.", "a": ["He studied hard, so he passed the exam."] },
 { "g": 8, "u": 4, "c": "How many / ethnic groups / be / there / in Viet Nam?", "a": ["How many ethnic groups are there in Viet Nam?"] },
 { "g": 8, "u": 5, "c": "Vietnamese families / worship / their ancestors / at Tet.", "a": ["Vietnamese families worship their ancestors at Tet."] },
 { "g": 8, "u": 6, "c": "If / it / rain / tomorrow, / we / study / online.", "a": ["If it rains tomorrow, we will study online.", "If it rains tomorrow, we'll study online."] },
 { "g": 8, "u": 7, "c": "Turn off / the lights / before / you / leave / the room.", "a": ["Turn off the lights before you leave the room."] },
 { "g": 8, "u": 8, "c": "The shopping mall / open / at 9 a.m. / tomorrow.", "a": ["The shopping mall opens at 9 a.m. tomorrow."] },
 { "g": 8, "u": 9, "c": "We / watch / TV / when / the earthquake / happen.", "a": ["We were watching TV when the earthquake happened."] },
 { "g": 8, "u": 10, "c": "The online meeting / start / in / ten minutes.", "a": ["The online meeting will start in ten minutes."] },
 { "g": 8, "u": 11, "c": "She / say / that / robots / can / help / with experiments.", "a": ["She said that robots could help with experiments."] },
 { "g": 8, "u": 12, "c": "He / ask / me / if / I / want / to be an astronaut.", "a": ["He asked me if I wanted to be an astronaut."] }
];
