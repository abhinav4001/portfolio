/**
 * Single Source of Truth for Abhinav P S's Engineering Portfolio.
 * Synced directly with Abhinav_P_S.pdf.
 *
 * ============================================================================
 * CONTACT & RESUME:
 * - `email`: Line 25
 * - `linkedinUrl`: Line 27
 * - `resumePdfPath`: Line 27 (Google Drive resume link)
 *
 * PROJECT SCREENSHOTS (/public/projects/):
 * - `/projects/pitwall.webp`
 * - `/projects/pitwall-telemetry.webp`
 * - `/projects/aevorix.svg`
 * - `/projects/traffic-sign.webp`
 * ============================================================================
 */

export const ENGINEER_CONTACT = {
  name: "Abhinav P S",
  handle: "@abhinav4001",
  location: "Thrissur, Kerala",
  degree: "B.Tech in Computer Science & Engineering",
  availability: "AVAILABLE FOR 2026/2027 ROLES",
  email: "abhinavps804@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/abhinavps",
  resumePdfPath: "https://drive.google.com/file/d/11cCF358aoA2dUk3oscnvFfpr7tClBXRi/view?usp=sharing",
  githubUrl: "https://github.com/abhinav4001",
  pitwallUrl: "https://pitwall.abhinavps.me",
} as const;

export const ABOUT_ME = {
  kicker: "WHO I AM & WHAT I BUILD",
  headline: "Final-year CS engineer turning complex data into fast, interactive software.",
  paragraphs: [
    "I'm Abhinav P S, a B.Tech Computer Science & Engineering student at SNM Institute of Management and Technology (2023–2027), based in Thrissur, Kerala. I work across the full stack—from designing FastAPI backends and PostgreSQL schemas to building responsive React and Three.js interfaces.",
    "I gravitate toward real-world data pipelines that demand clarity: live Formula 1 telemetry and pit-strategy modelling in PitWall, explainable clinical RAG with SHAP and LIME in AEVORIX, and real-time road sign classification with TensorFlow and OpenCV.",
    "Previously, I interned as a Web Development Intern at Small Binary LLP, building React UI components and integrating REST APIs with MySQL on Microsoft Azure. I'm currently shipping PitWall and open to 2026/2027 software engineering and applied AI roles.",
  ],
  facts: [
    { label: "BASE", value: "Thrissur, Kerala" },
    { label: "DEGREE", value: "B.Tech CSE · 2023–2027" },
    { label: "FOCUS", value: "Full-Stack, 3D Web & Applied AI" },
    { label: "EXPERIENCE", value: "Web Dev Intern · Small Binary LLP" },
    { label: "SHIPPED", value: "pitwall.abhinavps.me", href: "https://pitwall.abhinavps.me" },
    { label: "STATUS", value: "Available for 2026/2027 roles" },
  ],
} as const;

export const EDUCATION = {
  university: {
    institution: "SNM Institute of Management and Technology",
    location: "Ernakulam, KL",
    degree: "B.Tech in Computer Science and Engineering",
    cgpa: "7.89/10",
    period: "2023 – 2027",
  },
  highSchool: {
    institution: "Bharatiya Vidya Bhavan's Vidya Mandir",
    location: "Thrissur, KL",
    credential: "Higher Secondary Education (Class XII)",
    year: "2022",
  },
} as const;

export const EXPERIENCE = {
  role: "Web Development Intern",
  company: "Small Binary LLP",
  location: "Ernakulam, KL",
  period: "Jun 2025 – Jul 2025",
  highlights: [
    "Completed a hands-on full-stack internship building responsive UI components with React (JSX), HTML, and CSS.",
    "Integrated REST APIs with MySQL databases hosted on Microsoft Azure, gaining practical experience in client-server workflows and debugging.",
  ],
} as const;

export type ProjectCategory = "Full-Stack" | "AI / ML";
export type FilterCategory = "All" | ProjectCategory;
export type DomainCode = "WEB" | "AI";

