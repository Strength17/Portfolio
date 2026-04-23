'use client'
// components/Nav.tsx
// ── Sticky nav bar ─────────────────────────────────────────────────────────
// Behaviour: transparent on load → frosted glass after 50px scroll
// Micro-interaction: nav links have underline-reveal on hover (see globals.css .link-reveal)
// CTA button has lift + glow on hover

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = ['Work', 'About', 'Contact']

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-12 py-5 flex justify-between items-center transition-all duration-500 ${
        scrolled
          ? 'bg-[rgba(10,10,10,0.92)] backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <a href="/" className="font-black text-xl tracking-tight select-none">
        APS<span className="text-[#C9A84C]">.</span>
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="link-reveal text-[#8A8A8A] hover:text-[#F5F5F0] text-sm font-semibold tracking-wide transition-colors duration-200"
          >
            {link}
          </a>
        ))}

        {/* ── CTA Button
            Micro-interaction: translateY(-2px) + gold glow on hover
            This is the 10% accent color — the ONLY gold CTA in the nav */}
        <a
          href="#contact"
          className="
            relative overflow-hidden
            bg-[#C9A84C] text-[#0A0A0A] font-bold text-xs tracking-widest uppercase
            px-5 py-2.5 rounded-lg
            transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(201,168,76,0.3)]
            active:scale-95
          "
        >
          Hire Me
        </a>
      </div>

      {/* Mobile hamburger
          TODO: implement mobile menu drawer using AnimatePresence */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-[#F5F5F0] transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-0.5 bg-[#F5F5F0] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-[#F5F5F0] transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 right-0 bg-[#0D0D0D] border-b border-white/[0.06] p-8 flex flex-col gap-6 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-[#8A8A8A] hover:text-[#F5F5F0] font-semibold tracking-wide transition-colors"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm text-center py-3 rounded-lg"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
