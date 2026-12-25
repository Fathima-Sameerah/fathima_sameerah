import { useState } from "react";
import { EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin, PaperPlaneTilt } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { PROFILE } from "../data";

function Field({ label, error, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label>
      <span className="t4">{label}</span>
      <Tag rows={textarea ? 5 : undefined} aria-invalid={!!error} {...props} />
      <span className="er">{error || ""}</span>
    </label>
  );
}

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Enter a valid email address, like name@company.com.";
    if (v.message.trim().length < 10) x.message = "Write at least 10 characters about your project.";
    setErrors(x);
    setSent(false);
    if (Object.keys(x).length) return;
    setSent(true);
    // Opens the visitor's email app. Swap for a form service (Formspree, Resend) later if you want.
    window.open(`mailto:${PROFILE.email}?subject=${encodeURIComponent("Project enquiry from " + v.name)}&body=${encodeURIComponent(v.message + "\n\n" + v.email)}`);
  };

  return (
    <section id="contact" className="w">
      <div className="g2" style={{ alignItems: "start" }}>
        <Reveal>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">Let’s build your next product</h2>
          <p className="sub" style={{ marginTop: 16 }}>Tell me what you’re making and when you need it. I reply to every message.</p>
          <div style={{ display: "grid", gap: 12, marginTop: 32 }}>
            <a className="btn" href={`mailto:${PROFILE.email}`}><EnvelopeSimple size={20} />{PROFILE.email}</a>
            <a className="btn" href={PROFILE.github}><GithubLogo size={20} />GitHub</a>
            <a className="btn" href={PROFILE.linkedin}><LinkedinLogo size={20} />LinkedIn</a>
            <span className="b6" style={{ display: "flex", gap: 8, alignItems: "center" }}><MapPin size={16} />{PROFILE.location}</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="glass contact-form" onSubmit={submit} noValidate style={{ transform: "none" }}>
            <Field label="Your name" value={v.name} onChange={set("name")} error={errors.name} />
            <Field label="Email" value={v.email} onChange={set("email")} error={errors.email} />
            <Field label="Project details" textarea value={v.message} onChange={set("message")} error={errors.message} />
            <button className="btn p" type="submit" style={{ justifyContent: "center" }}><PaperPlaneTilt size={20} />Send message</button>
            {sent && <p className="ok" role="status">Your email app opened with the message ready to send.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
