'use client'
// components/About.tsx

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILLS = [
  'Social Media Graphics', 'Poster Design', 'Visual Hierarchy',
  'Typography', 'Color Theory', 'Brand Identity',
  'PixelLab', 'Cutout.pro', 'Grok AI', 'Canva',
  'HTML / CSS', 'JavaScript / React',
]

const CREDENTIALS = [
  { label: 'A-Level Maths',   sub: 'Grade A' },
  { label: 'CS50x Harvard',   sub: 'Certified' },
  { label: 'OMLA Fellowship', sub: '$300 Grant' },
  { label: 'Languages',       sub: 'EN · FR · Pinyin' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      className="py-32 px-12 bg-[#0D0D0D] border-y border-white/[0.04]"
    >
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
      >
        {/* ── Left: Text ───────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-[#C9A84C] text-[11px] font-bold tracking-[0.12em] uppercase mb-5">
            About Me
          </span>
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-black tracking-tight leading-[1.12] mb-6">
            I design for<br />
            clarity and impact.
          </h2>
          <p className="text-[#7A7A7A] text-[16px] leading-[1.8] mb-4">
            Based in Bafoussam, Cameroon. I create social media graphics,
            event branding, and visual content for NGOs and community
            organizations — work that communicates missions clearly and
            looks professional on every screen.
          </p>
          <p className="text-[#5A5A5A] text-[15px] leading-[1.8] mb-10">
            Beyond design, I'm a JavaScript developer with experience in
            React and Node.js — which means I understand exactly how
            designs live on the web.
          </p>

          {/*
            OPTIONAL: Add your photo here
            
            import Image from 'next/image'
            
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden mb-8">
              <Image
                src="/images/awa-photo.jpg"
                alt="Awa Penn Strength"
                fill
                className="object-cover"
              />
            </div>
          */}

          <a
            href="#contact"
            className="
              inline-flex items-center gap-2
              border border-[rgba(201,168,76,0.3)] text-[#C9A84C]
              px-7 py-3 rounded-lg font-bold text-sm tracking-wide
              transition-all duration-300
              hover:bg-[rgba(201,168,76,0.08)] hover:-translate-y-0.5
              hover:shadow-[0_8px_24px_rgba(201,168,76,0.12)]
            "
          >
            Let&apos;s work together ↗
          </a>
        </motion.div>

        {/* ── Right: Skills card ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111111] border border-white/[0.06] rounded-2xl p-8"
        >
          <div className="text-[10px] text-[#5A5A5A] font-bold tracking-[0.12em] uppercase mb-5">
            Skills &amp; Tools
          </div>

          {/* Skill tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="
                  text-[12px] font-semibold
                  px-4 py-2 rounded-lg
                  bg-white/[0.04] border border-white/[0.07]
                  text-[#8A8A8A] tracking-wide
                  transition-all duration-200 cursor-default
                  hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C]
                "
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Credentials grid */}
          <div className="border-t border-white/[0.06] pt-6 grid grid-cols-2 gap-3">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="bg-[rgba(201,168,76,0.04)] border border-[rgba(201,168,76,0.08)] rounded-xl p-4"
              >
                <div className="text-[13px] font-bold text-[#F5F5F0]">{cred.label}</div>
                <div className="text-[11px] text-[#5A5A5A] mt-0.5">{cred.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
