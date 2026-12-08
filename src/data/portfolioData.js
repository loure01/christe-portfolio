export const PROFILE = {
  name: 'Christe Mae Castillon',
  role: 'BSIT Student & Full-Stack Developer',
  school: 'Holy Cross of Davao College, Inc.',
  location: 'Davao City, Philippines',
  github: 'https://github.com/loure01',
  githubHandle: '@loure01',
  bio: 'A Bachelor of Science in Information Technology student at Holy Cross of Davao College with hands-on experience creating full-stack PHP web applications, native Kotlin mobile apps, and responsive web interfaces. Focuses on pairing clean software architecture with thoughtful, user-centered design.',
  portrait: '/images/profile.jpg',
  biodata: [
    { label: 'Full Name', value: 'Christe Mae Castillon' },
    { label: 'Program', value: 'Bachelor of Science in Information Technology (BSIT)' },
    { label: 'Institution', value: 'Holy Cross of Davao College, Inc.' },
    { label: 'Location', value: 'Davao City, Davao del Sur, Philippines' },
    { label: 'GitHub', value: 'github.com/loure01' },
    { label: 'Status', value: 'Undergraduate / Open to Internship & Collaboration' }
  ],
  education: [
    {
      period: '2023 – Present',
      degree: 'Bachelor of Science in Information Technology (BSIT)',
      institution: 'Holy Cross of Davao College, Inc.',
      location: 'Sta. Ana Avenue, Davao City',
      highlights: 'Focus on Web & Mobile Application Development, Database Management, and Integrative Programming.'
    },
    {
      period: 'Senior High School',
      degree: 'Secondary Education Graduate',
      institution: 'Davao City, Philippines',
      location: 'Davao City',
      highlights: 'Completed foundational coursework in computing, research, and digital literacy.'
    }
  ],
  skills: {
    'Frontend & UI': ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'React', 'Responsive Design'],
    'Backend & Mobile': ['PHP', 'MySQL', 'Kotlin (Android)', 'RESTful Architecture', 'CRUD Systems'],
    'Tools & Workflow': ['Git & GitHub', 'VS Code', 'Vite', 'Android Studio', 'XAMPP / Apache']
  }
};

export const PROJECTS = [
  {
    id: 'clinic-system',
    title: 'Clinic Appointment System',
    category: 'Web',
    label: 'Full-Stack Web Application',
    tech: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    repo: 'https://github.com/loure01/Clinic-Appointment-System',
    demo: '',
    summary: 'Web-based patient scheduling and clinic management platform engineered to streamline appointment booking, patient records, and administrative workflows.',
    details: [
      'Designed normalized relational database schemas in MySQL for patient profiles, doctor schedules, and appointment statuses.',
      'Implemented role-aware interfaces for patients and clinic staff to prevent booking conflicts and improve queue visibility.',
      'Built clean form validation and structured reporting views for daily clinic operations.'
    ]
  },
  {
    id: 'barkada-budget',
    title: 'Barkada Budget Tracker',
    category: 'Mobile',
    label: 'Android Mobile Application',
    tech: ['Kotlin', 'Android SDK', 'Mobile UI', 'Local Storage'],
    repo: 'https://github.com/loure01/Barkada-Budget-Tracker',
    demo: '',
    summary: 'Native Android expense-splitting and group budget companion built in Kotlin for tracking shared outings, contributions, and real-time balances.',
    details: [
      'Developed native Android screens in Kotlin with intuitive expense entry, member split calculations, and clear balance summaries.',
      'Structured clean state handling so group expenses remain accurate and easy to audit on the go.',
      'Crafted an accessible, mobile-first interface tailored for quick everyday tracking.'
    ]
  },
  {
    id: 'paddlepoint-9400',
    title: 'PaddlePoint9400',
    category: 'Web',
    label: 'Web Platform & Booking System',
    tech: ['PHP', 'JavaScript', 'CSS3', 'MySQL'],
    repo: 'https://github.com/loure01/PaddlePoint9400',
    demo: '',
    summary: 'Dedicated court reservation and sports community web platform built to organize schedules, player sessions, and facility availability.',
    details: [
      'Created interactive court schedule views and streamlined reservation workflows for players and administrators.',
      'Integrated backend validation to prevent overlapping court bookings and maintain accurate time-slot logs.',
      'Designed responsive layouts optimized for both desktop and mobile browsers.'
    ]
  },
  {
    id: 'ipt-final',
    title: 'IPT Final Project',
    category: 'Coursework',
    label: 'Integrative Programming & Technologies',
    tech: ['PHP', 'API Integration', 'JavaScript', 'MySQL'],
    repo: 'https://github.com/loure01/IPT-Final-Project',
    demo: '',
    summary: 'Capstone course system demonstrating modular system integration, structured data exchange, and full-stack CRUD architecture.',
    details: [
      'Applied integrative programming principles to connect frontend interfaces cleanly with backend data services.',
      'Implemented structured authentication, modular code organization, and reliable error handling.',
      'Delivered a complete, documented academic software build meeting full rubric specifications.'
    ]
  },
  {
    id: 'adv-101',
    title: 'ADV-101',
    category: 'Coursework',
    label: 'Advanced Programming Coursework',
    tech: ['JavaScript', 'Algorithms', 'UI Architecture'],
    repo: 'https://github.com/loure01/ADV-101',
    demo: '',
    summary: 'Collection of structured programming exercises, data-handling modules, and interactive logic implementations for ADV-101.',
    details: [
      'Focused on clean control flow, modular function design, and maintainable code structure.',
      'Tested edge cases and refined input/output handling across multiple problem sets.'
    ]
  }
];

