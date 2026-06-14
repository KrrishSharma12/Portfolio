import swayam from '/assets/proj-swayam.jpg'
import urlShortener from '/assets/proj-url-shortener.jpg'
import githubFinder from '/assets/proj-github-finder.jpg'
import locationTracker from '/assets/proj-location-tracker.jpg'
import careerLens from '/assets/proj-careerlens.jpg'
export const PROJECTS = [
  {
    title: 'Swayam — College Fest Website',
    img: swayam,
    badges: ['Live', 'Team Project'],
    desc: 'Built in a 4-person team — a full event platform for the college fest with registrations, event listings, and Razorpay payment integration. PostgreSQL via Supabase for auth and data storage.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Razorpay', 'CSS'],
    links: [
      { label: 'Live Site', url: 'https://swayammvjce.cc', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { label: 'GitHub', url: 'https://github.com/KrrishSharma12/Swayam', icon: 'fa-brands fa-github' },
    ],
  },
  {
    title: 'CareerLens — AI Career Assistant',
    img: careerLens,
    badges: ['Live','AI-Powered'],
    desc: 'End-to-end AI platform: upload resume + paste job description → get match score, skill gaps, learning roadmap, and tailored interview Q&A — all powered by Gemini API with prompt engineering.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'SCSS'],
    links: [
            { label: 'Live Site', url: 'https://career-lens-bykrish.vercel.app/login', icon: 'fa-solid fa-arrow-up-right-from-square' },

      { label: 'GitHub', url: 'https://github.com/KrrishSharma12/CareerLens', icon: 'fa-brands fa-github' },
    ],
  },
  {
    title: 'URL Shortener',
     img: urlShortener,
    badges: ['Live','Full Stack'],
    desc: 'Production-style URL shortener with custom aliases, link expiry, and per-user dashboards. JWT auth, Redux Toolkit for state, TanStack Query for intelligent server cache.',
    stack: ['React', 'Redux Toolkit', 'TanStack Query', 'Node.js', 'MongoDB', 'JWT'],
    links: [
      { label: 'Live Site', url: 'https://snipl.vercel.app/', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { label: 'GitHub', url: 'https://github.com/KrrishSharma12/NanoURL', icon: 'fa-brands fa-github' },
    ],
  },
  {
    title: 'Real-Time Location Tracker',
    img: locationTracker,
    badges: ['Live','Real-Time'],
    desc: 'Live GPS tracking with WebSockets (Socket.IO). Multiple clients push coordinates to a shared Leaflet map in real time — no polling, fully event-driven architecture.',
    stack: ['Node.js', 'Socket.IO', 'Leaflet.js', 'Express', 'EJS'],
    links: [
       { label: 'Live Site', url: 'https://trackit-real-time-location-tracker.onrender.com', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { label: 'GitHub', url: 'https://github.com/KrrishSharma12/TrackIt-Real-Time-Location-Tracker', icon: 'fa-brands fa-github' },
    ],
  },
  {
    title: 'GitHub Profile Finder',
    img: githubFinder,
    badges: ['Live', 'API'],
    desc: 'Search any GitHub username and view avatar, bio, public repos, and follower stats. Clean React UI with proper error handling for invalid or private accounts.',
    stack: ['React', 'GitHub API', 'Fetch'],
    links: [
      { label: 'Live Demo', url: 'https://github-profile-finder-bykrish.vercel.app', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { label: 'GitHub', url: 'https://github.com/KrrishSharma12/Github-ProfileFinder', icon: 'fa-brands fa-github' },
    ],
  },
];

export const SKILLS = {
  Languages: ['JavaScript ES6+', 'TypeScript', 'Java', 'Python', 'C', 'C++'],
  Frontend: ['React.js', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'SCSS', 'HTML5', 'CSS3'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Socket.IO', 'Middleware'],
  Database: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Supabase'],
  'AI / APIs': ['Gemini API', 'Prompt Engineering', 'Razorpay', 'GitHub API', 'Leaflet Maps'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render'],
};

export const TYPED_STRINGS = [
  'Full Stack Developer',
  'AI App Builder',
  'Backend Engineer',
  'Problem Solver',
];

export const QUALIFICATION = [
  {
    date: '2023 – 2027',
    title: 'B.E. Computer Science',
    sub: 'MVJ College of Engineering, Bengaluru · CGPA 8.77',
  },
  {
    date: '2024 – 2025',
    title: 'Full Stack Web Development',
    sub: '30DaysCoding',
  },
  {
    date: '2024 – 2025',
    title: 'Frontend Development',
    sub: '30DaysCoding',
  },
  {
    date: '2025',
    title: 'Hackathon Participant × 2',
    sub: 'Built & demoed full-stack prototypes under time pressure',
  },
];

export const SERVICES = [
  {
    icon: 'fa-solid fa-code',
    title: 'Full Stack Development',
    desc: 'End-to-end web apps — React frontends, Node.js APIs, MongoDB/PostgreSQL databases, and cloud deployment.',
    list: ['Responsive UI with React', 'REST API Design', 'Database Modeling', 'Deployment on Vercel / Render'],
  },
  {
    icon: 'fa-solid fa-robot',
    title: 'AI Integration',
    desc: 'Embedding AI capabilities into web products using Gemini and OpenAI-style APIs with thoughtful prompt engineering.',
    list: ['Prompt Engineering', 'AI-powered dashboards', 'Resume / text analysis', 'Custom AI workflows'],
  },
  {
    icon: 'fa-solid fa-layer-group',
    title: 'Backend & APIs',
    desc: 'Scalable backend services with proper auth, validation, and MVC-style architecture ready for production.',
    list: ['JWT Authentication', 'Protected API Routes', 'Real-Time with WebSockets', 'Payment Integrations'],
  },
];

export const CONTACT = [
  { icon: 'fa-regular fa-envelope', label: 'Email', value: 'krishsharma1842@gmail.com', href: 'mailto:krishsharma1842@gmail.com' },
  { icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn', value: 'Krish Sharma', href: 'https://www.linkedin.com/in/krish-sharma-47126b325' },
  { icon: 'fa-brands fa-github', label: 'GitHub', value: 'KrrishSharma12', href: 'https://github.com/KrrishSharma12' },
  { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'Bengaluru, India', href: '#' },
];
