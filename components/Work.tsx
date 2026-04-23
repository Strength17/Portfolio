'use client'
// components/Work.tsx
// ── WORK / SHOWCASE SECTION ──────────────────────────────────────────────────
//
// PRINCIPLE (from the book — Trend 3):
//   "Showcases will replace case studies"
//   → Lead with the best visual first
//   → One-line problem, one-line solution, one metric
//   → Recruiters scan, they don't read
//
// MICRO-INTERACTIONS:
//   → Card hover: translateY(-8px) + stronger border + overlay reveal
//   → Tag hover: fills with gold (skill-tag class in globals.css)
//   → Entrance: scroll-triggered fade-up via Framer Motion useInView

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// ── PROJECT DATA ──────────────────────────────────────────────────────────────
// REPLACE each `imageSrc` and `videoSrc` with your actual file paths.
// Images → /public/images/
// Videos → /public/videos/
// Format: /images/act-foundation.jpg or /videos/zira-tech-fest.mp4
const PROJECTS = [
  {
    id: 'act-foundation',
    title: 'ACT Foundation Campaign',
    type: 'Social Media Design',
    org: 'NGO — Orphan Welfare',
    problem: 'Needed donation + volunteer posts that felt warm, not corporate.',
    solution: 'Built a consistent visual system: bold type, hope-driven color, clear CTA.',
    accentColor: '#1A2B5A',
    tags: ['Social Media', 'Campaign', 'Fundraising'],
    // ── REPLACE: put your actual image path or video path below ──
    // For static image: imageSrc: '/images/act-foundation.jpg'
    // For video:        videoSrc: '/videos/act-foundation.mp4'
    imageSrc: null,
    videoSrc: null,
    emoji: '🤲', // Remove this when you add real media
  },
  {
    id: 'zira-tech-fest',
    title: 'Zira Tech Fest',
    type: 'Event Branding',
    org: 'Zira Digital Era',
    problem: 'Tech event needed a suite of announcement + speaker profile posts.',
    solution: 'Designed 10+ coordinated graphics — event banner, panelist cards, CTA posts.',
    accentColor: '#C9A84C',
    tags: ['Event', 'Branding', 'Tech', 'Speaker Cards'],
    imageSrc: null,
    videoSrc: null,
    emoji: '💻',
  },
  {
    id: 'kingdom-embassy',
    title: 'Kingdom Embassy',
    type: 'Visual Identity',
    org: 'Church Community',
    problem: 'Church social media had no consistent visual identity.',
    solution: 'Created a repeatable design system for weekly announcements and events.',
    accentColor: '#2D4A8A',
    tags: ['Identity', 'Social Media', 'Community'],
    imageSrc: null,
    videoSrc: null,
    emoji: '✝',
  },
  {
    id: 'one-head-circle',
    title: 'One Head Circle',
    type: 'Health Campaign',
    org: 'Medical NGO',
    problem: 'Health awareness posts were text-heavy and low engagement.',
    solution: 'Redesigned with clear hierarchy — bold stat, supporting line, strong visual.',
    accentColor: '#1A5A3A',
    tags: ['Health', 'Awareness', 'NGO'],
    imageSrc: null,
    videoSrc: null,
    emoji: '🏥',
  },
] as const

// ── Animation config ──────────────────────────────────────────────────────────
const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Work() {
  const ref = useRef(null)
  // Trigger animation when section scrolls into view
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="work" className="py-32 px-12">
      <div className="max-w-[1200px] mx-auto">

        {/* ── Section header ───────────────────────────────────────────── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="block text-[#C9A84C] text-[11px] font-bold tracking-[0.12em] uppercase mb-4">
            Selected Work
          </span>
          <h2 className="text-[clamp(32px,4vw,52px)] font-black tracking-tight leading-[1.08]">
            Projects that made
            <br />
            <span className="text-[#3A3A3A]">an impact.</span>
          </h2>
        </motion.div>

        {/* ── Project grid — 2 columns on desktop ──────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="
                group relative
                bg-[#111111] border border-white/[0.06]
                rounded-2xl overflow-hidden
                transition-all duration-300 cursor-pointer
                hover:-translate-y-2 hover:border-white/[0.12]
                hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]
              "
            >
              {/* ── SHOWCASE MEDIA AREA ─────────────────────────────────────
                  
                  This is where your project visuals live.
                  
                  OPTION A — Static image (JPG/PNG/WebP):
                  ─────────────────────────────────────────
                  import Image from 'next/image'
                  
                  <Image
                    src={project.imageSrc}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  OPTION B — Autoplay portfolio video (MP4):
                  ─────────────────────────────────────────
                  <video
                    autoPlay loop muted playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={project.videoSrc} type="video/mp4" />
                  </video>
                  
                  NOTE: Use Next.js <Image> for photos — it auto-optimizes
                  for WebP, lazy loads, and sizes correctly. Critical for
                  performance on slow connections.
              ────────────────────────────────────────────────────────── */}
              <div
                className="relative h-60 overflow-hidden flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${project.accentColor}40 0%, ${project.accentColor}10 100%)`,
                }}
              >
                {/* Replace this emoji with Image or video component */}
                <span className="text-6xl select-none">{project.emoji}</span>

                {/* Type badge */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-md px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase text-[#C9A84C]">
                  {project.type}
                </div>

                {/* Hover overlay — reveals on card hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-bold tracking-widest uppercase text-sm border border-white/30 rounded-full px-6 py-2">
                    View Showcase →
                  </span>
                </div>
              </div>

              {/* ── Card content ─────────────────────────────────────────── */}
              <div className="p-7">
                <div className="text-[10px] text-[#5A5A5A] font-bold tracking-[0.1em] uppercase mb-2">
                  {project.org}
                </div>
                <h3 className="text-[20px] font-black tracking-tight mb-3">
                  {project.title}
                </h3>

                {/* Showcase text — problem/solution in 2 lines (not a wall of text) */}
                <p className="text-[13px] text-[#6A6A6A] leading-relaxed mb-5">
                  <span className="text-[#4A4A4A]">Problem: </span>{project.problem}
                  <br />
                  <span className="text-[#4A4A4A]">Solution: </span>{project.solution}
                </p>

                {/* Tags — hover turns gold (see .skill-tag in globals.css) */}
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        skill-tag text-[11px] font-semibold
                        px-3 py-1.5 rounded-lg
                        bg-white/[0.04] border border-white/[0.08]
                        text-[#7A7A7A] tracking-wide
                        transition-all duration-200 cursor-default
                        hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Call to more work ─────────────────────────────────────────── */}
        {/*
          OPTIONAL: Link to a full portfolio page or Notion case studies doc
          
          <div className="text-center mt-16">
            <a href="/work" className="...">
              View all projects →
            </a>
          </div>
        */}
      </div>
    </section>
  )
}
