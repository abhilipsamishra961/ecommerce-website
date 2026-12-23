function AccountSection({ id, title, description, action, children }) {
  return (
    <section id={id} className="scroll-mt-24 border border-[#e8e8e3] bg-white">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e8e8e3] px-5 py-5 sm:px-7">
        <div>
          <h2 className="m-0 font-serif text-xl font-medium text-[#171714]">{title}</h2>
          {description && <p className="mb-0 mt-1 text-sm leading-6 text-[#77796f]">{description}</p>}
        </div>
        {action}
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </section>
  )
}

export default AccountSection
