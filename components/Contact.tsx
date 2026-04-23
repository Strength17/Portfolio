'use client'
// components/Contact.tsx
// ── CONTACT / CTA SECTION ─────────────────────────────────────────────────────
//
// CONVERSION PRINCIPLE (from book — Ch 13):
//   One goal per page: get someone to reach out.
//   CTA visible within seconds. No friction — email or button, not both forms.
//   Close with confidence: "Ready to make something great?"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-32 px-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[700px] mx-auto text-center"
      >
        <span className="block text-[#C9A84C] text-[11px] font-bold tracking-[0.12em] uppercase mb-6">
          Let&apos;s Talk
        </span>

        <h2 className="text-[clamp(36px,5vw,64px)] font-black tracking-tight leading-[1.08] mb-6">
          Ready to make<br />
          something{' '}
          <span className="text-[#C9A84C]">great?</span>
        </h2>

        <p className="text-[#6A6A6A] text-[16px] leading-[1.75] mb-12 max-w-[480px] mx-auto">
          Whether you need social media content, event branding, or a full
          visual identity — I&apos;m here for it.
        </p>

        {/* ── Two CTAs — primary email, secondary portfolio link ── */}
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="mailto:awapenn17@gmail.com"
            className="
              inline-flex items-center gap-2
              bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm tracking-wide
              px-10 py-4 rounded-lg
              transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(201,168,76,0.35)]
              active:scale-[0.98]
            "
          >
            Send an Email ↗
          </a>
          <a
            href="https://strengthawa.surge.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              border border-[rgba(201,168,76,0.25)] text-[#C9A84C]
              font-bold text-sm tracking-wide
              px-10 py-4 rounded-lg
              transition-all duration-300
              hover:bg-[rgba(201,168,76,0.07)] hover:-translate-y-0.5
            "
          >
            View Portfolio ↗
          </a>
        </div>

        {/* Contact details — WhatsApp preferred in Cameroon context */}
        <div className="mt-12 flex gap-8 justify-center text-[12px] text-[#4A4A4A] font-semibold tracking-wide">
          <span>+237 6 82 47 74 21</span>
          <span className="text-white/10">|</span>
          <span>awapenn17@gmail.com</span>
          <span className="text-white/10">|</span>
          <span>Bafoussam, Cameroon</span>
        </div>
      </motion.div>
    </section>
  )
}
