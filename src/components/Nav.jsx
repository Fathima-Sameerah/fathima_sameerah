import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { NAV, PROFILE } from "../data";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) ob.observe(el); });
    return () => ob.disconnect();
  }, []);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#home" aria-label="Home">{PROFILE.initials}</a>
        <div className="links">
          {NAV.map(([id, label]) => (
            <a key={id} className={"l" + (active === id ? " on" : "")} href={"#" + id}
               aria-current={active === id ? "page" : undefined}>{label}</a>
          ))}
        </div>
        <a className="btn p" style={{ padding: "4px 12px", fontSize: 14, lineHeight: "20px" }} href="#contact">Let’s talk</a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div key="menu" className="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {NAV.map(([id, label], i) => (
              <motion.a key={id} href={"#" + id} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.06 }}>
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
