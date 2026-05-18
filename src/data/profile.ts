interface NewsItem {
  date: string;
  text: string;
  link?: { href: string; label: string };
}

interface EducationItem {
  degree: string;
  institution: string;
  country: string;
  period: string;
  note?: string;
}

interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

interface TeachingItem {
  role: string;
  course: string;
  institution: string;
  semester: string;
  link?: string;
}

interface StudentItem {
  name: string;
  level: string;       // "Bachelor's Thesis", "Master's Thesis", "Research Internship"
  topic: string;
  year: string;
  cosupervisor?: string;
}

interface ServiceItem {
  role: string;
  venue: string;
  years: string;
}

interface AwardItem {
  title: string;
  year: string;
}

export const profile = {
  // ── Basic info ─────────────────────────────────────────────────────────────
  name: "Magdalena Wysocki",
  title: "PhD Student",
  institution: "Technical University of Munich",
  department: "CAMP — Computer Aided Medical Procedures & Augmented Reality",
  advisor: "Prof. Dr. Nassir Navab",
  email: "magdalena.wysocki@tum.de",

  // ── Bio ────────────────────────────────────────────────────────────────────
  shortBio:
    "PhD student at TUM working on 3D/4D organ reconstruction from ultrasound, physics-based neural implicit representations, and medical image analysis, advised by Prof. Dr. Nassir Navab.",

  bio: `I am a PhD student at the CAMP chair (Computer Aided Medical Procedures & Augmented Reality) at the Technical University of Munich, advised by Prof. Dr. Nassir Navab. My research focuses on 3D and 4D organ reconstruction from ultrasound imaging, with a particular interest in physics-based neural implicit representations.

I aim to find meaningful connections between imaging physics and modern learning-based methods — rethinking reconstruction from first principles to produce rigorous, inventive solutions for medical imaging. My work spans medical ultrasound, large-scale 3D reconstruction, and surgical scene understanding.

I collaborate with groups at Stanford University, Carnegie Mellon University, École Centrale de Nantes, and the University of Hong Kong. I serve as a reviewer for MICCAI, CVPR, ECCV, MIDL, and several ultrasound journals, and mentor M.Sc. and B.Sc. students at TUM.`,

  // ── Photo ──────────────────────────────────────────────────────────────────
  // Save your photo as public/profile.jpg, then set to "/profile.jpg"
  photo: "/myphoto.jpg",

  // ── Links ──────────────────────────────────────────────────────────────────
  links: {
    googleScholar: "https://scholar.google.com/citations?user=5A-PRkoAAAAJ",
    github: "https://github.com/magdalena-wysocki",
    twitter: "",
    linkedin: "https://www.linkedin.com/in/magdalena-wysocki/",
    cv: "/cv.pdf",
  },

  // ── Research interests ─────────────────────────────────────────────────────
  researchInterests: [
    "3D Computer Vision",
    "3D Reconstruction",
    "Medical Image Analysis",
    "Ultrasound Reconstruction",
    "Physics-Based Rendering",
  ],

  // ── Education ──────────────────────────────────────────────────────────────
  education: [
    {
      degree: "PhD, Computer Aided Medical Procedures",
      institution: "Technical University of Munich",
      country: "Germany",
      period: "Apr 2024 – present",
      note: "Supervisor: Prof. Dr. Nassir Navab · Research focus: 3D/4D organ reconstruction from ultrasound imaging",
    },
    {
      degree: "M.Sc. Robotics, Cognition, Intelligence",
      institution: "Technical University of Munich",
      country: "Germany",
      period: "Oct 2019 – Aug 2023",
    },
    {
      degree: "B.Eng. Electronics",
      institution: "Wroclaw University of Science and Technology",
      country: "Poland",
      period: "Oct 2013 – Feb 2017",
    },
  ] satisfies EducationItem[],

  // ── International research experience ─────────────────────────────────────
  researchExperience: [
    {
      role: "Visiting Researcher (BayFrance Mobility)",
      organization: "École Centrale de Nantes — LS2N Laboratory",
      location: "Nantes, France",
      period: "2024 – 2025",
      bullets: [
        "Collaborative research visit hosted by Prof. Diana Mateus.",
        "Joint research initiatives resulting in co-authored publications.",
      ],
    },
    {
      role: "Research Collaborator",
      organization: "University of Hong Kong",
      location: "Hong Kong",
      period: "2024 – 2025",
      bullets: [
        "Collaborated with visiting researcher Yingqi Li from Prof. Ka-Wai Kwok's group.",
        "Joint research resulting in a co-authored publication.",
      ],
    },
    {
      role: "Research Collaborator",
      organization: "Stanford University — Department of Radiology",
      location: "Stanford, CA, USA",
      period: "2024",
      bullets: [
        "Collaborated with Walter Simson at the Stanford School of Medicine.",
        "Joint research resulting in a co-authored publication.",
      ],
    },
    {
      role: "Research Collaborator & Co-Supervisor",
      organization: "Carnegie Mellon University & TUM",
      location: "Pittsburgh, PA, USA / Munich, Germany",
      period: "2023 – 2024",
      bullets: [
        "Collaborated with Prof. John Galeotti and Prof. Howie Choset (CMU), resulting in joint publications.",
        "Co-supervised M.S. thesis: Neural Implicit Representations for Medical Ultrasound Volumes and 3D Anatomy-specific Reconstructions.",
      ],
    },
  ] satisfies ExperienceItem[],

  // ── Teaching ───────────────────────────────────────────────────────────────
  teaching: [
    {
      role: "Teaching Assistant",
      course: "TODO: Add course name",
      institution: "Technical University of Munich",
      semester: "2024 – present",
    },
  ] as TeachingItem[],

  // ── Students supervised ────────────────────────────────────────────────────
  students: [
    {
      name: "TODO: Add student name",
      level: "Master's Thesis",
      topic: "TODO: Add thesis topic",
      year: "2024 – present",
    },
  ] as StudentItem[],

  // ── Academic service ───────────────────────────────────────────────────────
  service: [
    {
      role: "Reviewer",
      venue: "MICCAI, CVPR, ECCV, MIDL, MEDAI",
      years: "2023 – present",
    },
    {
      role: "Reviewer",
      venue: "Ultrasonic Imaging; IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control",
      years: "2023 – present",
    },
  ] satisfies ServiceItem[],

  // ── Awards & Honours ───────────────────────────────────────────────────────
  awards: [
    {
      title: "DAAD Study Scholarship for Graduates of All Disciplines",
      year: "2018",
    },
  ] satisfies AwardItem[],

  // ── Languages ──────────────────────────────────────────────────────────────
  languages: [
    { language: "Polish", level: "Native" },
    { language: "English", level: "C1" },
    { language: "German", level: "C1" },
  ],

  // ── News ───────────────────────────────────────────────────────────────────
  news: ([] as NewsItem[]).concat([
    {
      date: "2025",
      text: "Paper accepted at NeurIPS 2025 (video understanding).",
    },
    {
      date: "2025",
      text: "Multiple papers accepted at MICCAI 2025.",
    },
    {
      date: "2025",
      text: "UltraNBA accepted at ICCV 2025. Invited oral at ICCV 2025 workshop.",
    },
    {
      date: "2025",
      text: "ZAHA accepted at WACV 2025.",
    },
    {
      date: "2024",
      text: "Ultra-NeRF accepted as oral at MIDL 2024.",
    },
    {
      date: "2024",
      text: "Invited oral presentation at ECCV 2024 workshop.",
    },
  ]),
};
