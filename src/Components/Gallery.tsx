import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { galleryCategories } from "./link"

const Gallery = () => {
  return (
    <section id="gallery" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
            Showcase Gallery
          </p>

          <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            Brilliant Photo Collection
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Explore a curated collection of stunning photography capturing
            nature, urban stories, emotions, and unforgettable moments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCategories.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
            >
              <Link
                to={`/gallery/${item.slug}`}
                className="group relative block overflow-hidden rounded-3xl border border-white/10"
              >
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="h-112.5 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent opacity-90"></div>

                <div className="absolute bottom-0 p-6 text-left">
                  <p className="mb-2 text-sm uppercase tracking-widest text-gray-300">
                    {item.title}
                  </p>

                  <h3 className="text-2xl font-bold text-white">{item.photos[0].title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{item.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
