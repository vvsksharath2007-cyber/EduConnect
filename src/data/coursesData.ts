import { CourseItem, OfficialSourceLink } from '../types/educonnect';

type BaseCourseItem = Omit<
  CourseItem,
  | 'universityName'
  | 'academicYear'
  | 'officialSourceLinks'
  | 'requiredSkills'
  | 'higherEducationOptions'
>;

const RAW_COURSES: BaseCourseItem[] = [
  // 1. AFTER 10TH STANDARD
  {
    id: 'hs-science-pcm',
    title: 'Higher Secondary Science (PCM: Physics, Chemistry, Mathematics)',
    shortCode: '12th PCM',
    primaryCategory: 'after-10th',
    categories: ['after-10th'],
    afterLevel: ['10th'],
    stream: 'Science',
    field: 'Science',
    duration: '2 Years (Classes 11 & 12)',
    summary:
      'Foundational analytical pathway after 10th standard preparing students for engineering, architecture, physical sciences, and data analytics.',
    sampleEligibility:
      'Sample guideline: Passed 10th standard board examination with strong fundamentals in Mathematics and Science.',
    sampleAdmissionInfo:
      'Sample info: Admission through state/central senior secondary schools or junior colleges based on 10th board marks.',
    relevantSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    relevantInterests: ['Problem Solving', 'Technology & Coding', 'Engineering & Building', 'Scientific Research'],
    relevantActivities: ['Solving math and logic puzzles', 'Building software or digital tools', 'Conducting lab experiments'],
    careerOutcomes: ['B.Tech / B.E. Engineering', 'B.Arch Architecture', 'B.Sc Physics & Data Science'],
    isSampleData: true,
    sampleNote: 'Sample academic structure. Confirm exact subject combinations with your state board or CBSE/ICSE school.',
    semesters: [
      {
        semester: 1,
        title: 'Class 11 Foundations',
        subjects: [
          {
            code: 'PHY-11',
            name: 'Mechanics, Thermodynamics & Waves',
            credits: 4,
            explanation: 'Covers kinematics, Newton laws, rotational motion, and basic heat transfer principles.',
          },
          {
            code: 'MAT-11',
            name: 'Sets, Trigonometry & Coordinate Geometry',
            credits: 4,
            explanation: 'Builds algebraic rigor and introduces straight lines, conic sections, and limits.',
          },
          {
            code: 'CHE-11',
            name: 'Atomic Structure & Chemical Bonding',
            credits: 4,
            explanation: 'Explores periodic trends, thermodynamics, and introductory organic chemistry.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Class 12 Specialization',
        subjects: [
          {
            code: 'PHY-12',
            name: 'Electromagnetism, Optics & Modern Physics',
            credits: 4,
            explanation: 'Focuses on electric circuits, magnetic induction, ray/wave optics, and semiconductors.',
          },
          {
            code: 'MAT-12',
            name: 'Differential & Integral Calculus',
            credits: 4,
            explanation: 'Essential calculus, matrices, vectors, and probability for engineering entrance exams.',
          },
        ],
      },
    ],
  },
  {
    id: 'hs-science-pcb',
    title: 'Higher Secondary Science (PCB: Physics, Chemistry, Biology)',
    shortCode: '12th PCB',
    primaryCategory: 'after-10th',
    categories: ['after-10th'],
    afterLevel: ['10th'],
    stream: 'Science',
    field: 'Medical',
    duration: '2 Years (Classes 11 & 12)',
    summary:
      'Life-sciences pathway after 10th standard building core preparation for MBBS, allied healthcare, biotechnology, and agricultural sciences.',
    sampleEligibility:
      'Sample guideline: Passed 10th standard board examination with Science and Mathematics.',
    sampleAdmissionInfo:
      'Sample info: Senior secondary school or junior college admission based on 10th board merit.',
    relevantSubjects: ['Biology', 'Chemistry', 'Physics'],
    relevantInterests: ['Healthcare & Medicine', 'Helping People', 'Scientific Research', 'Nature & Sustainability'],
    relevantActivities: ['Conducting lab experiments', 'Caring for health and advising people', 'Fieldwork and working outdoors'],
    careerOutcomes: ['MBBS / BDS / Allied Health', 'B.Sc Agriculture', 'Biotechnology & Pharmacy'],
    isSampleData: true,
    sampleNote: 'Sample PCB track. Confirm practical lab requirements with your board.',
    semesters: [
      {
        semester: 1,
        title: 'Class 11 Biology & Chemistry Core',
        subjects: [
          {
            code: 'BIO-11',
            name: 'Cell Biology, Plant & Human Physiology',
            credits: 5,
            explanation: 'Cellular organization, biomolecules, digestion, circulation, and respiration.',
          },
          {
            code: 'CHE-11B',
            name: 'Organic & Physical Chemistry',
            credits: 4,
            explanation: 'Chemical equilibrium, hydrocarbons, and solution chemistry.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Class 12 Genetics & Ecology',
        subjects: [
          {
            code: 'BIO-12',
            name: 'Genetics, Biotechnology & Ecology',
            credits: 5,
            explanation: 'DNA replication, inheritance patterns, immunity, and environmental conservation.',
          },
          {
            code: 'PHY-12B',
            name: 'Optics, Radiation & Bio-Medical Physics',
            credits: 4,
            explanation: 'Wave optics, radiation principles, and basic medical instrumentation concepts.',
          },
        ],
      },
    ],
  },
  {
    id: 'hs-commerce',
    title: 'Higher Secondary Commerce (Accountancy, Business & Economics)',
    shortCode: '12th Commerce',
    primaryCategory: 'after-10th',
    categories: ['after-10th'],
    afterLevel: ['10th'],
    stream: 'Commerce',
    field: 'Commerce',
    duration: '2 Years (Classes 11 & 12)',
    summary:
      'Structured pathway after 10th standard introducing financial accounting, business operations, micro/macroeconomics, and commercial law.',
    sampleEligibility:
      'Sample guideline: Passed 10th standard from a recognized board; Applied Mathematics recommended for finance tracks.',
    sampleAdmissionInfo:
      'Sample info: Direct admission in higher secondary schools or junior colleges after 10th results.',
    relevantSubjects: ['Accountancy', 'Economics', 'Business Studies', 'Mathematics'],
    relevantInterests: ['Business & Finance', 'Leadership & Management', 'Data & Numbers'],
    relevantActivities: ['Analyzing budgets, markets and numbers', 'Leading teams and organizing projects'],
    careerOutcomes: ['B.Com (Hons)', 'Chartered Accountancy (CA)', 'BBA Management'],
    isSampleData: true,
    sampleNote: 'Sample curriculum overview. Verify elective math availability with your institution.',
    semesters: [
      {
        semester: 1,
        title: 'Class 11 Commerce Core',
        subjects: [
          {
            code: 'ACC-11',
            name: 'Financial Accounting Basics',
            credits: 4,
            explanation: 'Journal entries, ledgers, trial balance, and preparing basic financial statements.',
          },
          {
            code: 'ECO-11',
            name: 'Statistics & Introductory Microeconomics',
            credits: 4,
            explanation: 'Data collection, demand-supply curves, and consumer equilibrium.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Class 12 Corporate & Macro',
        subjects: [
          {
            code: 'ACC-12',
            name: 'Partnership & Company Accounts',
            credits: 4,
            explanation: 'Accounting for share capital, cash flow statements, and financial ratio analysis.',
          },
          {
            code: 'ECO-12',
            name: 'Macroeconomics & National Development',
            credits: 4,
            explanation: 'National income accounting, banking systems, and fiscal policy basics.',
          },
        ],
      },
    ],
  },
  {
    id: 'hs-arts-humanities',
    title: 'Higher Secondary Arts & Humanities',
    shortCode: '12th Arts',
    primaryCategory: 'after-10th',
    categories: ['after-10th'],
    afterLevel: ['10th'],
    stream: 'Arts',
    field: 'Arts',
    duration: '2 Years (Classes 11 & 12)',
    summary:
      'Versatile pathway after 10th standard exploring history, political science, psychology, sociology, literature, and visual communication.',
    sampleEligibility: 'Sample guideline: Completed 10th standard board examination.',
    sampleAdmissionInfo: 'Sample info: School or junior college admission based on 10th board marks and subject choices.',
    relevantSubjects: ['History', 'Political Science', 'Psychology', 'Literature', 'Art & Design'],
    relevantInterests: ['Law & Justice', 'Writing & Communication', 'Helping People', 'Creative Design'],
    relevantActivities: ['Debating, reading cases and writing', 'Sketching and visual prototyping'],
    careerOutcomes: ['BA LL.B (Law)', 'B.A. Psychology', 'B.Des Design', 'Journalism & Public Policy'],
    isSampleData: true,
    sampleNote: 'Sample subject group. Available electives vary by school.',
    semesters: [
      {
        semester: 1,
        title: 'Class 11 Social Foundations',
        subjects: [
          {
            code: 'POL-11',
            name: 'Indian Constitution & Political Theory',
            credits: 4,
            explanation: 'Fundamental rights, governance institutions, and citizenship concepts.',
          },
          {
            code: 'PSY-11',
            name: 'Introduction to Human Psychology',
            credits: 4,
            explanation: 'Cognitive processes, memory, learning behaviour, and research methods.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Class 12 Applied Humanities',
        subjects: [
          {
            code: 'HIS-12',
            name: 'Modern History & Cultural Heritage',
            credits: 4,
            explanation: 'Social reform movements, constitutional evolution, and global modern transitions.',
          },
          {
            code: 'ENG-12',
            name: 'Academic Writing & Critical Reading',
            credits: 4,
            explanation: 'Structured essay analysis, rhetoric, and clear persuasive communication.',
          },
        ],
      },
    ],
  },
  {
    id: 'iti-vocational-electrician',
    title: 'ITI & Vocational Certificate in Electrical & Solar Systems',
    shortCode: 'ITI Vocational',
    primaryCategory: 'after-10th',
    categories: ['after-10th', 'diploma'],
    afterLevel: ['10th'],
    stream: 'Vocational',
    field: 'Diploma & Vocational',
    duration: '1 to 2 Years',
    summary:
      'Skill-intensive trade qualification after 10th preparing students for industrial wiring, solar PV installation, and apprenticeship certification.',
    sampleEligibility: 'Sample guideline: Completed 10th standard (Science/Math preferred for electrical trades).',
    sampleAdmissionInfo: 'Sample info: State NCVT/SCVT ITI merit-based admission counseling.',
    relevantSubjects: ['Physics', 'Mathematics'],
    relevantInterests: ['Engineering & Building', 'Hands-on Craft & Field Work'],
    relevantActivities: ['Working with tools, machines and hardware', 'Fieldwork and working outdoors'],
    careerOutcomes: ['Certified Electrical Technician', 'Solar PV Installer', 'Industrial Apprenticeship'],
    isSampleData: true,
    sampleNote: 'Sample vocational trade overview. Refer to NCVT MIS / Directorate General of Training for official trade syllabus.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Electrical Safety & Domestic Wiring',
        subjects: [
          {
            code: 'ITI-101',
            name: 'Workshop Safety & Basic Circuits',
            credits: 5,
            explanation: 'Safe tool handling, Ohm law testing, earthing, and domestic circuit wiring.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2: Motors, Transformers & Solar PV',
        subjects: [
          {
            code: 'ITI-201',
            name: 'AC/DC Machines & Solar PV Setup',
            credits: 5,
            explanation: 'Testing motors, inverter sizing, battery connections, and panel alignment.',
          },
        ],
      },
    ],
  },

  // 2. DIPLOMA PROGRAMS
  {
    id: 'diploma-cse',
    title: 'Polytechnic Diploma in Computer Engineering',
    shortCode: 'Diploma CSE',
    primaryCategory: 'diploma',
    categories: ['diploma', 'after-10th'],
    afterLevel: ['10th', '12th'],
    stream: 'Vocational',
    field: 'Engineering',
    duration: '3 Years (6 Semesters)',
    summary:
      'Hands-on technical diploma focused on programming, web development, networking, and hardware troubleshooting, with direct lateral entry to 2nd-year B.Tech.',
    sampleEligibility:
      'Sample guideline: Passed 10th standard with Mathematics and Science (or 12th/ITI for lateral diploma entry depending on state rules).',
    sampleAdmissionInfo:
      'Sample info: State-level polytechnic counseling based on 10th marks or polytechnic entrance test.',
    relevantSubjects: ['Computer Science', 'Mathematics', 'Physics'],
    relevantInterests: ['Technology & Coding', 'Engineering & Building', 'Problem Solving'],
    relevantActivities: ['Building software or digital tools', 'Working with tools, machines and hardware'],
    careerOutcomes: ['Junior Software Technician', 'IT Support Specialist', 'Lateral Entry into 2nd Year B.Tech'],
    isSampleData: true,
    sampleNote: 'Sample polytechnic syllabus outline. Verify with your State Board of Technical Education.',
    semesters: [
      {
        semester: 1,
        title: 'Semester 1: Computing & Math Basics',
        subjects: [
          {
            code: 'DCE-101',
            name: 'Applied Mathematics I',
            credits: 4,
            explanation: 'Algebra, determinants, and trigonometry tailored for engineering computations.',
          },
          {
            code: 'DCE-102',
            name: 'Fundamentals of Computing & C Programming',
            credits: 4,
            explanation: 'Computer hardware architecture, flowcharts, and foundational C coding.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Semester 2: Web & Digital Logic',
        subjects: [
          {
            code: 'DCE-201',
            name: 'Digital Electronics & Logic Gates',
            credits: 4,
            explanation: 'Binary arithmetic, Boolean algebra, flip-flops, and basic digital circuits.',
          },
          {
            code: 'DCE-202',
            name: 'HTML, CSS & JavaScript Foundations',
            credits: 4,
            explanation: 'Building responsive web pages and interactive client-side scripts.',
          },
        ],
      },
      {
        semester: 3,
        title: 'Semester 3: Data Structures & Databases',
        subjects: [
          {
            code: 'DCE-301',
            name: 'Data Structures & Relational Databases',
            credits: 4,
            explanation: 'Arrays, stacks, queues, linked lists, and writing SQL queries.',
          },
        ],
      },
      {
        semester: 4,
        title: 'Semester 4: Networks & Capstone Project',
        subjects: [
          {
            code: 'DCE-401',
            name: 'Computer Networks, OS & Mini-Project',
            credits: 6,
            explanation: 'TCP/IP basics, Linux shell commands, and practical team project.',
          },
        ],
      },
    ],
  },
  {
    id: 'diploma-mech',
    title: 'Polytechnic Diploma in Mechanical & CAD Engineering',
    shortCode: 'Diploma Mech',
    primaryCategory: 'diploma',
    categories: ['diploma', 'after-10th'],
    afterLevel: ['10th', '12th'],
    stream: 'Vocational',
    field: 'Engineering',
    duration: '3 Years (6 Semesters)',
    summary:
      'Practical engineering diploma teaching workshop manufacturing, 3D CAD drafting, machine maintenance, and industrial quality inspection.',
    sampleEligibility:
      'Sample guideline: Passed 10th standard with Mathematics and Science.',
    sampleAdmissionInfo:
      'Sample info: State polytechnic merit counseling or entrance exam.',
    relevantSubjects: ['Physics', 'Mathematics'],
    relevantInterests: ['Engineering & Building', 'Hands-on Craft & Field Work'],
    relevantActivities: ['Working with tools, machines and hardware', 'Solving math and logic puzzles'],
    careerOutcomes: ['CAD Design Technician', 'Manufacturing Supervisor', 'Lateral Entry B.Tech Mechanical'],
    isSampleData: true,
    sampleNote: 'Sample diploma mechanical structure. Confirm workshop hours with your polytechnic institute.',
    semesters: [
      {
        semester: 1,
        title: 'Semester 1: Engineering Drawing & Workshop',
        subjects: [
          {
            code: 'DME-101',
            name: 'Engineering Graphics & Workshop Practice',
            credits: 5,
            explanation: 'Orthographic projections, lathe fundamentals, fitting, and metrology.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Semester 2: Strength of Materials & CAD',
        subjects: [
          {
            code: 'DME-201',
            name: 'Strength of Materials & 3D CAD',
            credits: 5,
            explanation: 'Stress-strain behavior, beam bending, and parametric 3D assembly modeling.',
          },
        ],
      },
    ],
  },

  // 3. AFTER 12TH & UNDERGRADUATE PROGRAMS
  {
    id: 'btech-cse',
    title: 'B.Tech in Computer Science & Engineering',
    shortCode: 'B.Tech CSE',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate', 'diploma'],
    afterLevel: ['12th', 'diploma'],
    stream: 'Science',
    field: 'Engineering',
    duration: '4 Years (3 Years for Diploma Lateral Entry)',
    summary:
      'Undergraduate engineering degree covering algorithms, software architecture, operating systems, databases, cloud computing, and AI fundamentals.',
    sampleEligibility:
      'Sample guideline: Passed 12th with Physics, Chemistry, and Mathematics (PCM), OR completed a 3-year Engineering Diploma for lateral entry.',
    sampleAdmissionInfo:
      'Sample info: Entrance examinations (such as JEE Main, state CETs, or university entrance tests) followed by centralized counseling.',
    relevantSubjects: ['Mathematics', 'Computer Science', 'Physics'],
    relevantInterests: ['Technology & Coding', 'Problem Solving', 'Engineering & Building', 'Data & Numbers'],
    relevantActivities: ['Building software or digital tools', 'Solving math and logic puzzles'],
    careerOutcomes: ['Software Engineer', 'Data & Systems Analyst', 'Cloud Infrastructure Engineer'],
    isSampleData: true,
    sampleNote: 'Sample semester structure inspired by standard engineering curricula. Check your university academic handbook.',
    semesters: [
      {
        semester: 1,
        title: 'Semester 1: Engineering Foundations',
        subjects: [
          {
            code: 'CS-101',
            name: 'Programming for Problem Solving',
            credits: 4,
            explanation: 'Structured programming in C/Python, loops, functions, pointers, and file I/O.',
          },
          {
            code: 'MA-101',
            name: 'Engineering Mathematics I (Calculus & Linear Algebra)',
            credits: 4,
            explanation: 'Matrices, eigenvalues, multivariable calculus, and vector spaces used in computing.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Semester 2: Discrete Math & Data Structures',
        subjects: [
          {
            code: 'CS-201',
            name: 'Data Structures & Algorithms',
            credits: 4,
            explanation: 'Trees, graphs, hashing, recursion, and algorithm time/space complexity.',
          },
          {
            code: 'EC-202',
            name: 'Digital Logic & Computer Organization',
            credits: 4,
            explanation: 'CPU instruction cycles, memory hierarchy, and combinational circuits.',
          },
        ],
      },
      {
        semester: 3,
        title: 'Semester 3: Core Systems & Software',
        subjects: [
          {
            code: 'CS-301',
            name: 'Database Management Systems & OS',
            credits: 4,
            explanation: 'SQL, normalization, transactions, process scheduling, and virtual memory.',
          },
        ],
      },
      {
        semester: 4,
        title: 'Semester 4: Specialization & Capstone',
        subjects: [
          {
            code: 'CS-401',
            name: 'Software Engineering & Capstone Project',
            credits: 6,
            explanation: 'System design, automated testing, and end-to-end team software project.',
          },
        ],
      },
    ],
  },
  {
    id: 'btech-mech',
    title: 'B.Tech in Mechanical & Mechatronics Engineering',
    shortCode: 'B.Tech Mech',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate', 'diploma'],
    afterLevel: ['12th', 'diploma'],
    stream: 'Science',
    field: 'Engineering',
    duration: '4 Years (3 Years Lateral Entry)',
    summary:
      'Core engineering degree focused on machine design, thermodynamics, robotics, CAD modeling, and sustainable manufacturing.',
    sampleEligibility: 'Sample guideline: 12th Science (PCM) OR 3-year Diploma in Mechanical/Production Engineering.',
    sampleAdmissionInfo: 'Sample info: Engineering entrance exam scores or lateral entry diploma test.',
    relevantSubjects: ['Physics', 'Mathematics', 'Chemistry'],
    relevantInterests: ['Engineering & Building', 'Hands-on Craft & Field Work', 'Problem Solving'],
    relevantActivities: ['Working with tools, machines and hardware', 'Solving math and logic puzzles'],
    careerOutcomes: ['Mechanical Design Engineer', 'Automotive & EV Systems Engineer', 'Manufacturing Lead'],
    isSampleData: true,
    sampleNote: 'Sample syllabus outline. Verify lab modules with accredited engineering universities.',
    semesters: [
      {
        semester: 1,
        title: 'Semester 1: Mechanics & Graphics',
        subjects: [
          {
            code: 'ME-101',
            name: 'Engineering Mechanics & CAD Drawing',
            credits: 4,
            explanation: 'Statics, free-body diagrams, and 3D orthographic projection using CAD.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Semester 2: Thermofluids & Design',
        subjects: [
          {
            code: 'ME-201',
            name: 'Thermodynamics & Kinematics of Machinery',
            credits: 4,
            explanation: 'Energy conversion cycles, heat engines, gear trains, and robotics actuators.',
          },
        ],
      },
    ],
  },
  {
    id: 'mbbs-healthcare',
    title: 'MBBS / Allied Health Sciences Pathway',
    shortCode: 'MBBS / Health',
    primaryCategory: 'after-12th',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'Science',
    field: 'Medical',
    duration: '5.5 Years (MBBS incl. Internship) / 3–4 Years (Allied Health)',
    summary:
      'Medical and clinical healthcare track covering human anatomy, physiology, pathology, diagnostics, and patient care.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard with Physics, Chemistry, and Biology (PCB) meeting qualifying aggregate criteria.',
    sampleAdmissionInfo:
      'Sample info: Centralized medical entrance examinations (e.g., NEET-UG for MBBS/BDS) and state health counseling.',
    relevantSubjects: ['Biology', 'Chemistry', 'Physics'],
    relevantInterests: ['Healthcare & Medicine', 'Helping People', 'Scientific Research'],
    relevantActivities: ['Caring for health and advising people', 'Conducting lab experiments'],
    careerOutcomes: ['Medical Doctor / Resident', 'Clinical Researcher', 'Public Health Specialist'],
    isSampleData: true,
    sampleNote: 'Sample medical curriculum phases. Official MBBS syllabus is governed by National Medical Commission (NMC).',
    semesters: [
      {
        semester: 1,
        title: 'Phase 1: Pre-Clinical Sciences',
        subjects: [
          {
            code: 'MED-101',
            name: 'Human Anatomy, Physiology & Biochemistry',
            credits: 6,
            explanation: 'Organ systems, tissue microscopy, and metabolic pathways maintaining homeostasis.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Phase 2: Para-Clinical & Pathology',
        subjects: [
          {
            code: 'MED-201',
            name: 'Pathology, Microbiology & Pharmacology',
            credits: 5,
            explanation: 'Disease mechanisms, diagnostic lab tests, and clinical safety protocols.',
          },
        ],
      },
      {
        semester: 3,
        title: 'Phase 3: Clinical Rotations & Internship',
        subjects: [
          {
            code: 'MED-301',
            name: 'General Medicine, Surgery & Pediatrics',
            credits: 8,
            explanation: 'Bedside clinical examination, diagnosis, and supervised hospital ward rotations.',
          },
        ],
      },
    ],
  },
  {
    id: 'ba-llb-law',
    title: 'Integrated BA LL.B (Honours) in Law',
    shortCode: 'BA LL.B',
    primaryCategory: 'after-12th',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'All Streams',
    field: 'Law',
    duration: '5 Years (10 Semesters)',
    summary:
      'Combined liberal arts and professional law degree preparing students for litigation, corporate legal advisory, judiciary, and policy.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard in any stream (Arts, Commerce, or Science) meeting minimum percentage criteria.',
    sampleAdmissionInfo:
      'Sample info: Law entrance examinations (such as CLAT, AILET, or university-level tests).',
    relevantSubjects: ['Political Science', 'History', 'Literature', 'Economics'],
    relevantInterests: ['Law & Justice', 'Writing & Communication', 'Leadership & Management'],
    relevantActivities: ['Debating, reading cases and writing', 'Leading teams and organizing projects'],
    careerOutcomes: ['Advocate / Litigator', 'Corporate Legal Counsel', 'Judicial Services Candidate'],
    isSampleData: true,
    sampleNote: 'Sample integrated law structure. Refer to Bar Council of India (BCI) curriculum guidelines.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Humanities & Legal Method',
        subjects: [
          {
            code: 'LAW-101',
            name: 'Legal Methods, Torts & Consumer Protection',
            credits: 4,
            explanation: 'Reading statutes, case law analysis, civil liability, and dispute remedies.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–3: Constitutional & Contract Law',
        subjects: [
          {
            code: 'LAW-201',
            name: 'Constitutional Law & Law of Contracts',
            credits: 4,
            explanation: 'Fundamental rights, judicial review, contract formation, and corporate compliance.',
          },
        ],
      },
      {
        semester: 3,
        title: 'Year 4–5: Procedural Law & Moot Courts',
        subjects: [
          {
            code: 'LAW-401',
            name: 'Criminal Procedure, Evidence & Moot Court',
            credits: 5,
            explanation: 'Trial advocacy, drafting legal pleadings, and simulated courtroom arguments.',
          },
        ],
      },
    ],
  },
  {
    id: 'bcom-hons',
    title: 'B.Com (Honours) in Accounting, Taxation & Finance',
    shortCode: 'B.Com (Hons)',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'Commerce',
    field: 'Commerce',
    duration: '3 Years (6 Semesters)',
    summary:
      'Focused undergraduate commerce degree building deep fluency in corporate accounting, auditing, direct/indirect taxation, and financial reporting.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard (Commerce with Accountancy/Mathematics preferred; open to other streams at many colleges).',
    sampleAdmissionInfo:
      'Sample info: University entrance exams (such as CUET) or 12th board merit lists.',
    relevantSubjects: ['Accountancy', 'Economics', 'Business Studies', 'Mathematics'],
    relevantInterests: ['Business & Finance', 'Data & Numbers'],
    relevantActivities: ['Analyzing budgets, markets and numbers'],
    careerOutcomes: ['Chartered Accountant (CA) Track', 'Tax & Audit Associate', 'Financial Analyst'],
    isSampleData: true,
    sampleNote: 'Sample undergraduate commerce curriculum. Check 4-year honours credit options.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Corporate Accounting & Micro',
        subjects: [
          {
            code: 'BCOM-101',
            name: 'Financial Accounting & Business Laws',
            credits: 4,
            explanation: 'Accounting standards, partnership accounts, and Indian Contract Act basics.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–3: Auditing & Taxation',
        subjects: [
          {
            code: 'BCOM-201',
            name: 'Income Tax, GST & Cost Accounting',
            credits: 4,
            explanation: 'Tax computation, compliance workflows, and unit/budgetary costing.',
          },
        ],
      },
    ],
  },
  {
    id: 'bba-management',
    title: 'BBA in Business Administration & Operations',
    shortCode: 'BBA',
    primaryCategory: 'after-12th',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'All Streams',
    field: 'Business',
    duration: '3 Years (6 Semesters)',
    summary:
      'Practical undergraduate management degree covering marketing, human resources, operations, entrepreneurship, and business analytics.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard in any stream (Commerce, Science, or Arts).',
    sampleAdmissionInfo:
      'Sample info: Management aptitude tests (IPMAT, CUET, university interviews) or merit lists.',
    relevantSubjects: ['Business Studies', 'Economics', 'Accountancy', 'Mathematics'],
    relevantInterests: ['Leadership & Management', 'Business & Finance', 'Writing & Communication'],
    relevantActivities: ['Leading teams and organizing projects', 'Analyzing budgets, markets and numbers'],
    careerOutcomes: ['Business Analyst', 'Operations Coordinator', 'MBA Aspirant'],
    isSampleData: true,
    sampleNote: 'Sample BBA structure. Internships and specialization tracks vary by university.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Management Principles',
        subjects: [
          {
            code: 'BBA-101',
            name: 'Principles of Management & Marketing',
            credits: 4,
            explanation: 'Planning, organizational structure, consumer behavior, and brand positioning.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–3: Finance & Business Strategy',
        subjects: [
          {
            code: 'BBA-201',
            name: 'Operations Research & Entrepreneurship',
            credits: 4,
            explanation: 'Supply chain workflows, project planning, and venture feasibility.',
          },
        ],
      },
    ],
  },
  {
    id: 'bdes-product-ux',
    title: 'B.Des in Product & User Experience Design',
    shortCode: 'B.Des UX/Product',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate', 'diploma'],
    afterLevel: ['12th', 'diploma'],
    stream: 'All Streams',
    field: 'Design',
    duration: '4 Years (8 Semesters)',
    summary:
      'Studio-led undergraduate design program combining visual communication, ergonomics, digital UX/UI prototyping, and human-centered research.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard in any stream (Science, Commerce, Arts) or 3-year design diploma.',
    sampleAdmissionInfo:
      'Sample info: Design entrance exams (such as UCEED, NID DAT, or college portfolio reviews & studio tests).',
    relevantSubjects: ['Art & Design', 'Computer Science', 'Psychology'],
    relevantInterests: ['Creative Design', 'Technology & Coding', 'Helping People'],
    relevantActivities: ['Sketching and visual prototyping', 'Building software or digital tools'],
    careerOutcomes: ['UX / Product Designer', 'Industrial Designer', 'Design Systems Specialist'],
    isSampleData: true,
    sampleNote: 'Sample studio curriculum. Portfolio requirements vary by design institute.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Visual Language & Sketching',
        subjects: [
          {
            code: 'DES-101',
            name: 'Elements of Form, Color & Design Thinking',
            credits: 4,
            explanation: 'Visual hierarchy, grid systems, user interviews, and expressive sketching.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–4: Interaction Design & Prototyping',
        subjects: [
          {
            code: 'DES-201',
            name: 'Digital Interface Prototyping & Ergonomics',
            credits: 5,
            explanation: 'Wireframing, interactive prototypes, WCAG accessibility, and physical 3D mockups.',
          },
        ],
      },
    ],
  },
  {
    id: 'bsc-agriculture',
    title: 'B.Sc (Honours) in Agriculture & Agri-Technology',
    shortCode: 'B.Sc Agriculture',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'Science',
    field: 'Agriculture',
    duration: '4 Years (8 Semesters)',
    summary:
      'Applied life-sciences degree focusing on crop genetics, soil health, sustainable irrigation, agricultural economics, and precision farming.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard with PCB, PCM, or Agriculture stream subjects.',
    sampleAdmissionInfo:
      'Sample info: National/state agricultural university entrance exams (e.g., ICAR AIEEA / CUET-ICAR or state agriculture CETs).',
    relevantSubjects: ['Biology', 'Chemistry', 'Economics'],
    relevantInterests: ['Nature & Sustainability', 'Scientific Research', 'Hands-on Craft & Field Work'],
    relevantActivities: ['Fieldwork and working outdoors', 'Conducting lab experiments'],
    careerOutcomes: ['Agronomist', 'Agri-Tech Operations Specialist', 'Agricultural Extension Officer'],
    isSampleData: true,
    sampleNote: 'Sample curriculum aligned with standard 4-year agriculture degree structure.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Soil Science & Agronomy',
        subjects: [
          {
            code: 'AGR-101',
            name: 'Agronomy, Soil Science & Plant Physiology',
            credits: 4,
            explanation: 'Soil nutrients, crop rotation, seed germination, and drought resilience.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–4: Precision Farming & Field Work',
        subjects: [
          {
            code: 'AGR-201',
            name: 'Precision Irrigation & Rural Field Experience',
            credits: 6,
            explanation: 'Drip irrigation, integrated pest management, and on-farm advisory work.',
          },
        ],
      },
    ],
  },
  {
    id: 'bsc-data-science',
    title: 'B.Sc (Honours) in Physics, Mathematics & Data Science',
    shortCode: 'B.Sc Data/Sci',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'Science',
    field: 'Science',
    duration: '3 to 4 Years',
    summary:
      'Pure and applied quantitative science degree developing mathematical modeling, statistical inference, scientific computing, and research skills.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard with Mathematics (and Physics/Computer Science recommended).',
    sampleAdmissionInfo:
      'Sample info: University entrance tests (CUET, IISER IAT, or state university merit).',
    relevantSubjects: ['Mathematics', 'Physics', 'Computer Science'],
    relevantInterests: ['Scientific Research', 'Data & Numbers', 'Problem Solving'],
    relevantActivities: ['Solving math and logic puzzles', 'Conducting lab experiments', 'Building software or digital tools'],
    careerOutcomes: ['Data Scientist', 'Research Associate', 'Quantitative Analyst'],
    isSampleData: true,
    sampleNote: 'Sample quantitative science degree outline.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Linear Algebra & Scientific Computing',
        subjects: [
          {
            code: 'SCI-101',
            name: 'Calculus, Probability & Python Data Lab',
            credits: 4,
            explanation: 'Probability distributions, matrix decompositions, and reproducible data notebooks.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–3: Statistical Inference & Modeling',
        subjects: [
          {
            code: 'SCI-201',
            name: 'Statistical Modeling & Research Seminar',
            credits: 4,
            explanation: 'Regression analysis, hypothesis testing, and experimental simulation.',
          },
        ],
      },
    ],
  },
  {
    id: 'ba-psychology-arts',
    title: 'B.A. (Honours) in Psychology, Literature & Public Policy',
    shortCode: 'B.A. Humanities',
    primaryCategory: 'undergraduate',
    categories: ['after-12th', 'undergraduate'],
    afterLevel: ['12th'],
    stream: 'Arts',
    field: 'Arts',
    duration: '3 to 4 Years',
    summary:
      'Liberal arts degree examining human cognition, counseling psychology, social research methods, media writing, and public policy design.',
    sampleEligibility:
      'Sample guideline: Passed 12th standard in any stream (Arts, Commerce, or Science).',
    sampleAdmissionInfo:
      'Sample info: University admissions via CUET or college merit lists.',
    relevantSubjects: ['Psychology', 'Literature', 'History', 'Political Science'],
    relevantInterests: ['Helping People', 'Writing & Communication', 'Law & Justice'],
    relevantActivities: ['Debating, reading cases and writing', 'Caring for health and advising people'],
    careerOutcomes: ['Counseling & HR Specialist', 'Policy Analyst', 'Journalist / Editor'],
    isSampleData: true,
    sampleNote: 'Sample liberal arts curriculum. Subject combinations differ across universities.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Cognitive & Social Foundations',
        subjects: [
          {
            code: 'ART-101',
            name: 'Foundations of Psychology & Academic Writing',
            credits: 4,
            explanation: 'Perception, social behavior, research ethics, and analytical essay writing.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2–3: Applied Counseling & Policy',
        subjects: [
          {
            code: 'ART-201',
            name: 'Developmental Psychology & Public Policy Lab',
            credits: 4,
            explanation: 'Behavioral assessment, community research surveys, and policy briefs.',
          },
        ],
      },
    ],
  },

  // 4. POSTGRADUATE PROGRAMS
  {
    id: 'mba-pg-pathway',
    title: 'Postgraduate MBA in Strategy, Finance & Product Management',
    shortCode: 'MBA (PG)',
    primaryCategory: 'postgraduate',
    categories: ['postgraduate'],
    afterLevel: ['college'],
    stream: 'All Streams',
    field: 'Business',
    duration: '2 Years (4 Semesters)',
    summary:
      'Postgraduate leadership program for college graduates from engineering, commerce, science, or arts aiming for product, strategy, or finance roles.',
    sampleEligibility:
      'Sample guideline: Completed undergraduate degree (3 or 4 years) in any discipline.',
    sampleAdmissionInfo:
      'Sample info: Management aptitude tests (CAT, XAT, GMAT, etc.), written ability tests, and interviews.',
    relevantSubjects: ['Economics', 'Business Studies', 'Mathematics', 'Accountancy'],
    relevantInterests: ['Leadership & Management', 'Business & Finance', 'Data & Numbers'],
    relevantActivities: ['Leading teams and organizing projects', 'Analyzing budgets, markets and numbers'],
    careerOutcomes: ['Product Manager', 'Management Consultant', 'Corporate Strategy Lead'],
    isSampleData: true,
    sampleNote: 'Sample postgraduate management curriculum. Electives differ across business schools.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Core Management Foundations',
        subjects: [
          {
            code: 'MBA-101',
            name: 'Managerial Economics & Corporate Finance',
            credits: 4,
            explanation: 'Competitive pricing strategy, valuation models, and capital allocation.',
          },
          {
            code: 'MBA-102',
            name: 'Operations, Marketing & Organizational Behavior',
            credits: 4,
            explanation: 'Supply chain optimization, customer positioning, and team leadership.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2: Strategy & Domain Electives',
        subjects: [
          {
            code: 'MBA-201',
            name: 'Product Strategy & Business Analytics',
            credits: 4,
            explanation: 'Data-driven product roadmaps, market experimentation, and executive decision-making.',
          },
        ],
      },
    ],
  },
  {
    id: 'mtech-ai-systems',
    title: 'M.Tech in Computer Science & Intelligent Systems',
    shortCode: 'M.Tech CS (PG)',
    primaryCategory: 'postgraduate',
    categories: ['postgraduate'],
    afterLevel: ['college'],
    stream: 'Science',
    field: 'Engineering',
    duration: '2 Years (4 Semesters)',
    summary:
      'Postgraduate engineering specialization focused on distributed systems, machine learning foundations, cybersecurity, and thesis research.',
    sampleEligibility:
      'Sample guideline: Completed B.Tech/B.E. in CS/IT/ECE or MCA/M.Sc in Computing.',
    sampleAdmissionInfo:
      'Sample info: Graduate engineering entrance exam (such as GATE) and institute interviews.',
    relevantSubjects: ['Computer Science', 'Mathematics'],
    relevantInterests: ['Technology & Coding', 'Scientific Research', 'Problem Solving'],
    relevantActivities: ['Building software or digital tools', 'Solving math and logic puzzles'],
    careerOutcomes: ['Senior Systems Architect', 'Applied Research Engineer', 'R&D Specialist'],
    isSampleData: true,
    sampleNote: 'Sample postgraduate engineering curriculum.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Advanced Algorithms & Distributed Systems',
        subjects: [
          {
            code: 'MT-501',
            name: 'Advanced Algorithms & Machine Learning Theory',
            credits: 4,
            explanation: 'Randomized algorithms, statistical learning, and optimization methods.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2: Master Thesis & Research',
        subjects: [
          {
            code: 'MT-601',
            name: 'Graduate Research Thesis',
            credits: 12,
            explanation: 'Original engineering implementation and academic publication under faculty guidance.',
          },
        ],
      },
    ],
  },
  {
    id: 'msc-agri-biotech',
    title: 'M.Sc in Agronomy & Sustainable Agri-Biotechnology',
    shortCode: 'M.Sc Agri (PG)',
    primaryCategory: 'postgraduate',
    categories: ['postgraduate'],
    afterLevel: ['college'],
    stream: 'Science',
    field: 'Agriculture',
    duration: '2 Years (4 Semesters)',
    summary:
      'Postgraduate research degree advancing climate-resilient crops, soil microbiome science, and sustainable food supply chains.',
    sampleEligibility:
      'Sample guideline: Completed 4-year B.Sc (Hons) Agriculture or Life Sciences degree.',
    sampleAdmissionInfo:
      'Sample info: Postgraduate agriculture entrance exam (e.g. ICAR AIEEA-PG) and university counseling.',
    relevantSubjects: ['Biology', 'Chemistry'],
    relevantInterests: ['Nature & Sustainability', 'Scientific Research'],
    relevantActivities: ['Conducting lab experiments', 'Fieldwork and working outdoors'],
    careerOutcomes: ['Senior Agronomist', 'Seed Genetics Researcher', 'Agri-Sustainability Advisor'],
    isSampleData: true,
    sampleNote: 'Sample postgraduate agriculture research outline.',
    semesters: [
      {
        semester: 1,
        title: 'Year 1: Crop Physiology & Soil Microbiology',
        subjects: [
          {
            code: 'MAG-501',
            name: 'Advanced Crop Ecology & Soil Biology',
            credits: 4,
            explanation: 'Nutrient cycling, drought physiology, and sustainable bio-fertilizers.',
          },
        ],
      },
      {
        semester: 2,
        title: 'Year 2: Field Trials & Thesis',
        subjects: [
          {
            code: 'MAG-601',
            name: 'Experimental Agronomy Thesis',
            credits: 10,
            explanation: 'Multi-season field trial design, statistical yield evaluation, and thesis defense.',
          },
        ],
      },
    ],
  },
];

interface CourseMeta {
  universityName: string;
  academicYear: string;
  officialSourceLinks: OfficialSourceLink[];
  requiredSkills: string[];
  higherEducationOptions: string[];
}

const DEFAULT_META: CourseMeta = {
  universityName: 'Sample Reference: Accredited University / Board Model',
  academicYear: '2025–2026 (Sample Academic Structure)',
  officialSourceLinks: [
    {
      title: 'University Grants Commission (UGC) Portal',
      url: 'https://www.ugc.gov.in/',
      authority: 'UGC India',
    },
  ],
  requiredSkills: ['Analytical Problem Solving', 'Structured Communication', 'Digital Literacy'],
  higherEducationOptions: ['Postgraduate Specialization', 'Competitive Entrance Tracks'],
};

const COURSE_META_BY_ID: Record<string, CourseMeta> = {
  'hs-science-pcm': {
    universityName: 'Sample Reference: CBSE / State Senior Secondary Board',
    academicYear: '2025–2026 (Sample Academic Structure)',
    officialSourceLinks: [
      { title: 'NCERT Official Syllabus & Textbooks', url: 'https://ncert.nic.in/', authority: 'NCERT' },
      { title: 'CBSE Academic Curriculum', url: 'https://cbseacademic.nic.in/', authority: 'CBSE' },
    ],
    requiredSkills: ['Algebra & Calculus Rigor', 'Experimental Observation', 'Logical Problem Solving'],
    higherEducationOptions: ['B.Tech / B.E. Engineering', 'B.Arch Architecture', 'B.Sc Physics / Data Science'],
  },
  'hs-science-pcb': {
    universityName: 'Sample Reference: CBSE / State Senior Secondary Board',
    academicYear: '2025–2026 (Sample Academic Structure)',
    officialSourceLinks: [
      { title: 'NCERT Official Biology & Chemistry Syllabus', url: 'https://ncert.nic.in/', authority: 'NCERT' },
      { title: 'CBSE Academic Curriculum', url: 'https://cbseacademic.nic.in/', authority: 'CBSE' },
    ],
    requiredSkills: ['Biological Concept Mapping', 'Lab Precision', 'Scientific Reading'],
    higherEducationOptions: ['MBBS / BDS / AYUSH', 'B.Sc Nursing & Allied Health', 'B.Sc Agriculture / Biotech'],
  },
  'hs-commerce': {
    universityName: 'Sample Reference: CBSE / State Commerce Board',
    academicYear: '2025–2026 (Sample Academic Structure)',
    officialSourceLinks: [
      { title: 'NCERT Accountancy & Economics Curriculum', url: 'https://ncert.nic.in/', authority: 'NCERT' },
      { title: 'CBSE Academic Curriculum', url: 'https://cbseacademic.nic.in/', authority: 'CBSE' },
    ],
    requiredSkills: ['Bookkeeping Accuracy', 'Numerical Analysis', 'Business Communication'],
    higherEducationOptions: ['B.Com (Honours)', 'BBA / IPM', 'Chartered Accountancy (CA) Foundation'],
  },
  'hs-arts-humanities': {
    universityName: 'Sample Reference: CBSE / State Humanities Board',
    academicYear: '2025–2026 (Sample Academic Structure)',
    officialSourceLinks: [
      { title: 'NCERT Social Science & Humanities', url: 'https://ncert.nic.in/', authority: 'NCERT' },
      { title: 'CBSE Academic Curriculum', url: 'https://cbseacademic.nic.in/', authority: 'CBSE' },
    ],
    requiredSkills: ['Critical Reading', 'Structured Essay Writing', 'Civic & Social Analysis'],
    higherEducationOptions: ['Integrated BA LL.B', 'B.A. (Hons) Psychology / Policy', 'B.Des Communication Design'],
  },
  'iti-vocational-electrician': {
    universityName: 'Sample Reference: NCVT / Directorate General of Training (DGT)',
    academicYear: '2025–2026 (Sample Trade Structure)',
    officialSourceLinks: [
      { title: 'Directorate General of Training (DGT)', url: 'https://dgt.gov.in/', authority: 'DGT / MSDE' },
      { title: 'National Apprenticeship Portal', url: 'https://www.apprenticeshipindia.gov.in/', authority: 'MSDE' },
    ],
    requiredSkills: ['Electrical Safety Protocols', 'Circuit Diagnostics', 'Solar PV Installation'],
    higherEducationOptions: ['Polytechnic Diploma (Lateral Entry)', 'Advanced Craft Instructor Certificate'],
  },
  'diploma-cse': {
    universityName: 'Sample Reference: State Board of Technical Education (Polytechnic)',
    academicYear: '2025–2026 (Sample Polytechnic Curriculum)',
    officialSourceLinks: [
      { title: 'AICTE Model Diploma Curriculum', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
      { title: 'SWAYAM Technical Courses', url: 'https://swayam.gov.in/', authority: 'Ministry of Education' },
    ],
    requiredSkills: ['C / Python Programming', 'HTML, CSS & JavaScript', 'SQL Databases & Networking'],
    higherEducationOptions: ['B.Tech CSE (Lateral Entry 2nd Year)', 'BCA / B.Sc IT'],
  },
  'diploma-mech': {
    universityName: 'Sample Reference: State Board of Technical Education (Polytechnic)',
    academicYear: '2025–2026 (Sample Polytechnic Curriculum)',
    officialSourceLinks: [
      { title: 'AICTE Model Diploma Curriculum', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
    ],
    requiredSkills: ['3D CAD Drafting', 'Workshop Machining', 'Engineering Metrology'],
    higherEducationOptions: ['B.Tech Mechanical (Lateral Entry)', 'Industrial Automation Certifications'],
  },
  'btech-cse': {
    universityName: 'Sample Reference: AICTE Model Engineering University Framework',
    academicYear: '2025–2026 (Sample Undergraduate Syllabus)',
    officialSourceLinks: [
      { title: 'AICTE Model UG Engineering Curriculum', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
      { title: 'NPTEL Computer Science Portal', url: 'https://nptel.ac.in/', authority: 'IIT / NPTEL' },
    ],
    requiredSkills: ['Data Structures & Algorithms', 'Full-Stack Web & APIs', 'Databases & Operating Systems', 'Git & Testing'],
    higherEducationOptions: ['M.Tech in CS / AI (via GATE)', 'MS in Computer Science', 'MBA in Product Management'],
  },
  'btech-mech': {
    universityName: 'Sample Reference: AICTE Model Engineering University Framework',
    academicYear: '2025–2026 (Sample Undergraduate Syllabus)',
    officialSourceLinks: [
      { title: 'AICTE Model UG Engineering Curriculum', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
      { title: 'NPTEL Mechanical Engineering', url: 'https://nptel.ac.in/', authority: 'IIT / NPTEL' },
    ],
    requiredSkills: ['3D CAD & CAE Simulation', 'Thermodynamics & Fluid Design', 'Mechatronics & EV Systems'],
    higherEducationOptions: ['M.Tech in Robotics / Thermal / EV', 'MBA in Operations Management'],
  },
  'mbbs-healthcare': {
    universityName: 'Sample Reference: National Medical Commission (NMC) Competency Model',
    academicYear: '2025–2026 (Sample Medical Curriculum)',
    officialSourceLinks: [
      { title: 'National Medical Commission (NMC)', url: 'https://www.nmc.org.in/', authority: 'NMC India' },
      { title: 'NTA NEET-UG Information Portal', url: 'https://neet.nta.nic.in/', authority: 'NTA' },
    ],
    requiredSkills: ['Clinical Diagnostics', 'Human Anatomy & Pathology', 'Patient Communication & Ethics'],
    higherEducationOptions: ['MD / MS Postgraduate Residency', 'Master of Public Health (MPH)', 'Hospital Administration'],
  },
  'ba-llb-law': {
    universityName: 'Sample Reference: National Law University / BCI Curriculum Model',
    academicYear: '2025–2026 (Sample Integrated Law Structure)',
    officialSourceLinks: [
      { title: 'Bar Council of India (BCI)', url: 'https://www.barcouncilofindia.org/', authority: 'BCI' },
      { title: 'Consortium of NLUs (CLAT)', url: 'https://consortiumofnlus.ac.in/', authority: 'NLU Consortium' },
    ],
    requiredSkills: ['Legal Research & Case Briefing', 'Contract Drafting', 'Oral Advocacy & Moot Court'],
    higherEducationOptions: ['LL.M in Corporate or Constitutional Law', 'Judicial Services Preparation', 'Company Secretary (CS)'],
  },
  'bcom-hons': {
    universityName: 'Sample Reference: Central University / UGC NEP Framework',
    academicYear: '2025–2026 (Sample Commerce Structure)',
    officialSourceLinks: [
      { title: 'University Grants Commission (UGC)', url: 'https://www.ugc.gov.in/', authority: 'UGC' },
      { title: 'ICAI Chartered Accountancy Portal', url: 'https://www.icai.org/', authority: 'ICAI' },
    ],
    requiredSkills: ['Corporate Accounting', 'Direct & Indirect Taxation (GST)', 'Excel Financial Modeling'],
    higherEducationOptions: ['Chartered Accountancy (CA)', 'M.Com / MBA Finance', 'CFA Track'],
  },
  'bba-management': {
    universityName: 'Sample Reference: AICTE / Central University Management Model',
    academicYear: '2025–2026 (Sample BBA Structure)',
    officialSourceLinks: [
      { title: 'AICTE Management Guidelines', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
      { title: 'UGC Undergraduate Framework', url: 'https://www.ugc.gov.in/', authority: 'UGC' },
    ],
    requiredSkills: ['Business Communication', 'Spreadsheet Analytics', 'Marketing & Operations Planning'],
    higherEducationOptions: ['MBA / PGDM', 'Master of Business Analytics', 'Entrepreneurship Incubators'],
  },
  'bdes-product-ux': {
    universityName: 'Sample Reference: National Institute of Design / IIT Design Model',
    academicYear: '2025–2026 (Sample Studio Structure)',
    officialSourceLinks: [
      { title: 'UCEED Official Design Portal', url: 'https://www.uceed.iitb.ac.in/', authority: 'IIT Bombay' },
      { title: 'NID Admissions Portal', url: 'https://admissions.nid.edu/', authority: 'NID' },
    ],
    requiredSkills: ['User Research & Usability Testing', 'Figma Wireframing & Prototyping', 'Visual Grids & Accessibility'],
    higherEducationOptions: ['M.Des in Interaction or Industrial Design', 'MS in Human-Computer Interaction'],
  },
  'bsc-agriculture': {
    universityName: 'Sample Reference: ICAR Fifth Deans’ Committee Agriculture Model',
    academicYear: '2025–2026 (Sample Agriculture Syllabus)',
    officialSourceLinks: [
      { title: 'Indian Council of Agricultural Research (ICAR)', url: 'https://icar.org.in/', authority: 'ICAR' },
    ],
    requiredSkills: ['Soil & Water Testing', 'Crop Genetics & Pest Management', 'Precision Agri-Tech Tools'],
    higherEducationOptions: ['M.Sc in Agronomy / Genetics', 'MBA in Agribusiness Management'],
  },
  'bsc-data-science': {
    universityName: 'Sample Reference: Central University / IISER Quantitative Science Model',
    academicYear: '2025–2026 (Sample B.Sc Structure)',
    officialSourceLinks: [
      { title: 'UGC Learning Outcomes Framework', url: 'https://www.ugc.gov.in/', authority: 'UGC' },
      { title: 'SWAYAM Data Science Courses', url: 'https://swayam.gov.in/', authority: 'SWAYAM' },
    ],
    requiredSkills: ['Linear Algebra & Probability', 'Python & Statistical Modeling', 'Data Visualization'],
    higherEducationOptions: ['M.Sc in Data Science / Applied Math', 'MCA / Integrated Ph.D.'],
  },
  'ba-psychology-arts': {
    universityName: 'Sample Reference: Central University Liberal Arts NEP Model',
    academicYear: '2025–2026 (Sample Humanities Syllabus)',
    officialSourceLinks: [
      { title: 'UGC Humanities Curriculum Framework', url: 'https://www.ugc.gov.in/', authority: 'UGC' },
    ],
    requiredSkills: ['Qualitative & Survey Research', 'Counseling & Active Listening', 'Policy & Editorial Writing'],
    higherEducationOptions: ['M.A. / M.Sc in Counseling Psychology', 'Master of Public Policy (MPP)', '3-Year LL.B'],
  },
  'mba-pg-pathway': {
    universityName: 'Sample Reference: IIM / AICTE Postgraduate Management Model',
    academicYear: '2025–2026 (Sample PG Structure)',
    officialSourceLinks: [
      { title: 'AICTE PGDM / MBA Standards', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
    ],
    requiredSkills: ['Corporate Valuation', 'Product & Operations Strategy', 'Executive Leadership'],
    higherEducationOptions: ['Executive Fellow / Ph.D. in Management', 'Specialized Product & FinTech Fellowships'],
  },
  'mtech-ai-systems': {
    universityName: 'Sample Reference: IIT / NIT Postgraduate Engineering Model',
    academicYear: '2025–2026 (Sample PG Structure)',
    officialSourceLinks: [
      { title: 'AICTE Postgraduate Engineering Guidelines', url: 'https://www.aicte-india.org/', authority: 'AICTE' },
      { title: 'NPTEL Advanced CS', url: 'https://nptel.ac.in/', authority: 'IIT / NPTEL' },
    ],
    requiredSkills: ['Distributed Systems', 'Machine Learning Theory', 'Academic Research Writing'],
    higherEducationOptions: ['Ph.D. in Computer Science / AI', 'Industrial R&D Fellowships'],
  },
  'msc-agri-biotech': {
    universityName: 'Sample Reference: ICAR Postgraduate Agricultural University Model',
    academicYear: '2025–2026 (Sample PG Research Structure)',
    officialSourceLinks: [
      { title: 'ICAR Postgraduate Education', url: 'https://icar.org.in/', authority: 'ICAR' },
    ],
    requiredSkills: ['Experimental Field Trial Design', 'Soil Microbiome Lab Assays', 'Statistical Yield Modeling'],
    higherEducationOptions: ['Ph.D. in Agronomy / Crop Biotechnology', 'Agricultural Research Service (ARS)'],
  },
};

export const COURSES_DATA: CourseItem[] = RAW_COURSES.map((course) => {
  const meta = COURSE_META_BY_ID[course.id] || DEFAULT_META;
  return {
    ...course,
    ...meta,
  };
});

