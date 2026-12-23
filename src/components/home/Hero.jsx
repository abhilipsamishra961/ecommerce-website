export default function Hero() {
  return (
    <section className="grid min-h-[540px] grid-cols-1 bg-[#e9e8df] md:min-h-[610px] md:grid-cols-[.9fr_1.1fr]">
      <div className="flex flex-col items-start justify-center px-6 py-14 sm:px-12 md:px-[12%] md:py-16">
        <p className="mb-5 text-[11px] font-semibold tracking-[.2em] text-[#64665c]">THE VERA EDIT · NEW SEASON</p>
        <h1 className="m-0 font-serif text-[clamp(44px,6.2vw,78px)] font-medium leading-[1.02] tracking-[-.035em] text-[#171714]">
          Wear what<br className="hidden sm:block" /> feels like you.
        </h1>
        <p className="mb-7 mt-5 max-w-[390px] text-sm leading-7 text-[#64665c] sm:text-base">
          Thoughtfully chosen wardrobe essentials, made for the moments that make your day.
        </p>
        <a className="inline-flex items-center gap-8 bg-[#1d211b] px-5 py-3.5 text-sm text-white no-underline transition-colors hover:bg-[#363b32]" href="/shop">
          Shop now
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="relative min-h-[320px] overflow-hidden md:min-h-[610px]">
        <img
          className="absolute inset-0 h-full w-full object-cover object-center"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=90"
          alt="Friends exploring a fashion collection"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <p className="absolute bottom-5 right-5 m-0 text-[10px] tracking-[.2em] text-white sm:bottom-8 sm:right-8">
          EVERYDAY, ELEVATED
        </p>
      </div>
    </section>
  )
}
