import classroomLabImg from '@/src/assets/images/classroom_lab_1798529341971.jpg';
import smartClassroomImg from '@/src/assets/images/smart_classroom_1798529341206.jpg';
import codingWorkshopImg from '@/src/assets/images/coding_workshop_1798529344086.jpg';
import hardwareSessionImg from '@/src/assets/images/hardware_session_1798529344671.jpg';
import edtechDashboardImg from '@/src/assets/images/edtech_dashboard_1798529344153.jpg';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'EdTech Tools' | 'School Systems' | 'Curriculum';
  year: string;
  summary: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
}

export interface ExpertiseItem {
  index: string;
  title: string;
  description: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  skills: {
    name: string;
    level: 'Core' | 'Proficient' | 'Working';
    fill: number;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  year: string;
  title: string;
  issuer: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  caption: string;
  image: string;
  imageAlt: string;
  span?: string;
}

export const ASSETS = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_1.09.42_PM_edea8580.jpeg',
  classroomLab: classroomLabImg,
  smartClassroom: smartClassroomImg,
  codingWorkshop: codingWorkshopImg,
  hardwareSession: hardwareSessionImg,
  edtechDashboard: edtechDashboardImg,
};

export const PROFILE = {
  name: 'Sanjay Bairwa',
  title: 'Computer Instructor',
  headline: 'Empowering Education Through Technology',
  subtitle: 'Computer Instructor | ICT Innovator | Digital Educator',
  organization: 'Govt. Senior Secondary School, Fuleta',
  location: 'Nainwa, Rajasthan, India',
  district: 'Bundi District, Rajasthan',
  email: 'sanjaybhiyania@gmail.com',
  phone: '+91 773 725 1090',
  phoneHref: 'tel:+917737251090',
  department: 'Department of School Education, Rajasthan',
  passId: 'GSSS-FLT-ICT',
};

export const HERO_METRICS = [
  { value: '3+ Years', label: 'Teaching & ICT leadership in classrooms' },
  { value: '1,200+', label: 'Students mentored in computing & literacy' },
  { value: '25+', label: 'Open digital study tools & lab guides built' },
  { value: '100%', label: 'Hands-on practical curriculum focus' },
];

