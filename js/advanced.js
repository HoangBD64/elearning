// =====================================================================
// LUYỆN NÂNG CAO – LỚP 5 (dạng bài hay gặp trong phiếu bài tập / đề trên lớp)
//
// Các dạng: phát âm phần gạch chân, ngữ pháp nâng cao, tìm và sửa lỗi sai,
// điền từ vào hội thoại (không cho sẵn từ), đọc rồi trả lời câu hỏi.
// u = số Unit (sách Global Success 5) mà câu hỏi dùng tới; chỉ ra câu có u nằm
// trong phạm vi đang ôn. Nội dung tự soạn từ từ vựng và mẫu câu của sách.
// =====================================================================

// ---------- Phát âm: chọn từ có phần gạch chân phát âm khác ----------
// Phần gạch chân viết trong [ ]. a = vị trí từ khác (0–3). s = [âm của 3 từ, âm của từ khác].
window.PRON5 = [
  { u: 1, w: ["r[ea]d", "t[ea]ch", "m[ea]t", "br[ea]d"], a: 3, s: ["iː", "e"] },
  { u: 1, w: ["b[oo]k", "l[oo]k", "f[oo]t", "f[oo]d"], a: 3, s: ["ʊ", "uː"] },
  { u: 1, w: ["wr[i]te", "n[i]ce", "l[i]ve", "l[i]ke"], a: 2, s: ["aɪ", "ɪ"] },
  { u: 1, w: ["d[o]lphin", "d[o]g", "b[o]x", "h[o]me"], a: 3, s: ["ɒ", "əʊ"] },
  { u: 1, w: ["s[e]t", "p[e]n", "w[e]", "t[e]n"], a: 2, s: ["e", "iː"] },
  { u: 2, w: ["fl[a]t", "s[a]ndwich", "t[a]ble", "f[a]mily"], a: 2, s: ["æ", "eɪ"] },
  { u: 2, w: ["h[ou]se", "m[ou]th", "y[ou]ng", "ar[ou]nd"], a: 2, s: ["aʊ", "ʌ"] },
  { u: 2, w: ["[th]ree", "[th]irty", "[th]ey", "[th]ink"], a: 2, s: ["θ", "ð"] },
  { u: 3, w: ["h[e]lpful", "cl[e]ver", "t[e]nnis", "[E]nglish"], a: 3, s: ["e", "ɪ"] },
  { u: 4, w: ["water[s]", "read[s]", "surf[s]", "play[s]"], a: 2, s: ["z", "s"] },
  { u: 4, w: ["watch[es]", "wash[es]", "go[es]", "danc[es]"], a: 2, s: ["ɪz", "z"] },
  { u: 5, w: ["[ch]ildren", "tea[ch]", "s[ch]ool", "[ch]ess"], a: 2, s: ["tʃ", "k"] },
  { u: 6, w: ["t[ow]er", "d[ow]nstairs", "sn[ow]", "fl[ow]er"], a: 2, s: ["aʊ", "əʊ"] },
  { u: 6, w: ["f[ir]st", "th[ir]d", "f[ir]e", "b[ir]d"], a: 2, s: ["ɜː", "aɪə"] },
  { u: 7, w: ["pr[o]blem", "pr[o]ject", "g[o]", "h[o]t"], a: 2, s: ["ɒ", "əʊ"] },
  { u: 7, w: ["[u]seful", "m[u]sic", "f[u]n", "c[u]te"], a: 2, s: ["juː", "ʌ"] },
  { u: 7, w: ["pl[ay]", "d[ay]", "s[ay]s", "M[ay]"], a: 2, s: ["eɪ", "e"] },
  { u: 8, w: ["book[s]", "map[s]", "pen[s]", "desk[s]"], a: 2, s: ["s", "z"] },
  { u: 10, w: ["work[ed]", "danc[ed]", "plant[ed]", "watch[ed]"], a: 2, s: ["t", "ɪd"] },
  { u: 11, w: ["play[ed]", "listen[ed]", "collect[ed]", "clean[ed]"], a: 2, s: ["d", "ɪd"] },
  { u: 11, w: ["visit[ed]", "want[ed]", "cook[ed]", "decorat[ed]"], a: 2, s: ["ɪd", "t"] },
  { u: 12, w: ["s[ea]", "p[ea]ch", "gr[ea]t", "t[ea]"], a: 2, s: ["iː", "eɪ"] },
  { u: 12, w: ["p[ar]ty", "f[ar]m", "w[ar]m", "c[ar]d"], a: 2, s: ["ɑː", "ɔː"] },
  { u: 12, w: ["kn[ow]", "sh[ow]", "h[ow]", "sn[ow]"], a: 2, s: ["əʊ", "aʊ"] },
  { u: 13, w: ["p[i]zza", "m[i]lk", "sw[i]m", "d[i]nner"], a: 0, s: ["ɪ", "iː"] },
  { u: 13, w: ["j[u]ice", "J[u]ne", "b[u]rgers", "r[u]ler"], a: 2, s: ["uː", "ɜː"] },
  { u: 14, w: ["h[ea]lthy", "br[ea]kfast", "[ea]t", "h[ea]d"], a: 2, s: ["e", "iː"] },
  { u: 14, w: ["y[o]ga", "h[o]me", "sp[o]rts", "n[o]se"], a: 2, s: ["əʊ", "ɔː"] },
  { u: 15, w: ["t[oo]thache", "f[oo]d", "g[oo]d", "s[oo]n"], a: 2, s: ["uː", "ʊ"] },
  { u: 15, w: ["[th]roat", "too[th]", "[th]is", "[th]ank"], a: 2, s: ["θ", "ð"] },
  { u: 15, w: ["h[a]ve", "m[a]tter", "t[a]ke", "th[a]nk"], a: 2, s: ["æ", "eɪ"] },
  { u: 16, w: ["w[ea]ther", "h[ea]dache", "s[ea]son", "br[ea]d"], a: 2, s: ["e", "iː"] },
  { u: 16, w: ["s[u]mmer", "j[u]mper", "bl[u]e", "s[u]nny"], a: 2, s: ["ʌ", "uː"] },
  { u: 17, w: ["cr[ow]", "gr[ow]", "t[ow]er", "sl[ow]"], a: 2, s: ["əʊ", "aʊ"] },
  { u: 17, w: ["t[or]toise", "sp[or]ts", "w[or]k", "m[or]ning"], a: 2, s: ["ɔː", "ɜː"] },
  { u: 18, w: ["b[i]cycle", "f[i]ve", "v[i]sit", "t[i]me"], a: 2, s: ["aɪ", "ɪ"] },
  { u: 18, w: ["b[u]s", "s[u]n", "m[u]seum", "l[u]nch"], a: 2, s: ["ʌ", "juː"] },
  { u: 18, w: ["t[a]xi", "c[a]p", "w[a]ter", "h[a]t"], a: 2, s: ["æ", "ɔː"] },
  { u: 18, w: ["[o]pera", "h[o]t", "[o]ld", "sh[o]p"], a: 2, s: ["ɒ", "əʊ"] },
  { u: 19, w: ["ab[ou]t", "h[ou]se", "c[ou]ntry", "m[ou]ntain"], a: 2, s: ["aʊ", "ʌ"] },
  { u: 20, w: ["r[i]de", "n[i]ne", "sw[i]mming", "[i]sland"], a: 2, s: ["aɪ", "ɪ"] },
  { u: 20, w: ["[c]amping", "[c]ave", "[c]ity", "[c]lub"], a: 2, s: ["k", "s"] },
  { u: 20, w: ["c[a]ve", "l[a]ke", "c[a]mping", "pl[a]ce"], a: 2, s: ["eɪ", "æ"] }
];

