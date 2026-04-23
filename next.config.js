/** @type {import('next').NextConfig} */
const nextConfig = {
  // ── Performance: enable image optimization ──────────────────────────────
  // Next.js automatically converts images to WebP and resizes them.
  // Critical for slow connections — images can be 80% smaller.
  images: {
    formats: ['image/webp'],
    // REPLACE: Add your actual domains if loading images from external URLs
    // Example: domains: ['res.cloudinary.com', 'images.unsplash.com']
    domains: [],
  },

  // ── Performance: compress all responses ─────────────────────────────────
  compress: true,

  // ── Build: remove console.log in production ──────────────────────────────
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
