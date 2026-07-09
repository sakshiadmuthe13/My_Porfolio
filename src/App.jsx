import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Loader from "./components/Loader";
import useTheme from "./hooks/useTheme";
import useActiveSection from "./hooks/useActiveSection";

const sectionIds = [
  "hero",
  "about",
  "skills",
  "projects",
  "journey",
  "resume",
  "contact",
];

function App() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(sectionIds);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-paper dark:bg-ink transition-colors duration-300">
      {loading && <Loader />}
      <Navbar theme={theme} toggleTheme={toggleTheme} activeId={activeId} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