// ---------- Ngữ pháp nâng cao (thêm vào câu ngữ pháp của từng Unit) ----------
// GRAMMAR5_PLUS[n] = các câu thêm cho Unit n. answer = vị trí đáp án đúng (từ 0).
window.GRAMMAR5_PLUS = {
  1: [
    { q: "I ___ in the countryside with my parents.", options: ["live", "lives", "living", "to live"], answer: 0, explain: "Chủ ngữ 'I' → động từ giữ nguyên: live." },
    { q: "Where ___ your best friend live?", options: ["do", "does", "is", "are"], answer: 1, explain: "'your best friend' là ngôi 3 số ít → does." },
    { q: "Mai and I ___ in class 5A.", options: ["am", "is", "are", "be"], answer: 2, explain: "'Mai and I' là số nhiều → are." },
    { q: "Tom lives ___ a small village.", options: ["in", "on", "at", "to"], answer: 0, explain: "live in + nơi chốn (a village, the city...)." },
    { q: "Nice to meet ___.", options: ["you", "your", "yours", "yourself"], answer: 0, explain: "Câu chào cố định: Nice to meet you." }
  ],
  2: [
    { q: "They ___ in a tall tower.", options: ["live", "lives", "living", "is live"], answer: 0, explain: "'They' → live (không thêm s)." },
    { q: "Does your grandma live in the countryside? – Yes, she ___.", options: ["do", "does", "is", "did"], answer: 1, explain: "Hỏi bằng 'Does' thì trả lời 'Yes, she does'." },
    { q: "What's ___ address? – It's 116 Hai Ba Trung Street.", options: ["your", "you", "yours", "you're"], answer: 0, explain: "Trước danh từ (address) dùng tính từ sở hữu: your." },
    { q: "Linh ___ in a flat. She lives in a house.", options: ["don't live", "doesn't live", "isn't live", "not live"], answer: 1, explain: "Phủ định ngôi 3 số ít: doesn't + động từ nguyên mẫu." },
    { q: "There are ninety-three ___ in this building.", options: ["flat", "flats", "flates", "a flat"], answer: 1, explain: "Sau số nhiều (ninety-three) dùng danh từ số nhiều: flats." }
  ],
  3: [
    { q: "Akiko is from Japan. She's ___.", options: ["Japan", "Japanese", "Japaneses", "a Japan"], answer: 1, explain: "Japan là tên nước; quốc tịch là Japanese." },
    { q: "What ___ your friends like? – They're clever.", options: ["is", "are", "do", "does"], answer: 1, explain: "'your friends' số nhiều → What are ... like?" },
    { q: "Lucy is ___ Australia.", options: ["in", "from", "at", "on"], answer: 1, explain: "be from + tên nước: đến từ." },
    { q: "He is very ___. He always helps his friends.", options: ["helpful", "help", "helping", "helps"], answer: 0, explain: "Sau 'very' cần tính từ: helpful." },
    { q: "Akiko and Mai are good friends. They often help each ___.", options: ["other", "another", "others", "one"], answer: 0, explain: "each other = lẫn nhau." }
  ],
  4: [
    { q: "She ___ goes for a walk. She doesn't like walking.", options: ["never", "always", "usually", "often"], answer: 0, explain: "Không thích đi bộ → never (không bao giờ)." },
    { q: "My father ___ the Internet in the evening.", options: ["surf", "surfs", "surfing", "to surf"], answer: 1, explain: "'My father' ngôi 3 số ít → surfs." },
    { q: "How often ___ you water the flowers?", options: ["do", "does", "are", "is"], answer: 0, explain: "Chủ ngữ 'you' → do." },
    { q: "I like ___ for a walk with my dog.", options: ["go", "goes", "going", "went"], answer: 2, explain: "like + V-ing: like going." },
    { q: "Tony ___ plays the violin after school.", options: ["is always", "always", "always is", "alway"], answer: 1, explain: "Trạng từ tần suất đứng trước động từ thường: always plays." }
  ],
  5: [
    { q: "She wants ___ a writer in the future.", options: ["be", "to be", "being", "is"], answer: 1, explain: "want + to V: wants to be." },
    { q: "A firefighter ___ people.", options: ["help", "helps", "helping", "to help"], answer: 1, explain: "'A firefighter' ngôi 3 số ít → helps." },
    { q: "What would he like ___ in the future?", options: ["be", "to be", "being", "is"], answer: 1, explain: "would like + to V: would like to be." },
    { q: "I'd like to be a teacher ___ I'd like to teach children.", options: ["because", "so", "but", "or"], answer: 0, explain: "Nêu lí do → because." },
    { q: "My brother wants to be a reporter. He likes ___ the news.", options: ["report", "reports", "reporting", "reported"], answer: 2, explain: "like + V-ing: likes reporting." }
  ],
  6: [
    { q: "The computer room is on the ___ floor.", options: ["two", "second", "twice", "twoth"], answer: 1, explain: "Tầng dùng số thứ tự: the second floor." },
    { q: "Go ___ and turn left. The library is on the first floor.", options: ["upstairs", "up", "stair", "upstair"], answer: 0, explain: "go upstairs = đi lên tầng trên." },
    { q: "The gym is ___ the ground floor.", options: ["in", "at", "on", "of"], answer: 2, explain: "on the ... floor." },
    { q: "Could you tell me the ___ to the art room?", options: ["way", "road", "street", "go"], answer: 0, explain: "the way to ... = đường đến ..." },
    { q: "Go ___ the corridor and the music room is on your right.", options: ["along", "about", "at", "of"], answer: 0, explain: "go along the corridor = đi dọc hành lang." }
  ],
  7: [
    { q: "We learn English ___ reading English books.", options: ["by", "with", "for", "in"], answer: 0, explain: "by + V-ing = bằng cách làm gì." },
    { q: "Nam practises speaking ___ talking with his teacher.", options: ["by", "with", "to", "for"], answer: 0, explain: "by + V-ing = bằng cách làm gì." },
    { q: "Why ___ you like playing games? – Because it's fun.", options: ["do", "does", "are", "is"], answer: 0, explain: "Chủ ngữ 'you' → do." },
    { q: "She thinks doing projects ___ useful.", options: ["is", "are", "be", "am"], answer: 0, explain: "Cụm V-ing làm chủ ngữ tính là số ít → is." },
    { q: "They like ___ maths problems together.", options: ["solve", "solves", "solving", "solved"], answer: 2, explain: "like + V-ing: like solving." }
  ],
  8: [
    { q: "___ glue stick is this? – It's Lan's.", options: ["Who", "Whose", "Who's", "What's"], answer: 1, explain: "Hỏi của ai → Whose." },
    { q: "The ruler is ___ the pencil case.", options: ["beside", "beside of", "in front", "front of"], answer: 0, explain: "beside (không có 'of'); in front of (phải có 'of')." },
    { q: "There ___ three crayons on the desk.", options: ["is", "are", "am", "be"], answer: 1, explain: "three crayons số nhiều → There are." },
    { q: "The set square is in front ___ the book.", options: ["in", "of", "at", "on"], answer: 1, explain: "in front of = ở phía trước." },
    { q: "Where ___ my pencil sharpener? – It's under the chair.", options: ["is", "are", "am", "be"], answer: 0, explain: "'my pencil sharpener' số ít → is." }
  ],
  9: [
    { q: "Where were you yesterday? – I ___ at the aquarium.", options: ["was", "were", "am", "did"], answer: 0, explain: "Quá khứ, chủ ngữ 'I' → was." },
    { q: "What did they do at the funfair? – They ___ games.", options: ["play", "played", "plays", "playing"], answer: 1, explain: "Hỏi bằng 'did' → trả lời quá khứ: played." },
    { q: "___ you dance at the party? – Yes, I did.", options: ["Were", "Did", "Do", "Was"], answer: 1, explain: "Trả lời 'Yes, I did' → hỏi bằng Did." },
    { q: "We ___ at the theatre last Sunday.", options: ["was", "were", "are", "did"], answer: 1, explain: "Quá khứ, chủ ngữ 'we' → were." },
    { q: "She didn't ___ chess yesterday.", options: ["play", "played", "plays", "playing"], answer: 0, explain: "didn't + động từ nguyên mẫu." }
  ],
  10: [
    { q: "Last week, our class ___ a trip to Suoi Tien Theme Park.", options: ["have", "had", "has", "having"], answer: 1, explain: "last week → quá khứ: have → had." },
    { q: "Did you visit the buildings? – No, we ___.", options: ["didn't", "don't", "weren't", "wasn't"], answer: 0, explain: "Hỏi bằng 'Did' → No, we didn't." },
    { q: "They ___ around the lake yesterday.", options: ["walk", "walked", "walks", "walking"], answer: 1, explain: "yesterday → quá khứ: walked." },
    { q: "How ___ the school trip? – It was great.", options: ["was", "were", "did", "is"], answer: 0, explain: "the school trip số ít, quá khứ → was." },
    { q: "We planted trees ___ the morning.", options: ["in", "on", "at", "by"], answer: 0, explain: "in the morning / afternoon / evening." }
  ],
  11: [
    { q: "What did you do ___ the summer holiday?", options: ["in", "on", "at", "to"], answer: 0, explain: "in the summer holiday." },
    { q: "They ___ on the beach last Sunday.", options: ["walk", "walked", "walks", "walking"], answer: 1, explain: "last Sunday → quá khứ: walked." },
    { q: "We ___ some interesting places in Hue.", options: ["see", "saw", "seed", "seen"], answer: 1, explain: "Quá khứ của see là saw (bất quy tắc)." },
    { q: "Did your family eat seafood? – Yes, we ___.", options: ["did", "do", "were", "ate"], answer: 0, explain: "Hỏi bằng 'Did' → Yes, we did." },
    { q: "My sister ___ seashells. She bought souvenirs.", options: ["didn't collect", "didn't collected", "not collect", "doesn't collected"], answer: 0, explain: "didn't + động từ nguyên mẫu." }
  ],
  12: [
    { q: "Next Tet, we ___ decorate the house.", options: ["will", "are", "did", "was"], answer: 0, explain: "Next Tet → tương lai: will + V." },
    { q: "Will your father buy a branch of peach blossoms? – Yes, he ___.", options: ["will", "does", "is", "did"], answer: 0, explain: "Hỏi bằng 'Will' → Yes, he will." },
    { q: "I will ___ my grandparents at Tet.", options: ["visit", "visits", "visiting", "visited"], answer: 0, explain: "will + động từ nguyên mẫu." },
    { q: "We won't ___ to the flower festival.", options: ["go", "going", "goes", "went"], answer: 0, explain: "won't + động từ nguyên mẫu." },
    { q: "What will your mother make? – She ___ make spring rolls.", options: ["'ll", "'s", "'re", "'m"], answer: 0, explain: "She'll = She will." }
  ],
  13: [
    { q: "We have a party ___ Children's Day.", options: ["in", "on", "at", "for"], answer: 1, explain: "on + ngày cụ thể: on Children's Day." },
    { q: "What will you drink? – I ___ drink milk tea.", options: ["'ll", "'m", "'s", "am"], answer: 0, explain: "I'll = I will." },
    { q: "Students give flowers to their teachers ___ Teachers' Day.", options: ["in", "on", "at", "by"], answer: 1, explain: "on Teachers' Day." },
    { q: "We eat mooncakes ___ Mid-Autumn Festival.", options: ["on", "in", "at", "by"], answer: 2, explain: "at + lễ hội: at Mid-Autumn Festival." },
    { q: "My brother ___ burgers. He doesn't like pizza.", options: ["like", "likes", "liking", "to like"], answer: 1, explain: "'My brother' ngôi 3 số ít → likes." }
  ],
  14: [
    { q: "I play sports three ___ a week.", options: ["time", "times", "timing", "timed"], answer: 1, explain: "Từ 3 lần trở lên: three times." },
    { q: "She does yoga ___ a week.", options: ["two", "twice", "second", "two time"], answer: 1, explain: "Hai lần = twice." },
    { q: "Eating healthy food is good ___ you.", options: ["for", "to", "with", "of"], answer: 0, explain: "good for = tốt cho." },
    { q: "We should ___ fresh juice every day.", options: ["drink", "drinks", "drinking", "to drink"], answer: 0, explain: "should + động từ nguyên mẫu." },
    { q: "How often do you play football? – ___ a week.", options: ["Once", "One", "First", "One time"], answer: 0, explain: "Một lần = once." },
    { q: "My parents ___ healthy food.", options: ["eat", "eats", "eating", "is eat"], answer: 0, explain: "'My parents' số nhiều → eat." }
  ],
  15: [
    { q: "She has a stomach ache. She ___ take some medicine.", options: ["should", "shoulds", "should to", "is should"], answer: 0, explain: "should + động từ nguyên mẫu, không thêm s, không có 'to'." },
    { q: "You shouldn't ___ cold water.", options: ["drink", "drinks", "drinking", "to drink"], answer: 0, explain: "shouldn't + động từ nguyên mẫu." },
    { q: "What's the matter with ___? – He has a headache.", options: ["him", "he", "his", "he's"], answer: 0, explain: "Sau giới từ 'with' dùng tân ngữ: him." },
    { q: "My brother ___ a toothache.", options: ["have", "has", "is", "having"], answer: 1, explain: "Ngôi 3 số ít: has." },
    { q: "You have a headache. You should ___ a rest.", options: ["have", "has", "having", "to have"], answer: 0, explain: "should + động từ nguyên mẫu: have a rest." }
  ],
  16: [
    { q: "What's the weather ___ in spring?", options: ["like", "likes", "look", "same"], answer: 0, explain: "What's the weather like? = Thời tiết thế nào?" },
    { q: "It's ___ in autumn in Ha Noi.", options: ["cool", "coolly", "cools", "cooling"], answer: 0, explain: "Sau 'It's' dùng tính từ: cool." },
    { q: "What does your sister wear in winter? – She ___ a warm blouse.", options: ["wear", "wears", "wearing", "to wear"], answer: 1, explain: "'She' → wears." },
    { q: "___ the weather in Hue in winter? – It's cold.", options: ["How's", "What's", "Where's", "Who's"], answer: 0, explain: "How's the weather...? = Thời tiết thế nào?" },
    { q: "There are four ___ in a year.", options: ["season", "seasons", "seasonal", "a season"], answer: 1, explain: "four + danh từ số nhiều: seasons." }
  ],
  17: [
    { q: "The hare ran fast, ___ the tortoise won the race.", options: ["but", "and", "so", "because"], answer: 0, explain: "Hai ý trái ngược → but." },
    { q: "Last summer, the grasshopper ___ beautifully.", options: ["sing", "sang", "sings", "singing"], answer: 1, explain: "Last summer → quá khứ: sing → sang." },
    { q: "Who ___ the main character in the story? – It's the fox.", options: ["is", "are", "am", "do"], answer: 0, explain: "the main character số ít → is." },
    { q: "The ants worked ___.", options: ["hard", "hardly", "harder", "hards"], answer: 0, explain: "work hard = làm việc chăm chỉ (hardly nghĩa là 'hầu như không')." },
    { q: "Snow White ___ cook well.", options: ["can", "cans", "can to", "is can"], answer: 0, explain: "can + động từ nguyên mẫu, không thêm s." }
  ],
  18: [
    { q: "I go to school ___ bicycle.", options: ["by", "on", "in", "with"], answer: 0, explain: "by + phương tiện: by bicycle, by bus." },
    { q: "He wants ___ Ngo Mon Square.", options: ["visit", "to visit", "visiting", "visits"], answer: 1, explain: "want + to V." },
    { q: "How can I ___ to the museum? – By taxi.", options: ["get", "gets", "getting", "got"], answer: 0, explain: "can + động từ nguyên mẫu." },
    { q: "My father goes to work ___ foot.", options: ["on", "by", "in", "at"], answer: 0, explain: "Đi bộ: on foot (không dùng by foot)." },
    { q: "Where do they want to visit? – They ___ to visit Dragon Bridge.", options: ["want", "wants", "wanting", "to want"], answer: 0, explain: "'They' → want." }
  ],
  19: [
    { q: "What do you think ___ the museum?", options: ["of", "in", "at", "on"], answer: 0, explain: "think of = nghĩ về." },
    { q: "It's about forty ___ from my house to the beach.", options: ["kilometre", "kilometres", "a kilometre", "kilometre's"], answer: 1, explain: "forty + danh từ số nhiều: kilometres." },
    { q: "Ha Long Bay is ___ beautiful place.", options: ["a", "an", "some", "any"], answer: 0, explain: "beautiful bắt đầu bằng phụ âm → a." },
    { q: "The theme park is very ___. I love it!", options: ["exciting", "excited", "excite", "excites"], answer: 0, explain: "Nói về nơi chốn gây hứng thú → exciting." },
    { q: "How ___ is it from Ha Noi to Hue?", options: ["far", "many", "much", "often"], answer: 0, explain: "Hỏi khoảng cách: How far...?" }
  ],
  20: [
    { q: "We are going ___ camping next week.", options: ["go", "to go", "going", "went"], answer: 1, explain: "be going to + V: are going to go." },
    { q: "What ___ he going to do this summer?", options: ["is", "are", "do", "does"], answer: 0, explain: "'he' → is going to." },
    { q: "I'm going to ___ an eco-farm.", options: ["visit", "visits", "visiting", "visited"], answer: 0, explain: "be going to + động từ nguyên mẫu." },
    { q: "They're going to go to Phu Quoc ___ summer.", options: ["this", "last", "yesterday", "ago"], answer: 0, explain: "be going to nói về tương lai → this summer." },
    { q: "Is Mai going to join a music club? – No, she ___.", options: ["isn't", "doesn't", "won't", "aren't"], answer: 0, explain: "Hỏi bằng 'Is' → No, she isn't." }
  ]
};

