import { useState, useEffect } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import Experience from "./components/Experience"
import Education from "./components/Education"
import Skills from "./components/Skills"
import Languages from "./components/Languages"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import portfolio from "./data/portfolio"

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased transition-colors duration-300">
      <Header onToggleDark={() => setDark(d => !d)} dark={dark} />
      <main>
        <Hero name={portfolio.name} title={portfolio.title} profile={portfolio.profile} />
        <About profile={portfolio.profile} personalInfo={portfolio.personal_info} />
        <Experience experience={portfolio.experience} />
        <Education education={portfolio.education} />
        <Skills skills={portfolio.skills} />
        <Languages languages={portfolio.languages} />
        <Contact contact={portfolio.contact} />
      </main>
      <Footer name={portfolio.name} />
    </div>
  )
}

export default App
