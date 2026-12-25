// All your content lives here. Edit this file to change text, links and projects.
import {
  Layout, Code, Rocket, Terminal, PenNib, Cube, Devices, Lightning,
} from "@phosphor-icons/react";

export const PROFILE = {
  name: "Fathima Sameerah",
  initials: "FS",
  email: "sameerahsamuil@gmail.com",
  location: "Kurunegala, Sri Lanka",
  github: "https://github.com/Fathima-Sameerah/",
  linkedin: "https://www.linkedin.com/in/fathima-sameerah-000401219",
};

export const NAV = [
  ["home", "Home"], ["about", "About"], ["experience", "Experience"],
  ["skills", "Skills"], ["projects", "Projects"], ["education", "Education"],
  ["contact", "Contact"],
];

export const ROLES = ["Web developer", "Software engineer", "UI/UX designer"];

export const HERO_SKILLS = [
  "React", "Figma", "Node.js", "WordPress", "JavaScript",
  "HTML", "CSS", "Tailwind", "Laravel", "PHP",
  "Java", "Python", "MySQL", "REST APIs", "PostgreSQL",
  "CI/CD", "Postman", "Prototyping", "Wireframing", "SEO",
];

export const STATS = [
  ["4+ years", "building for the web"],
  ["15+", "projects shipped"],
  ["10+", "happy clients"],
];

export const TAGLINE =
  "I turn ideas into fast, beautiful websites and applications that feel effortless to use, perform flawlessly, and help businesses grow.";

export const ABOUT = {
  title: "One person for design and code",
  text: "I'm a web developer, software engineer, and UI/UX designer passionate about building digital experiences that combine thoughtful design with reliable technology. I enjoy working across the entire development process, from understanding ideas and designing interfaces to writing code and bringing products to life.",
  cards: [
    [Layout, "Design led", "I start in Figma, test with real users, then build what I designed."],
    [Code, "Clean code", "Typed, tested and documented so teams can build on it."],
    [Rocket, "Fast by default", "Pages that load quickly and pass accessibility checks."],
  ],
};

export const EXPERIENCE = [
  ["Software engineer", "Witsberry (Pvt) Ltd", "2025 to present", "Lead the web platform for a logistics product and maintain its React design system."],
  ["Software engineer Intern", "Witsberry (Pvt) Ltd", "2024 to 2023", "Designed and built marketing sites and web apps for twelve clients."],
  
];

export const EDUCATION = [
  ["Bachelor of ICT in Software Technology", "University of Sri Jayewardenepura", "Aug 2022 – Feb 2026"],
  ["Diploma in Web Development", "Hands For Nation Academy", "2021 – 2022"],
  ["Diploma in Digital Marketing", "IEBT Campus", "2026"],
];

export const CERTIFICATIONS = [
  ["Web Design", "University of Moratuwa"],
  ["Python Programming", "University of Moratuwa"],
  ["Python Programming", "Sigma Institute of Engineering, India"],
];

export const SKILLS = [
  [Layout, "Web development", ["WordPress", "HTML", "CSS", "JavaScript", "TypeScript", "React", "Reaact Router","Next.js", "Tailwind","Bootstrap", "SEO","Framer Motion"]],
  [Terminal, "Software engineering", ["PHP", "Laravel", "Java","Spring Boot", "Python", "C", "C#","Node.js", "MySQL", "PostgreSQL", "REST APIs", "Postman", "CI/CD", "Docker", "Git", "GitHub"]],
  [PenNib, "UI/UX design", ["Figma", "Canva", "Prototyping", "Wireframing", "Design systems", "User research", "Accessibility"]],
];

// color is any CSS color; link is where the card goes when clicked
export const PROJECTS = [
  { title: "Crownstone Advisory - Corporate Website", text: "Built a modern, fully responsive corporate website for a Chartered Quantity Surveying and Cost Consultancy firm, including service showcases and a careers portal.", tags: ["Figma", "React", "Vite", "Tailwind CSS", "React Router", "Framer Motion","SEO"], color: "var(--or)", icon: Cube, image: "projects/crownstone.png", link: "https://crownstoneofficial.com/"},
  { title: "Same foods - Food Ordering Website |", text: "Designed and built a modern food ordering interface with menu browsing, a clean cart flow and a mobile-first layout.", tags: ["HTML5", "CSS3", "JavaScript","Figma", "SASS/SCSS"], color: "var(--ye)", icon: Devices, image: "projects/food.png", link: "https://fathima-sameerah.github.io/Sam-Foods-Food-Ordering-website/" },
  { title: "Amorgleam Website Design - UI/UX Design", text: "Designed a modern and elegant UI/UX website for Amorgleam, a cosmetics brand. Focused on creating a visually appealing interface, seamless navigation, and an engaging shopping experience that reflects the brand's identity.", tags: ["Figma","Canva","UI/UX Design", "Wireframing", "Prototyping", "Visual Design", "Responsive Web Design"], color: "var(--or)", icon: Layout, image: "projects/amorgleam.png", link: "https://www.figma.com/design/AQWU8hhrSDo9cTbwrt3y6a/Amorgleam?t=q2BV4H6tsN7uF5Su-0" },
  { title: "Pixx Deluxe Photo Gallery", text: "A sleek and interactive photo gallery that connects to an API, allowing users to search and browse images effortlessl.", tags: ["HTML5", "Tailwind CSS", "JavaScript", "Figma"], color: "var(--or)", icon: Layout, image: "projects/pixx.png", link: "https://fathima-sameerah.github.io/Photo-Gallery-Website/" },
  { title: "Movie Search App", text: "Built a Movie Search App using React.js, where users can search for movies and view details like title, poster, and year. The app fetches data from the OMDB API and features a clean, responsive design.", tags: ["React.js", "OMDB API","JavaScript", "HTML5", "CSS3"], color: "var(--ye)", icon: Lightning, image: "projects/movie.png", link: "https://fathima-sameerah.github.io/Movie-Search-App/" },
  { title: "Pingagram - Mobile App UI Design", text: "Designed a user-friendly mobile app UI for Pingagram, a remote employee tracking application. Focused on creating an intuitive interface for employee activity monitoring, task management, and tracking team productivity, ensuring a seamless user experience.", tags: ["Figma","Mobile App UI Design", "Wireframing", "Prototyping", "User Experience Design", "Visual Design"], color: "var(--ye)", icon: Lightning, image: "projects/pingagram.png", link: "https://www.figma.com/design/pJrl8eEewXGgzBaWwXRLAn/Pinag?node-id=0-1&p=f&t=q2BV4H6tsN7uF5Su-0" },
  { title: "Global Currency Converter", text: "Built a global currency converter app using React.js, allowing users to convert between different currencies in real-time.", tags: ["React.js", "Exchange Rate API","JavaScript", "HTML5", "CSS3"], color: "var(--ye)", icon: Lightning, image: "projects/currency.png", link: "https://fathima-sameerah.github.io/Currency_Converter/" },
  { title: "English dictionary App", text: "Built a English dictionary app using React.js, where users can search for words and view definitions, synonyms, and examples.", tags: ["React.js", "Dictionary API","JavaScript", "HTML5", "CSS3"], color: "var(--ye)", icon: Lightning, image: "projects/dic.png", link: "https://sam-english-dictionary.netlify.app/" },
];
