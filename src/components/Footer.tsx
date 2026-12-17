export function Footer() {
  return (
    <footer className="border-t border-[#E5E9E5] bg-[#FAFBFA] py-10">
      <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-tight text-[#111815]"
          >
            TurfFill
          </a>
          <p className="mt-1 text-xs text-[#5A6760]">
            Indoor turf booking Spaces &amp; 5–15 km nearby player fill · Innovation Pitch Landing Page
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4B5751]">
          <a href="#simulator" className="hover:text-[#111815]">How Space Works</a>
          <a href="#questions" className="hover:text-[#111815]">Why · What · How</a>
          <a href="#three-i" className="hover:text-[#111815]">3-I Model</a>
          <a href="#innovation" className="hover:text-[#111815]">Innovation</a>
          <a href="#revenue" className="hover:text-[#111815]">Revenue</a>
          <a href="#founder" className="hover:text-[#111815]">Founder</a>
          <a href="#waitlist" className="hover:text-[#111815]">Waitlist</a>
        </nav>
      </div>
    </footer>
  );
}
