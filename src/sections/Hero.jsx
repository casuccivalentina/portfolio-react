import { motion } from "framer-motion"

function Hero() {
  return (
    <section className="h-screen flex items-center justify-center bg-black text-white relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Sviluppo web <br />
          <span className="text-cyan-400">moderni e performanti</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          React + Laravel per creare applicazioni veloci, scalabili e belle da usare.
        </p>

        <a
          href="#projects"
          className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold hover:opacity-80 transition"
        >
          Guarda i progetti
        </a>
      </motion.div>

    </section>
  )
}

export default Hero