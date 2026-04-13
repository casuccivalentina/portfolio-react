
import { useNavigate, useLocation } from "react-router-dom"

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: "smooth" })
}

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigation = (sectionId) => {
    if (location.pathname.startsWith('/project/')) {
      // Se siamo su una pagina progetto, naviga prima alla home
      navigate('/')
      // Aspetta che la navigazione sia completata prima di scrollare
      setTimeout(() => scrollToSection(sectionId), 100)
    } else {
      // Se siamo già sulla home, scrolla direttamente
      scrollToSection(sectionId)
    }
  }

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-white">
        
        <h1 className="font-bold text-lg tracking-wide">
          Valentina
        </h1>

        <div className="flex gap-6 text-sm">
          <button
            onClick={() => handleNavigation("projects")}
            className="hover:text-cyan-400 transition"
          >
            Progetti
          </button>

          <button
            onClick={() => handleNavigation("contact")}
            className="hover:text-cyan-400 transition"
          >
            Contatti
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar