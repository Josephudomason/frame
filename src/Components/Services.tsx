import { motion } from "framer-motion"

const services = [
  "Wedding Photography",
  "Portrait Sessions",
  "Travel Shoots",
  "Fashion Photography",
  "Event Coverage",
  "Commercial Branding",
]

const Services = () => {
  return (
    <section id="services" className="border-y border-white/10 bg-zinc-950 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
            What I Offer
          </p>

          <h2 className="mb-8 text-4xl font-bold leading-tight text-white md:text-5xl">
            Photography Services Designed Around Your Story
          </h2>

          <p className="mb-10 text-lg leading-relaxed text-gray-400">
            From weddings and portraits to travel and branding sessions, I
            create cinematic visuals that preserve emotions and transform
            ordinary moments into extraordinary memories.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                className="rounded-2xl border border-white/10 bg-black px-5 py-4 transition hover:border-white/30"
              >
                {service}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
            alt="photographer"
            className="h-162.5 w-full rounded-3xl object-cover"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="absolute -bottom-8 left-0 max-w-xs rounded-3xl bg-white p-8 text-black shadow-2xl md:-left-8"
          >
            <h3 className="mb-2 text-4xl font-bold">98%</h3>
            <p className="text-sm leading-relaxed">
              Clients recommend our photography services for creativity,
              professionalism, and unforgettable experiences.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
