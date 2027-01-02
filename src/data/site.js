export const person = {
  name: 'Prince Sestoso',
  fullName: 'Prince I. Sestoso',
  city: 'Davao City',
  email: 'prince.sestoso@gmail.com',
  formKey: import.meta.env.VITE_WEB3FORMS_KEY ?? '',
}

export const cvUrl = `${import.meta.env.BASE_URL}Prince-Sestoso-CV.pdf`

export const links = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/fk-Prince' },
  { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/prince.sestoso.71/' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/prince-sestoso-4a67b3451/' },
]

export const skillsUpdated = '2026-12-30'

export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'PHP', icon: 'php', since: '2025-12' },
      { name: 'JavaScript', icon: 'javascript', since: '2025-12' },
      { name: 'TypeScript', icon: 'typescript', since: '2025-12' },
      { name: 'Java', icon: 'java', since: '2024-06' },
      { name: 'C#', icon: 'csharp', since: '2024-06' },
      { name: 'SQL', icon: 'database', since: '2024-06' },
    ],
  },
  {
    group: 'Frameworks',
    items: [
      { name: 'Laravel', icon: 'laravel', since: '2025-12' },
      { name: 'Vue', icon: 'vue', since: '2025-12' },
      { name: 'Nuxt', icon: 'nuxt', since: '2025-12' },
      { name: 'NextJS', icon: 'next', since: '2025-12' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git', since: '2026-08' },
      { name: 'GitHub', icon: 'github', since: '2026-08' },
      { name: 'Docker', icon: 'docker', since: '2026-08' },
      { name: 'Figma', icon: 'figma', since: '2024-06' },
    ],
  },
]

export const intro = {
  hello: 'I’m Prince Sestoso,',
  title: 'a\u00a0full stack developer',
  label: 'One developer. Every layer.',
  lead: 'I build web systems and desktop applications, from the screen people click to the database behind it.',
  more: 'You talk to one person, from the first idea to the finished system.',
}