// ---------- Tìm và sửa lỗi sai ----------
// Bốn phần gạch chân viết trong [ ] (theo thứ tự A, B, C, D). a = phần sai (0–3), fix = cách sửa đúng.
window.ERRORS5 = [
  { u: 1, s: "Can you [tell] me about [you]? – I [am] [in] class 5A.", a: 1, fix: ["yourself"] },
  { u: 1, s: "My [favourite] animal [are] the [dolphin]. I [live] in the countryside.", a: 1, fix: ["is"] },
  { u: 1, s: "She [live] [in] the [city] with [her] family.", a: 0, fix: ["lives"] },
  { u: 2, s: "[Do] she [live] [in] a [flat]?", a: 0, fix: ["Does"] },
  { u: 2, s: "No, he [don't]. He [lives] [in] a [house].", a: 0, fix: ["doesn't", "does not"] },
  { u: 2, s: "What's [he] [address]? – [It's] 38 Tran Phu [Street].", a: 0, fix: ["his"] },
  { u: 3, s: "What [nationality] [are] he? – He's [Australian] and he's [friendly].", a: 1, fix: ["is"] },
  { u: 3, s: "Akiko [is] from [Japan]. She's [Japan] and [clever].", a: 2, fix: ["Japanese"] },
  { u: 3, s: "What's she [like]? – She [are] [friendly] [and] helpful.", a: 1, fix: ["is"] },
  { u: 4, s: "What do you like [do] [in] your [free] time? – I like [playing] the violin.", a: 0, fix: ["doing"] },
  { u: 4, s: "How [often] [does] she [waters] the [flowers]?", a: 2, fix: ["water"] },
  { u: 4, s: "My brother [surf] the Internet [sometimes] [in] [the] evening.", a: 0, fix: ["surfs"] },
  { u: 5, s: "I'd like [being] a [writer] [because] I'd like [to write] stories.", a: 0, fix: ["to be"] },
  { u: 5, s: "[Why] would you like to be a reporter? – [So] I'd like to [report] [the] news.", a: 1, fix: ["Because"] },
  { u: 5, s: "A [gardener] [grow] flowers [in] [the] garden.", a: 1, fix: ["grows"] },
  { u: 6, s: "The computer room [is] [in] the [second] [floor].", a: 1, fix: ["on"] },
  { u: 6, s: "[Could] you [telling] me [the way] [to] the library?", a: 1, fix: ["tell"] },
  { u: 6, s: "Go [pass] the art room [and] turn [left] [at] the end of the corridor.", a: 0, fix: ["past"] },
  { u: 7, s: "I like [solve] maths problems [because] I think [it's] [useful].", a: 0, fix: ["solving"] },
  { u: 7, s: "Why [do] Mai like [reading] books? – Because she [thinks] it's [interesting].", a: 0, fix: ["does"] },
  { u: 7, s: "[What] school activity [does] he like? – He [like] [doing] projects.", a: 2, fix: ["likes"] },
  { u: 7, s: "I learn English [by] [read] English [stories] [every] day.", a: 1, fix: ["reading"] },
  { u: 8, s: "[Where] [is] the crayons? – They're [under] [the] desk.", a: 1, fix: ["are"] },
  { u: 8, s: "[Who] set square is this? – [It's] [Mai's]. It's [beside] the book.", a: 0, fix: ["Whose"] },
  { u: 8, s: "The glue stick is [in front] the [pencil] [sharpener] [on] the desk.", a: 0, fix: ["in front of"] },
  { u: 9, s: "Where [was] you last weekend? – I [was] [at] the [funfair].", a: 0, fix: ["were"] },
  { u: 9, s: "Did you [watched] the fish [at] the aquarium? – Yes, I [did]. [It] was fun.", a: 0, fix: ["watch"] },
  { u: 9, s: "We [dance] and [listened] to music [at] the campsite [yesterday].", a: 0, fix: ["danced"] },
  { u: 10, s: "Where [did] you [went] on [your] school trip [last] week?", a: 1, fix: ["go"] },
  { u: 10, s: "[Was] the trip [fun]? – Yes, it [were]. We [played] games.", a: 2, fix: ["was"] },
  { u: 10, s: "We [plant] trees [and] [visited] the buildings [yesterday].", a: 0, fix: ["planted"] },
  { u: 11, s: "Last summer, my family [buyed] souvenirs and [collected] seashells [on] [the] beach.", a: 0, fix: ["bought"] },
  { u: 11, s: "Did you [ate] seafood? – Yes, I [did]. It [was] [delicious].", a: 0, fix: ["eat"] },
  { u: 11, s: "We [take] a boat trip [around] the bay [last] [summer].", a: 0, fix: ["took"] },
  { u: 12, s: "I [will] [making] banh chung [with] my [family] at Tet.", a: 1, fix: ["make"] },
  { u: 12, s: "[Will] you [watch] the fireworks show? – No, I [don't]. [I'll] stay at home.", a: 2, fix: ["won't", "will not"] },
  { u: 12, s: "My mother [will] [does] the shopping [before] [Tet].", a: 1, fix: ["do"] },
  { u: 13, s: "We [have] a party [in] [Teachers'] Day [every] year.", a: 1, fix: ["on"] },
  { u: 13, s: "What [will] you [ate] at the party? – I'll [eat] [pizza].", a: 1, fix: ["eat"] },
  { u: 13, s: "I'll [drinks] milk tea [and] [eat] burgers [at] the party.", a: 0, fix: ["drink"] },
  { u: 14, s: "How [does] your brother [stays] [healthy]? – He [plays] sports.", a: 1, fix: ["stay"] },
  { u: 14, s: "How [many] does she do yoga? – She [does] yoga [twice] [a] week.", a: 0, fix: ["often"] },
  { u: 14, s: "She [do] morning exercise [every] day [and] [eats] vegetables.", a: 0, fix: ["does"] },
  { u: 15, s: "What's the [matter] [of] you? – I [have] a [sore throat].", a: 1, fix: ["with"] },
  { u: 15, s: "You [should] [to drink] warm water [and] [have] a rest.", a: 1, fix: ["drink"] },
  { u: 15, s: "I have a [toothache]. – You [should] [go] [at] the dentist.", a: 3, fix: ["to"] },
  { u: 16, s: "[How's] the weather [on] Ha Noi [in] [autumn]?", a: 1, fix: ["in"] },
  { u: 16, s: "What do you [usually] [wears] [in] [winter]?", a: 1, fix: ["wear"] },
  { u: 16, s: "In summer, [it's] very [hot], [so] I [wearing] shorts.", a: 3, fix: ["wear"] },
  { u: 17, s: "Who [are] the main characters? – They [is] the hare [and] [the] tortoise.", a: 1, fix: ["are"] },
  { u: 17, s: "How did the hare [run]? – It [run] [very] [fast].", a: 1, fix: ["ran"] },
  { u: 17, s: "The ant [worked] [hardly], [but] the grasshopper [sang] all summer.", a: 1, fix: ["hard"] },
  { u: 18, s: "Where [do] he [want] [to] [visit]?", a: 0, fix: ["does"] },
  { u: 18, s: "You can [get] [there] [by] [foot].", a: 2, fix: ["on"] },
  { u: 18, s: "She [wants] [visit] Ha Noi Opera House [by] [taxi].", a: 1, fix: ["to visit"] },
  { u: 19, s: "What [do] you think [in] Ha Long Bay? – I [think] it's [beautiful].", a: 1, fix: ["of"] },
  { u: 19, s: "[What] far [is] it [from] your house [to] the museum?", a: 0, fix: ["How"] },
  { u: 19, s: "What does he think of the village? – He [think] it's [peaceful] [and] [beautiful].", a: 0, fix: ["thinks"] },
  { u: 20, s: "Where [are] you going [go] [this] [summer]?", a: 1, fix: ["to go"] },
  { u: 20, s: "I'm going [to] [practise] [swim] [there].", a: 2, fix: ["swimming"] },
  { u: 20, s: "[Is] he going to [visits] an eco-farm? – Yes, he [is]. He [loves] animals.", a: 1, fix: ["visit"] }
];