export const TOUR_TAKEAWAYS = [
  { id: 'all', label: 'All Photos', company: null, summary: 'Complete 3-day HCDC BSIT industry immersion across Cebu City.' },
  { id: 'mata', label: 'VR & 360° Mapping @ Mata Tech', company: 'Mata', summary: 'Spatial computing, virtual tour architecture, and immersive 3D web experiences.' },
  { id: 'mariosoft', label: 'Enterprise Systems @ Mariosoft', company: 'Mariosoft', summary: 'Client software lifecycle, custom business systems, and production deployment.' },
  { id: 'sansan', label: 'Global Cloud SaaS @ Sansan', company: 'Sansan', summary: 'Agile engineering culture and scalable cloud contact-management infrastructure.' },
  { id: 'cubeworks', label: 'Digital Operations @ Cubeworks', company: 'Cubeworks', summary: 'Modern workspace systems and operational tech workflows.' },
  { id: 'rivan', label: 'Network Infrastructure @ Rivan IT', company: 'Rivan', summary: 'Hands-on routing, server hardware, and enterprise networking readiness.' },
  { id: 'applied', label: 'Simulation & Applied Tech', company: 'Exhibit', summary: 'Scientific visualization at Cebu Planetarium and hardware automation at WATT.' }
];

const T = (id, day, company, title, location, src, description) => ({
  id, day, company, title, location, src, description
});

export const TOUR_PHOTOS = [
  T(1, 'Day 1', 'Mata', 'Mata Technologies Inc.', 'Cebu City • Industry Visit 01', '/images/MATA.jpg', 'Exploring virtual reality, 360° digital mapping, and immersive software solutions during Day 1 of the HCDC Cebu Educational Tour.'),
  T(2, 'Day 1', 'Mata', 'Mata Technologies — Team Session', 'Cebu City • Industry Visit 01', '/images/MATA 2.jpg', 'Industry briefing and technology demonstration with the Mata Technologies development team.'),
  T(3, 'Day 1', 'Mata', 'Mata Technologies — Immersion', 'Cebu City • Industry Visit 01', '/images/MATA 3.jpg', 'Hands-on look at spatial computing and virtual tour platforms built in Cebu.'),
  T(4, 'Day 1', 'Mariosoft', 'Mariosoft Solutions', 'Cebu City • Industry Visit 02', '/images/MARIOSOFT.jpg', 'Learning enterprise software workflows, client system architecture, and real-world IT project delivery at Mariosoft.'),
  T(5, 'Day 2', 'Sansan', 'Sansan Global Development', 'Cebu IT Park • Industry Visit 03', '/images/SANSAN.jpg', 'Inside look at global SaaS engineering culture, cloud-based contact management systems, and agile collaboration.'),
  T(6, 'Day 2', 'Cubeworks', 'Cubeworks', 'Cebu City • Industry Visit 04', '/images/CUBEWORKS.jpg', 'Day 2 company immersion at Cubeworks focusing on modern digital operations and workspace innovation.'),
  T(7, 'Day 3', 'Rivan', 'Rivan IT Cebu', 'Cebu City • Technical Training 05', '/images/RIVAN 1.jpg', 'Hands-on networking, enterprise infrastructure, and technical certification insights at Rivan IT Cebu.'),
  T(8, 'Day 3', 'Rivan', 'Rivan IT — Lab & Systems', 'Cebu City • Technical Training 05', '/images/RIVAN 2.jpg', 'Practical lab walkthrough covering server hardware, routing fundamentals, and industry readiness.'),
  T(9, 'Day 3', 'Rivan', 'Rivan IT — Cohort Session', 'Cebu City • Technical Training 05', '/images/RIVAN 3.jpg', 'Technical training wrap-up and IT career readiness session with Rivan IT instructors.'),
  T(10, 'Day 3', 'Exhibit', 'Cebu Planetarium', 'Cebu City • Educational Immersion', '/images/PLANETARIUM.jpg', 'Interactive astronomy and visualization session exploring projection technology and scientific simulation.'),
  T(11, 'Day 3', 'Exhibit', 'WATT (World of Technology)', 'Cebu City • Tech Exhibit', '/images/WATT.jpg', 'Showcasing applied electronics, automation, and emerging hardware-software integrations.'),
  T(12, 'Free Time', 'Leisure', 'Cebu City Exploration', 'Cebu City • Cultural & Leisure', '/images/CEBU.jpg', 'Exploring Cebu City landmarks and historic spots during the HCDC BSIT educational tour.'),
  T(13, 'Free Time', 'Leisure', 'Cebu Tour — Group Highlights', 'Cebu City • Cultural & Leisure', '/images/CEBU 2.jpg', 'Batch moments across Cebu between company visits and cultural stops.'),
  T(14, 'Free Time', 'Leisure', 'Anjo World Theme Park', 'Minglanilla, Cebu • Cultural & Leisure', '/images/FREE TIME.jpg', 'Batch camaraderie and unwinding after three days of intensive IT company visits across Cebu.'),
  T(15, 'Free Time', 'Leisure', 'Snow World Cebu', 'Minglanilla, Cebu • Cultural & Leisure', '/images/FREE TIME 2.jpg', 'Memorable group moments at Snow World wrapping up the HCDC BSIT Cebu Educational Tour.'),
  T(16, 'Free Time', 'Leisure', 'Cebu Tour — Evening Wrap-Up', 'Cebu • Cultural & Leisure', '/images/FREE TIME 3.jpg', 'Final leisure highlights before heading back to Davao City.')
];

export const THEMES = {
  Indigo: '129 140 248',
  Mint: '52 211 153',
  Rose: '251 113 133',
  Amber: '251 191 36'
};