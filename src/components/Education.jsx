import Reveal from "./Reveal";
import { CERTIFICATIONS, EDUCATION } from "../data";

export default function Education() {
  return (
    <section id="education" className="w">
      <Reveal>
        <p className="section-kicker">Education</p>
        <h2 className="section-title">Education &amp; certifications</h2>
      </Reveal>

      <div className="g3 education-list">
        {EDUCATION.map(([qualification, institution, dates], i) => (
          <Reveal key={qualification} delay={i * 0.1}>
            <article className="glass card education-card">
              <span className="cap education-date">{dates}</span>
              <h3 className="t1">{qualification}</h3>
              <p className="t4 education-institution">{institution}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <h3 className="education-subtitle">Certifications</h3>
      </Reveal>
      <div className="g3 certification-list">
        {CERTIFICATIONS.map(([name, institution], i) => (
          <Reveal key={`${name}-${institution}`} delay={i * 0.08}>
            <article className="glass card certification-card">
              <span className="certification-mark" aria-hidden="true">✓</span>
              <div>
                <h4 className="t1">{name}</h4>
                <p className="b6">{institution}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
