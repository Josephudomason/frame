

import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import emailjs from "@emailjs/browser"

const Contact = () => {
  const location = useLocation()

  const formRef = useRef<HTMLFormElement | null>(null)
  const [sending, setSending] = useState(false)
  const [resultMessage, setResultMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace("#", "")
    const el = document.getElementById(id)
    if (el) {
      // small timeout to ensure element is mounted
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 50)
    }
  }, [location.hash])

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (publicKey) emailjs.init(publicKey)
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResultMessage(null)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId) {
      setResultMessage(
        "Email service not configured. Set VITE_EMAILJS_SERVICE_ID and VITE_EMAILJS_TEMPLATE_ID."
      )
      return
    }

    if (!formRef.current) {
      setResultMessage("Form not available.")
      return
    }

    try {
      setSending(true)
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey || undefined)
      setResultMessage("Message sent — thank you!")
      formRef.current.reset()
    } catch (err) {
      console.error("EmailJS error:", err)
      setResultMessage("Failed to send message. Please try again later.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-zinc-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-4">
              Contact Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Let's Create Something Beautiful Together
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Reach out for bookings, collaborations, event coverage, or any
              creative photography project. I would love to bring your vision
              to life.
            </p>

            <div className="space-y-5 text-gray-300">
              <div>
                <p className="text-gray-500 uppercase text-sm mb-1">
                  Email
                </p>
                <p>hello@frames.com</p>
              </div>

              <div>
                <p className="text-gray-500 uppercase text-sm mb-1">
                  Phone
                </p>
                <p>+234 (810) 000-0000</p>
              </div>

              <div>
                <p className="text-gray-500 uppercase text-sm mb-1">
                  Studio
                </p>
                <p>Frame Creative Studio</p>
              </div>
            </div>
          </div>

          <div className="bg-black border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
            <form id="contact-form" ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm mb-2 text-gray-400">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white transition"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white transition"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-400">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project"
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white transition"
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-white text-black py-4 rounded-2xl font-semibold hover:bg-gray-200 transition disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
                {resultMessage && (
                  <p className="mt-3 text-sm text-gray-300">{resultMessage}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

  )
}

export default Contact