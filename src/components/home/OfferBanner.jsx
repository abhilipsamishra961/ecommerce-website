function OfferBanner() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-14" aria-label="Special offer">
      <div className="flex flex-col items-start justify-between gap-6 bg-[#1d211b] px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10 sm:py-9">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#c5c8b7]">
            A little something for you
          </p>
          <h2 className="m-0 font-serif text-2xl font-medium sm:text-3xl">
            Enjoy 10% off your first order
          </h2>
          <p className="mb-0 mt-2 text-sm text-white/75">
            Discover everyday pieces made to feel like you.
          </p>
        </div>
        <a
          className="shrink-0 border border-white/60 px-5 py-3 text-sm text-white no-underline transition-colors hover:bg-white hover:text-[#1d211b]"
          href="/shop"
        >
          Shop now
        </a>
      </div>
    </section>
  )
}

export default OfferBanner
