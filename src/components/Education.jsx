import Reveal from "./Reveal";
import { CERTIFICATIONS, EDUCATION } from "../data";

export default function Education() {
  return (
    <section id="education" className="w">
      <Reveal>
        <p className="section-kicker">Education</p>
        <h2 className="section-title">Education &amp; certifications</h2>
      </Reveal>

      <ol className="education-timeline">
        {EDUCATION.map(([qualification, institution, dates], i) => (
          <li className="education-item" key={qualification}>
            <Reveal delay={i * 0.16}>
              <article className="education-entry">
                <span className="cap education-date">{dates}</span>
                <h3 className="t1">{qualification}</h3>
                <p className="t4 education-institution">{institution}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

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
