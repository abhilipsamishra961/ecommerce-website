function Footer() {
  return (
    <footer className="bg-[#1d211b] px-6 pb-7 pt-12 text-white sm:px-10 sm:pt-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <a className="text-2xl font-semibold tracking-[.16em] text-white no-underline" href="/">
            VERA<span className="text-[#b8b99f]">.</span>
          </a>
          <p className="mb-0 mt-4 max-w-xs text-sm leading-6 text-white/65">
            Considered pieces for everyday living. Find a little more of what feels like you.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 text-sm">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-white/55">Explore</h2>
          <a className="text-white/85 no-underline hover:text-white" href="/">Home</a>
          <a className="text-white/85 no-underline hover:text-white" href="/shop">Shop all</a>
          <a className="text-white/85 no-underline hover:text-white" href="/wishlist">Wishlist</a>
        </div>
        <div className="flex flex-col items-start gap-3 text-sm">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-white/55">Customer care</h2>
          <a className="text-white/85 no-underline hover:text-white" href="/cart">Your cart</a>
          <a className="text-white/85 no-underline hover:text-white" href="/login">My account</a>
          <a className="text-white/85 no-underline hover:text-white" href="mailto:hello@vera.example">Contact us</a>
        </div>
        <div className="col-span-2 flex flex-col items-start gap-3 text-sm md:col-span-1">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-white/55">Follow along</h2>
          <a className="text-white/85 no-underline hover:text-white" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a className="text-white/85 no-underline hover:text-white" href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest ↗</a>
        </div>
        <div className="col-span-2 mt-2 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row md:col-span-4">
          <p className="m-0">© {new Date().getFullYear()} VERA. All rights reserved.</p>
          <p className="m-0">Thoughtfully made for everyday.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
