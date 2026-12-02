export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  imageUrl: string;
  imageAlt: string;
  demoUrl?: string;
  githubUrl?: string;
  contribution?: string;
  status?: 'Completed' | 'In Progress';
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'intelligent-digital-learning-ecosystem',
    title: 'Intelligent Digital Learning Ecosystem',
    category: 'Full-Stack Web Application',
    description:
      'A personalized digital learning platform featuring course management, interactive quizzes, progress tracking, and AI-powered learning assistance.',
    technologies: [
      'React 19',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL',
      'JWT',
    ],
    imageUrl: '/images/projects/idle-intelligence-dashboard-sakthi.png',
    imageAlt: 'IDLE dashboard showing course enrollment, lessons completed, and skills progress.',
    features: [
      'Secure authentication with access and refresh tokens.',
      'Course management, interactive quizzes, and result tracking.',
      'AI-powered chatbot and personalized learning recommendations.',
    ],
    demoUrl: 'https://idleproject.vercel.app/',
    githubUrl: 'https://github.com/SAKTHISUNDARV/IntelligentDigitalLearningEcosystem',
    status: 'Completed',
  },
  {
    id: 'arogya-gpt',
    title: 'ArogyaGPT',
    category: 'AI & Machine Learning',
    description:
      'A multilingual AI-powered medical report simplification and intelligent health assistant that converts complex medical information into understandable explanations.',
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Llama 3',
      'LangChain',
      'FAISS',
    ],
    imageUrl: '/images/projects/arogya-gpt-app.png',
    imageAlt: 'ArogyaGPT landing page showing its medical report analysis flow.',
    features: [
      'Medical report extraction and interpretation.',
      'Multilingual explanations in 10 Indian languages.',
      'AI-powered contextual assistance.',
    ],
    githubUrl: 'https://github.com/SanjayMuthuswamy/ArogyaGPT',
    contribution: 'Frontend Development & Backend API Management.',
    status: 'Completed',
  },
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    category: 'Java & Database Engineering',
    description:
      'A Java-based banking application designed to manage customer accounts and financial transactions using object-oriented programming and database connectivity.',
    technologies: ['Java', 'OOP', 'JDBC', 'MySQL'],
    imageUrl: '/images/projects/bank-management-source.png',
    imageAlt: 'Bank Management System Java source code open in Visual Studio Code.',
    features: [
      'Account creation and customer authentication.',
      'Deposit, withdrawal, and fund transfers.',
      'Transaction history and database operations using DAO and Service patterns.',
    ],
    githubUrl: 'https://github.com/SAKTHISUNDARV/bank-management-system',
    contribution: 'Solo Developer — Java OOP Architecture & MySQL JDBC Engine',
    status: 'Completed',
  },
  {
    id: 'deepfakeguard',
    title: 'DeepFakeGuard',
    category: 'Computer Vision & AI',
    description:
      'An AI-powered application that detects manipulated images and videos using deep learning and computer vision.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI'],
    imageUrl: '/images/projects/deepfakeguard-app.png',
    imageAlt: 'DeepFakeGuard home page with its media upload action.',
    features: [
      'Image and video upload interface.',
      'Backend prediction API integration.',
      'Deepfake classification.',
    ],
    githubUrl: 'https://github.com/SAKTHISUNDARV/deepfake-guard',
    contribution: 'Frontend Development, Data Collection & Backend API Development.',
    status: 'Completed',
  },
];
