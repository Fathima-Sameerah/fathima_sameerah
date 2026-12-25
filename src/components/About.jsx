import Reveal from "./Reveal";
import { ABOUT } from "../data";

export default function About() {
  return (
    <section id="about" className="w">
      <Reveal>
        <p className="section-kicker">About me</p>
        <h2 className="section-title">{ABOUT.title}</h2>
        <p className="sub" style={{ marginTop: 16 }}>{ABOUT.text}</p>
      </Reveal>
      <div className="g3" style={{ marginTop: 48 }}>
        {ABOUT.cards.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.1}>
            <div className="glass card" style={{ height: "100%" }}>
              <div className="ico"><Icon size={24} /></div>
              <h3 className="t1">{title}</h3>
              <p className="b6" style={{ marginTop: 8 }}>{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
