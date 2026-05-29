

const Testimonials = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-4">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-14">
          What Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Emily Watson',
              text: 'The attention to detail and editing style made our wedding memories unforgettable.',
            },
            {
              name: 'Sophia Orji',
              text: 'Absolutely breathtaking photography. Every image felt cinematic and emotional.',
            },
            {
              name: 'Daniel Adewale',
              text: 'Professional, creative, and easy to work with. The final gallery exceeded expectations.',
            },
          ].map((review, index) => (
            <div
              key={index}
              className="bg-zinc-950 border border-white/10 rounded-3xl p-8 text-left hover:border-white"
            >
              <div className="text-4xl mb-6">“</div>

              <p className="text-gray-300 leading-relaxed mb-8">
                {review.text}
              </p>

              <div>
                <h3 className="font-semibold text-lg">{review.name}</h3>
                <p className="text-gray-500 text-sm">Client</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials