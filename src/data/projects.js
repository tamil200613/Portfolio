export const projectsData = [
  {
    id: "ai-resume-analysis",
    featured: true,
    title: "AI Resume Analysis & Job Recommendation System",
    category: "AI / ML & Web App",
    shortDesc: "An AI-powered recruitment support platform that analyzes resumes using NLP, evaluates ATS compatibility, identifies skills and skill gaps, and recommends suitable job opportunities.",
    problem: "Job seekers struggle to evaluate their resume's ATS compatibility and identify technical skill gaps required for target engineering roles.",
    solution: "Engineered an intelligent recruitment system that parses resume text with NLP, calculates semantic similarity ATS scores, highlights missing skills, and matches candidates to target jobs.",
    techStack: ["Python", "Flask", "Scikit-learn", "NLP", "HTML5", "CSS3", "JavaScript"],
    keyFeatures: [
      "Resume upload & multi-format document text extraction",
      "NLP-based entity recognition for automated skill extraction",
      "ATS compatibility scoring algorithm against job descriptions",
      "Detailed technical skill gap detection & analysis reports",
      "Dynamic job recommendation engine based on skill profiles",
      "Dual interactive dashboards tailored for Students and Recruiters"
    ],
    myContribution: "Architected the Flask microframework API, integrated NLP keyword extraction algorithms, implemented Scikit-learn similarity metrics, and designed the responsive recruiter/candidate interfaces.",
    githubUrl: "https://github.com/tamil200613/AI-RESUME-ANALYSIS-AND-JOB-RECOMMENDATION.git",
    liveDemoUrl: null,
    badgeText: "Featured Project"
  },
  {
    id: "ai-powered-learning",
    featured: false,
    title: "AI-Powered Learning Platform",
    category: "Machine Learning",
    shortDesc: "An intelligent learning platform designed to provide personalized learning support and recommendations using machine learning techniques.",
    problem: "Traditional online learning platforms offer fixed curricula that fail to adapt to individual student knowledge levels and learning paces.",
    solution: "Developed an adaptive study platform using Scikit-learn classification models to evaluate user assessment data and dynamically recommend tailored content modules.",
    techStack: ["Python", "Flask", "Scikit-learn", "HTML5", "CSS3", "JavaScript"],
    keyFeatures: [
      "Personalized module recommendation engine",
      "Intelligent study content & exercise suggestions",
      "User progress tracking & performance analytics",
      "Interactive candidate learning dashboard",
      "Machine learning integration for adaptive study pathways"
    ],
    myContribution: "Preprocessed student performance datasets, trained Scikit-learn recommendation models, established Flask REST APIs, and built the frontend dashboard views.",
    githubUrl: "https://github.com/tamil200613/AI-POWERED-LEARNING.git",
    liveDemoUrl: null,
    badgeText: "AI / ML"
  },
  {
    id: "emotion-detection",
    featured: false,
    title: "Real-Time Emotion Detection System",
    category: "Computer Vision & Deep Learning",
    shortDesc: "A computer vision application that detects faces through a camera and classifies facial expressions into multiple emotion categories using deep learning.",
    problem: "Real-time facial expression analysis requires efficient video frame extraction, face boundary detection, and rapid deep neural network inference.",
    solution: "Constructed an end-to-end computer vision pipeline combining OpenCV Haar Cascade face detection with a custom Convolutional Neural Network (CNN) in TensorFlow/Keras.",
    techStack: ["Python", "TensorFlow", "Keras", "OpenCV", "Haar Cascade", "CNN"],
    keyFeatures: [
      "Real-time video feed acquisition & pre-processing",
      "High-speed face localization via Haar Cascade classifiers",
      "Deep Convolutional Neural Network (CNN) classifier",
      "Multi-class emotion categorization (Happy, Neutral, Sad, Angry, Surprised)",
      "Low-latency video inference pipeline with visual bounding boxes"
    ],
    myContribution: "Designed and trained the deep CNN architecture in TensorFlow/Keras, integrated OpenCV webcam streams, and optimized model inference frame rates.",
    githubUrl: "https://github.com/tamil200613/Emotion_model",
    liveDemoUrl: null,
    badgeText: "Deep Learning"
  },
  {
    id: "employee-management",
    featured: false,
    title: "Employee Management System",
    category: "Full-Stack Web App",
    shortDesc: "A web-based employee management application that provides secure authentication and complete employee record management through CRUD operations.",
    problem: "Organizations require a centralized, secure system to manage staff records, department data, and administrative access rights.",
    solution: "Built a full-stack Flask application connected to a MySQL relational database providing session authentication and responsive CRUD workflows.",
    techStack: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "Bootstrap"],
    keyFeatures: [
      "Secure user login & session-based authentication",
      "Employee registration & comprehensive profile management",
      "Full CRUD operations (Create, Read, Update, Delete records)",
      "Structured MySQL relational database schema",
      "Admin control panel with search filters and record sorting"
    ],
    myContribution: "Designed relational MySQL database schemas, implemented Flask backend authentication logic and database routes, and built responsive management templates.",
    githubUrl: "https://github.com/tamil200613",
    liveDemoUrl: null,
    badgeText: "Full-Stack Web"
  }
];