export interface ProjectCaseStudy {
  readonly problem: string;
  readonly architectureDiagram: string;
  readonly tradeoffs: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly shortDescriptor: string;
  readonly thesis: string;
  readonly year: string;
  readonly role: string;
  readonly category: ProjectCategory;
  readonly domainCode: DomainCode;
  readonly stamp: string;
  readonly image: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly secondaryImage?: string;
  readonly secondaryImageWidth?: number;
  readonly secondaryImageHeight?: number;
  readonly imageAlt: string;
  readonly coreStack: readonly string[];
  readonly status: string;
  readonly metricBadge: string;
  readonly links: {
    readonly github?: string;
    readonly live?: string;
  };
  readonly caseStudy: ProjectCaseStudy;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "pitwall",
    index: "01",
    code: "NO. 01",
    title: "PitWall",
    shortDescriptor: "F1 race strategy, telemetry & championship platform",
    thesis:
      "Full-stack Formula 1 telemetry and strategy companion exposing 20+ FastAPI REST endpoints backed by OpenF1, FastF1, and Jolpica APIs, paired with an interactive React, Tailwind CSS, and Three.js 3D web interface.",
    year: "2026",
    role: "Full-Stack & 3D Web",
    category: "Full-Stack",
    domainCode: "WEB",
    stamp: "FLAGSHIP",
    image: "/projects/pitwall.webp",
    imageWidth: 1400,
    imageHeight: 744,
    secondaryImage: "/projects/pitwall-telemetry.webp",
    secondaryImageWidth: 1400,
    secondaryImageHeight: 729,
    imageAlt: "PitWall Formula 1 race strategy and 3D circuit telemetry interface",
    coreStack: [
      "Python",
      "FastAPI",
      "React",
      "Tailwind CSS",
      "Three.js",
      "Supabase",
      "PostgreSQL",
      "GitHub Actions",
    ],
    status: "LIVE · CI-VERIFIED",
    metricBadge: "20+ FASTAPI ENDPOINTS · 3D CIRCUIT",
    links: {
      github: "https://github.com/abhinav4001/PITWALL",
      live: "https://pitwall.abhinavps.me",
    },
    caseStudy: {
      problem:
        "Formula 1 telemetry spans incompatible schemas across OpenF1 live timing, FastF1 car channels (speed, throttle, brake, RPM, DRS), and Jolpica standings. Modelling pit-loss and tyre degradation interactively requires normalized pipelines and offline replay packs.",
      architectureDiagram: `+----------------------+     +----------------------+     +----------------------+
| OpenF1 / FastF1      | --> | 20+ FastAPI REST     | --> | Supabase Auth +      |
| Jolpica + Replay Pack|     | Strategy & Tyre Eng. |     | PostgreSQL (RLS)     |
+----------------------+     +----------------------+     +----------------------+
                                        |
                                        v
                             +----------------------+
                             | React + Tailwind +   |
                             | Three.js 3D Circuits |
                             +----------------------+`,
      tradeoffs: [
        "Built a tyre strategy and pit-loss modelling engine using fitted circuit calibration bundles for lap-by-lap degradation curves and ranked pit-stop plans.",
        "Developed an interactive React + Three.js frontend featuring 3D circuit outlines, real-time car telemetry, weather feeds, and team radio playback.",
        "Implemented Supabase Auth and PostgreSQL Row-Level Security (RLS) alongside automated GitHub Actions CI enforcing ruff linting and pytest suites.",
      ],
    },
  },
  {
    id: "aevorix",
    index: "02",
    code: "NO. 02",
    title: "AEVORIX",
    shortDescriptor: "Biometric & blockchain-secured EHR with clinical RAG + XAI",
    thesis:
      "Clinical RAG pipeline using Sentence Transformers and FAISS vector indexing with Explainable AI (SHAP & LIME) risk scoring—integrated into a FastAPI/PostgreSQL EHR platform with ESP32 NFC/fingerprint auth, 5-role RBAC, and SHA-256 tamper verification.",
    year: "Jul 2026 – Present",
    role: "AI & Backend Integration",
    category: "AI / ML",
    domainCode: "AI",
    stamp: "IN PROGRESS",
    image: "/projects/aevorix.svg",
    imageWidth: 1200,
    imageHeight: 750,
    imageAlt: "AEVORIX Clinical RAG, SHAP/LIME XAI, and Biometric EHR architecture",
    coreStack: [
      "Python",
      "FastAPI",
      "FAISS",
      "Sentence Transformers",
      "SHAP",
      "LIME",
      "PostgreSQL",
      "ESP32",
    ],
    status: "ACTIVE BUILD",
    metricBadge: "CLINICAL RAG · SHAP/LIME XAI · 5-ROLE RBAC",
    links: {
      github: "https://github.com/abhinav4001",
    },
    caseStudy: {
      problem:
        "Electronic Health Records lock longitudinal patient histories and lab panels behind rigid tables, while opaque ML risk alerts lack clinical interpretability and auditability.",
      architectureDiagram: `+----------------------+     +----------------------+     +----------------------+
| Longitudinal EHR +   | --> | SentenceTransformers | --> | SHAP & LIME XAI      |
| Hierarchical Labs    |     | + FAISS Vector Index |     | Feature Attributions |
+----------------------+     +----------------------+     +----------------------+
                                        |
                                        v
                             +----------------------+
                             | FastAPI + PostgreSQL |
                             | ESP32 NFC + SHA-256  |
                             +----------------------+`,
      tradeoffs: [
        "Engineered hierarchical tabular parsing before FAISS indexing so natural-language RAG queries stay grounded across multi-visit lab panels.",
        "Paired risk-scoring predictions with SHAP and LIME feature-level attribution scores for transparent medication risk alerts.",
        "Integrated AI microservices with a 4-member team's FastAPI/PostgreSQL EHR featuring ESP32 NFC/fingerprint auth, 5-role RBAC, and SHA-256 blockchain tamper checks.",
      ],
    },
  },
  {
    id: "traffic-sign-detection",
    index: "03",
    code: "NO. 03",
    title: "AI Traffic Sign Detection",
    shortDescriptor: "Real-time TensorFlow CNN & OpenCV webcam classification",
    thesis:
      "Real-time traffic sign detection and classification pipeline built with Convolutional Neural Networks (CNN) in TensorFlow and OpenCV image preprocessing and feature extraction.",
    year: "Jan 2026 – Mar 2026",
    role: "ML & Computer Vision",
    category: "AI / ML",
    domainCode: "AI",
    stamp: "OPENCV + CNN",
    image: "/projects/traffic-sign.webp",
    imageWidth: 1067,
    imageHeight: 705,
    imageAlt: "AI-Based Real-Time Traffic Sign Detection System screenshot",
    coreStack: ["Python", "TensorFlow", "OpenCV", "NumPy"],
    status: "COMPLETE",
    metricBadge: "TENSORFLOW CNN · REAL-TIME OPENCV",
    links: {
      github: "https://github.com/abhinav4001/realtime-traffic-sign-board-detection",
    },
    caseStudy: {
      problem:
        "Real-time road sign recognition from webcam frames requires isolating candidate sign regions from cluttered backgrounds while maintaining low-latency inference stability.",
      architectureDiagram: `+----------------------+     +----------------------+     +----------------------+
| Webcam / Image Feed  | --> | OpenCV Preprocessing | --> | TensorFlow CNN       |
| (Frame Capture)      |     | & Feature Extraction |     | Sign Classification  |
+----------------------+     +----------------------+     +----------------------+`,
      tradeoffs: [
        "Combined OpenCV-based image preprocessing and feature extraction with a tuned TensorFlow CNN classifier.",
        "Prepared and evaluated labelled sign datasets, tuning hyperparameters to improve real-time classification accuracy and inference stability.",
      ],
    },
  },
] as const;

export interface ToolboxColumn {
  readonly code: string;
  readonly label: string;
  readonly items: readonly string[];
}

export const TOOLBOX_COLUMNS: readonly ToolboxColumn[] = [
  {
    code: "01",
    label: "LANGUAGES",
    items: ["Python", "C++", "C", "JavaScript", "SQL"],
  },
  {
    code: "02",
    label: "FRAMEWORKS & LIBRARIES",
    items: ["FastAPI", "React", "Tailwind CSS", "Three.js", "FAISS", "TensorFlow", "OpenCV"],
  },
  {
    code: "03",
    label: "DATABASES & CLOUD",
    items: ["PostgreSQL", "MySQL", "Supabase", "Microsoft Azure"],
  },
  {
    code: "04",
    label: "TOOLS & CORE CONCEPTS",
    items: [
      "Git",
      "GitHub Actions (CI)",
      "REST APIs",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
    ],
  },
] as const;
