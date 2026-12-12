import {
  MentorProfile,
  PracticeQuiz,
  QuizQuestion,
  StudyNote,
} from '../types/educonnect';

export const MENTORS_DATA: MentorProfile[] = [
  {
    id: 'mentor-arjun-mehta',
    name: 'Dr. Arjun Mehta',
    role: 'Senior Computer Science Educator & Curriculum Advisor',
    institution: 'Institute of Engineering Studies',
    expertise: ['B.Tech CSE', 'Polytechnic Lateral Entry', 'Algorithms & Web Dev', '12th PCM'],
    supportedLevels: ['10th', '12th', 'diploma', 'college'],
    bio: 'Guides 10th, Diploma, and Engineering students on selecting computing streams, building core projects, and preparing for technical interviews.',
    availability: 'Mon & Thu · 5:00 PM – 7:00 PM',
    languages: ['English', 'Hindi'],
  },
  {
    id: 'mentor-ananya-rao',
    name: 'Prof. Ananya Rao',
    role: 'Commerce, Finance & Management Mentor',
    institution: 'National School of Business Studies',
    expertise: ['12th Commerce', 'B.Com & BBA', 'Financial Modeling', 'MBA Preparation'],
    supportedLevels: ['10th', '12th', 'college'],
    bio: 'Helps students navigate Commerce vs Science choices after 10th, CA vs B.Com pathways, and business internship readiness.',
    availability: 'Tue & Fri · 4:30 PM – 6:30 PM',
    languages: ['English', 'Telugu', 'Hindi'],
  },
  {
    id: 'mentor-kavita-sharma',
    name: 'Dr. Kavita Sharma',
    role: 'Medical & Life Sciences Academic Counselor',
    institution: 'Allied Health & Medical Sciences Center',
    expertise: ['12th PCB', 'MBBS & Allied Health', 'B.Sc Agriculture', 'Biology Study Plans'],
    supportedLevels: ['10th', '12th', 'college'],
    bio: 'Advises Biology-focused learners on structured revision schedules, medical vs allied health options, and agricultural sciences.',
    availability: 'Wed & Sat · 10:30 AM – 1:00 PM',
    languages: ['English', 'Hindi'],
  },
  {
    id: 'mentor-rohan-desai',
    name: 'Adv. Rohan Desai',
    role: 'Law, Humanities & Design Career Mentor',
    institution: 'Center for Legal & Creative Studies',
    expertise: ['12th Arts', 'BA LL.B Law', 'B.Des UX/Product', 'Portfolio & Essay Prep'],
    supportedLevels: ['10th', '12th', 'diploma', 'college'],
    bio: 'Supports students interested in Law, Public Policy, and Human-Centered Design with entrance planning and portfolio clarity.',
    availability: 'Sat & Sun · 3:00 PM – 5:30 PM',
    languages: ['English', 'Marathi', 'Hindi'],
  },
];

export const STUDY_NOTES_DATA: StudyNote[] = [
  {
    id: 'note-math-calculus',
    title: 'Derivatives & Rate of Change Made Simple',
    subject: 'Mathematics',
    level: '12th',
    readTime: '6 min read',
    summary:
      'Understand how derivatives measure instantaneous slope and why velocity, optimization, and marginal cost all rely on differentiation.',
    keyPoints: [
      'A derivative f\'(x) represents the slope of the tangent line at a single point.',
      'Power rule: d/dx (x^n) = n * x^(n-1) handles most polynomial expressions quickly.',
      'Stationary points occur where f\'(x) = 0, helping find maximum or minimum values.',
    ],
    sampleExample: 'If distance s(t) = 5t^2, then instantaneous velocity v(t) = ds/dt = 10t.',
  },
  {
    id: 'note-cs-dsa',
    title: 'Choosing Between Arrays, Stacks, and Hash Maps',
    subject: 'Computer Science',
    level: 'diploma',
    readTime: '7 min read',
    summary:
      'Core guide for Diploma and Engineering students on selecting the right data structure for fast lookups, ordered storage, or undo histories.',
    keyPoints: [
      'Arrays give O(1) index lookup when positions are known, ideal for fixed-size lists.',
      'Stacks follow Last-In, First-Out (LIFO), powering browser back buttons and function calls.',
      'Hash Maps store key-value pairs for average O(1) lookup by name or ID.',
    ],
    sampleExample: 'Checking if a student ID already exists in 10,000 records takes ~1 step with a Hash Map vs up to 10,000 steps in an unsorted array.',
  },
  {
    id: 'note-commerce-accounting',
    title: 'Golden Rules of Accounting & Balance Sheet Logic',
    subject: 'Accountancy',
    level: '12th',
    readTime: '5 min read',
    summary:
      'Clear breakdown of double-entry bookkeeping so every transaction keeps Assets = Liabilities + Equity balanced.',
    keyPoints: [
      'Personal Account: Debit the receiver, Credit the giver.',
      'Real Account: Debit what comes in, Credit what goes out.',
      'Nominal Account: Debit all expenses/losses, Credit all incomes/gains.',
    ],
    sampleExample: 'Buying a laptop for ₹50,000 in cash increases Office Equipment (Asset +) and decreases Cash (Asset -), keeping the equation balanced.',
  },
  {
    id: 'note-science-optics',
    title: 'Refraction, Lenses & Real-World Applications (10th Science)',
    subject: 'Science',
    level: '10th',
    readTime: '5 min read',
    summary:
      'Builds intuition for why light bends across glass/water boundaries and how convex vs concave lenses form images.',
    keyPoints: [
      'Light bends toward the normal when entering a denser medium (air to glass).',
      'Convex lenses converge light rays and can form both real and magnified virtual images.',
      'Lens formula: 1/f = 1/v - 1/u connects focal length, image distance, and object distance.',
    ],
    sampleExample: 'Magnifying glasses use a convex lens with the object placed closer than the focal length F.',
  },
];

