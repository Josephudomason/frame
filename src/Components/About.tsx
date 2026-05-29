


const About = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop"
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black"></div>

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <p className="uppercase tracking-[0.5em] text-sm text-gray-300 mb-6">
          Creative Photography Portfolio
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Capturing Life Through Timeless Frames
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          A modern photography portfolio designed to showcase breathtaking
          moments, emotions, landscapes, and stories through brilliant visual
          artistry.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#gallery"
            className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Explore Gallery
          </a>

          <a
            href="#contact"
            className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default About




