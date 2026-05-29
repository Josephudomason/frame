import { Link } from "react-router-dom"


const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-[0.3em] uppercase">
            FRAME
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Capturing moments that last forever.
          </p>
        </div>

        <div className="flex gap-6 text-gray-400 text-sm uppercase tracking-wide">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/gallery" className="hover:text-white transition">
            Gallery
          </Link>
          <Link to="/services" className="hover:text-white transition">
            Services
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 FRAME Photography. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer