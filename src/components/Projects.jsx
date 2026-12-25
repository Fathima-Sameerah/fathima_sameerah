import { ArrowUpRight } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { PROJECTS } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="w">
      <Reveal>
        <p className="section-kicker">Projects</p>
        <h2 className="section-title">Selected projects</h2>
        <p className="sub" style={{ marginTop: 16 }}>Sample entries. Swap in your own case studies and links.</p>
      </Reveal>
      <div className="g2" style={{ marginTop: 48 }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}>
            <a href={p.link} className="glass proj" style={{ height: "100%" }}>
              <div className="th" style={{ background: p.color }}>
                {p.image ? <img src={`${import.meta.env.BASE_URL}${p.image}`} alt="" /> : <p.icon size={64} />}
              </div>
              <div className="bd">
                <div className="mt"><h3 className="t1">{p.title}</h3><ArrowUpRight size={20} /></div>
                <p className="b6" style={{ marginTop: 8 }}>{p.text}</p>
                <div className="tags" style={{ marginTop: 16 }}>{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
