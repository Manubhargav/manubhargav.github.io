export const HERO = {
  name: "Manu Srirangarajan",
  monogram: "MS",
  role: "Front-end Engineer",
  tagline: "I try making the web an awesome place.",
  resume: "/assets/resume.pdf",
  location: "Seattle, WA",
} as const;

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Manubhargav/", handle: "@Manubhargav", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/manubhargav/", handle: "@manubhargav", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/manubhargav/", handle: "@manubhargav", icon: "instagram" },
  { label: "Twitter / X", href: "https://twitter.com/manubhargav27", handle: "@manubhargav27", icon: "x" },
  { label: "Medium", href: "https://medium.com/@manubhargav", handle: "@manubhargav", icon: "medium" },
] as const;

export const MARQUEE = [
  { label: "Amazon", icon: "amazon", href: "https://www.aboutamazon.com/" },
  { label: "Splunk", icon: "splunk", href: "https://www.splunk.com/" },
  { label: "Cisco", icon: "cisco", href: "https://www.cisco.com/" },
  { label: "Truist", icon: "truist", href: "https://www.truist.com/" },
  { label: "UL", icon: "ul", href: "https://www.ul.com/" },
  { label: "SDSU", icon: "sdsu", href: "https://www.sdsu.edu/" },
  { label: "Udacity", icon: "udacity", href: "https://www.udacity.com/" },
  { label: "VTU Belagavi", icon: "vtu", href: "https://vtu.ac.in/" },
] as const;

export const PROJECTS = [
  {
    id: "depthfield",
    title: "Depthfield",
    subtitle: "Live crypto market microstructure viewer",
    description:
      "A browser instrument for reading real-time order books. WebGL depth heatmap, Canvas price ladder, L3 queue, cross-venue checks, and feed-integrity telemetry. No account or key.",
    tech: ["TypeScript", "React", "Vite", "WebGL", "Canvas 2D", "Tailwind CSS", "Zustand", "Vitest"],
    link: "https://depthfield-two.vercel.app/",
    repo: "https://github.com/Manubhargav/depthfield",
    shots: [
      { src: "/projects/depthfield-hero.png", caption: "Live market scanner" },
      { src: "/projects/depthfield-live.png", caption: "BTC-USD live book and studies" },
    ],
  },
  {
    id: "mini-figma",
    title: "Mini Figma",
    subtitle: "Collaborative whiteboard with live cursors",
    description:
      "A collaborative canvas for drawing shapes, text, and freehand strokes with live teammate cursors, undo/redo, layer controls, and PNG/SVG export. Built as a portfolio study in real-time state.",
    tech: ["React", "TypeScript", "Konva.js", "Supabase Realtime", "Zustand", "Tailwind CSS", "shadcn/ui"],
    link: "https://mini-figma-teal.vercel.app/",
    repo: "https://github.com/Manubhargav/mini-figma",
    shots: [
      { src: "/projects/mini-figma-hero.png", caption: "Landing and live demo" },
      { src: "/projects/mini-figma-canvas.png", caption: "Collaborative canvas with tools" },
    ],
  },
  {
    id: "boardly",
    title: "Boardly",
    subtitle: "Real-time collaborative Kanban board",
    description:
      "Drag-and-drop Kanban board with live multi-user collaboration, built with React, TypeScript, Vite, Tailwind CSS, Firebase, Zustand, and @dnd-kit.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase", "Zustand", "@dnd-kit"],
    link: "https://boardly-henna.vercel.app",
    repo: "https://github.com/Manubhargav/boardly",
    shots: [
      { src: "/projects/boardly-hero.png", caption: "Landing and live demo" },
      { src: "/projects/boardly-board.png", caption: "Kanban board, drag and drop" },
    ],
  },
  {
    id: "namma-metro",
    title: "Namma Metro Map",
    subtitle: "Interactive Bengaluru metro map",
    description:
      "An interactive map of Bengaluru's operational Metro Rapid Transit, built with JavaScript, jQuery, Knockout JS, and Leaflet.js.",
    tech: ["JavaScript", "jQuery", "Knockout JS", "Leaflet.js"],
    link: "https://manubhargav.github.io/NammaMetroMap/",
    repo: "https://github.com/Manubhargav/NammaMetroMap",
    shots: [
      { src: "/projects/namma-metro-map.png", caption: "Interactive metro map" },
      { src: "/projects/namma-metro.png", caption: "Metro lines and stations" },
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Front-end Engineer",
    company: "Amazon",
    location: "Seattle, WA",
    period: "Nov 2024 - Present",
    summary:
      "I lead frontend work on a security incident response platform serving 5,000+ users, and engineer the Python APIs and AWS services behind it.",
    highlights: ["5,000+ users", "40% faster investigations", "60% Lift score gain"],
    stack: ["React", "TypeScript", "Vite", "Python", "Flask", "AWS", "TanStack Query"],
  },
  {
    role: "Software Engineer",
    company: "Splunk",
    location: "San Jose, CA",
    period: "Jun 2023 - Oct 2024",
    summary:
      "I built a shared component library used by four product teams and shipped real-time security dashboards with WebSocket data.",
    highlights: ["4 teams", "30% less build time", "98% acceptance"],
    stack: ["React", "TypeScript", "Storybook", "Jest", "Cypress", "WebSockets"],
  },
  {
    role: "Senior Software Engineer",
    company: "Truist Financial (via Infosys)",
    location: "Bangalore, India",
    period: "Feb 2017 - Jun 2021",
    summary:
      "I delivered an enterprise financial platform handling millions of daily transactions and mentored seven engineers over four years.",
    highlights: ["10M+ daily transactions", "99.95% uptime", "7 engineers mentored"],
    stack: ["Angular", "TypeScript", "Java Spring Boot", "Node.js", "RxJS"],
  },
  {
    role: "Engineering Intern",
    company: "UL (Underwriters Laboratories)",
    location: "Bangalore, India",
    period: "2016",
    summary:
      "Developed a decoupled Step Functions solution for UL fire safety inspectors to run building-code inspections and flag non-compliance inside building parts.",
    highlights: ["AWS Step Functions", "Fire safety inspections"],
    stack: ["AWS Step Functions", "Building-code compliance"],
  },
] as const;

