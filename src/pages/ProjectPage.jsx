import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

function ProjectPage() {
  const { id } = useParams()

  const isPizza = id === "DoppioZero"
  const isPortfolio = id === "portfolio"

  const [projects] = useState([
    {
      id: "DoppioZero",
      title: "Pizzeria DoppioZero",
      description: "Sito vetrina pizzeria",
      details: "Sito realizzato in React, Tailwind CSSc, JavaScript e mysql per l'esposizione della pizzeria, del menù e la gestione delle prenotazioni.",
      tech: ["React", "Tailwind CSS", "JavaScript", "MySQL"],
      image: "https://via.placeholder.com/800x400",
      github: "https://github.com/casuccivalentina/doppiozero-pizzeria",
      demo: "#"
    },
    {
      id: "dashboard",
      title: "Dashboard Admin",
      description: "Gestione utenti e analytics",
      details: "Dashboard con grafici e gestione utenti tramite API.",
      tech: ["React", "API", "Chart.js"],
      image: "https://via.placeholder.com/800x400",
      github: "#",
      demo: "#"
    },
    {
      id: "portfolio",
      title: "Portfolio moderno",
      description: "Sito personale con animazioni",
      details: "Portfolio sviluppato con animazioni e design moderno.",
      tech: ["React", "Tailwind", "Framer Motion", "JavaScript", "Laravel"],
      image: "https://via.placeholder.com/800x400",
      github: "https://github.com/casuccivalentina/portfolio-react",
      demo: "#"
    }
  ])

  const project = projects.find(p => p.id === id)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simula un caricamento
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1800)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="bg-black h-screen flex items-center justify-center">

        {/* Pizzaeria project */}
        {isPizza && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1.3,
              ease: "linear"
            }}
          >
            {/* SVG PIZZA */}
            <svg width="200" height="200" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="#F4A261" />
              <circle cx="100" cy="100" r="75" fill="#EA794B" />
              <circle cx="100" cy="100" r="65" fill="#E63946" />

              <circle cx="70" cy="70" r="10" fill="#FFF8E7" />
              <circle cx="130" cy="80" r="10" fill="#FFF8E7" />
              <circle cx="100" cy="120" r="10" fill="#FFF8E7" />
              <circle cx="60" cy="120" r="10" fill="#FFF8E7" />
              <circle cx="140" cy="120" r="10" fill="#FFF8E7" />
            </svg>
          </motion.div>
        )}

        {/* Portfolio project */}
        {isPortfolio && (
          <motion.svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.rect
              x="30"
              y="50"
              width="140"
              height="10"
              rx="5"
              fill="#00FF00"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5 }}
            />

            <motion.rect
              x="30"
              y="80"
              width="100"
              height="10"
              rx="5"
              fill="#00FF00"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            />

            <motion.rect
              x="30"
              y="110"
              width="120"
              height="10"
              rx="5"
              fill="#00FF00"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            />
          </motion.svg>
        )}

      </div>
    )
  }

  if (!project) {
    return <h1 className="text-white">Progetto non trovato</h1>
  }



  return (
    
    <div className="bg-neutral-950 text-white min-h-screen px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Titolo */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          {project.title}
        </motion.h1>

        {/* Descrizione */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg mb-8"
        >
          {project.description}
        </motion.p>

        {/* Immagine */}
        <motion.img
          src={project.image}
          alt={project.title}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="rounded-xl mb-10 border border-white/10"
        />

        {/* Tech stack */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {project.tech.map((t, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        {/* Dettagli */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Dettagli</h2>
          <p className="text-gray-400 leading-relaxed">
            {project.details}
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-4">
          <motion.a
            href={project.github}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-5 py-2 rounded-lg font-medium transition"
          >
            GitHub
          </motion.a>


          <motion.a
            href={project.demo}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            target="_blank"
            className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-lg hover:bg-cyan-400/10 transition"
          >
            Live Demo
          </motion.a>
        </div>

      </div>
    </div>
  )
}

export default ProjectPage