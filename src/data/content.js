// ============================================================
// content.js — Centralized data for the entire portfolio
// Update this file to customize all text, projects, and info
// ============================================================

export const personalInfo = {
  name: "Surya Jith",
  nickname: "Su",
  title: "Freelance Graphic Designer & MCA Student",
  location: "Kerala, India",
  email: "suryajith@example.com",
  phone: "+91 98765 43210",
  bio: [
    "I am an MCA student and a passionate Freelance Graphic Designer from Kerala, India.",
    "I specialize in creating clean, bold, and visually appealing designs that help brands stand out. With expertise spanning graphic design, branding, UI/UX, and video editing, I bring creative visions to life with precision and flair."
  ],
  typingTexts: [
    "Graphic Designer",
    "Brand Designer",
    "Thumbnail Expert",
    "Creative Thinker",
    "UI Designer",
  ],
  social: {
    linkedin: "https://linkedin.com/in/suryajith",
    instagram: "https://instagram.com/suryajith",
    behance: "https://behance.net/suryajith",
    github: "https://github.com/suryajith",
    email: "mailto:suryajith@example.com",
  },
  resumeUrl: "#",
  stats: [
    { number: 100, suffix: "+", label: "Designs Created" },
    { number: 50, suffix: "+", label: "Happy Clients" },
    { number: 4, suffix: "+", label: "Years Experience" },
    { number: 15, suffix: "+", label: "Tools Mastered" },
  ],
};

// ============================================================
// SKILLS
// ============================================================

export const skills = [
  { name: "Graphic Design", icon: "Palette", level: 95, description: "Creating stunning visual content for brands" },
  { name: "Photoshop", icon: "Image", level: 95, description: "Advanced photo manipulation & compositing" },
  { name: "Illustrator", icon: "PenTool", level: 90, description: "Vector illustrations & logo design" },
  { name: "Lightroom", icon: "Sun", level: 85, description: "Professional photo editing & color grading" },
  { name: "Canva", icon: "Layout", level: 90, description: "Quick, polished design for social media" },
  { name: "Premiere Pro", icon: "Film", level: 80, description: "Professional video editing & production" },
  { name: "CapCut", icon: "Scissors", level: 85, description: "Short-form video editing & effects" },
  { name: "HTML", icon: "Code", level: 80, description: "Semantic, accessible web markup" },
  { name: "CSS", icon: "Paintbrush", level: 85, description: "Modern layouts, animations & styling" },
  { name: "JavaScript", icon: "Braces", level: 75, description: "Interactive web functionality" },
  { name: "React", icon: "Atom", level: 70, description: "Component-based UI development" },
  { name: "Figma", icon: "Figma", level: 88, description: "UI/UX design & prototyping" },
  { name: "UI/UX Design", icon: "Monitor", level: 88, description: "User-centered interface design" },
  { name: "Branding", icon: "Crown", level: 92, description: "Complete brand identity systems" },
  { name: "Motion Graphics", icon: "Sparkles", level: 78, description: "Animated content & visual effects" },
  { name: "Photo Editing", icon: "Camera", level: 90, description: "Professional retouching & enhancement" },
];

// Skill bars for the About section (top skills with percentage)
export const skillBars = [
  { name: "Graphic Design", level: 95 },
  { name: "Photoshop", level: 95 },
  { name: "Illustrator", level: 90 },
  { name: "Branding", level: 92 },
  { name: "UI/UX Design", level: 88 },
  { name: "Canva", level: 90 },
  { name: "Premiere Pro", level: 80 },
  { name: "Figma", level: 88 },
];

// ============================================================
// EXPERIENCE TIMELINE
// ============================================================

export const experience = [
  {
    year: "2023 — Present",
    title: "Freelance Graphic Designer",
    company: "Self-Employed",
    description: "Working with clients globally on branding, thumbnails, social media designs, and UI projects.",
  },
  {
    year: "2022 — 2023",
    title: "Junior Designer",
    company: "Creative Studio",
    description: "Designed marketing materials, social media campaigns, and brand collateral for diverse clients.",
  },
  {
    year: "2021 — 2022",
    title: "Design Intern",
    company: "Digital Agency",
    description: "Assisted senior designers in creating brand identities, logos, and promotional materials.",
  },
];

// ============================================================
// EDUCATION TIMELINE
// ============================================================

export const education = [
  {
    year: "2024 — Present",
    title: "Master of Computer Applications (MCA)",
    institution: "University of Kerala",
    description: "Pursuing advanced studies in computer science with focus on web technologies and design.",
  },
  {
    year: "2021 — 2024",
    title: "BSc Computer Science & Mathematics (Double Major)",
    institution: "University of Kerala",
    description: "Graduated with a strong foundation in computer science fundamentals, mathematics, programming, and software development.",
  },
];

// ============================================================
// PORTFOLIO PROJECTS
// ============================================================

export const portfolioCategories = [
  "All",
  "Thumbnail",
  "Branding",
  "Posters",
  "Social Media",
  "Logo Design",
  "UI Design",
  "Photo Editing",
];

