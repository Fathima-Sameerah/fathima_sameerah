import Reveal from "./Reveal";
import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="w">
      <Reveal>
        <p className="section-kicker">Experience</p>
        <h2 className="section-title">Where I’ve worked</h2>
      </Reveal>
      <div className="tl" style={{ marginTop: 48 }}>
        {EXPERIENCE.map(([role, company, dates, text], i) => (
          <Reveal key={role} delay={i * 0.1}>
            <div className="glass it">
              <div className="mt"><h3 className="t1">{role}</h3><span className="cap">{dates}</span></div>
              <p className="t4" style={{ color: "var(--or)" }}>{company}</p>
              <p className="b6">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
