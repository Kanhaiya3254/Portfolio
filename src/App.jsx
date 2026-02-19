import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsBar from "./components/SkillsBar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <SkillsBar />

      <section id="about">
        <About />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}

export default App;
