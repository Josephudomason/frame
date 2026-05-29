import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import Stats from "./Stats"
import Testimonials from "./Testimonials"

const Hero = () => {
  return (
    <main>
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-24"
      >
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop"
          alt="hero"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-b from-black/35 via-black/40 to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative z-10 max-w-4xl text-center"
        >
          <p className="mb-6 text-sm uppercase tracking-[0.5em] text-gray-300">
            Creative Photography Portfolio
          </p>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Capturing Life Through Timeless Frames
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
            A modern photography portfolio designed to showcase breathtaking
            moments, emotions, landscapes, and stories through brilliant visual
            artistry.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            className="mt-5 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/gallery"
              className="rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:bg-gray-200"
            >
              Explore Gallery
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-black"
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <Stats />
      <Testimonials />
    </main>
  )
}

export default Hero
