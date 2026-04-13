import Hero from '../sections/Hero'
import About from '../sections/About'
import Contact from '../sections/Contact'
import { useState } from 'react'
import { Link } from "react-router-dom"

function Home() {
  const [projects] = useState([
    {
      id: "DoppioZero",
      title: "Pizzeria DoppioZero",
      description: "Sito vetrina pizzeria",
      tech: ["React", "Tailwind CSS", "JavaScript", "MySQL"],
      link: "#"
    },
    {
      id: "dashboard",
      title: "Dashboard Admin",
      description: "Gestione utenti e analytics",
      tech: ["React", "API", "Chart"],
      link: "#"
    },
    {
      id: "portfolio",
      title: "Portfolio moderno",
      description: "Sito personale con animazioni e design moderno",
      tech: ["React", "Tailwind", "Framer Motion", "JavaScript", "Laravel"],
      link: "#"
    }
  ])

  return (
    <>
      <Hero />
      <About />
      <div id="projects" className="bg-neutral-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Progetti</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((p, i) => (
              <div
                key={i}
                className="bg-neutral-900 p-6 rounded-xl border border-white/10 
                hover:border-cyan-400/40 hover:-translate-y-2 
                hover:shadow-lg hover:shadow-cyan-500/10 
                transition duration-300"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {p.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {p.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t, index) => (
                    <span
                      key={index}
                      className="text-xs bg-cyan-400/10 text-cyan-400 px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/project/${p.id}`}
                  className="text-cyan-400 text-sm hover:underline"
                >
                  Vedi progetto →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Contact />
    </>
  )
}

export default Home