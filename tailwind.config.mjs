import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * List only `.astro` files directly in `dirRelative` (no subfolder globs).
 * A broken/locked folder like `src/components/after-service/` makes `*.astro` / `**`
 * scans call `readdir` on that child and throw EPERM on Windows.
 */
function listTopLevelAstro(dirRelative) {
  const abs = join(__dirname, dirRelative);
  try {
    return readdirSync(abs, { withFileTypes: true })
      .filter((e) => e.isFile() && e.name.endsWith('.astro'))
      .map((e) => `./${dirRelative}/${e.name}`.replace(/\\/g, '/'));
  } catch {
    return [];
  }
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './src/layouts/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    ...listTopLevelAstro('src/components'),
    './src/data/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './src/lib/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './src/styles/**/*.css',
    './src/site.config.ts',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        /** Light UI shell (Hostomy-style) */
        surface: {
          DEFAULT: '#f8fafc',
          muted: '#f1f5f9',
          card: '#ffffff',
          border: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(15, 23, 42, 0.06)',
        cardHover: '0 16px 48px rgba(15, 23, 42, 0.1)',
        heroCard: '0 25px 60px -12px rgba(15, 23, 42, 0.12), 0 12px 24px -8px rgba(15, 23, 42, 0.08)',
      },
      keyframes: {
        heroFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        heroFloatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1deg)' },
        },
        heroGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        livePulse: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(14, 165, 233, 0.45)' },
          '50%': { opacity: '0.92', boxShadow: '0 0 0 8px rgba(14, 165, 233, 0)' },
        },
        barShimmer: {
          '0%': { transform: 'scaleY(0.85)' },
          '100%': { transform: 'scaleY(1)' },
        },
        /** Hero topology — dashed path suggests live data flow */
        heroFlowLine: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-104' },
        },
        /** Premium section — imperceptible mesh drift */
        premiumAura: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(1.5%, -2%) scale(1.04)' },
        },
        premiumAuraSlow: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-2%, 1.5%) scale(1.03)' },
        },
        /** Hero copy — subtle rise + fade (Hostcarry-style entrance) */
        'hero-rise': {
          from: { opacity: '0', transform: 'translateY(1.25rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        /** Main hero headline — gentle lift for “Fast, reliable, secure web hosting services.” */
        'hero-headline': {
          from: { opacity: '0', transform: 'translateY(2rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        /** Hero 3D scene — gentle orbit so the stack feels “live” */
        hero3dLive: {
          '0%, 100%': {
            transform: 'rotateX(11deg) rotateY(-16deg) translateZ(0)',
          },
          '50%': {
            transform: 'rotateX(13deg) rotateY(14deg) translateZ(18px)',
          },
        },
        hero3dRing: {
          '0%': { transform: 'rotateZ(0deg)' },
          '100%': { transform: 'rotateZ(360deg)' },
        },
      },
      animation: {
        heroFloat: 'heroFloat 5.5s ease-in-out infinite',
        heroFloatSlow: 'heroFloatSlow 7s ease-in-out infinite',
        heroFloatDelayed: 'heroFloat 5.5s ease-in-out 1.2s infinite',
        heroGlow: 'heroGlow 10s ease-in-out infinite',
        livePulse: 'livePulse 2.2s ease-in-out infinite',
        barShimmer: 'barShimmer 2.4s ease-in-out infinite alternate',
        heroFlowLine: 'heroFlowLine 22s linear infinite',
        premiumAura: 'premiumAura 32s ease-in-out infinite',
        premiumAuraSlow: 'premiumAuraSlow 40s ease-in-out infinite',
        'hero-rise': 'hero-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-headline':
          'hero-headline 1.12s cubic-bezier(0.16, 1, 0.3, 1) both',
        'hero3d-live': 'hero3dLive 14s ease-in-out infinite',
        'hero3d-ring': 'hero3dRing 48s linear infinite',
      },
    },
  },
  plugins: [],
};
