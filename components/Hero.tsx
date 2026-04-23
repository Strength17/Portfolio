'use client'
// components/Hero.tsx
// ── HERO SECTION ─────────────────────────────────────────────────────────────
//
// PSYCHOLOGY (from the book):
//   • Halo Effect: the first 50ms sets perception for the ENTIRE site
//   • ONE dominant visual, ONE headline, ONE CTA — nothing competing
//   • "Available for Work" badge creates urgency without desperation
//
// LAYOUT: Left text + Right phone mockup (editorial, not centered)
// FONT: Satoshi 900 — the "display" weight that reads as premium
// COLOUR: 90% dark, 10% gold accent — restraint signals confidence

import { motion } from 'framer-motion'

// Animation variants — staggered fade-up (Ease Out = natural feel)
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-12 overflow-hidden grid-bg"
    >
      {/* ── Background: gold radial glow ── */}
      {/* Halo effect engineering: warm glow on right side where phone sits */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(201,168,76,0.055) 0%, transparent 70%)',
        }}
      />

      <div className="relative w-full max-w-[1200px] mx-auto flex justify-between items-center pt-20 gap-16">

        {/* ════════════════ LEFT: TEXT CONTENT ════════════════ */}
        <motion.div
          className="flex-1 max-w-[580px]"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Available badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.18)] rounded-full px-4 py-1.5">
              {/* Pulsing green dot = live / available */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9A84C]" />
              </span>
              <span className="text-[#C9A84C] text-[11px] font-bold tracking-[0.1em] uppercase">
                Available for Work
              </span>
            </span>
          </motion.div>

          {/* ── HEADLINE ──────────────────────────────────────────────────
              Typography rules (from book):
              - Font size: display (76px) with -0.03em tracking
              - Line height: 1.02 (tight = impactful + scannable)
              - Word "speak" = gold accent (10% color rule)
              - Word "convert" = muted (#3A3A3A) = visual hierarchy punch
          ────────────────────────────────────────────────────────────── */}
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(44px,5.5vw,76px)] font-black leading-[1.04] tracking-[-0.03em] mb-6"
          >
            Designing visuals<br />
            that{' '}
            <span className="text-[#C9A84C]">speak</span>
            {' '}and<br />
            <span className="text-[#3A3A3A]">convert.</span>
          </motion.h1>

          {/* Sub-headline: 16px, muted, max-width 480px for readability */}
          <motion.p
            variants={itemVariants}
            className="text-[#7A7A7A] text-[17px] leading-[1.75] mb-10 max-w-[460px]"
          >
            Graphic designer creating professional social media content,
            event branding, and visual identities for NGOs and organizations
            across Cameroon.
          </motion.p>

          {/* ── CTA ROW ──────────────────────────────────────────────────
              Conversion rule: CTA must be visible above the fold.
              Primary CTA (gold) + Secondary CTA (text link) — two options max.
          ────────────────────────────────────────────────────────────── */}
          <motion.div variants={itemVariants} className="flex items-center gap-5">
            <a
              href="#work"
              className="
                inline-flex items-center gap-2
                bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm tracking-wide
                px-8 py-4 rounded-lg
                transition-all duration-300
                hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(201,168,76,0.3)]
                active:scale-[0.98]
              "
            >
              View Work
              <span className="text-lg">↗</span>
            </a>
            <a
              href="#about"
              className="link-reveal text-[#7A7A7A] hover:text-[#F5F5F0] text-sm font-semibold flex items-center gap-2 transition-colors duration-200"
            >
              About me <span>→</span>
            </a>
          </motion.div>

          {/* ── STATS ROW ─────────────────────────────────────────────────
              Social proof above the fold — real numbers build instant trust
          ────────────────────────────────────────────────────────────── */}
          <motion.div
            variants={itemVariants}
            className="flex gap-10 mt-16 pt-8 border-t border-white/[0.06]"
          >
            {[
              { num: '4+',   label: 'Organizations served' },
              { num: '67+',  label: 'People trained' },
              { num: '100%', label: 'Client satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[28px] font-black tracking-tight text-[#F5F5F0]">
                  {stat.num}
                </div>
                <div className="text-[11px] text-[#5A5A5A] mt-1 font-semibold tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ════════════════ RIGHT: PHONE MOCKUP ════════════════
            
            HOW TO REPLACE THIS WITH YOUR REAL MOCKUP VIDEO:
            ─────────────────────────────────────────────────────
            STEP 1: Export your best design screens from PixelLab as PNG (2x)
            STEP 2: Go to rotato.app
                    → Select iPhone 15 Pro device
                    → Import your PNG screens
                    → Choose "Float" or "Spin-slow" preset
                    → Set dark studio lighting
                    → Export as MP4 (transparent background preferred)
            STEP 3: Place the .mp4 file at:
                    /public/videos/hero-mockup.mp4
            STEP 4: Replace the <div className="phone-mockup-placeholder"> below
                    with this video element:

            <video
              autoPlay
              loop
              muted
              playsInline
              className="animate-float w-[240px] drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.5))' }}
            >
              <source src="/videos/hero-mockup.mp4" type="video/mp4" />
            </video>
            
            ─────────────────────────────────────────────────────
            FOR EVEN MORE IMPACT (Jitter workflow):
            1. Take your Rotato MP4
            2. Import to jitter.video
            3. Add a branded intro frame (your name, title)
            4. Apply an "Elegant" template overlay
            5. Export and replace the video src above
        ════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex justify-end items-center flex-1"
        >
          {/* Phone mockup placeholder — REPLACE with <video> per instructions above */}
          <div
            className="animate-float will-animate"
            style={{ transform: 'rotate(-2deg)' }}
          >
            <div
              className="relative w-[220px] h-[440px] rounded-[36px] border border-[rgba(201,168,76,0.18)]"
              style={{
                background: 'linear-gradient(145deg, #1A1A1A 0%, #0D0D0D 100%)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.02)',
              }}
            >
              {/* Notch */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-[#0A0A0A]" />

              {/* Screen content — your design preview goes here */}
              <div className="absolute inset-0 rounded-[36px] overflow-hidden flex flex-col items-center justify-center p-5 gap-3">
                {/* Replace with actual screenshot or use <Image> from Next.js */}
                <div className="w-full h-24 rounded-xl bg-gradient-to-br from-[#1A2B5A] to-[#0F1E45] flex items-center justify-center">
                  <span className="text-[#C9A84C] text-2xl font-black tracking-tight">APS</span>
                </div>
                <div className="w-full h-16 rounded-xl bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.12)]" />
                <div className="w-3/4 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
                <div className="w-full h-10 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
              </div>

              {/* Home indicator */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-1 rounded-full bg-white/20" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-[#3A3A3A] font-bold tracking-[0.14em] uppercase">Scroll</span>
        <div
          className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, #C9A84C, transparent)' }}
        />
      </div>
    </section>
  )
}
