export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  isRecent?: boolean;
}

export interface ProjectMetric {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  integrations?: string[];
  bullets?: string[];
  highlights?: ProjectMetric[];
  description: string;
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
  category: string;
  imagePlaceholderGradient: string;
  imageUrl?: string;
  leftTopImage?: string;
  leftBottomImage?: string;
  rightTallImage?: string;
  images?: { url: string; title: string }[];
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: { name: string; level?: number; icon?: string }[];
}

export interface CertificationItem {
  title: string;
  organization?: string;
  type: 'certification' | 'simulation' | 'hackathon' | 'leadership';
  description?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Jayanta Mahato",
    title: "Full-Stack Web Developer",
    tagline: "Building fast, scalable web applications with React, Next.js, and Node.js",
    email: "jayantomahato.16@gmail.com",
    phone: "+91 9234326520",
    location: "India",
    github: "https://github.com/jayantamahato1201",
    githubDisplay: "github.com/jayantamahato1201",
    linkedin: "https://in.linkedin.com/in/jayanta-mahato-67023a258",
    linkedinDisplay: "https://in.linkedin.com/in/jayanta-mahato-67023a258",
    portfolioUrl: "",
    portfolioDisplay: "",
    resumeUrl: "https://drive.google.com/file/d/1NqiMH1suHR8nQThlEIiPVek-104Ye9ZC/view?usp=sharing",
    resumeDownloadUrl: "https://drive.google.com/uc?export=download&id=1NqiMH1suHR8nQThlEIiPVek-104Ye9ZC",
    resumeFilename: "Jayanta_Mahato_Resume.pdf",
    about: "Motivated Full-Stack Web Developer with hands-on internship experience building responsive web applications. Proficient in JavaScript, React.js, Next.js, and Node.js, with a strong foundation in Data Structures and Algorithms. Proven ability to optimize application performance, integrate RESTful APIs, and collaborate effectively in Agile environments."
  },

  education: {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    institution: "Roorkee Institute Of Technology",
    location: "Roorkee, Uttarakhand",
    period: "Aug 2022 – Aug 2026",
    coursework: ["Data Structures & Algorithms (C++)", "OOPs", "DBMS (SQL)", "Java", "Python"]
  },

  skills: [
    {
      category: "Languages",
      iconName: "Code2",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "C++ / C", level: 85 },
        { name: "Python", level: 80 },
        { name: "SQL", level: 85 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 }
      ]
    },
    {
      category: "Frameworks & Libraries",
      iconName: "Layers",
      skills: [
        { name: "React.js", level: 92 },
        { name: "Next.js", level: 88 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "WordPress", level: 75 }
      ]
    },
    {
      category: "Tools & Databases",
      iconName: "Database",
      skills: [
        { name: "Firebase", level: 85 },
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 88 },
        { name: "GCP", level: 70 },
        { name: "Android Studio", level: 68 },
        { name: "VS Code", level: 95 },
        { name: "Cursor AI", level: 90 }
      ]
    },
    {
      category: "Practices",
      iconName: "GitBranch",
      skills: [
        { name: "Git", level: 90 },
        { name: "GitHub", level: 92 },
        { name: "Agile Development", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "Performance Optimization", level: 85 }
      ]
    }
  ] as SkillCategory[],

  experiences: [
    {
      id: "exp-1",
      role: "SDE Intern",
      company: "Bluestock Fintech Pvt. Ltd.",
      location: "Remote",
      period: "Jun 2025 – Jul 2025",
      isRecent: true,
      highlights: [
        "Engineered reusable React.js components and integrated secure RESTful APIs to streamline data delivery.",
        "Optimized frontend rendering and reduced API response latencies by 25% through efficient state management.",
        "Collaborated closely with cross-functional engineering teams utilizing Git and Agile sprint methodologies."
      ]
    },
    {
      id: "exp-2",
      role: "Web Designer Intern",
      company: "TATA MOTORS",
      location: "Jamshedpur, India",
      period: "Jun 2024 – Jul 2024",
      highlights: [
        "Developed and modularized highly responsive UI components for the internal corporate web application \"RAINBOW\".",
        "Designed high-conversion landing pages and structured frontend application logic integrated with relational databases."
      ]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "job-portal",
      title: "AI Job Hunter & Career Automation Agent",
      subtitle: "AI-Driven Full-Stack Automation Platform",
      stack: ["React", "TypeScript", "Node.js", "Express", "Gemini AI", "Google APIs"],
      integrations: ["Google Search Grounding", "Google Sheets API", "OAuth 2.0"],
      bullets: [
        "Crawls real-time jobs from multiple job boards.",
        "Uses AI to match resumes with job descriptions.",
        "Generates ATS-optimized resumes & cover letters.",
        "Automates application tracking with Google Sheets.",
        "Includes interview preparation and career assistant."
      ],
      highlights: [
        { icon: "🎯", title: "AI Powered", subtitle: "Real-time Job Matching" },
        { icon: "⚡", title: "ATS Optimized", subtitle: "Resume & Cover Letter Generation" },
        { icon: "🌐", title: "Live Search", subtitle: "Multiple Job Boards" }
      ],
      description: "An AI-driven full-stack web application that automates real-time job discovery, ATS resume customization, cover letter generation, mock interview coaching, and application logging with live web search grounding and Google Workspace integration.",
      githubUrl: "https://github.com/jayantamahato1201",
      liveUrl: "",
      featured: true,
      category: "AI & Full Stack",
      imagePlaceholderGradient: "from-blue-600 via-indigo-600 to-purple-600",
      imageUrl: "/images/jobhunter-dashboard.jpg",
      leftTopImage: "/images/jobhunter-scraper.jpg",
      leftBottomImage: "/images/jobhunter-tailor.jpg",
      rightTallImage: "/images/jobhunter-dashboard.jpg",
      images: [
        { url: "/images/jobhunter-dashboard.jpg", title: "Autonomic Engine & Analytics Dashboard" },
        { url: "/images/jobhunter-scraper.jpg", title: "Live Board Scraper & Match Evaluation" },
        { url: "/images/jobhunter-tailor.jpg", title: "Auto-Tailor Hub & ATS Resume Generator" }
      ]
    },
    {
      id: "ecommerce-app",
      title: "LUSHY – Multi-Category E-Commerce Platform",
      subtitle: "Full-Stack MERN Marketplace",
      stack: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Vite"],
      integrations: ["JWT Auth", "Cloudinary", "REST APIs", "AI Integration"],
      bullets: [
        "Multi-category marketplace inspired by Amazon & Nykaa.",
        "Advanced admin product catalog & analytics dashboard.",
        "Secure multi-step checkout with instant payment gateways.",
        "Intelligent product search & real-time inventory engine.",
        "Responsive, high-conversion UI built for desktop and mobile."
      ],
      highlights: [
        { icon: "🛍️", title: "Multi-Category", subtitle: "Full-Scale Marketplace" },
        { icon: "🔒", title: "Secure Checkout", subtitle: "Automated Tax & Payment Flow" },
        { icon: "📊", title: "Admin Portal", subtitle: "Inventory & Order Control" }
      ],
      description: "LUSHY is a modern, full-stack e-commerce platform providing a premium shopping experience across Electronics, Fashion, Beauty, Home & Kitchen, Grocery, and Lifestyle with secure authentication, admin controls, and seamless checkout.",
      githubUrl: "https://github.com/jayantamahato1201",
      liveUrl: "",
      featured: true,
      category: "Full Stack",
      imagePlaceholderGradient: "from-amber-600 via-rose-600 to-red-600",
      imageUrl: "/images/lushy-main.jpg",
      leftTopImage: "/images/lushy-checkout.jpg",
      leftBottomImage: "/images/lushy-product.jpg",
      rightTallImage: "/images/lushy-main.jpg",
      images: [
        { url: "/images/lushy-main.jpg", title: "LUSHY Multi-Category Storefront & Deals" },
        { url: "/images/lushy-checkout.jpg", title: "Secure Checkout & Order Workflow" },
        { url: "/images/lushy-product.jpg", title: "Botanical Beauty Product Detail View" }
      ]
    },
    {
      id: "easygo-trip",
      title: "EasyGo Trip",
      subtitle: "Tour & Travel Web Application",
      stack: ["React.js", "Next.js", "Firebase", "Tailwind CSS"],
      integrations: ["Google Maps API", "Firebase Auth", "Cloud Firestore"],
      bullets: [
        "AI-powered search for global flights, stays, and hidden gems.",
        "Interactive flight & hotel search engine with live pricing.",
        "Automated cost estimation & smart itinerary planner.",
        "Secure user authentication & trip bookmarking system.",
        "State-persisted theme engine with dark/light mode toggle."
      ],
      highlights: [
        { icon: "✈️", title: "Flight & Hotel", subtitle: "Real-time Travel Booking" },
        { icon: "🤖", title: "AI Assistant", subtitle: "EasyGo AI Location Guide" },
        { icon: "🌍", title: "Global Explore", subtitle: "Destinations & Deals Hub" }
      ],
      description: "Engineered a full-featured, responsive travel website featuring secure user authentication, booking modules, automated cost estimation, client-side search indexing, and a state-persisted theme engine.",
      githubUrl: "https://github.com/jayantamahato1201",
      liveUrl: "https://easygotrip.vercel.app",
      featured: true,
      category: "Full Stack",
      imagePlaceholderGradient: "from-indigo-600 via-purple-600 to-pink-600",
      imageUrl: "/images/easygo-trip.jpg",
      leftTopImage: "/images/easygo-flights.jpg",
      leftBottomImage: "/images/easygo-hotels.jpg",
      rightTallImage: "/images/easygo-trip.jpg",
      images: [
        { url: "/images/easygo-trip.jpg", title: "AI Search & Field Notes Hero" },
        { url: "/images/easygo-flights.jpg", title: "Find Your Perfect Flight" },
        { url: "/images/easygo-hotels.jpg", title: "Find Your Perfect Stay" },
        { url: "/images/easygo-destinations.jpg", title: "Explore Amazing Destinations" },
        { url: "/images/easygo-auth.jpg", title: "Create Account & Authentication" }
      ]
    },
    {
      id: "prodesign-vector",
      title: "ProDesign Vector",
      subtitle: "Advanced Vector Graphics Editor",
      stack: ["React.js", "TypeScript", "HTML5 Canvas", "Tailwind CSS", "Vite"],
      integrations: ["Vector-SVG Core", "Canvas Engine", "State Persistence"],
      bullets: [
        "High-precision browser vector drawing canvas workspace.",
        "Layer outline management with locking & renaming features.",
        "Interactive shape manipulation, color fills, and stroke styles.",
        "Creative Tools Kit with instant glassmorphism & neon presets.",
        "Direct vector SVG and high-resolution PNG asset export."
      ],
      highlights: [
        { icon: "🎨", title: "Vector Engine", subtitle: "Interactive Canvas Shapes" },
        { icon: "⚡", title: "Inspector Panel", subtitle: "Live Property Controls" },
        { icon: "📐", title: "SVG/PNG Export", subtitle: "Instant Asset Production" }
      ],
      description: "Built a professional browser-based vector graphics editor enabling users to create, edit, and manipulate shapes with interactive drawing, layer management, undo/redo, and SVG/PNG export.",
      githubUrl: "https://github.com/jayantamahato1201",
      liveUrl: "https://prodesign-vector.vercel.app/",
      featured: true,
      category: "Web App",
      imagePlaceholderGradient: "from-emerald-600 via-teal-600 to-cyan-600",
      imageUrl: "/images/prodesign-dark.jpg",
      leftTopImage: "/images/prodesign-light.jpg",
      leftBottomImage: "/images/prodesign-properties.jpg",
      rightTallImage: "/images/prodesign-dark.jpg",
      images: [
        { url: "/images/prodesign-dark.jpg", title: "Dark Theme Editor & Creative Tools Kit" },
        { url: "/images/prodesign-light.jpg", title: "Light Theme Vector Canvas Workspace" },
        { url: "/images/prodesign-properties.jpg", title: "Properties Panel & Inspector Controls" }
      ]
    }
  ] as ProjectItem[],

  certifications: [
    {
      title: "AI/ML with Cloud Computing",
      organization: "RIT ROORKEE",
      type: "certification",
      description: "Specialized training and certification in Artificial Intelligence, Machine Learning techniques, and Cloud Computing concepts."
    },
    {
      title: "Full-Stack MERN Development",
      organization: "Certification Program",
      type: "certification",
      description: "Comprehensive training in MongoDB, Express.js, React.js, and Node.js full-stack software architecture."
    },
    {
      title: "GenAI Powered Data Analytics",
      organization: "Job Simulation",
      type: "simulation",
      description: "Hands-on experience deploying generative AI workflows for enterprise data analytics and automated reporting."
    },
    {
      title: "IIT Bombay C Programming Certification",
      organization: "IIT Bombay",
      type: "certification",
      description: "Core algorithms, memory management, and structured C programming validated by IIT Bombay."
    },
    {
      title: "Competitive Campus Hackathons",
      type: "hackathon",
      description: "Active participant in competitive 24-hour campus hackathons prototyping rapid full-stack solutions."
    },
    {
      title: "Coordinator, College Sports Event",
      type: "leadership",
      description: "Managed inter-college logistics, team scheduling, and event operations for multi-institutional tournaments."
    }
  ] as CertificationItem[]
};
