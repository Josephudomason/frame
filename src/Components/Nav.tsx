import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, NavLink } from "react-router-dom"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
]

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <header className="sticky top-0 z-50 px-4 pt-4 md:px-6">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl rounded-full border border-white/10 bg-black/55 px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="text-sm font-semibold uppercase tracking-[0.4em] text-white">
            Frame
          </Link>

          <nav className="hidden md:flex items-center gap-2 text-sm uppercase tracking-[0.2em] ">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 transition ${isActive ? "bg-white text-black" : "hover:bg-white/10 hover:text-white"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact#contact-form"
              className="hidden sm:inline-flex rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:text-white"
            >
              Book Session
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
            >
              <span className="text-lg leading-none">{isOpen ? "x" : "="}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-sm uppercase tracking-[0.2em] transition ${isActive ? "bg-white text-black" : "bg-white/5 text-gray-200 hover:bg-white/10"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact#contact-form"
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl bg-black px-4 py-3 text-center text-sm 
                  overflow-hidden font-semibold uppercase tracking-[0.2em] text-white transition hover:border-2 hover:border-white"
                >
                  Book Session
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}

export default Nav
