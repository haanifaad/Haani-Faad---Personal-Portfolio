export type SectionId = 'home' | 'about' | 'focus' | 'projects' | 'journey' | 'contact';

export type RouteKey =
  | 'home'
  | 'about'
  | 'focus'
  | 'projects'
  | 'journey'
  | 'experiments'
  | 'contact';

export type ProjectSlug = 'spark' | 'lithos' | 'blue-horizon';

export type ProjectFilterCategory = 'all' | 'ai' | 'game';

export type SculptureMode = 'sculptural' | 'unfolded' | 'orbital';

export type AmbientSceneVariant =
  | 'about'
  | 'focus'
  | 'journey'
  | 'experiments'
  | 'contact'
  | 'project-spark'
  | 'project-lithos'
  | 'project-blue-horizon';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
  route: string;
  supportsHybridHomeScroll: boolean;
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
  shortTitle: string;
  description: string;
  extendedDescription: string;
  explorations: string[];
  questions: string[];
  relatedProjectIds: ProjectSlug[];
  motif: 'neural' | 'architecture' | 'shield' | 'terrain';
}

export interface ExploredFeature {
  title: string;
  note: string;
}

export interface ProjectDetailSection {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  items?: {
    label: string;
    detail: string;
    stage?: string;
  }[];
}

export interface ProjectItem {
  id: ProjectSlug;
  route: `/projects/${ProjectSlug}`;
  index: string;
  title: string;
  category: string;
  filterKey: Exclude<ProjectFilterCategory, 'all'>;
  status: string;
  honestyNote: string;
  featured: boolean;
  description: string;
  extendedContext: string;
  vision: string;
  image: string;
  imageAlt: string;
  aspectRatio: '16:9' | '4:3';
  sceneVariant: Extract<
    AmbientSceneVariant,
    'project-spark' | 'project-lithos' | 'project-blue-horizon'
  >;
  repositoryUrl?: string;
  repositoryLabel?: string;
  exploredFeatures?: ExploredFeature[];
  studyAreas: string[];
  detailSections: ProjectDetailSection[];
  progressNotes: {
    area: string;
    state: string;
    note: string;
  }[];
}

export interface JourneyStage {
  index: string;
  id: 'explore' | 'experiment' | 'build' | 'improve';
  title: string;
  description: string;
  practice: string;
  guidingQuestions: string[];
  signals: string[];
}

export interface ExperimentItem {
  id: string;
  title: string;
  category: 'prototype' | 'ai' | 'coding' | 'visual' | 'demo';
  summary: string;
  status: string;
  linkUrl?: string;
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
  heroFallbackImage: '/src/assets/images/hero_architectural_prism_1796918858910.jpg',
  heroFallbackAlt:
    'Sculptural cobalt optical glass prisms and brushed titanium blocks resting on pale limestone in soft studio light',
  email: 'haanifaad123@gmail.com',
  links: {
    github: 'https://github.com/haanifaad',
    kaggle: 'https://www.kaggle.com/haanifaad',
    sparkRepo: 'https://github.com/haanifaad/Spark2.0',
  },
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
    route: '/',
    supportsHybridHomeScroll: false,
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
    route: '/about',
    supportsHybridHomeScroll: true,
  },
  {
    id: 'focus',
    label: 'Focus Areas',
    href: '#focus',
    route: '/focus',
    supportsHybridHomeScroll: true,
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    route: '/projects',
    supportsHybridHomeScroll: true,
  },
  {
    id: 'journey',
    label: 'Journey',
    href: '#journey',
    route: '/journey',
    supportsHybridHomeScroll: true,
  },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    route: '/contact',
    supportsHybridHomeScroll: false,
  },
];

export const FOOTER_NAV_LINKS: { label: string; route: string }[] = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Focus Areas', route: '/focus' },
  { label: 'Projects', route: '/projects' },
  { label: 'Journey', route: '/journey' },
  { label: 'Experiments', route: '/experiments' },
  { label: 'Contact', route: '/contact' },
];

export const ABOUT_COPY = {
  eyebrow: 'About',
  heading: 'Curiosity turns ideas into possibilities.',
  lead:
    'I am an independent technology learner who explores how systems work beneath the surface, experiments with emerging concepts, builds practical software projects, and continuously refines each iteration.',
  secondary:
    'Every initiative featured here represents genuine ongoing exploration and active development—focused on understanding first principles rather than claiming finished products.',
  interestsIntro:
    'My independent study spans four connected areas where software engineering, machine intelligence, security, and interactive spaces overlap.',
} as const;