export const EDUCATION = [
  { role: "Master of Science, Computer Science", company: "San Diego State University", location: "San Diego, CA", period: "Aug 2021 - May 2023" },
  { role: "Front-End Web Developer Nanodegree", company: "Udacity", location: "Online", period: "2017" },
  { role: "Bachelor of Engineering, Information Science", company: "Visvesvaraya Technological University, Belagavi", location: "India", period: "Sep 2012 - Jun 2016" },
] as const;

export const GALLERY = [
  { id: "01", src: "/projects/depthfield-hero.png", caption: "Depthfield", tall: true },
  { id: "n1", note: "Shipping real-time interfaces since 2017." },
  { id: "02", src: "/projects/mini-figma-hero.png", caption: "Mini Figma", tall: false },
  { id: "03", src: "/projects/boardly-hero.png", caption: "Boardly", tall: true },
  { id: "n2", note: "Obsessed with motion, state and the details in between." },
  { id: "06", src: "/projects/namma-metro-map.png", caption: "Namma Metro", tall: false },
] as const;

export const TIMELINE = [
  {
    year: "1995",
    numericYear: 1995,
    kicker: "The beginning",
    title: "Born in India",
    summary: "The start of the journey that eventually led to a career in software engineering and web craft.",
    skills: ["Curiosity", "Logic", "Foundations"],
    events: [],
  },
  {
    year: "2005",
    numericYear: 2005,
    kicker: "Formative years",
    title: "Boarding school at JNV (CBSE)",
    summary: "Selected for Jawahar Navodaya Vidyalaya, a residential school environment that fostered independence, curiosity, and disciplined problem-solving.",
    skills: ["Mathematics", "Physics", "Computer Science"],
    events: [
      {
        period: "2005 - 2012",
        title: "Residential Schooling (CBSE)",
        place: "Jawahar Navodaya Vidyalaya",
        description: "Intensive science education, early programming interest, and CBSE graduation.",
      },
    ],
  },
  {
    year: "2012",
    numericYear: 2012,
    kicker: "Undergraduate degree",
    title: "Bachelor's at VTU Belagavi",
    summary: "Commenced Bachelor of Engineering in Information Science at Visvesvaraya Technological University, Belagavi, diving deep into computer science fundamentals.",
    skills: ["C/C++", "Java", "Data Structures", "Algorithms", "Databases"],
    events: [
      {
        period: "Sep 2012 - Jun 2016",
        title: "Bachelor of Engineering, Information Science",
        place: "Visvesvaraya Technological University, Belagavi",
        description: "Built the computer science and software engineering foundation for the work that followed.",
      },
    ],
  },
  {
    year: "2016",
    numericYear: 2016,
    kicker: "Graduation & first role",
    title: "Graduation + UL Internship in Gurgaon",
    summary: "Graduated with an engineering degree and joined Underwriters Laboratories (UL) in Gurgaon as an engineering intern, architecting decoupled cloud inspection workflows.",
    skills: ["AWS Step Functions", "Cloud Architecture", "JavaScript", "Python"],
    events: [
      {
        period: "2016",
        title: "Engineering Intern",
        place: "UL (Underwriters Laboratories) · Gurgaon, India",
        description: "Developed a decoupled Step Functions solution for UL fire safety inspectors to run building-code inspections and flag non-compliance inside building parts.",
      },
    ],
  },
  {
    year: "2017",
    numericYear: 2017,
    kicker: "Enterprise scale",
    title: "Senior Engineer for Truist (via Infosys)",
    summary: "Delivered an enterprise financial platform handling millions of daily transactions and mentored seven engineers over four years in Bangalore.",
    skills: ["Angular", "TypeScript", "Java Spring Boot", "RxJS", "Microservices"],
    events: [
      {
        period: "Feb 2017 - Jun 2021",
        title: "Senior Software Engineer",
        place: "Truist Financial (via Infosys) · Bangalore, India",
        description: "Delivered high-throughput banking systems with 99.95% uptime and mentored junior engineers.",
      },
    ],
  },
  {
    year: "2021",
    numericYear: 2021,
    kicker: "Graduate school in US",
    title: "MS in Computer Science at SDSU",
    summary: "Moved to the United States to pursue a Master of Science in Computer Science at San Diego State University, focusing on modern distributed systems and frontend architecture.",
    skills: ["React", "TypeScript", "Distributed Systems", "Vite", "Zustand"],
    events: [
      {
        period: "Aug 2021 - May 2023",
        title: "Master of Science, Computer Science",
        place: "San Diego State University · San Diego, CA",
        description: "Advanced graduate study in algorithms, distributed systems, and real-time web applications.",
      },
    ],
  },
  {
    year: "2022",
    numericYear: 2022,
    kicker: "Silicon Valley internship",
    title: "Software Engineer Intern at Splunk",
    summary: "Spent the summer in San Jose building UI component libraries and observability dashboards for enterprise product teams.",
    skills: ["React", "TypeScript", "Design Systems", "Storybook", "Jest"],
    events: [
      {
        period: "Jun 2022 - Aug 2022",
        title: "Software Engineer Intern",
        place: "Splunk · San Jose, CA",
        description: "Contributed reusable UI components and automated testing suites for security monitoring products.",
      },
    ],
  },
  {
    year: "2023",
    numericYear: 2023,
    kicker: "Master's complete & full-time",
    title: "Graduate Masters + Join Splunk Full-Time",
    summary: "Graduated with MS in Computer Science from SDSU and returned to Splunk full-time in San Jose, scaling the shared design system across four product teams.",
    skills: ["React", "TypeScript", "WebSockets", "Cypress", "Storybook", "Performance"],
    events: [
      {
        period: "Jun 2023 - Oct 2024",
        title: "Software Engineer",
        place: "Splunk · San Jose, CA",
        description: "Built shared component library used by four product teams, cut build times by 30%, and shipped WebSocket dashboards.",
      },
    ],
  },
  {
    year: "2024",
    numericYear: 2024,
    kicker: "Seattle & Amazon",
    title: "Joined Amazon in Seattle",
    summary: "Moved to Seattle in November 2024 and joined Amazon as a Front-end Engineer, leading interfaces and Python services for security incident response.",
    skills: ["React", "TypeScript", "Python", "Flask", "AWS", "TanStack Query"],
    events: [
      {
        period: "Nov 2024 - Present",
        title: "Front-end Engineer",
        place: "Amazon · Seattle, WA",
        description: "Leading frontend on a security incident response platform serving 5,000+ users, building Python APIs and AWS cloud services.",
      },
    ],
  },
] as const;
