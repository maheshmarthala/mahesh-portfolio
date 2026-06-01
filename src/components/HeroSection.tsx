import FadeIn from './FadeIn'
import Magnet from './Magnet'
import ContactButton from './ContactButton'
import portraitSvg from '../assets/portrait.svg'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function HeroSection() {
  return (
    <section
      className="relative h-screen flex flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          <div className="text-[#D7E2EA] font-semibold uppercase tracking-widest text-sm md:text-base lg:text-lg">
            MAHESH<span className="opacity-50">.</span>
          </div>
          <div className="flex gap-6 sm:gap-8 md:gap-10 lg:gap-14">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </FadeIn>

      {/* Massive Heading */}
      <div className="overflow-hidden flex-1 flex flex-col justify-between relative">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center px-6 md:px-10 mt-6 sm:mt-4 md:-mt-5"
            style={{
              fontSize: 'clamp(3rem, 17.5vw, 17.5vw)',
            }}
          >
            HI, I&apos;M MAHESH
          </h1>
        </FadeIn>

        {/* Portrait (absolute centered) */}
        <FadeIn
          delay={0.6}
          y={30}
          className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/3 sm:top-auto sm:translate-y-0 sm:bottom-0"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={portraitSvg}
              alt="Abstract AI portrait representing Mahesh"
              className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] pointer-events-none select-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>

        {/* Bottom bar */}
        <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
          <FadeIn delay={0.35} y={20}>
            <p
              className="font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[260px] md:max-w-[320px]"
              style={{
                color: '#D7E2EA',
                fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)',
              }}
            >
              a gen ai engineer building agentic systems and intelligent rag pipelines that actually ship
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
