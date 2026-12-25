import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Tagline from "./components/Tagline";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <Nav />
        <Hero />
        <Tagline />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
