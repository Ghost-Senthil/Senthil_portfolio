export interface SkillItem {
  id: string;
  name: string;
  category: 'technical' | 'office';
  levelLabel: string;
  summary: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: 'ai-ml' | 'web';
  categoryLabel: string;
  /** Set to 'coming-soon' for placeholder cards; omit or set to 'completed' for published projects */
  status?: 'coming-soon' | 'completed';
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  image: string;
  imageAlt: string;
  codeSnippet: string;
  /** Leave empty ("") until you have a live repository URL to avoid placeholder links */
  repoUrl: string;
  /** Leave empty ("") until you have a live deployed demo URL */
  demoUrl: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  coursework: string[];
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  mode: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    kicker: string;
    headline: string;
    subheadline: string;
    location: string;
    availability: string;
    focusArea: string;
    coreStack: string;
    educationSummary: string;
    heroImage: string;
    heroImageAlt: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  contact: {
    heading: string;
    subheading: string;
    /** Set your real email address here */
    email: string;
    /** Set your real LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-handle) */
    linkedinUrl: string;
    /** Set your real GitHub profile URL (e.g. https://github.com/your-handle) */
    githubUrl: string;
    /** Optional personal website or X/Twitter URL */
    xUrl: string;
  };
  skills: SkillItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  internships: InternshipItem[];
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Senthilnathan S',
    role: 'Student and Aspiring AI/ML Developer',
    kicker: 'Student · Aspiring AI/ML Developer',
    headline: 'Passionate about learning Python, Artificial Intelligence and Machine Learning.',
    subheadline:
      "I'm Senthilnathan, a third-year B.Sc. IT student. I have basic knowledge of Python and familiarity with MS Word, MS Excel, and MS PowerPoint. I'm passionate about learning new technologies, especially Artificial Intelligence and Machine Learning, and continuously improving my technical knowledge.",
    location: 'India',
    availability: 'Open to AI/ML Internships',
    focusArea: 'Machine Learning & AI',
    coreStack: 'Python (Basic) · MS Word · MS Excel · MS PowerPoint',
    educationSummary: 'Information Technology Student',
    heroImage: '/src/assets/images/hero_neural_sculpture_1796216267132.jpg',
    heroImageAlt:
      'Abstract dark obsidian and brushed metal neural lattice sculpture with subtle blue and violet rim lighting',
  },
  about: {
    heading: '',
    paragraphs: [
      "I'm Senthilnathan S, a third-year B.Sc Information Technology student with basic knowledge of Python and Microsoft Office tools. I'm passionate about learning new technologies and building my career in the IT industry.",
    ],
    highlights: [
      { label: '1. Education', value: 'B.Sc Information Technology – 3rd Year' },
      { label: '2. Technical Skills', value: 'Basic Python' },
      { label: '3. Microsoft Office', value: 'MS Word, MS Excel, MS PowerPoint' },
      { label: '4. Career Interest', value: 'Artificial Intelligence and Machine Learning' },
      {
        label: '5. Career Goal',
        value: 'To develop my technical knowledge and build a career in the IT industry.',
      },
    ],
  },
  contact: {
    heading: 'Let us connect and collaborate.',
    subheading:
      'Whether you have an internship opportunity, a machine learning project idea, or want to discuss AI engineering, feel free to reach out directly.',
    email: 'chitra102000@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/senthil-nathan-82b238326/',
    githubUrl: 'https://github.com/Ghost-Senthil',
    xUrl: '',
  },
  skills: [
    {
      id: 'python',
      name: 'Python (Basic)',
      category: 'technical',
      levelLabel: 'Basic Level',
      summary:
        'Basic Python programming knowledge including core syntax, variables, loops, and conditional logic.',
      tools: [],
    },
    {
      id: 'ms-word',
      name: 'MS Word',
      category: 'office',
      levelLabel: 'Microsoft Office',
      summary:
        'Creating, formatting, and organizing structured documents, assignments, and academic reports.',
      tools: [],
    },
    {
      id: 'ms-excel',
      name: 'MS Excel',
      category: 'office',
      levelLabel: 'Microsoft Office',
      summary:
        'Working with spreadsheets, tabular data entry, basic formulas, and clean data organization.',
      tools: [],
    },
    {
      id: 'ms-powerpoint',
      name: 'MS PowerPoint',
      category: 'office',
      levelLabel: 'Microsoft Office',
      summary:
        'Designing clean slide decks and structured visual presentations for academic coursework.',
      tools: [],
    },
  ],
  /**
   * Projects List
   * -------------
   * To publish a real project:
   * 1. Replace one of the 'coming-soon' entries below (or add a new object to this array).
   * 2. Remove `status: 'coming-soon'` (or set `status: 'completed'`).
   * 3. Fill in `title`, `year`, `category`, `categoryLabel`, `summary`, `problem`, `approach`,
   *    `outcome`, `stack`, `image`, `repoUrl`, and `demoUrl`.
   * Completed projects automatically show full Case Study details and appear in the PDF resume.
   */
  projects: [
    {
      id: 'coming-soon-1',
      title: 'AI & Machine Learning Project',
      year: '01',
      category: 'ai-ml',
      categoryLabel: 'AI / Machine Learning',
      status: 'coming-soon',
      summary:
        'Currently building foundational machine learning workflows in Python. Full problem statement, implementation, and results will be published soon.',
      problem: '',
      approach: '',
      outcome: '',
      stack: ['Python', 'Machine Learning', 'AI'],
      image: '',
      imageAlt: 'AI & Machine Learning Project Coming Soon',
      codeSnippet: '',
      repoUrl: '',
      demoUrl: '',
    },
    {
      id: 'coming-soon-2',
      title: 'Python Data & Automation Tool',
      year: '02',
      category: 'ai-ml',
      categoryLabel: 'Python & Data',
      status: 'coming-soon',
      summary:
        'Upcoming Python project focused on clean data handling, structured analysis, and practical automation workflows.',
      problem: '',
      approach: '',
      outcome: '',
      stack: ['Python', 'Data Analysis', 'Automation'],
      image: '',
      imageAlt: 'Python Data & Automation Tool Coming Soon',
      codeSnippet: '',
      repoUrl: '',
      demoUrl: '',
    },
    {
      id: 'coming-soon-3',
      title: 'Web & AI Interface Project',
      year: '03',
      category: 'web',
      categoryLabel: 'Web Engineering',
      status: 'coming-soon',
      summary:
        'Planned web application pairing responsive front-end design with intelligent AI/ML capabilities.',
      problem: '',
      approach: '',
      outcome: '',
      stack: ['Web', 'Python', 'UI Design'],
      image: '',
      imageAlt: 'Web & AI Interface Project Coming Soon',
      codeSnippet: '',
      repoUrl: '',
      demoUrl: '',
    },
  ],
  education: [
    {
      id: 'bsc-it',
      degree: 'B.Sc Information Technology',
      institution: "POPE'S College (Autonomous)",
      location: 'Sawyerpuram, Thoothukudi, Tamil Nadu, India',
      period: '3rd Year',
      status: 'Undergraduate',
      highlights: [],
      coursework: [],
    },
  ],
  internships: [
    {
      id: 'aiml-internship-current',
      role: 'AI/ML Intern',
      organization: 'Digisailor',
      location: '',
      period: 'December 2026 – Present',
      mode: 'Internship',
      summary:
        'Currently undergoing an AI/ML internship at Digisailor to gain practical knowledge and improve my understanding of Artificial Intelligence and Machine Learning.',
      contributions: [],
      technologies: [],
    },
  ],
};
