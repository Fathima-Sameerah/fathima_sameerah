// All your content lives here. Edit this file to change text, links and projects.
import {
  Layout, Code, Rocket, Terminal, PenNib, Cube, Devices, Lightning,
} from "@phosphor-icons/react";

export const PROFILE = {
  name: "Fathima Sameerah",
  initials: "FS",
  email: "sameerahsamuil@gmail.com",
  location: "Kurunegala, Sri Lanka",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
};

export const NAV = [
  ["home", "Home"], ["about", "About"], ["experience", "Experience"],
  ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"],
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
  ["Senior software engineer", "Northbeam Labs", "2023 to present", "Lead the web platform for a logistics product and maintain its React design system."],
  ["Web developer and UI designer", "Kettle Studio", "2021 to 2023", "Designed and built marketing sites and web apps for twelve clients."],
  ["Junior developer", "Brightfield Digital", "2019 to 2021", "Shipped features, fixed bugs and learned how production teams work."],
];

export const SKILLS = [
  [Layout, "Web development", ["WordPress", "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind", "SEO"]],
  [Terminal, "Software engineering", ["PHP", "Laravel", "Java", "Python", "Node.js", "MySQL", "PostgreSQL", "REST APIs", "Postman", "CI/CD", "Docker", "Git"]],
  [PenNib, "UI/UX design", ["Figma", "Prototyping", "Wireframing", "Design systems", "User research", "Accessibility"]],
];

// color is any CSS color; link is where the card goes when clicked
export const PROJECTS = [
  { title: "Parcelway dashboard", text: "Live tracking and route planning for a regional courier, built with React and Node.js.", tags: ["React", "Node.js"], color: "var(--or)", icon: Cube, link: "#contact" },
  { title: "Nord banking app", text: "Mobile first account app. I led research, UI design and the front end.", tags: ["Figma", "TypeScript"], color: "var(--ye)", icon: Devices, link: "#contact" },
  { title: "Foldr design system", text: "A component library of 48 accessible, documented parts used by three product teams.", tags: ["Storybook", "React"], color: "var(--or)", icon: Layout, link: "#contact" },
  { title: "Tidepool analytics", text: "Reporting tool that turns raw event data into charts a manager can read.", tags: ["Next.js", "PostgreSQL"], color: "var(--ye)", icon: Lightning, link: "#contact" },
];
