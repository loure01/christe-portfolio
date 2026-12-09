export const PROFILE = {
  name: 'Christe Mae Castillon',
  role: 'BSIT Student',
  school: 'Holy Cross of Davao College, Inc.',
  location: 'Davao City, Philippines',
  github: 'https://github.com/loure01',
  githubHandle: '@loure01',
  bio: 'I’m a Bachelor of Science in Information Technology student at Holy Cross of Davao College with hands-on experience creating full-stack PHP web applications, native Kotlin mobile apps, and responsive web interfaces. I focus on pairing clean software architecture with thoughtful, user-centered design.',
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
      level: 'Tertiary',
      period: '2024 – Present',
      degree: 'Bachelor of Science in Information Technology (BSIT)',
      program: 'Bachelor of Science in Information Technology',
      institution: 'Holy Cross of Davao College, Inc.',
      location: 'Sta. Ana Ave., 8000 Davao City',
      highlights: 'Focus on Web & Mobile Application Development, Database Management, and Integrative Programming.'
    },
    {
      level: 'Senior High School',
      period: '2021 – 2023',
      degree: 'Senior High School',
      institution: 'Rizal Memorial Colleges Inc.',
      location: 'RMC Buildings, Lopez Jaena Street & F. Torres Street, Poblacion District, Davao City, 8000',
      highlights: ''
    },
    {
      level: 'Junior High School',
      period: '2017 – 2020',
      degree: 'Junior High School',
      institution: 'Davao City National High School',
      location: 'F. Torres Street, Poblacion District, Davao City, 8000',
      highlights: ''
    },
    {
      level: 'Elementary',
      period: '2011 – 2017',
      degree: 'Elementary',
      institution: 'Kapitan Tomas Monteverde Sr. Central Elementary School',
      location: 'Ponciano Street (C. Bangoy Street), Poblacion District, Davao City, 8000',
      highlights: ''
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
    id: 'hawak-mo-ang-beat',
    title: 'HAWAK MO ANG BEAT',
    category: 'Group',
    label: 'Group Project',
    tech: ['Git & GitHub'],
    repo: 'https://github.com/rasce-chan/HAWAK-MO-ANG-BEAT',
    demo: '',
    summary: 'A group project built together with my classmates, developed and shared through a single GitHub repository.',
    details: [
      'Worked as part of a team, sharing code and project files through one collaborative GitHub repository.',
      'Open the repository to see the full source code, files, and project documentation.'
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
  T(17, 'Day 1', 'Mariosoft', 'Mariosoft Solutions — Open Forum', 'Cebu City • Industry Visit 02', '/images/MARIOSOFT2.jpg', 'Open forum moment during the Mariosoft Solutions educational tour, where the batch shared questions and takeaways.'),
  T(5, 'Day 2', 'Sansan', 'Sansan Global Development', 'Cebu IT Park • Industry Visit 03', '/images/SANSAN.jpg', 'Inside look at global SaaS engineering culture, cloud-based contact management systems, and agile collaboration.'),
  T(6, 'Day 2', 'Cubeworks', 'Cubeworks', 'Cebu City • Industry Visit 04', '/images/CUBEWORKS.jpg', 'Day 2 company immersion at Cubeworks focusing on modern digital operations and workspace innovation.'),
  T(7, 'Day 3', 'Rivan', 'Rivan IT Cebu', 'Cebu City • Technical Training 05', '/images/RIVAN 1.jpg', 'Hands-on networking, enterprise infrastructure, and technical certification insights at Rivan IT Cebu.'),
  T(8, 'Day 3', 'Rivan', 'Rivan IT — Lab & Systems', 'Cebu City • Technical Training 05', '/images/RIVAN 2.jpg', 'Practical lab walkthrough covering server hardware, routing fundamentals, and industry readiness.'),
  T(9, 'Day 3', 'Rivan', 'Rivan IT — Cohort Session', 'Cebu City • Technical Training 05', '/images/RIVAN 3.jpg', 'Technical training wrap-up and IT career readiness session with Rivan IT instructors.'),
  T(10, 'Day 3', 'Exhibit', 'Cebu Planetarium', 'Cebu City • Educational Immersion', '/images/PLANETARIUM.jpg', 'Interactive astronomy and visualization session exploring projection technology and scientific simulation.'),
  T(11, 'Day 3', 'Exhibit', 'WATT (World of Technology)', 'Cebu City • Tech Exhibit', '/images/WATT.jpg', 'Showcasing applied electronics, automation, and emerging hardware-software integrations.'),
  T(12, 'Free Time', 'Leisure', 'Touchdown in Cebu', 'Cebu City • Arrival', '/images/CEBU.jpg', 'Just landed in Cebu City, the start of the HCDC BSIT educational tour.'),
  T(13, 'Free Time', 'Leisure', 'Cebu Tour — Group Highlights', 'Cebu City • Cultural & Leisure', '/images/CEBU 2.jpg', 'Batch moments across Cebu between company visits and cultural stops.'),
  T(14, 'Free Time', 'Leisure', 'Anjo World Theme Park', 'Minglanilla, Cebu • Cultural & Leisure', '/images/FREE TIME.jpg', 'Batch camaraderie and unwinding after three days of intensive IT company visits across Cebu.'),
  T(15, 'Free Time', 'Leisure', 'Snow World Cebu', 'Minglanilla, Cebu • Cultural & Leisure', '/images/FREE TIME 2.jpg', 'Memorable group moments at Snow World wrapping up the HCDC BSIT Cebu Educational Tour.'),
  T(16, 'Free Time', 'Leisure', 'Cebu Tour — Evening Wrap-Up', 'Cebu • Cultural & Leisure', '/images/FREE TIME 3.jpg', 'Final leisure highlights before heading back to Davao City.')
];

/* ✏️ TOUR JOURNAL
   Each day has stops. `photos` are ids from TOUR_PHOTOS, `story` is written
   from my point of view in simple words. Edit any sentence you like. */
export const JOURNAL = [
  {
    day: 'Day 1',
    headline: 'Mata Technologies & Mariosoft Solutions',
    stops: [
      {
        name: 'Mata Technologies Inc.',
        place: 'Cebu City • Industry Visit 01',
        photos: [1, 2, 3],
        story: [
          'I explored virtual reality, 360° mapping, and immersive software here.',
          'It was amazing to see how software can make people feel like they are standing inside a place, even from far away.'
        ]
      },
      {
        name: 'Mariosoft Solutions',
        place: 'Cebu City • Industry Visit 02',
        photos: [4, 17],
        story: [
          'I learned how a software company builds systems for its clients, from the first idea until it is finished.',
          'Seeing real IT projects up close helped me understand what working in this field is like. We also had an open forum with the team.'
        ]
      }
    ]
  },
  {
    day: 'Day 2',
    headline: 'Sansan Global Development & Cubeworks',
    stops: [
      {
        name: 'Sansan Global Development',
        place: 'Cebu IT Park • Industry Visit 03',
        photos: [5],
        story: [
          'I got an inside look at how a global software company works.',
          'I learned about cloud-based tools for managing contacts, and how the team stays on the same page through agile teamwork.'
        ]
      },
      {
        name: 'Cubeworks',
        place: 'Cebu City • Industry Visit 04',
        photos: [6],
        story: [
          'I saw how a modern workplace runs its daily digital operations.',
          'The way their space and systems work together gave me new ideas about what a good work environment can look like.'
        ]
      }
    ]
  },
  {
    day: 'Day 3',
    headline: 'Rivan IT Cebu, Cebu Planetarium & WATT',
    stops: [
      {
        name: 'Rivan IT Cebu',
        place: 'Cebu City • Technical Training 05',
        photos: [7, 8, 9],
        story: [
          'This day was very hands-on. I learned about networking, server hardware, and the basics of routing.',
          'I also got tips about IT certifications and how to get ready for a career in IT.'
        ]
      },
      {
        name: 'Cebu Planetarium',
        place: 'Cebu City • Educational Immersion',
        photos: [10],
        story: [
          'I saw how astronomy and science are shown through projection technology and simulations.',
          'It showed me that technology is not only for apps and websites, it can also help people see space.'
        ]
      },
      {
        name: 'WATT (World of Technology)',
        place: 'Cebu City • Tech Exhibit',
        photos: [11],
        story: [
          'I saw electronics, automation, and gadgets that mix hardware and software.',
          'It reminded me that code can also make real machines work.'
        ]
      }
    ]
  },
  {
    day: 'Free Time',
    headline: 'Landing in Cebu & leisure stops',
    stops: [
      {
        name: 'Touchdown in Cebu',
        place: 'Cebu City • Arrival',
        photos: [12, 13],
        story: ['We had just landed in Cebu City and the trip had officially started. I was excited for the days ahead.']
      },
      {
        name: 'Anjo World & Snow World',
        place: 'Minglanilla, Cebu • Cultural & Leisure',
        photos: [14, 15],
        story: ['After three busy days of company visits, we finally got to relax with the batch. It was a fun way to end the trip together.']
      },
      {
        name: 'Evening Wrap-Up',
        place: 'Cebu • Cultural & Leisure',
        photos: [16],
        story: ['These were our last moments in Cebu before heading back to Davao City. I left with new knowledge and a lot of ideas for my own projects.']
      }
    ]
  }
];

/* ✏️ CERTIFICATES — put the image in public/images/ and match the file name here */
export const CERTIFICATES = [
  { id: 'cebu-tour', title: 'Cebu Educational Tour Certificate', issuer: 'HCDC BSIT Educational Tour', src: '/images/CERTIFICATE.jpg' }
];

export const THEMES = {
  Indigo: '129 140 248',
  Mint: '52 211 153',
  Rose: '251 113 133',
  Amber: '251 191 36'
};