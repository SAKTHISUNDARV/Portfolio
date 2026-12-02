export interface NavItem {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'email';
  ariaLabel: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: 'code' | 'layers' | 'graduation' | 'calendar';
}

export interface PortfolioData {
  personal: {
    firstName: string;
    lastName: string;
    monogram: string;
    badge: string;
    title: { primary: string; secondary: string };
    bio: string;
    profileImage: string;
    resumeUrl: string;
  };
  navigation: NavItem[];
  socialLinks: SocialLink[];
  stats: StatItem[];
}

export const contactDetails = {
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL?.trim() ?? '',
  gmailAddress: import.meta.env.VITE_GMAIL_ADDRESS?.trim() ?? '',
  githubUrl: import.meta.env.VITE_GITHUB_URL?.trim() ?? '',
};

const isConfigured = (value: string | undefined) =>
  Boolean(value?.trim() && !/(your-profile|your-github-username|you@gmail\.com)/i.test(value));

export const resolvedContact = {
  emailAddress: isConfigured(contactDetails.gmailAddress)
    ? contactDetails.gmailAddress
    : 'sakthisundar.vb@gmail.com',
  githubUrl: isConfigured(contactDetails.githubUrl)
    ? contactDetails.githubUrl
    : 'https://github.com/SAKTHISUNDARV',
  linkedinUrl: isConfigured(contactDetails.linkedinUrl)
    ? contactDetails.linkedinUrl
    : 'https://www.linkedin.com/in/sakthi-sundarv/',
};

export const portfolioData: PortfolioData = {
  personal: {
    firstName: 'Sakthi',
    lastName: 'Sundar',
    monogram: 'SS',
    badge: "Hello, I'm",
    title: {
      primary: 'AI & Data Science Undergraduate',
      secondary: 'Aspiring Software Developer',
    },
    bio: 'I’m an AI & Data Science undergraduate at Bannari Amman Institute of Technology, passionate about building practical software solutions. I work with Java, Python, and modern web technologies to solve real-world problems.',
    profileImage: '/images/profile.png',
    resumeUrl: '/Resume.pdf',
  },

  navigation: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ],

  socialLinks: [
    {
      name: 'GitHub',
      url: resolvedContact.githubUrl,
      icon: 'github',
      ariaLabel: "Visit Sakthi Sundar's GitHub profile",
    },
    {
      name: 'LinkedIn',
      url: resolvedContact.linkedinUrl,
      icon: 'linkedin',
      ariaLabel: 'Connect with Sakthi Sundar on LinkedIn',
    },
    {
      name: 'Email',
      url: `mailto:${resolvedContact.emailAddress}`,
      icon: 'email',
      ariaLabel: 'Send an email to Sakthi Sundar',
    },
  ],

  stats: [
    { id: 'projects', value: '4', label: 'Featured Projects', icon: 'code' },
    { id: 'technologies', value: '15+', label: 'Tools & Technologies', icon: 'layers' },
    { id: 'degree', value: 'B.Tech', label: 'AI & Data Science', icon: 'graduation' },
    { id: 'semester', value: '2023 – 2027', label: 'Undergraduate', icon: 'calendar' },
  ],
};
