import Reveal from "./Reveal";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="w">
      <Reveal>
        <p className="section-kicker">Skills</p>
        <h2 className="section-title">What I work with</h2>
      </Reveal>
      <div className="g3" style={{ marginTop: 48 }}>
        {SKILLS.map(([Icon, title, list], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="glass card" style={{ height: "100%" }}>
              <div className="ico"><Icon size={24} /></div>
              <h3 className="t1">{title}</h3>
              <div className="tags">{list.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
