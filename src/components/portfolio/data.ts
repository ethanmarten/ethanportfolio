import vertex from "@/assets/live-vertex.webp";
import chronos from "@/assets/live-chronos.webp";
import elegance from "@/assets/live-elegance-ring.webp";

export const WHATSAPP = "https://wa.me/972594820775";
export const TELEGRAM = "https://t.me/ehabalhayekm";
export const EMAIL = "mailto:ehabalhayekm@gmail.com";
export const GITHUB = "https://github.com/ethanmarten/";
export const LINKEDIN = "https://www.linkedin.com/in/ehabmalhayek";
export const STUDIO = "https://emstudios.tech/";
export const CV = `${import.meta.env.BASE_URL}ehab-alhayek-cv.pdf`;

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const SITES = [
  {
    title: "Vertex Estates",
    type: "Real estate website",
    text: "Listings, architectural details and prices sit together, so a visitor can go from browsing to an inquiry without searching for information.",
    tools: ["React", "Tailwind CSS", "Lovable"],
    link: "https://vertex-elite.lovable.app/",
    image: vertex,
    alt: "Homepage of the Vertex Estates website",
    position: "left top",
  },
  {
    title: "Chronos Elite",
    type: "Watch store",
    text: "A storefront for a premium watch collection, with curated groups, visible prices and a cart that opens beside the page.",
    tools: ["React", "Online store", "UX design"],
    link: "https://chronos-elite.lovable.app/",
    image: chronos,
    alt: "Homepage of the Chronos Elite watch store",
    position: "left top",
  },
  {
    title: "Effortless Elegance",
    type: "3D jewelry studio",
    text: "A short film follows the scroll and leads into a 3D ring studio, where clients save a design or request the piece.",
    tools: ["Three.js", "Interaction design", "Vercel"],
    link: "https://effortless-elegance-original.vercel.app/",
    image: elegance,
    alt: "Diamond ring in a red velvet box from the Effortless Elegance website",
    position: "center",
  },
];

export type CaseStudy = {
  title: string;
  type: string;
  text: string;
  tools: string[];
  overview: string;
  stats: { label: string; value: string }[];
  parts: string[];
  lessons: string[];
};

export const CASES: CaseStudy[] = [
  {
    title: "Automated content agent",
    type: "AI and automation",
    text: "Finds the strongest moments in a long video, clips them and schedules the posts.",
    tools: ["Python", "LLM", "FFmpeg"],
    overview:
      "The pipeline takes a long video, uses a language model to find the moments worth sharing, cuts them and schedules them across social channels.",
    stats: [
      { label: "Average clips per video", value: "12" },
      { label: "Manual editing removed", value: "94%" },
      { label: "Cost per clip", value: "< $0.08" },
    ],
    parts: [
      "Whisper transcribes the video and the text is split by topic",
      "A language model scores and ranks each possible clip",
      "FFmpeg renders vertical and horizontal versions",
      "A scheduler posts to TikTok, Shorts and Reels",
    ],
    lessons: [
      "Scoring clips in several steps beat a single prompt by 38%.",
      "Caching transcripts and embeddings cut model costs by about 60%.",
    ],
  },
  {
    title: "Unity 6 navigation node",
    type: "AI simulation",
    text: "Moves pathfinding for thousands of characters to the graphics card, in real time.",
    tools: ["Unity 6", "NVIDIA CUDA"],
    overview:
      "A workstation tuned for Unity 6 navigation. Pathfinding and behaviour run on CUDA cores so large scenes stay responsive.",
    stats: [
      { label: "Characters at once", value: "5,000+" },
      { label: "Average frame time", value: "6.2 ms" },
      { label: "GPU use", value: "82%" },
    ],
    parts: [
      "Navigation meshes baked with CUDA",
      "Parallel A* and flow-field pathfinding",
      "A fixed tick scheduler, so results can be repeated",
      "Live readings of frame time and GPU use",
    ],
    lessons: [
      "Batching path requests per frame removed 70% of kernel launches.",
      "Thermal tuning kept boost clocks within 3°C of the target.",
    ],
  },
  {
    title: "Workstation tuning",
    type: "Technical support",
    text: "Diagnostics, cooling and secure remote support for company workstations.",
    tools: ["Diagnostics", "Hardware", "Security"],
    overview:
      "Long-term care for company workstations and small fleets, from cooling and system diagnostics to secure remote access.",
    stats: [
      { label: "Workstations serviced", value: "80+" },
      { label: "Average temperature drop", value: "14°C" },
      { label: "Solved on first call", value: "91%" },
    ],
    parts: [
      "A fixed order of checks, from power-on to applications",
      "Voltage and fan tuning for steady performance",
      "One tested driver and firmware set per machine profile",
      "Encrypted remote support with an audit log",
    ],
    lessons: [
      "Most suspected GPU failures were power supply dips under load.",
      "Keeping one driver set cut repeat tickets by nearly half.",
    ],
  },
];

export const TIMELINE = [
  {
    period: "2025 to present",
    title: "B.Sc. Artificial Intelligence Engineering",
    org: "Islamic University of Gaza",
    text: "Studying language model integration, autonomous agents, system architecture and CUDA computing.",
  },
  {
    period: "3+ years",
    title: "Technical Support Specialist",
    org: "Companies and small businesses",
    text: "Hardware diagnostics, CUDA workstation setup and infrastructure troubleshooting.",
  },
  {
    period: "Now",
    title: "Founder",
    studio: true,
    text: "Web development, website management and AI automation for companies and stores.",
  },
];

export const SKILLS = [
  { title: "Code", items: ["Python", "SQL", "JavaScript", "React", "Tailwind CSS"] },
  {
    title: "Design and build",
    items: ["UI/UX design", "Branding", "Framer", "Lovable", "Streamlit"],
  },
  {
    title: "Systems",
    items: ["NVIDIA CUDA", "Unity 6", "Hardware diagnostics", "Infrastructure tuning"],
  },
];