// ---------- Điền từ vào hội thoại (không cho sẵn từ) ----------
// Chỗ trống viết {1}, {2}...; ans[i] = các đáp án được chấp nhận cho chỗ trống i+1.
window.CONVO5 = [
  { u: 1, lines: ["Mai: Hello. Can you tell me about {1}?", "Tom: Sure. I'm Tom. I'm {2} class 5B.", "Mai: Where do you live?", "Tom: I {3} in the city.", "Mai: What's your favourite animal?", "Tom: {4} the dolphin."],
    ans: [["yourself"], ["in"], ["live"], ["It's", "It is"]] },
  { u: 2, lines: ["Lan: Do you live {1} a house, Nam?", "Nam: No, I {2}. I live in a flat.", "Lan: What's your address?", "Nam: {3} 38 Tran Phu Street. And {4} does your friend live?", "Lan: She lives in a tower."],
    ans: [["in"], ["don't", "do not"], ["It's", "It is"], ["where"]] },
  { u: 3, lines: ["Linh: What nationality {1} your friend Akiko?", "Phong: She's {2}. She's from Japan.", "Linh: What's she {3}?", "Phong: She's friendly {4} helpful."],
    ans: [["is"], ["Japanese"], ["like"], ["and"]] },
  { u: 4, lines: ["Mai: What do you like {1} in your free time?", "Nam: I like {2} the violin.", "Mai: How {3} do you play it?", "Nam: Every day. And my brother often {4} for a walk after dinner."],
    ans: [["doing"], ["playing"], ["often"], ["goes"]] },
  { u: 5, lines: ["Tom: What would you like {1} in the future?", "Mai: I'd like to be a reporter.", "Tom: {2} would you like to be a reporter?", "Mai: {3} I'd like to report the news. What about you?", "Tom: I'd like to be a gardener. I'd like to {4} flowers."],
    ans: [["to be"], ["Why"], ["Because"], ["grow"]] },
  { u: 6, lines: ["Lucy: Excuse me. {1} you tell me the way to the library, please?", "Nam: Go upstairs and go {2} the corridor.", "Lucy: Is it {3} the second floor?", "Nam: Yes. Go {4} the art room. The library is next to it."],
    ans: [["Could", "Can"], ["along"], ["on"], ["past"]] },
  { u: 7, lines: ["Minh: What school activity {1} you like?", "Nam: I like {2} maths problems.", "Minh: {3} do you like it?", "Nam: Because I think it's useful. And Mai likes reading books.", "Minh: Why does she like {4} books?", "Nam: Because she thinks it's interesting."],
    ans: [["do"], ["solving"], ["Why"], ["reading"]] },
  { u: 8, lines: ["Mai: Where {1} the crayons?", "Nam: They're in the box.", "Mai: {2} set square is this?", "Nam: It's Linh's.", "Mai: Where is the glue stick?", "Nam: It's in front {3} the pencil sharpener.", "Mai: And where are the books?", "Nam: {4} are on the desk."],
    ans: [["are"], ["Whose"], ["of"], ["They"]] },
  { u: 9, lines: ["Lan: Where {1} you last weekend?", "Phong: I {2} at the campsite with my class.", "Lan: What did you do there?", "Phong: We {3} and listened to music.", "Lan: {4} you play chess?", "Phong: No, I didn't."],
    ans: [["were"], ["was"], ["danced", "sang"], ["Did"]] },
  { u: 10, lines: ["Tom: Where {1} you go on your school trip?", "Mai: We {2} to Ba Na Hills.", "Tom: {3} the trip fun?", "Mai: Yes, it was. We {4} games and planted trees."],
    ans: [["did"], ["went"], ["Was"], ["played"]] },
  { u: 11, lines: ["Nam: What did you do in the summer holiday?", "Linh: My family went to Ha Long Bay. We {1} a boat trip around the bay.", "Nam: Did you {2} seafood?", "Linh: Yes, I {3}. I also {4} some souvenirs."],
    ans: [["took"], ["eat"], ["did"], ["bought"]] },
  { u: 12, lines: ["Mai: What {1} you do at Tet?", "Tom: I'll {2} banh chung with my grandma.", "Mai: {3} you watch the fireworks show?", "Tom: Yes, I {4}."],
    ans: [["will"], ["make"], ["Will"], ["will"]] },
  { u: 13, lines: ["Lan: What will you do {1} Children's Day?", "Nam: I'll go to a party.", "Lan: What will you {2} at the party?", "Nam: I'll eat pizza and burgers.", "Lan: What will you {3}?", "Nam: I'll drink apple {4}."],
    ans: [["on"], ["eat"], ["drink"], ["juice"]] },
  { u: 14, lines: ["Mai: How {1} you stay healthy?", "Phong: I do morning exercise {2} day.", "Mai: How {3} do you play sports?", "Phong: Three {4} a week."],
    ans: [["do"], ["every"], ["often"], ["times"]] },
  { u: 15, lines: ["Mum: What's the {1} with you?", "Nam: I have a toothache.", "Mum: You {2} go to the dentist.", "Nam: OK. And Lan has a sore throat.", "Mum: She should {3} warm water and have a {4}."],
    ans: [["matter"], ["should"], ["drink"], ["rest"]] },
  { u: 16, lines: ["Tom: How's the {1} in Ha Noi in winter?", "Linh: It's cold.", "Tom: What do you usually {2} in winter?", "Linh: I wear a jumper and jeans.", "Tom: How's the weather in Da Nang {3} summer?", "Linh: It's very {4}."],
    ans: [["weather"], ["wear"], ["in"], ["hot", "sunny"]] },
  { u: 17, lines: ["Mai: Who {1} the main characters in the story?", "Nam: They're the ant and the grasshopper.", "Mai: How did the ant work?", "Nam: It {2} hard.", "Mai: Who is the main character in Snow White?", "Nam: {3} Snow White.", "Mai: Can she cook well?", "Nam: Yes, she {4}."],
    ans: [["are"], ["worked"], ["She's", "She is"], ["can"]] },
  { u: 18, lines: ["Lucy: Where do you want {1} visit?", "Minh: I want to visit Dragon Bridge.", "Lucy: How can I {2} there?", "Minh: You can get there {3} bus.", "Lucy: Can I go {4} foot?", "Minh: No, it's very far."],
    ans: [["to"], ["get"], ["by"], ["on"]] },
  { u: 19, lines: ["Nam: What do you think {1} Hoi An?", "Lucy: I think {2} beautiful.", "Nam: How {3} is it from your house to Hoi An?", "Lucy: It's {4} thirty kilometres."],
    ans: [["of"], ["it's", "it is"], ["far"], ["about"]] },
  { u: 20, lines: ["Tom: Where {1} you going to go this summer?", "Mai: I'm going {2} go to Phu Quoc Island.", "Tom: What are you going to do there?", "Mai: I'm going to practise {3}.", "Tom: {4} your brother going to go with you?", "Mai: Yes, he is."],
    ans: [["are"], ["to"], ["swimming"], ["Is"]] }
];

