export type SectionId = 'home' | 'about' | 'focus' | 'projects' | 'journey' | 'contact';

export type ProjectFilterCategory = 'all' | 'ai' | 'game';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface ApproachPrinciple {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FocusArea {
  id: 'ai' | 'software' | 'cybersecurity' | 'gamedev';
  index: string;
  title: string;
  description: string;
  explorations: string[];
  motif: 'neural' | 'architecture' | 'shield' | 'terrain';
}

export interface ExploredFeature {
  title: string;
  note: string;
}

export interface ProjectItem {
  id: 'spark' | 'lithos' | 'blue-horizon';
  index: string;
  title: string;
  category: string;
  filterKey: Exclude<ProjectFilterCategory, 'all'>;
  status: string;
  featured: boolean;
  description: string;
  extendedContext: string;
  image: string;
  imageAlt: string;
  aspectRatio: '16:9' | '4:3';
  repositoryUrl?: string;
  repositoryLabel?: string;
  exploredFeatures?: ExploredFeature[];
  studyAreas: string[];
}

export interface JourneyStage {
  index: string;
  id: 'explore' | 'experiment' | 'build' | 'improve';
  title: string;
  description: string;
  practice: string;
}

export const PERSONAL_CONFIG = {
  name: 'Haani Faad',
  displayName: 'HAANI FAAD',
  headline: "Exploring ideas. Building what's next.",
  positioning: [
    'Independent Technology Learner',
    'AI Explorer',
    'Software Builder',
  ] as const,
  heroIntro:
    "I'm an independent technology learner exploring artificial intelligence, software development, and the possibilities of technology through experimentation and building projects.",
  heroImage: '/src/assets/images/hero_architectural_prism_1796918858910.jpg',
  heroImageAlt:
    'Sculptural cobalt optical glass prisms and brushed dark titanium blocks illuminated by directional architectural studio light',
  email: 'haanifaad123@gmail.com',
  links: {
    github: 'https://github.com/haanifaad',
    kaggle: 'https://www.kaggle.com/haanifaad',
    sparkRepo: 'https://github.com/haanifaad/Spark2.0',
  },
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'focus', label: 'Focus Areas', href: '#focus' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_COPY = {
  eyebrow: 'About',
  heading: 'Learning from first principles by building real experiments.',
  lead:
    'Rather than stopping at surface-level tutorials, I treat every topic as a system to take apart, test, and rebuild. Each project is an open-ended workspace for turning curiosity into working software and deeper technical understanding.',
  secondary:
    'Everything shown on this site reflects genuine ongoing exploration—early architectures, iterative prototypes, and long-horizon ideas currently in development.',
} as const;

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    index: '01',
    title: 'Learn how technology works',
    summary: 'Look beneath abstractions to understand the mechanics that make systems behave the way they do.',
    detail:
      'Studying documentation, system architectures, and core principles directly so decisions come from comprehension rather than guesswork.',
  },
  {
    index: '02',
    title: 'Experiment with ideas',
    summary: 'Test hypotheses quickly through small prototypes, technical probes, and open-ended sandbox builds.',
    detail:
      'Treating unfamiliar territory as an invitation to run focused experiments and compare competing approaches hands-on.',
  },
  {
    index: '03',
    title: 'Build practical projects',
    summary: 'Ground abstract concepts in real software, interactive interfaces, and working technical tools.',
    detail:
      'Connecting separate ideas—from AI workflows to web interfaces and interactive environments—into cohesive, usable builds.',
  },
  {
    index: '04',
    title: 'Analyze failures and improve',
    summary: 'Inspect what breaks, trace why an assumption failed, and refine the underlying design.',
    detail:
      'Using edge cases, architectural bottlenecks, and unexpected behavior as the clearest feedback loop for getting better.',
  },
  {
    index: '05',
    title: 'Explore new possibilities',
    summary: 'Follow curiosity across disciplines where AI, software engineering, security, and interactive worlds intersect.',
    detail:
      'Staying open to ambitious long-term concepts while remaining disciplined about incremental, step-by-step progress.',
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring AI systems, machine learning, intelligent agents, and model experimentation.',
    explorations: ['Intelligent agents', 'Model behavior', 'Multimodal workflows'],
    motif: 'neural',
  },
  {
    id: 'software',
    index: '02',
    title: 'Software & Web Development',
    description:
      'Building software, interactive websites, and full-stack applications.',
    explorations: ['Interactive interfaces', 'System architecture', 'Full-stack tooling'],
    motif: 'architecture',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    description:
      'Learning security fundamentals, defensive security, and responsible technical experimentation.',
    explorations: ['Security fundamentals', 'Defensive architecture', 'Responsible testing'],
    motif: 'shield',
  },
  {
    id: 'gamedev',
    index: '04',
    title: 'Game Development',
    description:
      'Exploring game systems, world-building, interactive environments, and game development technologies.',
    explorations: ['World-building', 'Interactive systems', 'Spatial environments'],
    motif: 'terrain',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spark',
    index: '01',
    title: 'SPARK 2.0',
    category: 'Personal AI Assistant',
    filterKey: 'ai',
    status: 'In Development',
    featured: true,
    description:
      'SPARK is an ambitious personal AI assistant project exploring intelligent assistance, multimodal interaction, automation, and a connected ecosystem of tools.',
    extendedContext:
      'Designed as an ongoing personal engineering project, SPARK 2.0 investigates how conversational intelligence, voice input, workspace-specific modes, and modular tools can operate together in one cohesive environment.',
    image: '/src/assets/images/project_spark_assistant_1796918857862.jpg',
    imageAlt:
      'Minimalist obsidian aluminum and smoked architectural glass modular sculpture with a refined cobalt edge highlight representing SPARK 2.0',
    aspectRatio: '16:9',
    repositoryUrl: PERSONAL_CONFIG.links.sparkRepo,
    repositoryLabel: 'View Repository on GitHub',
    exploredFeatures: [
      {
        title: 'AI-powered conversations',
        note: 'Context-aware reasoning threads structured for clear, adaptable assistance across everyday questions and technical problem solving.',
      },
      {
        title: 'Multiple working environments',
        note: 'Distinct workspaces tailored to shifting tasks so tools, context, and layout stay focused on the activity at hand.',
      },
      {
        title: 'Voice interaction',
        note: 'Exploring fluid spoken interaction loops for hands-free prompts, natural cadence, and rapid capture.',
      },
      {
        title: 'Computer interaction',
        note: 'Investigating safe, structured ways for an assistant to coordinate desktop tasks and everyday workflows.',
      },
      {
        title: 'Study and productivity assistance',
        note: 'Supporting structured note synthesis, research organization, and active learning workflows.',
      },
      {
        title: 'Extensible tool integrations',
        note: 'A modular architecture built to connect new utilities and capabilities cleanly as the project evolves.',
      },
    ],
    studyAreas: [
      'Multimodal Interaction',
      'Assistant Architecture',
      'Workflow Automation',
      'Modular Tooling',
    ],
  },
  {
    id: 'lithos',
    index: '02',
    title: 'LITHOS',
    category: 'AI Research & Experimentation',
    filterKey: 'ai',
    status: 'Exploratory / In Development',
    featured: false,
    description:
      'LITHOS is an exploratory AI research initiative focused on understanding intelligent systems, model behavior, experimentation, and new approaches to unified intelligence.',
    extendedContext:
      'LITHOS is an active personal research and study initiative—not a released model. It serves as a structured space to study how intelligent architectures behave, run targeted experiments, document observations, and test conceptual designs toward unified intelligence.',
    image: '/src/assets/images/project_lithos_research_1796918860523.jpg',
    imageAlt:
      'Stratified dark basalt monolith plates intersected by subtle cobalt optical light lines representing LITHOS AI research',
    aspectRatio: '4:3',
    studyAreas: [
      'Model Behavior Analysis',
      'System Architecture Study',
      'Controlled Experimentation',
      'Unified Intelligence Concepts',
    ],
  },
  {
    id: 'blue-horizon',
    index: '03',
    title: 'BLUE HORIZON',
    category: 'Game Development',
    filterKey: 'game',
    status: 'In Development',
    featured: false,
    description:
      'BLUE HORIZON is an ambitious open-world game development project exploring expansive environments, world-building, interactive systems, and immersive gameplay.',
    extendedContext:
      'Currently in active development as a long-term creative and technical endeavor, BLUE HORIZON investigates large-scale terrain composition, environmental storytelling, modular gameplay mechanics, and how interactive systems bring an open world to life.',
    image: '/src/assets/images/project_blue_horizon_1796918859435.jpg',
    imageAlt:
      'Expansive coastal highland cliffs and minimalist terrain overlooking a deep cobalt sea at twilight representing BLUE HORIZON',
    aspectRatio: '4:3',
    studyAreas: [
      'Open-World Environments',
      'World-Building & Atmosphere',
      'Interactive Gameplay Systems',
      'Real-Time Exploration',
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Research' },
  { id: 'game', label: 'Game Development' },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: '01',
    id: 'explore',
    title: 'Explore',
    description: 'Discover technologies, concepts, and new ideas.',
    practice:
      'Follow curiosity across artificial intelligence, software architecture, cybersecurity fundamentals, and interactive world design.',
  },
  {
    index: '02',
    id: 'experiment',
    title: 'Experiment',
    description: 'Test approaches, study systems, and explore possibilities.',
    practice:
      'Build focused prototypes, compare technical patterns, and observe how systems behave under real constraints.',
  },
  {
    index: '03',
    id: 'build',
    title: 'Build',
    description: 'Turn ideas into functional projects and practical experiments.',
    practice:
      'Translate insights into structured software, tools, and interactive worlds with deliberate attention to craft.',
  },
  {
    index: '04',
    id: 'improve',
    title: 'Improve',
    description: 'Analyze results, solve problems, and continuously refine.',
    practice:
      'Examine what broke, simplify complexity, and carry each lesson directly into the next iteration.',
  },
];
