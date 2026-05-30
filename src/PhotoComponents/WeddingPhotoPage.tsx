import { motion } from "framer-motion"
import { useCallback, useEffect, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { getPhotoCategoryBySlug } from "../Components/link"

const WeddingPhotoPage = () => {
  const { categorySlug } = useParams()
  const category = categorySlug ? getPhotoCategoryBySlug(categorySlug) : undefined
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(-1)

  const showViewer = selectedPhotoIndex >= 0

  const openViewer = (index: number) => setSelectedPhotoIndex(index)
  const closeViewer = () => setSelectedPhotoIndex(-1)
  const showNext = useCallback(() => {
    if (!category) return
    setSelectedPhotoIndex((index) => (index + 1) % category.photos.length)
  }, [category])
  const showPrevious = useCallback(() => {
    if (!category) return
    setSelectedPhotoIndex((index) =>
      index <= 0 ? category.photos.length - 1 : index - 1
    )
  }, [category])

  useEffect(() => {
    if (!showViewer) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeViewer()
      }
      if (event.key === "ArrowRight") {
        event.preventDefault()
        showNext()
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        showPrevious()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [showNext, showPrevious, showViewer])

  if (!category) {
    return <Navigate to="/gallery" replace />
  }

  const currentPhoto = selectedPhotoIndex >= 0 ? category.photos[selectedPhotoIndex] : undefined

  return (
    <section className="min-h-screen bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link
            to="/gallery"
            className="mb-8 inline-flex items-center text-sm uppercase tracking-[0.25em] text-gray-400 transition hover:text-white"
          >
            Back to Gallery
          </Link>

          <div className="mb-14">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-400">
              Category Collection
            </p>

            <h1 className="mb-5 text-4xl font-bold text-white md:text-5xl">
              {category.title}
            </h1>

            <p className="max-w-2xl text-lg text-gray-400">
              {category.description}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {category.photos.map((photo, index) => (
            <motion.article
              key={`${category.slug}-${photo.title}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 cursor-pointer"
              onClick={() => openViewer(index)}
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="h-112.5 w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-90"></div>

              <div className="absolute bottom-0 p-6">
                <p className="mb-2 text-sm uppercase tracking-widest text-gray-300">
                  {photo.category}
                </p>

                <h2 className="text-2xl font-bold text-white">{photo.title}</h2>
              </div>
            </motion.article>
          ))}
        </div>

        {showViewer && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6"
          >
            <div className="absolute inset-0 bg-black/80" onClick={closeViewer}></div>
            <div className="relative mx-auto w-full max-w-6xl rounded-3xl border border-white/20 bg-black shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-400">{currentPhoto.category}</p>
                  <h2 className="text-xl font-semibold text-white">{currentPhoto.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={closeViewer}
                  className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Cancel
                </button>
              </div>

              <div className="relative flex items-center justify-center overflow-hidden rounded-b-3xl bg-black">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="absolute left-4 z-10 rounded-full bg-white/10 px-3 py-2 text-3xl font-bold text-white transition hover:bg-white/20"
                  aria-label="Previous image"
                >
                  &lsaquo;
                </button>

                <img
                  src={currentPhoto.image}
                  alt={currentPhoto.title}
                  className="max-h-[80vh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-4 z-10 rounded-full bg-white/10 px-3 py-2 text-3xl font-bold text-white transition hover:bg-white/20"
                  aria-label="Next image"
                >
                  &rsaquo;
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default WeddingPhotoPage
