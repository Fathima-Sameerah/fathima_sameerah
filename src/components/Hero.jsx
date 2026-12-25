import {
  Atom,
  Blueprint,
  BracketsCurly,
  Code,
  CodeBlock,
  Database,
  DownloadSimple,
  EnvelopeSimple,
  FileCss,
  FileHtml,
  FileJs,
  FigmaLogo,
  GitBranch,
  Globe,
  MagnifyingGlass,
  PaperPlaneTilt,
  PencilRuler,
  PlugsConnected,
  Terminal,
  TreeStructure,
  Wind,
} from "@phosphor-icons/react";
import Reveal from "./Reveal";
import useTypewriter from "../hooks/useTypewriter";
import { PROFILE, ROLES, STATS } from "../data";

// To use a real photo: put it in /public (e.g. /public/me.jpg) and set PHOTO = "./me.jpg"
const PHOTO = `${import.meta.env.BASE_URL}Samee.png`;
const RING = `${import.meta.env.BASE_URL}circle.png`;
const ORBIT_PATH = "M 200 22 A 178 178 0 1 1 200 378 A 178 178 0 1 1 200 22";
const ORBIT_SKILLS = ["Python", "Java", "HTML", "CSS", "JavaScript", "React", "Node.js"];
const SKILL_ICONS = {
  React: Atom,
  Figma: FigmaLogo,
  "Node.js": TreeStructure,
  WordPress: Globe,
  JavaScript: FileJs,
  HTML: FileHtml,
  CSS: FileCss,
  Tailwind: Wind,
  Laravel: Code,
  PHP: CodeBlock,
  Java: BracketsCurly,
  Python: Terminal,
  MySQL: Database,
  "REST APIs": PlugsConnected,
  PostgreSQL: Database,
  "CI/CD": GitBranch,
  Postman: PaperPlaneTilt,
  Prototyping: PencilRuler,
  Wireframing: Blueprint,
  SEO: MagnifyingGlass,
};
const SKILL_COLORS = {
  React: "#61DAFB",
  "Node.js": "#68A063",
  JavaScript: "#F7DF1E",
  HTML: "#E34F26",
  CSS: "#1572B6",
  Java: "#ED8B00",
  Python: "#3776AB",
};

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="home" className="w hero">
      <div>
        <Reveal><span className="glass pill cap" style={{ color: "#fff" }}><i className="dot" />Open to freelance and full time roles</span></Reveal>
        <Reveal delay={0.1}><h1 className="h1 gt">I design and build digital products people enjoy using.</h1></Reveal>
        <Reveal delay={0.2}><p className="sub" style={{ marginTop: 24 }}>I’m {PROFILE.name}, a developer and designer who takes an idea from first sketch to a fast, accessible product in production.</p></Reveal>
        <Reveal delay={0.3}>
          <div className="row" style={{ marginTop: 32 }}>
            <a className="btn p" href="#contact"><EnvelopeSimple size={20} />Hire me</a>
            <a className="btn" href={`mailto:${PROFILE.email}?subject=CV%20request`}><DownloadSimple size={20} />Request my CV</a>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="stats">
            {STATS.map(([n, label]) => (<div key={label}><b>{n}</b><span className="cap">{label}</span></div>))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="frame">
          <div className="portrait-orbit">
            <img className="orbit-ring" src={RING} alt="" aria-hidden="true" />
            {PHOTO ? (
              <img className="hero-portrait" src={PHOTO} alt={`Portrait of ${PROFILE.name}`} />
            ) : (
              <div className="hero-initials" aria-hidden="true">{PROFILE.initials}</div>
            )}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              preserveAspectRatio="xMidYMid meet"
              className="skill-orbit"
            >
              {ORBIT_SKILLS.map((skill, badgeIndex) => {
                const SkillIcon = SKILL_ICONS[skill];
                const phase = badgeIndex / 7;
                return (
                  <g key={skill}>
                    <animateMotion
                      path={ORBIT_PATH}
                      dur="18s"
                      calcMode="linear"
                      keyPoints={badgeIndex === 0 ? undefined : `${phase};1;0;${phase}`}
                      keyTimes={badgeIndex === 0 ? undefined : `0;${1 - phase};${1 - phase + 0.001};1`}
                      repeatCount="indefinite"
                    />
                    <g transform="translate(-18 -18)">
                      <SkillIcon size={36} weight="duotone" color={SKILL_COLORS[skill]} />
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="type">I’m a <em>{typed}</em><span className="caret" /></div>
        </div>
      </Reveal>
    </section>
  );
}