export const PRACTICE_QUIZZES_DATA: PracticeQuiz[] = [
  {
    id: 'quiz-quantitative-10th',
    title: 'Core Mathematics & Logic Practice',
    subject: 'Mathematics',
    level: '10th',
    questions: [
      {
        id: 'q-math-1',
        topic: 'Algebra & Ratios',
        question: 'If the ratio of Science to Commerce students in a workshop is 3:2 and there are 60 students in total, how many are in Science?',
        options: ['24', '30', '36', '40'],
        correctIndex: 2,
        explanation: 'Total parts = 3 + 2 = 5. Each part = 60 / 5 = 12. Science = 3 × 12 = 36.',
      },
      {
        id: 'q-math-2',
        topic: 'Geometry',
        question: 'What is the sum of interior angles of a regular pentagon?',
        options: ['360°', '540°', '720°', '450°'],
        correctIndex: 1,
        explanation: 'Formula: (n - 2) × 180°. For n = 5, (5 - 2) × 180° = 540°.',
      },
      {
        id: 'q-math-3',
        topic: 'Speed & Distance',
        question: 'A student cycles 18 km in 45 minutes. What is their average speed in km/h?',
        options: ['20 km/h', '24 km/h', '22 km/h', '27 km/h'],
        correctIndex: 1,
        explanation: '45 minutes = 0.75 hours. Speed = 18 / 0.75 = 24 km/h.',
      },
    ],
  },
  {
    id: 'quiz-computing-diploma',
    title: 'Programming & Computing Fundamentals',
    subject: 'Computer Science',
    level: 'diploma',
    questions: [
      {
        id: 'q-cs-1',
        topic: 'Data Structures',
        question: 'Which data structure follows the First-In, First-Out (FIFO) principle?',
        options: ['Stack', 'Queue', 'Binary Tree', 'Hash Table'],
        correctIndex: 1,
        explanation: 'A Queue processes elements in the exact order they arrive (First-In, First-Out).',
      },
      {
        id: 'q-cs-2',
        topic: 'Databases',
        question: 'In a relational SQL database, which key uniquely identifies each row in a table?',
        options: ['Foreign Key', 'Primary Key', 'Composite Index', 'Check Constraint'],
        correctIndex: 1,
        explanation: 'A Primary Key enforces uniqueness and non-null identity for every record.',
      },
      {
        id: 'q-cs-3',
        topic: 'Web Basics',
        question: 'Which HTTP status code indicates that a requested page was not found?',
        options: ['200', '301', '404', '500'],
        correctIndex: 2,
        explanation: '404 Not Found means the server could not locate the requested resource.',
      },
    ],
  },
  {
    id: 'quiz-commerce-12th',
    title: 'Economics & Accounting Checkup',
    subject: 'Commerce',
    level: '12th',
    questions: [
      {
        id: 'q-com-1',
        topic: 'Accounting Equation',
        question: 'Which equation correctly represents the fundamental accounting identity?',
        options: [
          'Assets = Liabilities - Equity',
          'Assets = Liabilities + Equity',
          'Equity = Assets + Liabilities',
          'Revenue = Assets + Expenses',
        ],
        correctIndex: 1,
        explanation: 'Everything a business owns (Assets) is funded by obligations (Liabilities) plus owner capital (Equity).',
      },
      {
        id: 'q-com-2',
        topic: 'Microeconomics',
        question: 'When the price of a normal good rises and other factors remain constant, quantity demanded typically:',
        options: ['Increases', 'Decreases', 'Stays unchanged', 'Becomes infinite'],
        correctIndex: 1,
        explanation: 'According to the Law of Demand, price and quantity demanded move in opposite directions.',
      },
      {
        id: 'q-com-3',
        topic: 'Finance',
        question: 'Why is diversification used when building an investment portfolio?',
        options: [
          'To guarantee zero taxes',
          'To eliminate all inflation',
          'To reduce risk from any single asset',
          'To increase transaction fees',
        ],
        correctIndex: 2,
        explanation: 'Spreading investments across sectors lowers the impact if one company underperforms.',
      },
    ],
  },
];

