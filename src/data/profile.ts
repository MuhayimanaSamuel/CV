export interface SkillGroup {
  id: 'cybersecurity' | 'data-science' | 'fullstack';
  index: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  description: string;
  architectureSummary: string;
  capabilities: string[];
  stack: string[];
  repoUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export const PROFILE = {
  name: 'Muhayimana Samuel',
  headline:
    'Chief Information Security Officer (CISO) at Orlabs Tech Industries | Cybersecurity & Python Pentesting | Data Scientist & Full-Stack Developer',
  shortRole: 'Chief Information Security Officer (CISO) at Orlabs Tech Industries',
  location: 'Kigali, Rwanda',
  education: {
    credential: 'Graduate in Software Development',
    institution: 'APADE Secondary School',
    location: 'Kigali, Rwanda',
  },
  executiveSummary: [
    'As Chief Information Security Officer (CISO) at Orlabs Tech Industries, I lead enterprise security strategy, governance, and resilient engineering across modern software infrastructures. Grounded in a strong foundation as a Software Development graduate from APADE secondary school in Kigali, Rwanda, my work bridges executive risk management with hands-on technical execution.',
    'Beyond security leadership and offensive penetration testing with Python, I build data-driven machine learning workflows and production full-stack web applications. Whether auditing critical attack surfaces, modeling complex datasets, or shipping end-to-end React, Next.js, and Node.js systems, my focus remains clear: engineering technology that is secure by design, measurable, and built to scale.',
  ],
  heroImage: '/assets/aistudio/Classic_Black-and-White_Studio_Portrait_0aa569ec.png',
  heroImageAlt: 'Monochrome studio portrait of Muhayimana Samuel',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cybersecurity',
    index: '01',
    title: 'Cybersecurity & Leadership',
    summary:
      'Executive security governance paired with hands-on offensive assessment and resilient architecture.',
    skills: [
      'CISO Strategy',
      'Risk Management',
      'Security Auditing',
      'Penetration Testing with Python',
      'Vulnerability Assessment',
      'Secure SDLC',
    ],
  },
  {
    id: 'data-science',
    index: '02',
    title: 'Data Science, Analysis & ML',
    summary:
      'Turning raw operational and security telemetry into structured insights and predictive models.',
    skills: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Data Analysis & Visualization',
      'Machine Learning',
    ],
  },
  {
    id: 'fullstack',
    index: '03',
    title: 'Full-Stack Web Development',
    summary:
      'End-to-end web engineering from responsive modern interfaces to structured server runtimes.',
    skills: [
      'JavaScript (ES6+)',
      'React.js',
      'Next.js',
      'Express.js',
      'Node.js',
      'HTML5',
      'Tailwind CSS',
    ],
  },
];

export const FEATURED_PROJECT: ProjectDetail = {
  id: 'vulnsight',
  title: 'VulnSight',
  category: 'Cybersecurity · Python · Vulnerability Assessment',
  description:
    'A Python-based cybersecurity and vulnerability assessment tool engineered to streamline reconnaissance, surface hidden misconfigurations, and deliver clear, actionable audit findings for security teams.',
  architectureSummary:
    'Built in Python with modular scanning routines, VulnSight automates target inspection, service fingerprinting, and structured vulnerability reporting—empowering practitioners to identify exposure risks early within a Secure SDLC.',
  capabilities: [
    'Automated reconnaissance and target surface mapping in Python',
    'Modular vulnerability detection and security configuration checks',
    'Structured audit output tailored for remediation prioritization',
  ],
  stack: ['Python', 'Cybersecurity', 'Penetration Testing', 'Vulnerability Assessment'],
  repoUrl: 'https://github.com/MuhayimanaSamuel/vulnsight',
  imageUrl: '/src/assets/images/project_vulnsight_preview_1796988878014.jpg',
  imageAlt:
    'VulnSight vulnerability assessment dashboard displaying target scan progress, severity metrics, service port inspection, and reconnaissance logs',
};

export const KORYNX_PROJECT: ProjectDetail = {
  id: 'korynx',
  title: 'KORYNX',
  category: 'Full-Stack · Project Management · Real-Time Collaboration',
  description:
    'A collaborative project management and real-time Kanban workspace application designed to help teams organize tasks, track sprint progress, and coordinate workflows smoothly across shared boards.',
  architectureSummary:
    'KORYNX enables teams to plan, prioritize, and deliver work through responsive Kanban boards with instant updates and live team presence—providing a streamlined workspace for day-to-day task coordination and progress tracking.',
  capabilities: [
    'Interactive drag-and-drop Kanban boards for task and sprint tracking',
    'Live team presence and real-time board updates across collaborators',
    'Structured workspace organization with configurable team permissions',
  ],
  stack: ['Full-Stack', 'Project Management', 'Real-Time Collaboration', 'Kanban Workflows'],
  repoUrl: 'https://github.com/MuhayimanaSamuel/KORYNX',
  imageUrl: '/src/assets/images/project_korynx_preview_1796988881088.jpg',
  imageAlt:
    'KORYNX collaborative Kanban workspace displaying drag-and-drop task columns, progress tracking, and live team presence',
};

export const FEATURED_PROJECTS: ProjectDetail[] = [FEATURED_PROJECT, KORYNX_PROJECT];

export const UPCOMING_INITIATIVES = [
  {
    domain: 'Data Science & ML',
    focus: 'Applied analytics pipelines with Pandas, NumPy, Matplotlib, and anomaly detection models.',
  },
  {
    domain: 'Full-Stack Engineering',
    focus: 'Production Next.js, React, Express.js, and Node.js web platforms designed with Secure SDLC.',
  },
  {
    domain: 'Security Tooling',
    focus: 'Extended Python pentesting utilities and automated auditing modules.',
  },
];

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'samuelmuhayimana001@gmail.com',
    href: 'mailto:samuelmuhayimana001@gmail.com',
    copyValue: 'samuelmuhayimana001@gmail.com',
    external: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    displayValue: '+250 794 489 874',
    href: 'https://wa.me/250794489874',
    copyValue: '+250 794 489 874',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/MuhayimanaSamuel',
    href: 'https://github.com/MuhayimanaSamuel',
    copyValue: 'https://github.com/MuhayimanaSamuel',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: '@0x_m.samuel',
    href: 'https://www.instagram.com/0x_m.samuel?knvt=czFzNjJuMXM1dDdh',
    copyValue: 'https://www.instagram.com/0x_m.samuel?knvt=czFzNjJuMXM1dDdh',
    external: true,
  },
];

export const OFF_THE_CLOCK = {
  title: 'Off the Clock',
  lead: "When I'm not in the terminal:",
  items: [
    {
      label: 'Currently tinkering with',
      value: 'Neural networks & automated recon scripts',
    },
    {
      label: 'Fuel',
      value: 'Strong coffee & late-night coding playlists',
    },
    {
      label: 'Home base',
      value: 'Kigali, Rwanda',
    },
    {
      label: 'Always down to chat about',
      value: 'AppSec, Python automation, or new startup ideas',
    },
  ],
  offScreenLabel: 'Off-screen interests',
  offScreenInterests: ['Basketball', 'Football', 'Card Games', 'Gaming', 'Reading Books'],
};

export const CASUAL_CONTACT_COPY = {
  headline: 'Got an idea, a security question, or just want to say hi?',
  body: "My inbox is always open. Shoot me a message or check out what I'm building on GitHub.",
};

