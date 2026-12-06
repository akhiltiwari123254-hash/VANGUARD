import { useState } from 'react';
import { ArrowUpRight, Award, Crown, X } from 'lucide-react';

const NAV_LINKS = ['Projects', 'Studio', 'Offerings', 'Inquire'] as const;

const STATS = [
  { value: '250+', label: 'Brands Transformed' },
  { value: '95%', label: 'Client Retention' },
  { value: '10+', label: 'Years in the Game' },
] as const;

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-black text-white md:h-screen">
      {/* Fullscreen Looping Background Video */}
      <video
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Subtle Dark Overlay for Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30" />

      {/* Navbar */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
        <a
          href="#"
          className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl"
        >
          VANGUARD
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex lg:gap-12"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-inter text-sm uppercase tracking-widest text-white/80 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#inquire"
          className="hidden items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition-colors hover:border-white/60 hover:bg-white/10 md:inline-flex"
        >
          GET IN TOUCH
          <ArrowUpRight className="h-4 w-4" />
        </a>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="flex flex-col items-end space-y-1.5 p-1 md:hidden"
        >
          <div className="h-0.5 w-6 bg-white" />
          <div className="h-0.5 w-6 bg-white" />
          <div className="h-0.5 w-4 bg-white" />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm transition-all duration-500 md:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl"
          >
            VANGUARD
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="p-1 text-white transition-opacity hover:opacity-75"
          >
            <X className="h-7 w-7" />
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation"
          className="flex flex-1 flex-col items-center justify-center gap-6 px-6"
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${i * 80 + 100}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
              className="font-podium text-4xl uppercase tracking-wider text-white transition-all duration-500 hover:text-white/75 sm:text-5xl"
            >
              {link}
            </a>
          ))}

          <a
            href="#inquire"
            onClick={() => setMenuOpen(false)}
            style={{
              transitionDelay: menuOpen
                ? `${NAV_LINKS.length * 80 + 100}ms`
                : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            }}
            className="mt-4 inline-flex items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition-all duration-500 hover:border-white/60 hover:bg-white/10"
          >
            GET IN TOUCH
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>

      {/* Hero Content */}
      <main className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-8 sm:px-10 lg:px-16">
        <div className="max-w-5xl">
          {/* 1. Tagline */}
          <div className="animate-fade-up mb-6 flex items-center gap-2.5 lg:mb-8">
            <Crown className="h-4 w-4 shrink-0 text-white/70" />
            <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
              World-Class Digital Collective
            </span>
          </div>

          {/* 2. Main Heading */}
          <h1 className="animate-fade-up-delay-1 font-podium uppercase leading-[0.92] tracking-tight text-white">
            <span className="block text-[clamp(2.8rem,8vw,7rem)]">
              Design.
            </span>
            <span className="block text-[clamp(2.8rem,8vw,7rem)]">
              Disrupt.
            </span>
            <span className="block text-[clamp(2.8rem,8vw,7rem)]">
              Conquer.
            </span>
          </h1>

          {/* 3. Subtext */}
          <p className="animate-fade-up-delay-2 mt-6 max-w-md font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
            We build fierce brand identities
            <br />
            that don&apos;t just turn heads --{' '}
            <strong className="font-semibold text-white">they lead.</strong>
          </p>

          {/* 4. CTA Row */}
          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4 sm:gap-6 lg:mt-10">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 bg-black px-5 py-3 font-inter text-[11px] uppercase tracking-widest text-white transition-colors hover:bg-neutral-900 sm:px-7 sm:py-4 sm:text-xs"
            >
              SEE OUR WORK
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="hidden items-center gap-3 sm:flex">
              <Award className="h-8 w-8 text-white/50" />
              <div className="font-inter text-xs uppercase leading-tight tracking-wider text-white/60">
                <div>Top-Rated</div>
                <div>Brand Studio</div>
              </div>
            </div>
          </div>

          {/* 5. Stats Row */}
          <div className="animate-fade-up-delay-4 mt-8 flex flex-wrap gap-6 sm:mt-10 sm:gap-12 lg:mt-14 lg:gap-16">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-inter text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-1 font-inter text-[9px] uppercase tracking-widest text-white/50 sm:text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </section>
  );
}