// ---------- Đọc và trả lời câu hỏi (viết câu trả lời đầy đủ) ----------
// k = các nhóm từ khoá: câu trả lời phải có ít nhất một từ của mỗi nhóm. a = câu trả lời mẫu.
window.READQ5 = [
  { u: 2, text: "Hi, I'm Phong. I'm in class 5A. I live in a flat in a tall building in Ha Noi. My address is 93 Le Loi Street. My favourite animal is the dolphin. My best friend Lucy lives in a big house in the countryside.",
    qs: [
      { q: "Which class is Phong in?", a: "He's in class 5A.", k: [["5a"]] },
      { q: "Where does Phong live?", a: "He lives in a flat in a tall building in Ha Noi.", k: [["flat", "building"]] },
      { q: "What's his address?", a: "It's 93 Le Loi Street.", k: [["93", "ninety three"], ["le loi"]] },
      { q: "Does Lucy live in a flat?", a: "No, she doesn't. She lives in a big house.", k: [["no"]] }
    ] },
  { u: 4, text: "My name is Hana. I'm Japanese. I'm friendly and active. In my free time, I like playing the violin. I always water the flowers in the morning. My brother Ken often goes for a walk after dinner. He sometimes surfs the Internet.",
    qs: [
      { q: "What nationality is Hana?", a: "She's Japanese.", k: [["japanese"]] },
      { q: "What's she like?", a: "She's friendly and active.", k: [["friendly"], ["active"]] },
      { q: "What does she like doing in her free time?", a: "She likes playing the violin.", k: [["violin"]] },
      { q: "How often does Ken go for a walk?", a: "He often goes for a walk after dinner.", k: [["often"]] }
    ] },
  { u: 6, text: "Hi, I'm Lan. In the future, I'd like to be a teacher because I'd like to teach children. My school is big. The library is on the second floor, and the computer room is on the third floor. To get to the music room, go downstairs and go past the gym.",
    qs: [
      { q: "What would Lan like to be in the future?", a: "She'd like to be a teacher.", k: [["teacher"]] },
      { q: "Why would she like to be a teacher?", a: "Because she'd like to teach children.", k: [["teach"], ["children"]] },
      { q: "Where's the library?", a: "It's on the second floor.", k: [["second"]] },
      { q: "Where's the computer room?", a: "It's on the third floor.", k: [["third"]] }
    ] },
  { u: 8, text: "Nam likes reading books because he thinks it's interesting. His friend Mai likes doing projects. She thinks it's good for group work. In their classroom, the crayons are in the box, and the set square is on the teacher's desk. Mai's glue stick is beside her bag.",
    qs: [
      { q: "What school activity does Nam like?", a: "He likes reading books.", k: [["reading"]] },
      { q: "Why does Mai like doing projects?", a: "Because she thinks it's good for group work.", k: [["group"]] },
      { q: "Where are the crayons?", a: "They're in the box.", k: [["box"]] },
      { q: "Where is Mai's glue stick?", a: "It's beside her bag.", k: [["beside"], ["bag"]] }
    ] },
  { u: 10, text: "Last weekend, Linh and her classmates went on a school trip to Hoan Kiem Lake. They walked around the lake and visited the old buildings. In the afternoon, they went to the theatre and watched a show. The trip was fun, and Linh was very happy.",
    qs: [
      { q: "Where did Linh go last weekend?", a: "She went to Hoan Kiem Lake.", k: [["hoan kiem"]] },
      { q: "What did they do at the lake?", a: "They walked around the lake and visited the old buildings.", k: [["walked", "visited"]] },
      { q: "Where did they go in the afternoon?", a: "They went to the theatre.", k: [["theatre", "theater"]] },
      { q: "Was the trip fun?", a: "Yes, it was.", k: [["yes"]] }
    ] },
  { u: 12, text: "Last summer, Tom's family went to Ha Long Bay. They took a boat trip around the bay and ate seafood. Tom collected seashells on the beach. This Tet, Tom will visit his grandparents. He will make banh chung and watch the fireworks show.",
    qs: [
      { q: "Where did Tom's family go last summer?", a: "They went to Ha Long Bay.", k: [["ha long"]] },
      { q: "What did Tom collect on the beach?", a: "He collected seashells.", k: [["seashells", "shells"]] },
      { q: "What will Tom make at Tet?", a: "He will make banh chung.", k: [["banh chung"]] },
      { q: "Will he watch the fireworks show?", a: "Yes, he will.", k: [["yes"]] }
    ] },
  { u: 14, text: "Children's Day is my favourite day. This year, I'll go to a party at school. I'll eat pizza and drink milk tea. To stay healthy, I eat vegetables and do morning exercise every day. I play sports twice a week.",
    qs: [
      { q: "What is the writer's favourite day?", a: "It's Children's Day.", k: [["children"]] },
      { q: "What will the writer drink at the party?", a: "He'll drink milk tea.", k: [["milk tea"]] },
      { q: "How often does the writer do morning exercise?", a: "He does morning exercise every day.", k: [["every day"]] },
      { q: "How often does the writer play sports?", a: "He plays sports twice a week.", k: [["twice"]] }
    ] },
  { u: 16, text: "Last Monday, Mai had a sore throat. Her mother said, \"You should drink warm water and have a rest.\" Mai lives in Ha Noi. In Ha Noi, it's cold in winter, so Mai usually wears a jumper and jeans. In summer, it's hot.",
    qs: [
      { q: "What was the matter with Mai last Monday?", a: "She had a sore throat.", k: [["sore throat"]] },
      { q: "What should she drink?", a: "She should drink warm water.", k: [["warm water"]] },
      { q: "What does Mai usually wear in winter?", a: "She usually wears a jumper and jeans.", k: [["jumper", "jeans"]] },
      { q: "How's the weather in Ha Noi in summer?", a: "It's hot.", k: [["hot"]] }
    ] },
  { u: 18, text: "My favourite story is The Hare and the Tortoise. The main characters are the hare and the tortoise. The hare ran fast, but he slept under a tree. The tortoise walked slowly, but he won the race. Next week, my class wants to visit Ho Chi Minh City Museum. We will get there by bus.",
    qs: [
      { q: "Who are the main characters in the story?", a: "They're the hare and the tortoise.", k: [["hare"], ["tortoise"]] },
      { q: "Who won the race?", a: "The tortoise won the race.", k: [["tortoise"]] },
      { q: "Where does the class want to visit next week?", a: "They want to visit Ho Chi Minh City Museum.", k: [["museum"]] },
      { q: "How will they get there?", a: "They will get there by bus.", k: [["bus"]] }
    ] },
  { u: 20, text: "Last year, Peter visited Hoi An. He thinks it's peaceful and beautiful. It's about thirty kilometres from Da Nang. This summer, Peter is going to go to Phu Quoc Island with his family. He's going to practise swimming and go camping there.",
    qs: [
      { q: "What does Peter think of Hoi An?", a: "He thinks it's peaceful and beautiful.", k: [["peaceful", "beautiful"]] },
      { q: "How far is it from Da Nang to Hoi An?", a: "It's about thirty kilometres.", k: [["thirty", "30"]] },
      { q: "Where is Peter going to go this summer?", a: "He's going to go to Phu Quoc Island.", k: [["phu quoc"]] },
      { q: "What is he going to do there?", a: "He's going to practise swimming and go camping.", k: [["swimming", "camping"]] }
    ] }
];
