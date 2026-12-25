import { useEffect, useState } from "react";
import { EnvelopeSimple, DownloadSimple } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import useTypewriter from "../hooks/useTypewriter";
import { HERO_SKILLS, PROFILE, ROLES, STATS } from "../data";

// To use a real photo: put it in /public (e.g. /public/me.jpg) and set PHOTO = "./me.jpg"
const PHOTO = `${import.meta.env.BASE_URL}Samee.png`;
const ORBIT_PATH = "M 18 -12 H 362 Q 392 -12 392 18 V 457 Q 392 487 362 487 H 18 Q -12 487 -12 457 V 18 Q -12 -12 18 -12";

export default function Hero() {
  const typed = useTypewriter(ROLES);
  const [skillOffset, setSkillOffset] = useState(0);
  const orbitDuration = 32;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSkillOffset((offset) => (offset + 1) % HERO_SKILLS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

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
          <div className="glass ph">
            <div className="in">
              {PHOTO ? <img src={PHOTO} alt={`Portrait of ${PROFILE.name}`} /> : <span className="ini">{PROFILE.initials}</span>}
            </div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="-30 -30 440 535"
            preserveAspectRatio="none"
            style={{ position: "absolute", left: -25, top: -35, width: "calc(100% + 70px)", height: "calc(100% + 60px)", overflow: "visible", pointerEvents: "none", zIndex: 2 }}
          >
            {[0, 1, 2, 3, 4, 5, 6].map((badgeIndex) => {
              const skill = HERO_SKILLS[(skillOffset + badgeIndex) % HERO_SKILLS.length];
              const width = Math.max(62, skill.length * 8 + 24);
              const phase = badgeIndex / 7;
              return (
                <g key={badgeIndex}>
                  <animateMotion
                    path={ORBIT_PATH}
                    dur={`${orbitDuration}s`}
                    calcMode="linear"
                    keyPoints={badgeIndex === 0 ? undefined : `${phase};1;0;${phase}`}
                    keyTimes={badgeIndex === 0 ? undefined : `0;${1 - phase};${1 - phase + 0.001};1`}
                    repeatCount="indefinite"
                    rotate="0"
                  />
                  <g transform={`translate(${-width / 2} -15)`}>
                    <rect width={width} height="30" rx="11" fill="var(--s2)" stroke="var(--ln)" />
                    <text
                      x={width / 2}
                      y="20"
                      textAnchor="middle"
                      fill="var(--ye)"
                      fontFamily="Manrope Variable, sans-serif"
                      fontSize="14"
                      fontWeight="600"
                    >
                      {skill}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
          <div className="glass type">I’m a <em>{typed}</em><span className="caret" /></div>
        </div>
      </Reveal>
    </section>
  );
}
