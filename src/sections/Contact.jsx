function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      <div className="max-w-xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-6">Contattami</h2>

        <p className="text-gray-400 mb-6">
          Se vuoi collaborare o hai un progetto, scrivimi.
        </p>

        <a
          href="mailto:valentinacasucci224@gmail.com"
          className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold"
        >
          Inviami una mail
        </a>

      </div>
    </section>
  )
}

export default Contact