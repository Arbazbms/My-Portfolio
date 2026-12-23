export interface NavItem {
  label: string;
  fragment: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Education {
  school: string;
  credential: string;
  period: string;
  summary: string;
}

export const profile = {
  name: 'Arbaz',
  role: 'Software Engineer',
  location: 'Bengaluru, Earth🌍· Milky Way 🌌',
  photo: 'arbaz-portrait.jpg',
  heroGif: 'hero-journey.gif',
  heroStill: '/hero-journey-still.jpg',
  roles: ['Software Engineer', 'Shipping Cool Stuff 🚀', 'Full-Stack Developer', 'API Whisperer 🪄', 'Performance Nerd', 'Breaking Complexity', 'Always Learning'],
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  address: 'Your City, India',
  availability: '',
  headline: 'I build reliable software that feels considered.',
  summary:
    '	Human by nature, engineer by choice.',
  taglines: [
    'Basically, I turn coffee, curiosity, and a little bit of debugging into working software. ☕💻',
    'I make computers do cool stuff. Sometimes they cooperate. 😎',
    'Making APIs talk and systems behave. 🪄',
    'Turning complex problems into beautifully simple solutions. 🚀',
    'Building scalable things without scaling the chaos.',
  ],
  about: [
    'Hey! I’m a Software Engineer who loves turning “What if?” into “It’s live!” 🚀 I build things that make technology work smarter — from crafting APIs and connecting systems to creating seamless experiences across the stack.',
    'I’m passionate about solving tricky problems, writing clean and maintainable code, and finding better ways to get things done. Always curious, constantly experimenting, and forever chasing that perfect balance between functionality and simplicity.',
  ],
  nav: [
    { label: 'About', fragment: 'about' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Education', fragment: 'education' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Projects', fragment: 'work' },
  ] satisfies NavItem[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Arbazbms' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arbazbms/' },
    { label: 'Email', href: 'mailto:hello@example.com' },
  ] satisfies SocialLink[],
  skills: [
    {
      title: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      title: 'Frontend',
      items: ['Angular', 'RxJS', 'HTML / SCSS', 'Accessible UI'],
    },
    {
      title: 'Backend & data',
      items: ['Node.js', 'REST APIs', 'PostgreSQL', 'Auth & sessions'],
    },
    {
      title: 'Practice',
      items: ['Git', 'Testing', 'Code review', 'CI-friendly structure'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      name: 'This portfolio',
      description:
        'A production-minded Angular 21 site: standalone components, typed content, responsive layout, and a contact form with validation.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
      href: '#',
    },
    {
      name: 'API-backed dashboard',
      description:
        'Replace this card with a real product: metrics, tables, and filters backed by a typed client and loading/empty/error states.',
      tags: ['Angular', 'RxJS', 'Design'],
    },
    {
      name: 'Internal tooling',
      description:
        'Placeholder for a tool that removed a manual workflow — include the problem, the constraint, and the outcome.',
      tags: ['Full-stack', 'DX'],
    },
  ] satisfies Project[],
  experience: [
    {
      role: 'Software Engineer',
      company: 'Fidelity Investments, Bangalore',
      period: 'August 2022 — Present',
      summary:
        '',
      highlights: [
        'Designed middle-layer APIs that interact with multiple upstream services, orchestrating and managing complex data flows with robust error handling and fault tolerance. Performed business-critical calculations and logic on the aggregated data and consolidated it into a clean, unified response tailored for downstream frontend consumers.',
        'Enhanced API performance through parallel processing and optimization, consistently meeting SLA targets while collaborating with cross-functional teams for seamless integration; optimized Kubernetes pod configurations, CPU and memory allocation based on usage patterns, and fine-tuned backend subscription TPS limits to ensure efficient resource utilization and reliable service performance. Conducted scalability testing (up to 4x traffic) and soak testing to validate system stability, resource efficiency, and performance under sustained peak-load conditions.',
        'Managed the full deployment lifecycle, including code promotion to non-prod and prod environments with thorough validations and no customer impact. Leveraged Splunk for proactive monitoring and debugging of production issues, improving system stability and incident response.',
        'Worked in an agile environment with regular participation in sprint planning, code reviews and production issue resolution. Documented APIs using Swagger and Confluence, managed source code via Git, and handled releases using CI/CD and other standard processes.',
        'Represented the team in presentations to senior leadership, showcasing initiative outcomes, technical decisions and impact, driving visibility and alignment across teams.',
        'Drove requirement discussions with cross-functional teams, gathered and clarified business needs, and collaborated with multiple stakeholders to review API contracts and requirements, align on integration specifications, and ensure seamless communication between dependent services.',
        'Key achievements: Recognized with multiple On-the-Spot and Star of the Month awards for outstanding performance and impact for successfully driving critical initiatives to production',
      ],
    },
    {
      role: 'SDE Intern',
      company: 'Fidelity Investments, Bangalore',
      period: 'January 2022 — June 2022',
      summary:
        'Contributed to the development of the Financial Independence, Retire Early (FIRE) tool using Angular, Node.js and Express.js.',
      highlights: [
        'The tool enables users to model early retirement scenarios by analyzing their savings, spending patterns and investment growth.',
        'Implemented features to calculate Financial Independence (FI) years, helping users estimate the time needed to achieve retirement readiness based on personalized financial data.',
      ],
    },
    {
      role: 'Backend Developer',
      company: 'Olcademy (Startup)',
      period: 'July 2020 — October 2020',
      summary:
        'Contributed to a startup during the third year of engineering, developing RESTful APIs using Node.js and Express.js, with MongoDB and MySQL for database management.',
      highlights: [
        'Collaborated on translating requirements into technical solutions and maintained comprehensive documentation covering business requirements, API specifications, and code implementation.',
      ],
    },
  ] satisfies Experience[],
  educationPhoto: '/graduation.jpg',
  educationPhotoCaption: 'Convocation Day',
  education: [
    {
      school: 'B.M.S. College of Engineering, Bengaluru',
      credential: 'B.E. / B.Tech in Computer Science',
      period: 'Batch of 2022',
      // Blank lines (\n\n) split the text into separate paragraphs on the page.
      summary:
        'A chapter filled with classroom adventures, lab experiments, assignment marathons, last-minute submissions, and deadlines that always seemed closer than expected. 😅\n\n' +
        'Between lectures, group projects, endless debugging, and those “let’s figure this out somehow” moments, I learned to think logically, solve problems, experiment with ideas, and turn concepts into working solutions.\n\n' +
        'Some lessons came from textbooks, some from projects, and a few from errors that took way too long to fix. 😂 But every challenge, collaboration, and little win made the experience worthwhile.\n\n' +
        'A little knowledge, a lot of memories, and countless Ctrl + S moments. 💻',
    },
  ] satisfies Education[],
} as const;
