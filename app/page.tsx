// app/page.tsx
// ── Page entry point — assembles all sections ──────────────────────────────
// Sections load in order: Nav → Hero → Work → About → Contact → Footer

import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Work from '@/components/Work'
import About from '@/components/About'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Work />
      <About />
      <Contact />

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] px-12 py-8 flex justify-between items-center">
        <span className="font-black text-lg tracking-tight">
          APS<span className="text-[#C9A84C]">.</span>
        </span>
        <span className="text-[11px] text-[#3A3A3A] font-semibold tracking-widest uppercase">
          © 2026 Awa Penn Strength
        </span>
        <div className="flex gap-6">
          {[
            { label: 'GitHub', href: 'https://github.com/strength17' },
            { label: 'Portfolio', href: 'https://strengthawa.surge.sh' },
            { label: 'Email', href: 'mailto:awapenn17@gmail.com' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="link-reveal text-[#4A4A4A] hover:text-[#C9A84C] text-xs font-semibold tracking-widest uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </main>
  )
}
