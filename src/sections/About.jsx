import { motion } from "framer-motion"

function About() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-6"
        >
          Chi sono
        </motion.h2>

        <p className="text-gray-400 text-lg leading-relaxed">
        Sono uno sviluppatore web focalizzato su applicazioni moderne.
        Lavoro con React per creare interfacce fluide e con Laravel per costruire backend solidi.
        Il mio obiettivo è sviluppare prodotti veloci, puliti e realmente utilizzabili.
        </p>

      </div>
    </section>
  )
}

export default About