export const DAILY_QUIZ_BANK: QuizQuestion[] = [
  {
    id: 'daily-1',
    topic: 'Career Awareness',
    question: 'Which pathway allows a 3-year Engineering Polytechnic Diploma graduate to join B.Tech directly in the 2nd year?',
    options: ['Foundation Track', 'Lateral Entry Scheme', 'Vocational Audit', 'Open School Bridge'],
    correctIndex: 1,
    explanation: 'Lateral Entry admissions allow eligible Diploma holders to enter the second year (3rd semester) of B.Tech.',
  },
  {
    id: 'daily-2',
    topic: 'Science & Physics',
    question: 'What is the SI unit of electrical resistance?',
    options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    correctIndex: 2,
    explanation: 'Electrical resistance is measured in Ohms (Ω), defined by Ohm law R = V / I.',
  },
  {
    id: 'daily-3',
    topic: 'Logical Reasoning',
    question: 'Find the next number in the sequence: 3, 6, 12, 24, ___',
    options: ['36', '42', '48', '54'],
    correctIndex: 2,
    explanation: 'Each term is multiplied by 2: 24 × 2 = 48.',
  },
  {
    id: 'daily-4',
    topic: 'Digital Literacy',
    question: 'Why does HTTPS protect users better than plain HTTP when submitting forms?',
    options: [
      'It increases monitor brightness',
      'It encrypts data in transit between browser and server',
      'It removes all cookies permanently',
      'It converts JavaScript into Python',
    ],
    correctIndex: 1,
    explanation: 'HTTPS uses TLS encryption so sensitive data cannot be easily read or tampered with in transit.',
  },
  {
    id: 'daily-5',
    topic: 'Study Skills',
    question: 'Which study technique uses short timed intervals (e.g. 25 minutes focus + 5 minutes break) to prevent burnout?',
    options: ['Pomodoro Technique', 'Rote Cramming', 'Passive Highlighting', 'Single-Session Marathon'],
    correctIndex: 0,
    explanation: 'The Pomodoro Technique breaks study sessions into focused intervals with structured short breaks.',
  },
  {
    id: 'daily-6',
    topic: 'Biology & Health',
    question: 'Which blood cells are primarily responsible for carrying oxygen from the lungs to tissues?',
    options: ['White Blood Cells', 'Red Blood Cells (Erythrocytes)', 'Platelets', 'Plasma Enzymes'],
    correctIndex: 1,
    explanation: 'Red blood cells contain hemoglobin, which binds and transports oxygen throughout the body.',
  },
  {
    id: 'daily-7',
    topic: 'Economics',
    question: 'What does GDP (Gross Domestic Product) primarily measure?',
    options: [
      'Total tax collected by municipalities',
      'Total market value of final goods and services produced within a country in a period',
      'Number of bank branches in a state',
      'Only agricultural exports',
    ],
    correctIndex: 1,
    explanation: 'GDP measures the total value of all final goods and services produced inside a nation over a given timeframe.',
  },
  {
    id: 'daily-8',
    topic: 'Design Thinking',
    question: 'What is the very first stage in a human-centered Design Thinking process?',
    options: ['Mass Manufacturing', 'Empathize (Understand Users)', 'Final Packaging', 'Ad Campaign Launch'],
    correctIndex: 1,
    explanation: 'Design Thinking starts by empathizing with real users to uncover their actual needs and challenges.',
  },
];

export function getTodaysDailyQuestions(dateKey: string): QuizQuestion[] {
  // Deterministic rotation based on YYYY-MM-DD so every day offers a fresh 5-question quiz
  let seed = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    seed += dateKey.charCodeAt(i);
  }
  const selected: QuizQuestion[] = [];
  for (let i = 0; i < 5; i += 1) {
    const idx = (seed + i) % DAILY_QUIZ_BANK.length;
    selected.push(DAILY_QUIZ_BANK[idx]);
  }
  return selected;
}
