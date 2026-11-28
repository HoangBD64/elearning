// =====================================================================
// ĐỀ KIỂM TRA ĐỊNH KÌ — cấu hình và bài đọc
//
// Cấu trúc đề tham khảo theo các đề kiểm tra định kì Tiếng Anh Global Success
// hiện hành (giữa kì / cuối kì, đánh giá theo Thông tư 27/2020/TT-BGDĐT):
//   Lớp 1: Nghe 8 câu (4đ) · Đọc–Viết 8 câu (4đ) · Nói 4 câu (2đ)
//   Lớp 5: Nghe 10 câu (2,5đ) · Đọc 8 câu (2,5đ) · Viết 10 câu (2,5đ) · Nói 4 câu (2,5đ)
// Điểm bài kiểm tra cho theo thang 10, làm tròn thành số nguyên, không cho điểm 0.
//
// Mỗi kì có nhiều "Đề" (Đề 1, Đề 2, Đề 3...). Câu hỏi được chọn từ ngân hàng
// từ vựng / mẫu câu / ngữ pháp của các Unit trong phạm vi kiểm tra, cố định
// theo số đề (làm lại Đề 1 vẫn ra đúng Đề 1).
// Bài đọc và bài điền từ dưới đây là nội dung soạn mới, không chép từ đề có sẵn.
// =====================================================================
window.EXAMS = {
  1: [
    { id: "g1-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 4, time: 35, versions: 3 },
    { id: "g1-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 8, time: 35, versions: 3 },
    { id: "g1-gk2", name: "Kiểm tra giữa học kì II", from: 9, to: 12, time: 35, versions: 3 },
    { id: "g1-ck2", name: "Kiểm tra cuối học kì II", from: 9, to: 16, time: 35, versions: 3 },
    { id: "g1-cn", name: "Ôn tập cả năm", from: 1, to: 16, time: 35, versions: 5 }
  ],
  5: [
    { id: "g5-gk1", name: "Kiểm tra giữa học kì I", from: 1, to: 5, time: 40, versions: 4 },
    { id: "g5-ck1", name: "Kiểm tra cuối học kì I", from: 1, to: 10, time: 40, versions: 4 },
    { id: "g5-gk2", name: "Kiểm tra giữa học kì II", from: 11, to: 15, time: 40, versions: 4 },
    { id: "g5-ck2", name: "Kiểm tra cuối học kì II", from: 11, to: 20, time: 40, versions: 4 },
    { id: "g5-cn", name: "Ôn tập cả năm", from: 1, to: 20, time: 40, versions: 4, texts: ["g5-ck1", "g5-ck2"] }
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
        ] }
    ],
    cloze: [
      { text: "I live in a {1} in the city. My friend Mai is very {2}. She always helps me. We {3} play badminton after school. Mai would like to be a {4} because she likes teaching children.",
        bank: ["flat", "helpful", "often", "teacher", "dolphin"], answers: ["flat", "helpful", "often", "teacher"] },
      { text: "My name is Nam. I'm in {1} 5A. My favourite animal is the {2}. In my free time, I {3} the Internet. I'd like to be a {4} because I'd like to report the news.",
        bank: ["class", "dolphin", "surf", "reporter", "house"], answers: ["class", "dolphin", "surf", "reporter"] }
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
        ] }
    ],
    cloze: [
      { text: "Our school has three floors. The library is on the {1} floor. The computer room is {2}, on the second floor. Go {3} the corridor and you can see it. My {4} school activity is solving maths problems.",
        bank: ["ground", "upstairs", "along", "favourite", "crayon"], answers: ["ground", "upstairs", "along", "favourite"] },
      { text: "Where were you yesterday? I {1} at the campsite with my class. We {2} around the campfire. Last month, we {3} to Hoan Kiem Lake. We walked {4} the lake.",
        bank: ["was", "danced", "went", "around", "under"], answers: ["was", "danced", "went", "around"] }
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
        ] }
    ],
    cloze: [
      { text: "– What's the {1} with you? – I have a toothache. – You should go to the {2}. You shouldn't eat too many sweets. Eat {3} food and drink fresh {4} every day.",
        bank: ["matter", "dentist", "healthy", "juice", "yoga"], answers: ["matter", "dentist", "healthy", "juice"] },
      { text: "At Tet, my family will {1} the house. My mother will make spring {2}. On New Year's Eve, we will watch the fireworks {3}. We {4} a great time last Tet.",
        bank: ["decorate", "rolls", "show", "had", "pizza"], answers: ["decorate", "rolls", "show", "had"] }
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
        ] }
    ],
    cloze: [
      { text: "– What's the weather {1} in winter? – It's cold. I wear a {2} and jeans. I go to school {3} bicycle. – How {4} is your school? – It's about two kilometres from my house.",
        bank: ["like", "jumper", "by", "far", "on"], answers: ["like", "jumper", "by", "far"] },
      { text: "Snow White can {1} well. The hare can run {2}. The ant works {3}. – What do you think {4} the grasshopper? – It sings beautifully.",
        bank: ["cook", "fast", "hard", "of", "by"], answers: ["cook", "fast", "hard", "of"] }
    ]
  }
};
