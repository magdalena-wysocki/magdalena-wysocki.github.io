export interface Paper {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  tldr?: string;
  abstract: string;
  contributions?: string[];
  tags: string[];
  links: {
    paper?: string;        // direct PDF / proceedings link
    arxiv?: string;        // arXiv abstract page
    code?: string;         // GitHub repo
    project?: string;      // project / demo page
    demo?: string;
    video?: string;
    videoEmbed?: string;
  };
  figure?: string;
  figures?: { src: string; caption: string }[];
  related?: string[];
  featured?: boolean;
}

export const papers: Paper[] = [
  // ── 2026 ──────────────────────────────────────────────────────────────────

  {
    slug: "oscar-2026",
    title: "OSCAR: Occupancy-based Shape Completion via Acoustic Neural Implicit Representations",
    authors: [
      "Magdalena Wysocki",
      "Kadir Burak Buldu",
      "Miruna-Alexandra Gafencu",
      "Mohammad Farid Azampour",
      "Nassir Navab",
    ],
    venue: "arXiv preprint",
    venueShort: "arXiv 2026",
    year: 2026,
    abstract:
      "We present OSCAR, an occupancy-based shape completion method that leverages acoustic neural implicit representations to reconstruct 3D anatomy from ultrasound data. The approach extracts anatomical surface geometry directly from B-mode images without requiring anatomical labels during inference, using acoustic parameters to model unseen regions through implicit signal transmission tracking.",
    tags: ["Ultrasound", "Neural Implicit Representations", "Shape Completion", "3D Reconstruction"],
    links: {
      arxiv: "https://arxiv.org/abs/2603.08279",
    },
    related: ["ultron-2025", "ultra-nerf-2024"],
    featured: true,
  },

  {
    slug: "ultragray-2026",
    title: "UltraG-Ray: Physics-Based Gaussian Ray Casting for Novel Ultrasound View Synthesis",
    authors: [
      "Felix Duelmer",
      "Jakob Klaushofer",
      "Magdalena Wysocki",
      "Nassir Navab",
      "Mohammad Farid Azampour",
    ],
    venue: "Medical Imaging with Deep Learning (MIDL)",
    venueShort: "MIDL 2026",
    year: 2026,
    abstract:
      "UltraG-Ray introduces a learnable 3D Gaussian field coupled to a physics-based ray casting module for novel ultrasound view synthesis. By explicitly encoding ultrasound-specific parameters — attenuation and reflection — into the Gaussian representation, the method captures view-dependent attenuation and depth-dependent signal decay, yielding up to 15% improvement on MS-SSIM.",
    tags: ["Ultrasound", "Novel View Synthesis", "Physics-Based Simulation", "Gaussian Splatting"],
    links: {
      arxiv: "https://arxiv.org/abs/2603.29022",
    },
    related: ["ultraray-2025", "ultra-nerf-2024"],
  },

  // ── 2025 ──────────────────────────────────────────────────────────────────

  {
    slug: "ultron-2025",
    title: "UltrON: Ultrasound Occupancy Networks",
    authors: [
      "Magdalena Wysocki",
      "Felix Duelmer",
      "Ananya Bal",
      "Nassir Navab",
      "Mohammad Farid Azampour",
    ],
    venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
    venueShort: "MICCAI 2025",
    year: 2025,
    abstract:
      "UltrON proposes ultrasound occupancy networks for 3D reconstruction of anatomy directly from ultrasound sweeps, learning implicit occupancy fields from acoustic data. The method reduces the supervision required for learning from ultrasound scans by 90% and improves reconstruction accuracy by 26%.",
    tags: ["Ultrasound", "Occupancy Networks", "3D Reconstruction", "MICCAI"],
    links: {
      paper: "https://papers.miccai.org/miccai-2025/paper/2979_paper.pdf",
      arxiv: "https://arxiv.org/abs/2509.08991",
      code: "https://github.com/magdalena-wysocki/ultron",
    },
    related: ["oscar-2026", "ultra-nerf-2024"],
    featured: true,
  },

  {
    slug: "ultranba-2025",
    title: "UltraNBA: Neural Bundle Adjustment for Pose Refinement in 3D Freehand Ultrasound",
    authors: [
      "Vanessa Bolibar Yesilkaynak",
      "Vanessa Gonzalez Duque",
      "Magdalena Wysocki",
      "Mohammad Farid Azampour",
      "Nassir Navab",
      "Diana Mateus",
    ],
    venue: "IEEE/CVF International Conference on Computer Vision Workshops (ICCVW)",
    venueShort: "ICCVW 2025",
    year: 2025,
    abstract:
      "UltraNBA is a neural bundle adjustment framework for 3D freehand ultrasound that corrects tracking errors by leveraging spatial consistency of acoustic tissue properties, yielding higher-quality reconstructions without external tracking hardware.",
    tags: ["Ultrasound", "Bundle Adjustment", "Pose Estimation", "3D Reconstruction", "ICCV"],
    links: {
      paper: "https://openaccess.thecvf.com/content/ICCV2025W/APAH/html/Yesilkaynak_UltraNBA_Neural_Bundle_Adjustment_for_Pose_Refinement_in_3D_Freehand_ICCVW_2025_paper.html",
    },
    related: ["ultrasound-confidence-2024"],
  },

  {
    slug: "egoexor-2025",
    title: "EgoExOR: An Ego-Exo-Centric Operating Room Dataset for Surgical Activity Understanding",
    authors: [
      "Ege Özsoy",
      "Arda Mamur",
      "Felix Tristram",
      "Chantal Pellegrini",
      "Magdalena Wysocki",
      "Benjamin Busam",
      "Nassir Navab",
    ],
    venue: "Conference on Neural Information Processing Systems — Datasets & Benchmarks Track (NeurIPS)",
    venueShort: "NeurIPS 2025",
    year: 2025,
    abstract:
      "EgoExOR is the first operating room dataset combining first-person (egocentric) and third-person (exocentric) perspectives, covering 94 minutes (84,553 frames) of emulated spine procedures. The dataset integrates egocentric RGB, gaze, hand tracking, and audio with exocentric RGB-D and ultrasound imagery, annotated with 568,235 scene graph triplets across 36 entities and 22 relations.",
    tags: ["Operating Room", "Surgical AI", "Egocentric Video", "Dataset", "NeurIPS"],
    links: {
      arxiv: "https://arxiv.org/abs/2505.24287",
      code: "https://github.com/ardamamur/EgoExOR",
    },
  },

  {
    slug: "ultraray-2025",
    title: "UltraRay: Introducing Full-Path Ray Tracing in Physics-Based Ultrasound Simulation",
    authors: [
      "Felix Duelmer",
      "Mohammad Farid Azampour",
      "Magdalena Wysocki",
      "Nassir Navab",
    ],
    venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
    venueShort: "MICCAI 2025",
    year: 2025,
    abstract:
      "UltraRay introduces full-path ray tracing into physics-based ultrasound simulation, modeling the complete acoustic wave path including multi-bounce reflections. The method traces each ray from the transducer through the scene and back to the sensor, reducing artifacts and improving the realism of simulated B-mode images.",
    tags: ["Ultrasound", "Simulation", "Ray Tracing", "Physics-Based", "MICCAI"],
    links: {
      paper: "https://papers.miccai.org/miccai-2025/0963-Paper1969.html",
      arxiv: "https://arxiv.org/abs/2501.05828",
      code: "https://github.com/Felixduelmer/UltraRay",
    },
    related: ["ultragray-2026", "phocus-2024"],
  },

  {
    slug: "ultrapnet-2025",
    title: "UltRAP-Net: Reverse Approximation of Tissue Properties in Ultrasound Imaging",
    authors: [
      "Yitong Li",
      "Ka-Wai Kwok",
      "Magdalena Wysocki",
      "Nassir Navab",
      "Zhejun Jiang",
    ],
    venue: "Advanced Intelligent Systems",
    venueShort: "Adv. Intell. Syst. 2025",
    year: 2025,
    abstract:
      "UltRAP-Net estimates acoustic tissue properties from ultrasound images by inverting the image formation process. A physics-constrained extractor network recovers property maps — attenuation, reflection, border probability, scattering density — from B-mode images acquired with varying dynamic ranges.",
    tags: ["Ultrasound", "Tissue Properties", "Inverse Problems", "Medical Imaging"],
    links: {
      paper: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/aisy.202400865",
    },
    related: ["ultra-nerf-2024"],
  },

  {
    slug: "icepogo-2025",
    title: "ICE-PoGO: Improving Dynamic Panoramic Reconstruction of 4D ICE Imaging Through Pose Graph Optimization",
    authors: [
      "Sebastian Herz",
      "Magdalena Wysocki",
      "Felix Tristram",
      "J. Hickler",
      "Lena Neary-Zajiczek",
      "Nassir Navab",
    ],
    venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
    venueShort: "MICCAI 2025",
    year: 2025,
    abstract:
      "ICE-PoGO improves dynamic panoramic 3D reconstruction of 4D intracardiac echocardiography (ICE) imaging through pose graph optimization, enabling more accurate cardiac reconstructions from catheter-based ultrasound.",
    tags: ["Echocardiography", "4D Imaging", "Pose Graph Optimization", "3D Reconstruction", "MICCAI"],
    links: {
      paper: "https://link.springer.com/chapter/10.1007/978-3-032-05114-1_31",
    },
  },

  {
    slug: "zaha-2025",
    title: "ZAHA: Introducing the Level of Facade Generalization and the Large-Scale Point Cloud Facade Semantic Segmentation Benchmark Dataset",
    authors: [
      "Olaf Wysocki",
      "Yue Tan",
      "Thomas Froech",
      "Yan Xia",
      "Magdalena Wysocki",
      "Ludwig Hoegner",
      "Daniel Cremers",
      "Christoph Holst",
    ],
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    venueShort: "WACV 2025",
    year: 2025,
    abstract:
      "ZAHA introduces the largest benchmark dataset for facade semantic segmentation from point clouds, with 601 million annotated points at five and fifteen classes. The paper also proposes the Level of Facade Generalization (LoFG) metric for evaluating 3D building model reconstruction quality.",
    tags: ["Point Clouds", "Semantic Segmentation", "3D Reconstruction", "Building Models", "WACV"],
    links: {
      paper: "https://openaccess.thecvf.com/content/WACV2025/papers/Wysocki_ZAHA_Introducing_the_Level_of_Facade_Generalization_and_the_Large-Scale_WACV_2025_paper.pdf",
      arxiv: "https://arxiv.org/abs/2411.04865",
      code: "https://github.com/OloOcki/zaha",
    },
  },

  // ── 2024 ──────────────────────────────────────────────────────────────────

  {
    slug: "ultra-nerf-2024",
    title: "Ultra-NeRF: Neural Radiance Fields for Ultrasound Imaging",
    authors: [
      "Magdalena Wysocki",
      "Mohammad Farid Azampour",
      "Christine Eilers",
      "Benjamin Busam",
      "Mehrdad Salehi",
      "Nassir Navab",
    ],
    venue: "Medical Imaging with Deep Learning (MIDL)",
    venueShort: "MIDL 2024 · Oral",
    year: 2024,
    abstract:
      "Ultra-NeRF adapts Neural Radiance Fields to ultrasound imaging, learning a physics-enhanced implicit neural representation that models tissue properties from overlapping ultrasound sweeps to enable novel view synthesis and 3D reconstruction. This is the first work to address view-dependent ultrasound image synthesis using implicit neural representations.",
    tags: ["Ultrasound", "NeRF", "Neural Implicit Representations", "3D Reconstruction", "MIDL"],
    links: {
      paper: "https://proceedings.mlr.press/v227/wysocki24a/wysocki24a.pdf",
      arxiv: "https://arxiv.org/abs/2301.10520",
      code: "https://github.com/magdalena-wysocki/ultra-nerf",
    },
    related: ["ultron-2025", "oscar-2026"],
    featured: true,
  },

  {
    slug: "phocus-2024",
    title: "PHOCUS: Physics-Based Deconvolution for Ultrasound Resolution Enhancement",
    authors: [
      "Felix Duelmer",
      "Walter Simson",
      "Mohammad Farid Azampour",
      "Magdalena Wysocki",
      "Angelos Karlas",
      "Nassir Navab",
    ],
    venue: "International Workshop on Advances in Simplifying Medical Ultrasound (ASMUS), MICCAI",
    venueShort: "ASMUS @ MICCAI 2024",
    year: 2024,
    abstract:
      "PHOCUS enhances ultrasound image resolution through physics-based deconvolution of the point spread function, working directly on B-mode images. The method explicitly models the PSF to recover high-resolution reflector distributions, improving image clarity and fine anatomical detail.",
    tags: ["Ultrasound", "Image Enhancement", "Deconvolution", "Physics-Based"],
    links: {
      arxiv: "https://arxiv.org/abs/2408.03657",
      code: "https://github.com/Felixduelmer/phocus",
    },
    related: ["ultra-nerf-2024", "ultraray-2025"],
  },

  {
    slug: "ultrasound-confidence-2024",
    title: "Ultrasound Confidence Maps with Neural Implicit Representation",
    authors: [
      "Vanessa Bolibar Yesilkaynak",
      "Vanessa Gonzalez Duque",
      "Magdalena Wysocki",
      "Yordanka Velikova",
      "Diana Mateus",
      "Nassir Navab",
    ],
    venue: "Annual Conference on Medical Image Understanding and Analysis (MIUA)",
    venueShort: "MIUA 2024",
    year: 2024,
    abstract:
      "We propose a neural implicit representation approach to estimate spatially continuous confidence maps for ultrasound images, providing uncertainty estimates that can guide downstream tasks such as segmentation and registration.",
    tags: ["Ultrasound", "Confidence Maps", "Neural Implicit Representations", "Uncertainty"],
    links: {
      paper: "https://link.springer.com/chapter/10.1007/978-3-031-66958-3_7",
    },
    related: ["ultra-nerf-2024"],
  },

  {
    slug: "ultra-nerf-hamlyn-2024",
    title: "Adapting Ultra-NeRF for Practical Application: 3D Reconstruction of Live Tissue from Porcine Subjects",
    authors: [
      "Ananya Bal",
      "Magdalena Wysocki",
      "Mohammad Farid Azampour",
      "Nassir Navab",
      "Howie Choset",
      "John Galeotti",
    ],
    venue: "Proceedings of the 16th Hamlyn Symposium on Medical Robotics",
    venueShort: "Hamlyn 2024",
    year: 2024,
    abstract:
      "We adapt Ultra-NeRF for practical ex-vivo and in-vivo settings, demonstrating 3D reconstruction of live tissue from porcine subjects and evaluating the method's robustness to real-world acquisition conditions.",
    tags: ["Ultrasound", "NeRF", "In-Vivo", "3D Reconstruction", "Medical Robotics"],
    links: {},
    related: ["ultra-nerf-2024"],
  },

  // ── 2023 ──────────────────────────────────────────────────────────────────

  {
    slug: "scan2lod3-2023",
    title: "Scan2LoD3: Reconstructing Semantic 3D Building Models at LoD3 Using Ray Casting and Bayesian Networks",
    authors: [
      "Olaf Wysocki",
      "Yan Xia",
      "Magdalena Wysocki",
      "Eleonora Grilli",
      "Ludwig Hoegner",
      "Daniel Cremers",
      "Uwe Stilla",
    ],
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)",
    venueShort: "CVPRW 2023",
    year: 2023,
    abstract:
      "Scan2LoD3 reconstructs detailed Level-of-Detail 3 (LoD3) semantic 3D building models from point clouds using ray casting for facade element detection and Bayesian networks for semantic reasoning, fusing probabilistic maps of conflicts with 3D point clouds and 2D images.",
    tags: ["3D Reconstruction", "Building Models", "Point Clouds", "Semantic Segmentation", "CVPR"],
    links: {
      paper: "https://openaccess.thecvf.com/content/CVPR2023W/PCV/papers/Wysocki_Scan2LoD3_Reconstructing_Semantic_3D_Building_Models_at_LoD3_Using_Ray_CVPRW_2023_paper.pdf",
      arxiv: "https://arxiv.org/abs/2305.06314",
      code: "https://github.com/OloOcki/scan2lod3",
    },
    related: ["zaha-2025"],
  },

  // ── 2022 ──────────────────────────────────────────────────────────────────

  {
    slug: "polarimetric-pose-2022",
    title: "Polarimetric Pose Prediction",
    authors: [
      "Daoyi Gao",
      "Yitong Li",
      "Patrick Ruhkamp",
      "Inna Skobleva",
      "Magdalena Wysocki",
      "Hyun Jun Jung",
      "Pengyuan Wang",
      "Nassir Navab",
      "Benjamin Busam",
    ],
    venue: "European Conference on Computer Vision (ECCV)",
    venueShort: "ECCV 2022",
    year: 2022,
    abstract:
      "We introduce polarimetric pose prediction, leveraging polarization cues to improve 6-DoF object pose estimation. Polarization encodes surface normal information that complements RGB and depth, particularly for texture-less or reflective objects.",
    tags: ["Pose Estimation", "Polarimetric Imaging", "Computer Vision", "ECCV"],
    links: {
      project: "https://daoyig.github.io/PPPNet/",
      arxiv: "https://arxiv.org/abs/2112.03810",
      code: "https://github.com/DaoyiG/polarimetric-pose-prediction",
    },
  },
];