export const portfolio = [
  {
    id: 1,
    title: "Cyberpunk Brand System",
    description: "A futuristic brand identity package featuring high-contrast neon assets, custom logotypes, and digital stationery mockups.",
    image: "/assets/cyberpunk_brand.jpg",
    category: "Branding",
    tech: ["Illustrator", "Photoshop"],
    link: "#",
  },
  {
    id: 2,
    title: "Minimalist Editorial Layout",
    description: "High-end print design combining modern serif typography with ample negative space and expressive editorial imagery.",
    image: "/assets/editorial_layout.jpg",
    category: "Posters",
    tech: ["Photoshop", "InDesign"],
    link: "#",
  },
  {
    id: 3,
    title: "Abstract 3D Geometry",
    description: "Digital artwork series experimenting with iridescent textures, volumetric lighting, and floating glass components.",
    image: "/assets/abstract_geometry.jpg",
    category: "Social Media",
    tech: ["Photoshop", "Illustrator"],
    link: "#",
  },
  {
    id: 4,
    title: "Eco-Friendly Cosmetics",
    description: "Minimalist cosmetics packaging identity with matte organic materials, earth-toned containers, and clean layouts.",
    image: "/assets/organic_packaging.jpg",
    category: "Logo Design",
    tech: ["Illustrator", "Photoshop"],
    link: "#",
  },
  {
    id: 5,
    title: "Smart Home Dashboard",
    description: "Sleek dark mode dashboard UI with glassmorphism widgets, radial temperature controls, and ambient glowing accents.",
    image: "/assets/mobile_dashboard.jpg",
    category: "UI Design",
    tech: ["Figma", "Photoshop"],
    link: "#",
  },
  {
    id: 6,
    title: "Vibrant Neon Typography",
    description: "Experimental layout using bold overlapping fonts with neon green and electric magenta accents on textured backgrounds.",
    image: "/assets/typography_poster.jpg",
    category: "Posters",
    tech: ["Photoshop", "Illustrator"],
    link: "#",
  },
  {
    id: 7,
    title: "Gaming Channel Thumbnails",
    description: "Eye-catching YouTube thumbnail series designed for maximum click-through rate with dynamic compositions and vibrant colors.",
    image: "/assets/cyberpunk_brand.jpg",
    category: "Thumbnail",
    tech: ["Photoshop", "Canva"],
    link: "#",
  },
  {
    id: 8,
    title: "Photography Color Grade",
    description: "Professional photo editing and color grading showcase with cinematic tones, mood enhancement, and retouching.",
    image: "/assets/abstract_geometry.jpg",
    category: "Photo Editing",
    tech: ["Lightroom", "Photoshop"],
    link: "#",
  },
];

// ============================================================
// SERVICES
// ============================================================

export const services = [
  {
    title: "Thumbnail Design",
    icon: "Image",
    description: "Eye-catching YouTube & social media thumbnails designed for maximum engagement and click-through rates.",
  },
  {
    title: "Brand Identity",
    icon: "Crown",
    description: "Complete brand identity systems including logos, color palettes, typography, and comprehensive brand guidelines.",
  },
  {
    title: "Logo Design",
    icon: "PenTool",
    description: "Custom logo designs that capture your brand's essence — from minimal wordmarks to detailed emblems.",
  },
  {
    title: "Poster Design",
    icon: "Layers",
    description: "Stunning promotional posters for events, products, and campaigns with bold visuals and creative layouts.",
  },
  {
    title: "Social Media Design",
    icon: "Share2",
    description: "Scroll-stopping social media graphics, stories, and campaign visuals tailored for every platform.",
  },
  {
    title: "Photo Editing",
    icon: "Camera",
    description: "Professional photo retouching, color grading, compositing, and enhancement for any project.",
  },
  {
    title: "Video Editing",
    icon: "Film",
    description: "Polished video edits with transitions, effects, color grading, and sound design using Premiere Pro & CapCut.",
  },
  {
    title: "UI Design",
    icon: "Monitor",
    description: "Modern, intuitive user interface designs for web and mobile apps with attention to user experience.",
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================

export const testimonials = [
  {
    name: "Rahul Menon",
    role: "Startup Founder",
    company: "TechVibe",
    quote: "Surya designed our entire brand identity from scratch. The attention to detail and creative vision he brought was exceptional. Our brand now stands out in a crowded market.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Marketing Director",
    company: "GreenLeaf Organics",
    quote: "Working with Su was a fantastic experience. He understood our vision perfectly and delivered social media designs that increased our engagement by 40%. Highly recommended!",
    rating: 5,
  },
  {
    name: "Alex Chen",
    role: "YouTube Creator",
    company: "500K+ Subscribers",
    quote: "The thumbnails Surya creates for my channel are incredible. My click-through rate improved significantly since I started working with him. He truly understands what works on YouTube.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Brand Manager",
    company: "Urban Style Co.",
    quote: "Surya's design work transformed our brand completely. His ability to blend modern aesthetics with our brand values resulted in a visual identity that our customers love.",
    rating: 5,
  },
  {
    name: "Arjun Nair",
    role: "App Developer",
    company: "PixelCraft Studios",
    quote: "The UI designs Surya created for our mobile app were stunning. Clean, modern, and incredibly user-friendly. He has an amazing eye for detail and usability.",
    rating: 5,
  },
];
