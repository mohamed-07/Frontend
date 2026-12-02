import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Languages from "./components/Languages";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import portfolio from "./data/portfolio";

const getInitialDarkMode = () => {
  if (typeof window === "undefined") return false;
  const saved = window.localStorage.getItem("theme");
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
};

function App() {
  const [dark, setDark] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-semibold focus:shadow-md"
      >
        Skip to content
      </a>

      <Header
        name={portfolio.name}
        title={portfolio.title}
        onToggleDark={() => setDark((d) => !d)}
        dark={dark}
      />

      <main id="main-content">
        <Hero
          name={portfolio.name}
          title={portfolio.title}
          profile={portfolio.profile}
          location={portfolio.contact?.address}
          skills={portfolio.skills}
          dark={dark}
        />
        <About
          profile={portfolio.profile}
          personalInfo={portfolio.personal_info}
          location={portfolio.contact?.address}
        />
        <Experience experience={portfolio.experience} />
        <Projects dark={dark} />
        <Education education={portfolio.education} />
        <Skills skills={portfolio.skills} />
        <Languages languages={portfolio.languages} />
        <Contact contact={portfolio.contact} />
      </main>

      <Footer name={portfolio.name} title={portfolio.title} />
    </div>
  );
}

export default App;