export const projects = [
  {
    id: 'amuma',
    name: 'AMUMA',
    text: 'Runs an elderly-care agency from the first booking to the paid invoice.',
    role: 'Tech lead and full-stack developer, team of four, 2026',
    stack: 'Laravel, Nuxt, MySQL, Xendit',
    repo: 'https://github.com/fk-Prince/AMUMA',
    clip: { video: 'amuma', thumb: 'amuma-video', size: [1600, 900], alt: 'AMUMA introduction: from scattered paper records to booking care, assigning rooms, running every branch and paying online' },
    screens: [
      { name: 'Home', image: 'amuma-home', size: [1600, 800], alt: 'AMUMA home page with a preview of the agency dashboard', text: 'Agencies handle bookings, patients, schedules and billing in one place, and families use it to find care.' },
    ],
    more: [
      { image: 'amuma-booking', size: [1600, 900], alt: 'AMUMA booking request where a family picks the type of care and its steps' },
      { image: 'amuma-rooms', size: [1600, 900], alt: 'AMUMA facility admission with a common room and a VIP room to choose from' },
      { image: 'amuma-branch', size: [1600, 900], alt: 'AMUMA branch dashboard with patients, bed occupancy, bookings and the schedule for today' },
      { image: 'amuma-overview', size: [1600, 900], alt: 'AMUMA executive overview comparing all branches with revenue by month' },
      { image: 'amuma-payments', size: [1600, 900], alt: 'AMUMA online payment of a balance by card or GCash in place of a paper invoice' },
      { image: 'amuma-plans', size: [1600, 900], alt: 'AMUMA subscription plans for homecare, in-house facilities or both' },
    ],
  },
  {
    id: 'elms',
    name: 'ENJ ELMS & Portal',
    text: 'A learning system and student portal in one, for senior high, college and TESDA courses.',
    role: 'Full-stack developer, 2026',
    stack: 'Laravel, Nuxt, PostgreSQL, Microsoft sign-in',
    note: 'This is just a demo. It is not actually connected to ENJ.',
    repo: 'https://github.com/fk-Prince/ENJ-ELMS-PORTAL',
    screens: [{ name: 'Home', image: 'elms-home', size: [1600, 775], alt: 'ENJ ELMS and portal student home page with courses, a calendar and a to-do list', text: 'It finds a time, a teacher and a room for each class, checks prerequisites at enrollment, and hands in a quiz when time runs out.' }],
  },
  {
    id: 'fanvoy',
    name: 'Fanvoy',
    text: 'A phone app for people with a concert ticket and nobody to go with.',
    role: 'Mobile developer, 2026 to 2027',
    stack: 'Expo, React Native, TypeScript, Laravel',
    note: 'This is a demo only. Shared hotel and cost splitting are not built yet.',
    repo: 'https://github.com/fk-Prince/Fanvoy',
    clip: { video: 'fanvoy', thumb: 'fanvoy-concerts', size: [1600, 1200], alt: 'Fanvoy being used: a fan picks a concert, fills in a trip plan, joins a group, says hello in the chat and opens the meeting point' },
    screens: [{ name: 'App', image: 'fanvoy', size: [1600, 800], alt: 'Three Fanvoy screens: suggested groups for a concert, the message that you are in, and the group chat', text: 'It suggests small groups going to the same show and explains why each one fits. Sign-up, matching, chat and trip plans are written.' }],
    more: [
      { image: 'fanvoy-concerts', size: [1600, 1200], alt: 'Fanvoy list of concerts with the city, venue, date and number of fans going' },
      { image: 'fanvoy-plan', size: [1600, 1200], alt: 'Fanvoy trip plan asking about the ticket and the city you travel from' },
      { image: 'fanvoy-groups', size: [1600, 1200], alt: 'Fanvoy suggested groups, each with the reasons it fits and its open spots' },
      { image: 'fanvoy-accepted', size: [1600, 1200], alt: 'Fanvoy message that you are in, with the faces of the group' },
      { image: 'fanvoy-chat', size: [1600, 1200], alt: 'Fanvoy group chat with the meeting point at the top' },
      { image: 'fanvoy-meeting', size: [1600, 1200], alt: 'Fanvoy group page with the meeting point on a map' },
      { image: 'fanvoy-logo', size: [900, 250], logo: true, alt: 'Fanvoy logo' },
    ],
  },
  {
    id: 'maze-runner',
    name: 'Maze Runner',
    text: 'Explore a dark maze, beat three guardians, then face the boss.',
    role: 'Game developer, 2025',
    stack: 'Plain Java, no game engine',
    note: 'Character design by a collaborator. For Windows. It may show a warning first, because the game is not signed.',
    repo: 'https://github.com/fk-Prince/MazeRunner',
    download: 'https://github.com/fk-Prince/MazeRunner/releases/latest/download/MazeRunner.exe',
    clip: { image: 'maze-runner-play', size: [720, 407], alt: 'Maze Runner being played: the hero moves through a dark maze in a circle of light' },
    screens: [{ name: 'Boss', image: 'maze-runner', size: [1200, 678], alt: 'Maze Runner boss fight inside a circle of light in a stone maze', text: 'Enemies hunt the player with a breadth-first search. The maze line on the home page finds its way with the same method.' }],
    more: [
      { image: 'maze-runner-dialogue', size: [1200, 678], alt: 'Maze Runner hero talking to the old prisoner beside a campfire' },
      { image: 'maze-runner-bag', size: [1200, 678], alt: 'Maze Runner bag with items, equipment slots and a map' },
      { image: 'maze-runner-shop', size: [1200, 678], alt: 'Maze Runner merchant selling potions, keys and armor for coins' },
      { image: 'maze-runner-banner', size: [1280, 420], alt: 'Maze Runner title banner with the hero, a sword and the other characters' },
    ],
  },
  {
    id: 'blackjack',
    name: 'Blackjack',
    text: 'One to six players at a table against a dealer.',
    role: 'My first project, 2024',
    stack: 'Java',
    note: '',
    repo: 'https://github.com/fk-Prince/BlackJack',
    clip: { video: 'blackjack', thumb: 'blackjack-menu', size: [1600, 1050], alt: 'Blackjack being played: four players sit down, one drags a seat, everyone hits or stands, and the results show who beat the dealer' },
    screens: [{ name: 'Table', image: 'blackjack', size: [1600, 1050], alt: 'Blackjack table with a dealer and four players choosing to hit or stand', text: 'Players sit down, swap seats by dragging, then hit or stand while the dealer waits with a hidden card.' }],
    more: [
      { image: 'blackjack-menu', size: [1600, 1050], alt: 'Blackjack main menu with play, credits and exit' },
      { image: 'blackjack-seats', size: [1600, 1050], alt: 'A player dragging a seat to another place at the Blackjack table' },
      { image: 'blackjack-results', size: [1600, 1050], alt: 'Blackjack results with the dealer bust, three winners and one player who lost' },
    ],
  },
  {
    id: 'kick',
    name: 'Kick Chatbot',
    text: 'Posts your messages in Kick chat on a timer while you stream.',
    role: 'Desktop app developer, 2027',
    stack: 'C#, .NET, WebView2, Kick API',
    note: 'For Windows 10 and 11. It may show a warning first, because the app is not signed.',
    repo: 'https://github.com/fk-Prince/KickChatBot',
    download: 'https://github.com/fk-Prince/KickChatBot/releases/latest/download/KickAutoChat.exe',
    clip: { video: 'kick-chatbot', size: [1600, 800], alt: 'Kick Chatbot playing a live stream beside its chat while the volume is raised, a message is added to the list and the two bots are switched' },
    screens: [{ name: 'Window', image: 'kick-chatbot', size: [1600, 800], alt: 'Kick Chatbot window with a switch between two bots, a list of messages to repeat, the stream with a volume slider, the live chat, the channel and the waiting times', text: 'You write a list and it sends the messages in turn, while the stream and live chat play beside it.', rest: 'It fills in the game, viewer count and time live. It can start on its own when the stream goes live and stop when it ends. Two bots can run in the same window, each with its own account and stream. It collects the chat messages that reply to you, slows down when Kick asks it to, and your login stays encrypted on your PC.' }],
    more: [
      { image: 'kick-chatbot-copy', size: [1600, 800], alt: 'Kick Chatbot set to repeat the latest message someone else types in chat, skipping subscriber emotes' },
      { image: 'kick-chatbot-compact', size: [1200, 900], alt: 'Kick Chatbot in a smaller window with the stream above the live chat' },
      { image: 'kick-chatbot-setup', size: [1600, 800], alt: 'Kick Chatbot first-time setup with four steps and two boxes for the Kick app keys' },
    ],
  },
  {
    id: 'quizmo',
    extra: true,
    name: 'QuizMo',
    text: 'Turns a PDF reviewer into a quiz with the answers.',
    role: 'Full-stack developer, 2027',
    stack: 'Laravel, Nuxt, PostgreSQL, Gemini',
    site: 'https://quiz-more.vercel.app',
    repo: 'https://github.com/fk-Prince/QuizMo',
    clip: { video: 'quizmo', thumb: 'quizmo-video', size: [1600, 900], alt: 'QuizMo introduction: from rereading forty pages to dropping in PDFs, checking the questions, taking the quiz, flipping flashcards and downloading it on paper' },
    screens: [{ name: 'Home', image: 'quizmo-home', size: [1600, 800], alt: 'QuizMo home page with the words Turn your reviewer into a quiz and a sample question to try', text: 'Each question shows its answer and the PDF page it came from, so you can check it and fix it before you study.' }],
    more: [
      { image: 'quizmo-make', size: [1600, 900], alt: 'QuizMo form with two PDFs added and choices for how many questions, how hard and which types' },
      { image: 'quizmo-questions', size: [1600, 900], alt: 'QuizMo list of written questions with the right answer marked and the page it came from' },
      { image: 'quizmo-answer', size: [1600, 900], alt: 'QuizMo quiz showing that the answer is correct, with a short explanation' },
      { image: 'quizmo-score', size: [1600, 900], alt: 'QuizMo score of 8 out of 10 with every answer marked below it' },
      { image: 'quizmo-flashcards', size: [1600, 900], alt: 'QuizMo flashcard turned over to its answer, with buttons to review it again or mark it as known' },
      { image: 'quizmo-pdf', size: [1600, 900], alt: 'QuizMo choices for downloading a quiz as a PDF, with or without the answers' },
    ],
  },
  {
    id: 'desktop',
    extra: true,
    name: 'Desktop systems',
    text: 'Three earlier programs for running a small business.',
    role: 'Full-stack developer, 2024 to 2025',
    stack: 'C# and Java',
    note: '',
    repo: '',
    systems: [
      { name: 'Clinic', text: 'Appointments, patients and staff attendance by RFID card. C#' },
      { name: 'Restaurant', text: 'Orders and operations tied to stock levels. C#' },
      { name: 'Point of sale', text: 'Checkout, sales and inventory for a shop. Java' },
    ],
  },
]

const others = projects.filter((project) => project.extra).flatMap((project) => project.systems ?? [project])

export const homeProjects = [
  ...projects.filter((project) => !project.extra),
  { id: 'more', name: `${others.length}+ more`, items: others },
]

export const education = [
  { name: 'CodeFest champion', icon: 'trophy', text: 'First place in a programming competition', when: '2024' },
  { name: 'BS Information Technology', text: 'STI College Davao', when: '2023 to 2027' },
  { name: 'Accountancy, Business and Management', text: 'Davao City National High School', when: '2021 to 2023' },
]

export const quote = {
  first: 'Dream as if you will live forever',
  second: 'and live as if you’ll die today.',
  song: 'C.h.a.o.s.m.y.t.h.',
  artist: 'ONE OK ROCK',
}
