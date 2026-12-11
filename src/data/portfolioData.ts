export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightCard {
  label: string;
  value: string;
  icon: 'briefcase' | 'graduation-cap' | 'book-open' | 'cpu';
  accent: 'primary' | 'secondary';
  tabular?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface SkillItem {
  name: string;
  icon:
    | 'shield-check'
    | 'check-square'
    | 'table-2'
    | 'pie-chart'
    | 'database'
    | 'terminal'
    | 'braces'
    | 'coffee'
    | 'server'
    | 'file-code'
    | 'sparkles'
    | 'trending-up'
    | 'table'
    | 'grid-3x3'
    | 'layers'
    | 'line-chart'
    | 'book-open'
    | 'code'
    | 'git-branch';
}

export interface SkillCategory {
  title: string;
  icon: 'bar-chart-3' | 'code-2' | 'brain-circuit' | 'wrench';
  accent: 'primary' | 'secondary';
  skills: SkillItem[];
}

export interface ProjectItem {
  id: 'crop' | 'traffic' | 'doctor';
  title: string;
  category: string;
  summary: string;
  detailedDescription: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  modalTags: string[];
  githubUrl: string;
}

export interface PublicationItem {
  id: string;
  venue: string;
  title: string;
  type: string;
  year: string;
  abstract: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  metrics: { label: string; highlight?: boolean }[];
  dotVariant: 'primary' | 'secondary' | 'outline';
}

export interface CertificationItem {
  title: string;
  issuer: string;
  accent: 'primary' | 'secondary';
}

export const PROFILE = {
  name: 'Puja Rani Das',
  initial: 'P',
  locationBadge: 'Dhaka, Bangladesh · UIU CSE Graduate',
  location: 'Dhaka, Bangladesh',
  headline:
    'Computer Science Graduate | Data Analytics Enthusiast | Machine Learning Researcher',
  heroSummary:
    'I am a Computer Science and Engineering graduate passionate about transforming data into meaningful insights and developing intelligent solutions. I have experience in data validation, data quality management, project-based operations, machine learning, predictive analytics, and research.',
  portraitUrl: '/assets/aistudio/IMG-20261205-WA0188_e9c5647e.jpg',
  email: 'puja.rani.das.cse@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/pujaranidas',
  linkedinHandle: 'Puja Das',
  githubUrl: 'https://github.com/puja-rani-das',
  githubHandle: 'Puja Das',
  scholarUrl:
    'https://scholar.google.com/citations?hl=en&user=JDVzOk0AAAAJ&view_op=list_works&gmla=AD5itAot0BK88jFqPxAmwV4c_q7CUGDuh5bQzwuiKWD_2j5-mdjUwWDqV6Q6LHrUak7Up2BgxYT6OP0CR-9cB3OPOwhGjb7lwC66QWQI8qFLeRq8Zjb8OOonWSZn-UBZls-o1gHOwb8',
  tagline: 'Building insights through data, research, and technology.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Publications', href: '#publications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I hold a B.Sc. in Computer Science and Engineering from United International University (UIU), Dhaka, Bangladesh, where I developed a strong foundation in algorithms, software engineering, and empirical research—graduating with a 4.00/4.00 thesis grade.',
  'Currently, I work as an Executive – Ad Operations at SEBPO, supporting the US Data Analytics team in project-based operations, data management, data validation, and client coordination. Alongside my industry role, I am deeply interested in Data Analytics, Machine Learning, and Artificial Intelligence, with peer-reviewed academic publications spanning imbalanced data classification, agricultural price forecasting, and deep learning for multimodal emotion recognition.',
  'I am motivated to continue growing at the intersection of applied data analytics, software development, and scholarly research—collaborating with engineering teams, research supervisors, and academic institutions.',
];

export const ABOUT_HIGHLIGHTS: HighlightCard[] = [
  {
    label: 'Current Role',
    value: 'Executive – Ad Operations, SEBPO',
    icon: 'briefcase',
    accent: 'primary',
  },
  {
    label: 'Academic Thesis',
    value: 'Grade 4.00/4.00 at UIU',
    icon: 'graduation-cap',
    accent: 'secondary',
    tabular: true,
  },
  {
    label: 'Publications',
    value: '3 Conference Papers',
    icon: 'book-open',
    accent: 'primary',
    tabular: true,
  },
  {
    label: 'Core Focus',
    value: 'Data Analytics & ML',
    icon: 'cpu',
    accent: 'secondary',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Executive – Ad Operations',
    company: 'SEBPO',
    period: 'October 2025 – December 2026',
    responsibilities: [
      'Support the US Data Analytics team in project-based operations and data management.',
      'Validate data and perform accuracy checks to maintain data consistency and quality.',
      'Communicate with clients to clarify requirements, share updates, and coordinate project activities.',
      'Collaborate with team members to meet project requirements, quality standards, and deadlines.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Data Analytics',
    icon: 'bar-chart-3',
    accent: 'primary',
    skills: [
      { name: 'Data Validation', icon: 'shield-check' },
      { name: 'Data Quality', icon: 'check-square' },
      { name: 'Excel', icon: 'table-2' },
      { name: 'Power BI', icon: 'pie-chart' },
      { name: 'SQL', icon: 'database' },
    ],
  },
  {
    title: 'Programming Languages',
    icon: 'code-2',
    accent: 'secondary',
    skills: [
      { name: 'Python', icon: 'terminal' },
      { name: 'C/C++', icon: 'braces' },
      { name: 'Java', icon: 'coffee' },
      { name: 'PHP', icon: 'server' },
      { name: 'JavaScript', icon: 'file-code' },
    ],
  },
  {
    title: 'Machine Learning & Libraries',
    icon: 'brain-circuit',
    accent: 'primary',
    skills: [
      { name: 'Machine Learning', icon: 'sparkles' },
      { name: 'Predictive Modeling', icon: 'trending-up' },
      { name: 'Pandas', icon: 'table' },
      { name: 'NumPy', icon: 'grid-3x3' },
      { name: 'Scikit-learn', icon: 'layers' },
      { name: 'Matplotlib', icon: 'line-chart' },
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    accent: 'secondary',
    skills: [
      { name: 'MySQL', icon: 'database' },
      { name: 'Jupyter Notebook', icon: 'book-open' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Git', icon: 'git-branch' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crop',
    title: 'Crop Price Forecasting',
    category: 'Predictive Modeling',
    summary:
      'Applied Linear Regression, Random Forest, and Support Vector Regression (SVR) to predict crop prices using machine learning techniques.',
    detailedDescription:
      'Applied Linear Regression, Random Forest, and Support Vector Regression (SVR) using Python, Pandas, and Scikit-learn to model and predict crop prices.',
    highlights: [
      'Preprocessed historical agricultural market datasets and handled missing or seasonal variations.',
      'Compared Linear Regression, Random Forest Regressor, and Support Vector Regression (SVR) models.',
      'Evaluated predictive performance to support sustainable agriculture pricing decisions.',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAdNxoHr1kLOx-U0WTNBxT-eH99gQrZIWU5WOyUVIgAz-8i5F63HVcYP6VWNzl9REmhVCixfzMNfRYU3MpCt4FG1FtDavqguAHBmZYnhOkW1F_QIEJhfT0-rq-yFy039nxzvva9rGdLzWiYGn8USZp5xW_Ppse_Hm9MBqo66aQayfdGxKxe87f9HAoIR4hBCr7bAoiFeYJNBh8iAnKNsq27fmZjZlzz2X-4eInCIJp7OOeZ8FWtmqmlugQnlw',
    imageAlt: 'Crop Price Forecasting machine learning illustration',
    tags: ['Python', 'Pandas', 'Scikit-learn'],
    modalTags: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Linear Regression',
      'Random Forest',
      'SVR',
    ],
    githubUrl: 'https://github.com/puja-rani-das',
  },
  {
    id: 'traffic',
    title: 'Traffic Volume Prediction',
    category: 'Supervised Machine Learning',
    summary:
      'Developed supervised machine learning models using traffic and weather data, evaluating model performance with RMSE, MAE, and R².',
    detailedDescription:
      'Developed supervised machine learning models using traffic and weather datasets, evaluating model performance with RMSE, MAE, and R².',
    highlights: [
      'Engineered temporal and meteorological features from combined traffic and weather datasets.',
      'Trained and tuned supervised regression pipelines in Python and Scikit-learn.',
      'Benchmarked model generalization systematically using RMSE, MAE, and R² scores.',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAb1uNGShcXNOB_4R7NV9MSd8EArAbM3YmhWgVqHYjili-BY6TYCmyjn-qMF2aqhwVFU6cTHCDZbS9rTnwctchbFiM6AJpOC54jGMzrUyuMU1Wvnr8cFoClnYsq-_QoKGOU6D2JdUof42kTTmdFSf7aIBIfwYmhh25h1TZJKdwg5SkQimuSjLX55KcsVD_1rjEb5mGH_-wvBMb4DucQwAa4tDIrdBFHV23oP8pIjyn9RRTfksHc_RoMQX9kJ41rbFU',
    imageAlt: 'Traffic Volume Prediction analytics illustration',
    tags: ['Python', 'Scikit-learn', 'RMSE / MAE / R²'],
    modalTags: [
      'Python',
      'Scikit-learn',
      'Supervised ML',
      'RMSE',
      'MAE',
      'R²',
    ],
    githubUrl: 'https://github.com/puja-rani-das',
  },
  {
    id: 'doctor',
    title: 'Doctor Appointment Booking Website',
    category: 'Full-Stack Web Application',
    summary:
      'Web-based doctor appointment booking application featuring user login, doctor profiles, doctor search, and appointment scheduling.',
    detailedDescription:
      'Developed a web-based doctor appointment booking application featuring user login, doctor profiles, doctor search, and appointment booking.',
    highlights: [
      'Implemented user authentication and role-based session workflows in PHP and MySQL.',
      'Built searchable doctor profiles with specialty filtering and availability slots.',
      'Designed responsive patient booking forms and appointment management views.',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBMxPzdVqnCfz0WaU93M7n_SQZUuIMqo1LhDDtxUyV09_QdqT5f15OhAFiilQJ9srkXrrCZ6dhei6gMc9np-97bld13Gu_NGA6SguB1wieFs_zGGxo6ddV1P3548g7MJmdgIbcmAMlIdFRje9Rk0_D349PrNWROOTr-aZUJAQ0zYZWn4FCe6cPnq1yYJVcl-wLlIHs6bFWeqOS8nWEX-r8T-0CNN7JApr9RoEjNT1Cbo3W-J-MbRg3LHDU9c6LgEgg',
    imageAlt: 'Doctor Appointment Booking Website interface illustration',
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL'],
    modalTags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    githubUrl: 'https://github.com/puja-rani-das',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'iccit-2023',
    venue: 'ICCIT 2023',
    title: 'Boosting Oversampling Methods for Imbalanced Data Classification',
    type: 'Conference Paper',
    year: '2023',
    abstract:
      'Investigates boosted oversampling techniques to improve minority-class recall and overall classification robustness across imbalanced real-world datasets.',
  },
  {
    id: 'ieee-tensymp-2024',
    venue: 'IEEE TENSYMP 2024',
    title:
      'Predicting Crop Prices using Machine Learning Algorithms for Sustainable Agriculture',
    type: 'IEEE Conference Paper',
    year: '2024',
    abstract:
      'Evaluates supervised regression algorithms for forecasting agricultural commodity prices, supporting data-driven planning for farmers and market stakeholders.',
  },
  {
    id: 'iccit-2024',
    venue: 'ICCIT 2024',
    title:
      'Multimodal Emotion Recognition Using Visual and Thermal Image Fusion: A Deep Learning Approach',
    type: 'Conference Paper',
    year: '2024',
    abstract:
      'Presents a deep learning fusion architecture combining RGB visual cues and thermal facial imagery to improve emotion classification accuracy.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'United International University, Dhaka',
    period: '2020–2025',
    metrics: [
      { label: 'CGPA: 3.09/4.00' },
      { label: 'Thesis Grade: 4.00/4.00', highlight: true },
    ],
    dotVariant: 'primary',
  },
  {
    degree: 'Higher Secondary Certificate (HSC), Science',
    institution: 'Cambrian College, Dhaka',
    metrics: [{ label: 'GPA: 5.00/5.00' }],
    dotVariant: 'secondary',
  },
  {
    degree: 'Secondary School Certificate (SSC), Science',
    institution: 'A. Malek Institution, Cumilla',
    metrics: [{ label: 'GPA: 4.50/5.00' }],
    dotVariant: 'outline',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera, DeepLearning.AI',
    accent: 'primary',
  },
  {
    title: 'Data Analytics for Beginners',
    issuer: '10 Minute School, She STEM',
    accent: 'secondary',
  },
  {
    title: 'Red Hat System Administrator Course',
    issuer: 'United International University',
    accent: 'primary',
  },
];
