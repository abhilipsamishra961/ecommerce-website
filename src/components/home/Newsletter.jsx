import { useState } from 'react'

function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubscribed(true)
    event.currentTarget.reset()
  }

  return (
    <section className="bg-[#e9e8df] px-6 py-14 sm:py-16" aria-labelledby="newsletter-title">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">The VERA letter</p>
          <h2 id="newsletter-title" className="m-0 font-serif text-3xl font-medium text-[#171714] sm:text-4xl">
            A little more lovely in your inbox.
          </h2>
          <p className="mb-0 mt-3 max-w-xl text-sm leading-6 text-[#64665c]">
            Get new-season notes, thoughtful edits and occasional surprises.
          </p>
        </div>
        <form className="flex w-full max-w-md border-b border-[#8e9085] pb-2" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#171714] outline-none placeholder:text-[#77796f]"
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Your email address"
            required
            onChange={() => setIsSubscribed(false)}
          />
          <button className="px-3 text-sm font-semibold text-[#171714] hover:text-[#77796f]" type="submit">
            Subscribe <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="m-0 text-sm text-[#45483e] md:col-start-2" aria-live="polite">
          {isSubscribed ? 'Thanks for subscribing!' : ''}
        </p>
      </div>
    </section>
  )
}

export default Newsletter