export const CORE_VALUES = [
  {
    title: 'Accessible Technology',
    description:
      'Making computing concepts clear and approachable for every student, regardless of prior home access to devices.',
  },
  {
    title: 'Practical Mastery',
    description:
      'Prioritizing lab exercises, live debugging, and project-based work over rote memorization of textbook definitions.',
  },
  {
    title: 'Bilingual Pedagogy',
    description:
      'Bridging technical terminology with clear Hindi and English explanations so rural learners build lasting confidence.',
  },
  {
    title: 'Sustainable Systems',
    description:
      'Maintaining organized labs, offline-first study kits, and documented workflows that continue serving the school year after year.',
  },
];

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    index: '01',
    title: 'Computer Science Curriculum',
    description:
      'Structured lesson planning and practical lab assignments for secondary and senior secondary classes covering Python, SQL, HTML/CSS, and computing fundamentals.',
    focus: 'RBSE · Classes IX–XII',
  },
  {
    index: '02',
    title: 'ICT Lab Management',
    description:
      'End-to-end stewardship of school computer laboratories, including workstation imaging, local LAN maintenance, preventive hardware care, and safe browsing policies.',
    focus: 'Hardware · Networking · Maintenance',
  },
  {
    index: '03',
    title: 'Digital Literacy Programs',
    description:
      'Foundational training in typing, office productivity, cyber safety, digital citizenship, and responsible internet research for first-generation computer learners.',
    focus: 'Inclusive Education · Cyber Safety',
  },
  {
    index: '04',
    title: 'Smart Classroom Integration',
    description:
      'Supporting fellow faculty with interactive panels, visual presentations, quiz workflows, and subject-specific digital resources across science and humanities.',
    focus: 'Interactive Panels · Visual Learning',
  },
  {
    index: '05',
    title: 'Web & EdTech Toolmaking',
    description:
      'Designing lightweight browser-based learning aids, bilingual revision portals, and administrative utilities tailored for low-bandwidth school environments.',
    focus: 'React · TypeScript · Offline-First',
  },
  {
    index: '06',
    title: 'Teacher Capacity Building',
    description:
      'Conducting hands-on peer workshops on Shala Darpan reporting, digital grading spreadsheets, online assessments, and classroom presentation design.',
    focus: 'Workshops · Faculty Enablement',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bilingual-cs-portal',
    title: 'Bilingual CS Study Portal',
    category: 'Curriculum',
    year: '2026',
    summary:
      'An organized Hindi-and-English revision hub helping senior secondary students practice flowcharts, SQL queries, and Python syntax without constant internet access.',
    description:
      'Built to close the language gap in rural computer science classrooms, this portal pairs concise English technical terminology with everyday Hindi explanations, printable lab sheets, and step-by-step worked examples aligned with the Rajasthan board syllabus.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Markdown Notes'],
    outcomes: [
      'Used by senior secondary cohorts during weekly lab revision hours.',
      'Designed to run smoothly over local school LAN even when external bandwidth drops.',
      'Reduced textbook lookup time with instant keyword search across units.',
    ],
    image: ASSETS.edtechDashboard,
    imageAlt: 'Laptop showing a clean educational learning portal interface on a wooden desk',
  },
  {
    id: 'lab-log-manager',
    title: 'Fuleta ICT Lab Log & Maintenance Tracker',
    category: 'School Systems',
    year: '2025',
    summary:
      'A streamlined digital ledger for tracking student lab attendance, workstation assignments, software updates, and preventive hardware checks.',
    description:
      'Replaced fragile paper registers with a tidy, fast workstation log that lets instructors assign seats, document peripheral issues quickly, and generate monthly lab utilization summaries for school records.',
    technologies: ['HTML5', 'JavaScript', 'Local Storage', 'Print CSS'],
    outcomes: [
      'Improved hardware fault turnaround by logging exact terminal IDs and issues.',
      'Simplified monthly ICT utilization reporting for school administration.',
      'Printable clean layout for official inspection binders.',
    ],
    image: ASSETS.classroomLab,
    imageAlt: 'Modern sunlit senior secondary school computer lab with rows of desktops',
  },
  {
    id: 'algorithm-visualizer',
    title: 'Classroom Algorithm & Logic Visualizer',
    category: 'EdTech Tools',
    year: '2025',
    summary:
      'Interactive smart-board companion demonstrating sorting steps, loops, binary search, and basic logic gates visually during live lectures.',
    description:
      'Abstract programming concepts click immediately when students watch array indices move step by step. This lightweight teaching aid runs directly in the classroom smart panel browser with clear contrast visible from the back row.',
    technologies: ['TypeScript', 'React', 'SVG Diagrams', 'Smart Board UI'],
    outcomes: [
      'High-legibility typography engineered specifically for large classroom displays.',
      'Step-forward and step-back controls allow interactive Q&A with students.',
      'Covers core searching, sorting, and Boolean truth-table demonstrations.',
    ],
    image: ASSETS.smartClassroom,
    imageAlt: 'Interactive smart classroom board displaying clear network and geometric diagrams',
  },
  {
    id: 'exam-result-helper',
    title: 'Smart Assessment & Result Sheet Generator',
    category: 'School Systems',
    year: '2024',
    summary:
      'An error-resistant spreadsheet and web utility that formats class test marks, calculates grade totals accurately, and prepares print-ready report slips.',
    description:
      'Saves faculty hours during quarterly and half-yearly examination cycles by validating score ranges, preventing manual summation errors, and exporting uniform printable summaries for parent-teacher meetings.',
    technologies: ['JavaScript', 'Spreadsheet Formulas', 'CSV Import', 'Tailwind CSS'],
    outcomes: [
      'Eliminated repetitive manual calculation across multi-section class lists.',
      'Built-in input validation catches out-of-range marks before printing.',
      'Produces neat A4 layouts optimized for standard school printers.',
    ],
    image: ASSETS.edtechDashboard,
    imageAlt: 'Digital assessment workflow preview on a minimalist desk setup',
  },
  {
    id: 'girls-coding-bootcamp',
    title: 'First Steps in Web & Coding Workshop Kit',
    category: 'Curriculum',
    year: '2024',
    summary:
      'A guided 10-day hands-on workshop booklet and starter repository introducing students to HTML pages, logical thinking, and safe digital creation.',
    description:
      'Structured as a confidence-building series where students move from creating their first structured webpage to publishing a mini biography and simple calculator inside the school intranet.',
    technologies: ['HTML5', 'CSS3', 'Python Basics', 'Printed Worksheets'],
    outcomes: [
      'Encouraged active participation from first-time learners across Classes IX–XI.',
      'Culminated in peer-presented mini websites on the lab projector.',
      'Packaged as reusable printable exercises for future academic sessions.',
    ],
    image: ASSETS.codingWorkshop,
    imageAlt: 'Students collaborating enthusiastically around a computer monitor writing code',
  },
  {
    id: 'hardware-anatomy-guide',
    title: 'Visual Hardware & LAN Troubleshooting Guide',
    category: 'EdTech Tools',
    year: '2023',
    summary:
      'Illustrated bench-side reference cards showing motherboard components, RAM seating, cabling standards, and systematic fault isolation for students.',
    description:
      'Designed for practical hardware sessions so students can safely identify internal desktop components, understand power and data flow, and practice structured troubleshooting before calling for external repair.',
    technologies: ['Technical Documentation', 'Diagramming', 'LAN Standards', 'OS Setup'],
    outcomes: [
      'Used alongside physical teardown stations in the senior computer lab.',
      'Reduced routine cable and peripheral downtime through student-led checks.',
      'Available in clear bilingual laminated reference sheets.',
    ],
    image: ASSETS.hardwareSession,
    imageAlt: 'Open computer chassis with neatly arranged motherboard, RAM, and blue Ethernet cables',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Web',
    subtitle: 'Languages and frontend tooling for teaching & EdTech',
    skills: [
      { name: 'HTML5, CSS3 & Tailwind CSS', level: 'Core', fill: 94 },
      { name: 'Python (Teaching & Scripting)', level: 'Core', fill: 90 },
      { name: 'JavaScript & TypeScript', level: 'Proficient', fill: 84 },
      { name: 'React & Modern UI Components', level: 'Proficient', fill: 80 },
      { name: 'C / C++ Fundamentals', level: 'Working', fill: 72 },
    ],
  },
  {
    category: 'Database & Systems',
    subtitle: 'Data management, networking, and lab reliability',
    skills: [
      { name: 'SQL & Relational Databases', level: 'Core', fill: 88 },
      { name: 'Computer Hardware & Maintenance', level: 'Core', fill: 92 },
      { name: 'LAN Networking & Router Setup', level: 'Proficient', fill: 85 },
      { name: 'Windows & Linux Administration', level: 'Proficient', fill: 82 },
      { name: 'Backup, Security & Cyber Hygiene', level: 'Proficient', fill: 80 },
    ],
  },
  {
    category: 'Educational Technology',
    subtitle: 'Digital classroom platforms and school portals',
    skills: [
      { name: 'Smart Board & Interactive Teaching', level: 'Core', fill: 95 },
      { name: 'Shala Darpan & Portal Workflows', level: 'Core', fill: 90 },
      { name: 'Digital Assessment & Quiz Tools', level: 'Proficient', fill: 86 },
      { name: 'Bilingual Content Creation', level: 'Core', fill: 92 },
      { name: 'Offline-First Learning Packaging', level: 'Working', fill: 76 },
    ],
  },
  {
    category: 'Productivity & Pedagogy',
    subtitle: 'Classroom communication, documentation, and mentoring',
    skills: [
      { name: 'Office Suite & Advanced Spreadsheets', level: 'Core', fill: 95 },
      { name: 'Curriculum & Practical Lab Design', level: 'Core', fill: 93 },
      { name: 'Presentation & Visual Diagrams', level: 'Proficient', fill: 88 },
      { name: 'Faculty Workshops & Mentoring', level: 'Proficient', fill: 86 },
      { name: 'Technical Writing (Hindi & English)', level: 'Core', fill: 90 },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    period: '2022 – Present',
    role: 'Computer Instructor',
    organization: 'Govt. Senior Secondary School, Fuleta',
    location: 'Nainwa, Rajasthan',
    description:
      'Leading computer science instruction, ICT lab stewardship, and school-wide digital readiness initiatives for secondary and senior secondary students.',
    highlights: [
      'Deliver structured practical and theory classes in computing, programming, databases, and digital literacy.',
      'Maintain lab workstations, local networking, software environments, and smart classroom readiness.',
      'Assist school administration and faculty with digital reporting, examination sheets, and online portal workflows.',
    ],
  },
  {
    period: '2020 – 2022',
    role: 'ICT Educator & Lab Coordinator',
    organization: 'Secondary Education & Community Digital Initiatives',
    location: 'Bundi District, Rajasthan',
    description:
      'Supported classroom technology adoption, student computer literacy drives, and bilingual digital study material development.',
    highlights: [
      'Prepared simplified Hindi-English handouts for computer fundamentals, spreadsheets, and safe browsing.',
      'Conducted hands-on weekend practice sessions preparing students for practical board assessments.',
      'Built lightweight web-based reference pages for offline classroom demonstration.',
    ],
  },
  {
    period: '2018 – 2020',
    role: 'Computer Faculty & Technical Trainer',
    organization: 'Regional IT Education Centers',
    location: 'Rajasthan, India',
    description:
      'Trained youth and learners in foundational software applications, web basics, typing proficiency, and desktop troubleshooting.',
    highlights: [
      'Guided cohorts through practical exercises in HTML/CSS, office automation, and hardware assembly.',
      'Mentored learners on building structured portfolios and preparing for state IT certifications.',
      'Developed diagnostic checklists to streamline routine lab computer servicing.',
    ],
  },
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    year: '2026',
    title: 'Modernized Senior Secondary ICT Lab Workflow',
    issuer: 'GSSS Fuleta, Nainwa',
    description:
      'Standardized desktop environments, offline study repositories, and structured seating logs so every scheduled lab period begins immediately with working systems.',
  },
  {
    year: '2025',
    title: 'School-Wide Digital Literacy & Cyber Safety Drive',
    issuer: 'School Academic Program',
    description:
      'Organized practical awareness sessions on password hygiene, safe social media habits, digital payments literacy, and responsible online learning for students.',
  },
  {
    year: '2024',
    title: 'Faculty Support for Smart Classroom Adoption',
    issuer: 'Peer Mentoring Initiative',
    description:
      'Facilitated practical walkthroughs helping subject teachers integrate interactive panels, visual charts, and digital presentations into everyday lessons.',
  },
  {
    year: '2024',
    title: 'Open Bilingual Computer Science Notes Series',
    issuer: 'Independent Educator Contribution',
    description:
      'Compiled unit-wise Hindi and English reference notes covering flowcharts, SQL, Python basics, and web fundamentals tailored for rural learners.',
  },
  {
    year: '2023',
    title: 'Consistent Practical Excellence in Student Labs',
    issuer: 'Departmental Assessment Cycle',
    description:
      'Guided student cohorts to confident hands-on performance through structured weekly coding practice and mock practical examinations.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-lab',
    title: 'Senior Secondary Computer Lab',
    category: 'Lab Environment',
    location: 'GSSS Fuleta, Nainwa',
    year: '2026',
    caption:
      'Morning practical session with senior students practicing programming syntax and structured logic exercises in a sunlit, organized lab.',
    image: ASSETS.classroomLab,
    imageAlt: 'Sunlit Indian senior secondary school computer lab with engaged students',
    span: 'md:col-span-2',
  },
  {
    id: 'gallery-workshop',
    title: 'Collaborative Coding Workshop',
    category: 'Student Learning',
    location: 'GSSS Fuleta, Nainwa',
    year: '2025',
    caption:
      'Peer-learning groups working through HTML layout challenges and Python problem statements side by side.',
    image: ASSETS.codingWorkshop,
    imageAlt: 'Students collaborating together at a computer terminal during a coding workshop',
  },
  {
    id: 'gallery-smart-board',
    title: 'Interactive Smart Classroom',
    category: 'Smart Education',
    location: 'Nainwa, Rajasthan',
    year: '2025',
    caption:
      'Interactive panel prepared for visual network topology diagrams, flowchart walkthroughs, and concept demonstrations.',
    image: ASSETS.smartClassroom,
    imageAlt: 'Bright classroom equipped with an interactive digital smart board',
  },
  {
    id: 'gallery-hardware',
    title: 'Hardware & Networking Bench',
    category: 'Practical Training',
    location: 'GSSS Fuleta, Nainwa',
    year: '2024',
    caption:
      'Hands-on station introducing internal motherboard architecture, memory installation, and structured LAN cabling.',
    image: ASSETS.hardwareSession,
    imageAlt: 'Desk arranged with an open desktop computer, motherboard, RAM modules, and Ethernet cables',
  },
  {
    id: 'gallery-portal',
    title: 'Digital Curriculum Workspace',
    category: 'EdTech Tooling',
    location: 'Curriculum Design',
    year: '2026',
    caption:
      'Developing clean, low-bandwidth digital study portals and printable classroom guides designed for rural school infrastructure.',
    image: ASSETS.edtechDashboard,
    imageAlt: 'Laptop displaying an educational web dashboard next to a notebook and pen',
    span: 'md:col-span-2',
  },
];