export const LEARNING_LOOP = [
  {
    index: '01',
    id: 'explore',
    label: 'Explore',
    note: 'Study foundational concepts and discover promising ideas across AI, software, security, and interactive worlds.',
  },
  {
    index: '02',
    id: 'experiment',
    label: 'Experiment',
    note: 'Test hypotheses hands-on through prototypes, technical probes, and open-ended sandbox studies.',
  },
  {
    index: '03',
    id: 'build',
    label: 'Build',
    note: 'Shape technical understanding into working interfaces, modular tools, and interactive systems.',
  },
  {
    index: '04',
    id: 'improve',
    label: 'Improve',
    note: 'Analyze failures, inspect bottlenecks, and carry every lesson forward into the next iteration.',
  },
] as const;

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    index: '01',
    title: 'Learn how technology works',
    summary:
      'Look beneath abstractions to understand the mechanics that make systems behave the way they do.',
    detail:
      'Studying architecture, documentation, and underlying principles directly so technical choices come from real comprehension.',
  },
  {
    index: '02',
    title: 'Experiment with ideas',
    summary:
      'Test hypotheses quickly through focused prototypes, technical probes, and sandbox builds.',
    detail:
      'Treating unfamiliar domains as an invitation to compare approaches hands-on and learn directly from observation.',
  },
  {
    index: '03',
    title: 'Build practical projects',
    summary:
      'Ground abstract concepts in functional software, interactive web interfaces, and connected tools.',
    detail:
      'Bringing ideas from AI, software development, and spatial computing together into cohesive, tangible projects.',
  },
  {
    index: '04',
    title: 'Analyze failures and improve',
    summary:
      'Inspect what breaks, trace why an assumption fell short, and strengthen the underlying design.',
    detail:
      'Using edge cases and unexpected system behavior as the clearest feedback loop for continuous improvement.',
  },
  {
    index: '05',
    title: 'Explore new possibilities',
    summary:
      'Follow curiosity across disciplines where intelligence, engineering, security, and interactive worlds meet.',
    detail:
      'Pursuing ambitious long-term questions while staying grounded in honest, step-by-step progress.',
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence & Machine Learning',
    shortTitle: 'AI & Machine Learning',
    description:
      'Exploring intelligent systems, machine learning, AI agents, and model experimentation.',
    extendedDescription:
      'Investigating how modern language models, agent workflows, and multimodal interfaces reason across context, invoke tools, and support human curiosity.',
    explorations: ['Intelligent systems', 'AI agents', 'Model experimentation'],
    questions: [
      'How can personal AI assistants remain structured, calm, and genuinely helpful across multiple workflows?',
      'What architectural patterns help systems combine conversation, memory, and modular tools cleanly?',
    ],
    relatedProjectIds: ['spark', 'lithos'],
    motif: 'neural',
  },
  {
    id: 'software',
    index: '02',
    title: 'Software & Web Development',
    shortTitle: 'Software & Web',
    description:
      'Building software, interactive websites, and full-stack applications.',
    extendedDescription:
      'Designing responsive interfaces, clean component architectures, spatial motion, and well-structured software systems from first principles.',
    explorations: ['Interactive interfaces', 'System architecture', 'Full-stack applications'],
    questions: [
      'How can motion, spatial depth, and clear typography make complex tools feel calm and effortless?',
      'What modular boundaries keep personal software projects maintainable as they grow?',
    ],
    relatedProjectIds: ['spark'],
    motif: 'architecture',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    description:
      'Learning defensive security, system security, and responsible technical experimentation.',
    extendedDescription:
      'Studying how systems are hardened against failure and misuse, with an emphasis on defensive thinking, careful threat awareness, and responsible experimentation.',
    explorations: ['Defensive security', 'System hardening', 'Responsible testing'],
    questions: [
      'How do authentication boundaries, least-privilege patterns, and validation protect modern software?',
      'What defensive habits should be built into AI-connected desktop and web tools from day one?',
    ],
    relatedProjectIds: ['spark'],
    motif: 'shield',
  },
  {
    id: 'gamedev',
    index: '04',
    title: 'Game Development',
    shortTitle: 'Game Development',
    description:
      'Exploring interactive worlds, gameplay systems, world-building, and game technologies.',
    extendedDescription:
      'Studying real-time rendering, atmosphere, spatial exploration, and systemic gameplay design to understand how interactive environments come alive.',
    explorations: ['Interactive worlds', 'Gameplay systems', 'World-building'],
    questions: [
      'How do lighting, terrain composition, and pacing create a memorable sense of place?',
      'How can modular gameplay systems encourage open exploration without overwhelming complexity?',
    ],
    relatedProjectIds: ['blue-horizon'],
    motif: 'terrain',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spark',
    route: '/projects/spark',
    index: '01',
    title: 'SPARK 2.0',
    category: 'Personal AI Assistant',
    filterKey: 'ai',
    status: 'In Development',
    honestyNote:
      'SPARK 2.0 is an active personal project currently in development. Capabilities described below represent areas under active design and exploration rather than a finalized commercial release.',
    featured: true,
    description:
      'An ambitious personal AI assistant project exploring intelligent assistance, multimodal interaction, automation, and a connected ecosystem of tools.',
    extendedContext:
      'Designed as an ongoing personal engineering build, SPARK 2.0 investigates how conversational intelligence, voice input, tailored workspaces, and extensible tools can operate together in one calm, connected environment.',
    vision:
      'Create a modular personal assistant architecture that adapts cleanly across study, coding, and everyday computer workflows without fragmenting context.',
    image: '/src/assets/images/project_spark_assistant_1796918857862.jpg',
    imageAlt:
      'Minimalist obsidian aluminum and smoked architectural glass sculpture with subtle electric cobalt refraction representing SPARK 2.0',
    aspectRatio: '16:9',
    sceneVariant: 'project-spark',
    repositoryUrl: PERSONAL_CONFIG.links.sparkRepo,
    repositoryLabel: 'View Repository on GitHub',
    exploredFeatures: [
      {
        title: 'AI-powered conversations',
        note: 'Context-aware dialogue flows built for clear reasoning, study exploration, and everyday problem solving.',
      },
      {
        title: 'Multiple working environments',
        note: 'Dedicated modes tuned for distinct workflows so context, focus, and utilities stay cleanly organized.',
      },
      {
        title: 'Voice interaction',
        note: 'Exploring natural spoken interaction loops for hands-free prompts and seamless idea capture.',
      },
      {
        title: 'Computer interaction',
        note: 'Investigating structured, responsible ways an assistant can help coordinate desktop workflows.',
      },
      {
        title: 'Study and productivity assistance',
        note: 'Supporting structured synthesis, active learning sessions, and everyday technical study.',
      },
      {
        title: 'Extensible tool integrations',
        note: 'A modular foundation designed to plug in new tools and capabilities cleanly over time.',
      },
    ],
    studyAreas: [
      'Multimodal Interaction',
      'Assistant Architecture',
      'Workflow Automation',
      'Extensible Tooling',
    ],
    detailSections: [
      {
        eyebrow: 'Architecture & System Concepts',
        heading: 'Modular layers built to evolve independently.',
        paragraphs: [
          'Rather than coupling interface, reasoning, and automation into a single rigid script, SPARK 2.0 explores a layered structure where conversation handling, workspace state, and tool adapters remain cleanly separated.',
        ],
        items: [
          {
            label: 'Interaction Layer',
            detail:
              'Unifying text dialogue and exploratory voice loops under one consistent request flow.',
            stage: 'Exploring',
          },
          {
            label: 'Workspace Contexts',
            detail:
              'Separating study, coding, and general productivity environments so prompts stay focused.',
            stage: 'In Design',
          },
          {
            label: 'Tool & Automation Bridge',
            detail:
              'Designing explicit, permission-aware interfaces for connecting local utilities and future extensions.',
            stage: 'Prototyping',
          },
        ],
      },
    ],
    progressNotes: [
      {
        area: 'Core Repository & Direction',
        state: 'Active',
        note: 'Public codebase maintained on GitHub at haanifaad/Spark2.0 as development evolves.',
      },
      {
        area: 'Multimodal & Voice Exploration',
        state: 'In Progress',
        note: 'Iterating on interaction ergonomics and responsive conversational workflows.',
      },
      {
        area: 'Extensible Tool Ecosystem',
        state: 'Planned / Ongoing',
        note: 'Refining clean module boundaries so new productivity and study tools can be added safely.',
      },
    ],
  },
  {
    id: 'lithos',
    route: '/projects/lithos',
    index: '02',
    title: 'LITHOS',
    category: 'AI Research & Experimentation',
    filterKey: 'ai',
    status: 'Exploratory / In Development',
    honestyNote:
      'LITHOS is an independent exploratory research initiative—not a trained or released foundation model. Hypotheses, planned investigations, and early technical notes are explicitly separated below.',
    featured: false,
    description:
      'An exploratory AI research initiative focused on understanding intelligent systems, model behavior, experimentation, and new approaches to unified intelligence.',
    extendedContext:
      'LITHOS serves as a structured personal laboratory for examining model behavior, studying architectural trade-offs, and organizing long-term questions around unified intelligent systems.',
    vision:
      'Build deep, first-principles understanding of how intelligent systems represent knowledge, generalize across tasks, and behave under structured testing.',
    image: '/src/assets/images/project_lithos_research_1796918860523.jpg',
    imageAlt:
      'Stratified dark basalt plates intersected by fine electric cobalt optical light lines representing LITHOS AI research',
    aspectRatio: '4:3',
    sceneVariant: 'project-lithos',
    studyAreas: [
      'Model Behavior Analysis',
      'System Architecture Study',
      'Controlled Experimentation',
      'Unified Intelligence Concepts',
    ],
    detailSections: [
      {
        eyebrow: 'Hypotheses vs. Planned Directions',
        heading: 'Clear boundaries between open questions and verified findings.',
        paragraphs: [
          'Good technical research starts by distinguishing what is hypothesized from what has actually been tested. LITHOS keeps exploratory questions transparent as study progresses.',
        ],
        items: [
          {
            label: 'Research Hypothesis',
            detail:
              'Examining how modular reasoning components and structured memory representations might interact within unified intelligent workflows.',
            stage: 'Hypothesis',
          },
          {
            label: 'Behavioral Probing',
            detail:
              'Planning small, reproducible experiments to observe consistency, failure modes, and reasoning patterns in existing models.',
            stage: 'Planned Study',
          },
          {
            label: 'Literature & Architecture Review',
            detail:
              'Studying foundational machine learning concepts, attention mechanisms, and system-level AI architectures from first principles.',
            stage: 'Ongoing Study',
          },
        ],
      },
    ],
    progressNotes: [
      {
        area: 'Conceptual Framing',
        state: 'Ongoing',
        note: 'Defining research questions and establishing clear study directions around intelligent system behavior.',
      },
      {
        area: 'Controlled Experiments',
        state: 'Exploratory',
        note: 'Experimental notebooks and reproducible findings will be documented as they are completed.',
      },
      {
        area: 'Foundation Model Claims',
        state: 'Not Claimed',
        note: 'No trained or released foundation model is claimed; LITHOS is strictly a personal research and learning effort.',
      },
    ],
  },
  {
    id: 'blue-horizon',
    route: '/projects/blue-horizon',
    index: '03',
    title: 'BLUE HORIZON',
    category: 'Game Development',
    filterKey: 'game',
    status: 'In Development',
    honestyNote:
      'BLUE HORIZON is an ongoing personal game development project in early exploration and active learning—not a commercially released or completed game.',
    featured: false,
    description:
      'An ambitious open-world game development project exploring expansive environments, world-building, interactive systems, and immersive gameplay.',
    extendedContext:
      'BLUE HORIZON investigates expansive coastal landscapes, atmosphere, world-building, and interactive gameplay systems as a long-horizon creative and technical build.',
    vision:
      'Craft an atmospheric open-world space where environmental storytelling, lighting, and responsive traversal systems invite unhurried exploration.',
    image: '/src/assets/images/project_blue_horizon_1796918859435.jpg',
    imageAlt:
      'Expansive coastal highland cliffs overlooking a deep cobalt ocean at twilight representing BLUE HORIZON',
    aspectRatio: '4:3',
    sceneVariant: 'project-blue-horizon',
    studyAreas: [
      'Expansive Environments',
      'World-Building & Atmosphere',
      'Interactive Gameplay Systems',
      'Open-World Exploration',
    ],
    detailSections: [
      {
        eyebrow: 'World-Building & Gameplay Systems',
        heading: 'Exploring space, atmosphere, and systemic interaction.',
        paragraphs: [
          'Development centers on learning the technical foundations of real-time 3D worlds—combining environment composition, lighting mood, and modular gameplay prototyping.',
        ],
        items: [
          {
            label: 'Coastal Highland Atmosphere',
            detail:
              'Exploring scale, architectural silhouettes, horizon fog, and shifting twilight illumination across open landscapes.',
            stage: 'Visual Direction',
          },
          {
            label: 'Exploration & Traversal Mechanics',
            detail:
              'Studying responsive movement feel, camera framing, and spatial landmarks that guide players naturally.',
            stage: 'Prototyping',
          },
          {
            label: 'Systemic World Design',
            detail:
              'Investigating how modular interactive objects and environmental cues can work together cleanly.',
            stage: 'In Exploration',
          },
        ],
      },
    ],
    progressNotes: [
      {
        area: 'Concept & Visual Mood',
        state: 'Active',
        note: 'Establishing the visual language, coastal atmosphere, and core architectural landmarks.',
      },
      {
        area: 'Gameplay Systems',
        state: 'In Development',
        note: 'Iterating on foundational world-building and interactive system prototypes.',
      },
      {
        area: 'Release Status',
        state: 'Early Development',
        note: 'Long-term independent build with no commercial release claimed.',
      },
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
    description: 'Discover new technologies and ideas.',
    practice:
      'Follow curiosity across artificial intelligence, software architecture, cybersecurity fundamentals, and interactive world design.',
    guidingQuestions: [
      'How does this technology work underneath its public surface?',
      'Which ideas connect across different technical disciplines?',
    ],
    signals: ['Reading documentation & core concepts', 'Mapping open questions'],
  },
  {
    index: '02',
    id: 'experiment',
    title: 'Experiment',
    description: 'Test approaches and investigate possibilities.',
    practice:
      'Build focused prototypes, compare technical patterns, and observe how systems respond under real constraints.',
    guidingQuestions: [
      'What happens when we test a smaller version of this idea directly?',
      'Where do assumptions hold up and where do they break?',
    ],
    signals: ['Hands-on prototypes', 'Comparing architectural options'],
  },
  {
    index: '03',
    id: 'build',
    title: 'Build',
    description: 'Turn ideas into working projects.',
    practice:
      'Translate insights into structured software, modular tools, and interactive worlds with deliberate attention to craft.',
    guidingQuestions: [
      'How can this concept become a clean, usable interface or tool?',
      'Are the components modular enough to grow over time?',
    ],
    signals: ['Ongoing builds like SPARK 2.0 & BLUE HORIZON', 'Iterative implementation'],
  },
  {
    index: '04',
    id: 'improve',
    title: 'Improve',
    description: 'Analyze results and refine the work.',
    practice:
      'Examine what broke, simplify complexity, and carry each lesson directly into the next iteration.',
    guidingQuestions: [
      'What friction or edge case revealed a weakness in the design?',
      'How can the next iteration be clearer, faster, and more resilient?',
    ],
    signals: ['Honest post-iteration review', 'Refining architecture and UX'],
  },
];

/**
 * Extensible experiments registry.
 * Intentionally empty until real prototypes and technical demonstrations are supplied.
 */
export const EXPERIMENTS: ExperimentItem[] = [];

export const EXPERIMENT_CATEGORIES = [
  {
    id: 'prototype',
    label: 'Small Prototypes',
    description: 'Focused proof-of-concept builds testing single interface or system ideas.',
  },
  {
    id: 'ai',
    label: 'AI Experiments',
    description: 'Structured explorations of model behavior, prompts, and agent tooling.',
  },
  {
    id: 'coding',
    label: 'Coding Explorations',
    description: 'Algorithmic studies, utility libraries, and architectural experiments.',
  },
  {
    id: 'visual',
    label: 'Visual Concepts',
    description: 'Interactive shaders, spatial glass studies, and motion experiments.',
  },
  {
    id: 'demo',
    label: 'Technical Demonstrations',
    description: 'Live interactive walkthroughs shared as projects reach demonstrable milestones.',
  },
] as const;

export const CONTACT_COPY = {
  eyebrow: 'Contact',
  heading: "Have an idea? Let's connect.",
  lead: 'Explore my work, follow my experiments, or get in touch.',
} as const;
