import { useState } from "react";
import { Activity, ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { title: "About", href: "#features" },
  { title: "Features", href: "#dashboard-preview" },
  { title: "AI Coach", href: "#ai" },
  { title: "Plans", href: "#pricing" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="forge-hero-nav relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 py-4 sm:py-5">
      <a href="/" className="flex items-center gap-2.5" aria-label="ForgeFit home">
        <span className="forge-nav-mark flex h-9 w-9 items-center justify-center rounded-full"><Activity size={18} /></span>
        <span className="text-lg font-semibold tracking-tight text-slate-950">ForgeFit</span>
      </a>

      <nav aria-label="Landing page" className="hidden items-center gap-8 md:flex">
        {links.map((link) => <a key={link.title} href={link.href} className="text-sm font-medium text-slate-700 transition hover:text-slate-950">{link.title}</a>)}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <a href="/login" className="rounded-full px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-black/5">Log in</a>
        <a href="/register" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">Get started <ArrowUpRight size={15} /></a>
      </div>

      <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/60 text-slate-900 md:hidden">
        {mobileOpen ? <X size={19} /> : <Menu size={19} />}
      </button>

      {mobileOpen && (
        <nav aria-label="Mobile landing page" className="basis-full rounded-2xl border border-black/10 bg-white/90 p-4 shadow-lg backdrop-blur md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => <a key={link.title} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100">{link.title}</a>)}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
              <a href="/login" onClick={() => setMobileOpen(false)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-center text-sm font-medium">Log in</a>
              <a href="/register" onClick={() => setMobileOpen(false)} className="rounded-xl bg-slate-950 px-3 py-2.5 text-center text-sm font-semibold text-white">Get started</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
