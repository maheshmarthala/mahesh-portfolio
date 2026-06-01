import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import FadeIn from './FadeIn'
import ContactButton from './ContactButton'

const ABOUT_TEXT =
  "With four years building production gen ai systems, i focus on agentic architectures, retrieval pipelines, and the unglamorous mlops work that keeps them running. i care about responsible ai — guardrails, evaluations, and shipping things that don't hallucinate. let's build something useful together."

interface CharProps {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}

function AnimatedChar({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <motion.span style={{ opacity }}>
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}

// Decorative corner SVGs (replacing the random 3D icons in the original template)
function NodeClusterTL() {
  return (
    <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
      <defs>
        <radialGradient id="tl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#BBCCD7" stop-opacity="0.4" />
          <stop offset="100%" stop-color="#0C0C0C" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="tl-node" cx="30%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#E8F1F8" />
          <stop offset="100%" stop-color="#3D4A56" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="100" fill="url(#tl-glow)" />
      <g stroke="#646973" strokeWidth="0.8" strokeOpacity="0.6" fill="none">
        <line x1="60" y1="60" x2="140" y2="80" />
        <line x1="60" y1="60" x2="80" y2="150" />
        <line x1="140" y1="80" x2="160" y2="150" />
        <line x1="80" y1="150" x2="160" y2="150" />
        <line x1="140" y1="80" x2="80" y2="150" />
        <line x1="60" y1="60" x2="160" y2="150" />
      </g>
      <g>
        <circle cx="60" cy="60" r="9" fill="url(#tl-node)" />
        <circle cx="140" cy="80" r="11" fill="url(#tl-node)" />
        <circle cx="80" cy="150" r="8" fill="url(#tl-node)" />
        <circle cx="160" cy="150" r="10" fill="url(#tl-node)" />
        <circle cx="60" cy="60" r="3" fill="#FFFFFF" opacity="0.85" />
        <circle cx="140" cy="80" r="3.5" fill="#FFFFFF" opacity="0.85" />
        <circle cx="80" cy="150" r="2.5" fill="#FFFFFF" opacity="0.85" />
        <circle cx="160" cy="150" r="3" fill="#FFFFFF" opacity="0.85" />
      </g>
    </svg>
  )
}

function GraphCubeTR() {
  return (
    <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
      <defs>
        <radialGradient id="tr-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#BBCCD7" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#0C0C0C" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="tr-face" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#BBCCD7" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#3D4A56" stop-opacity="0.6" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="100" fill="url(#tr-glow)" />
      {/* Isometric cube */}
      <g stroke="#BBCCD7" strokeWidth="1.5" strokeOpacity="0.8" fill="url(#tr-face)">
        <polygon points="110,40 170,75 170,145 110,180 50,145 50,75" />
        <line x1="110" y1="40" x2="110" y2="110" strokeOpacity="0.5" />
        <line x1="110" y1="110" x2="170" y2="75" strokeOpacity="0.5" />
        <line x1="110" y1="110" x2="50" y2="75" strokeOpacity="0.5" />
        <line x1="110" y1="110" x2="110" y2="180" strokeOpacity="0.5" />
      </g>
      {/* Inner data dots */}
      <g fill="#E8F1F8">
        <circle cx="110" cy="65" r="2.5" opacity="0.9" />
        <circle cx="140" cy="92" r="2" opacity="0.7" />
        <circle cx="80" cy="92" r="2" opacity="0.7" />
        <circle cx="110" cy="140" r="2" opacity="0.8" />
      </g>
    </svg>
  )
}

function TokensBL() {
  return (
    <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
      <defs>
        <radialGradient id="bl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#BBCCD7" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#0C0C0C" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="bl-pill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E8F1F8" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#3D4A56" stop-opacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="100" fill="url(#bl-glow)" />
      {/* Stacked pills representing tokens */}
      <g stroke="#BBCCD7" strokeOpacity="0.8" strokeWidth="1" fill="url(#bl-pill)">
        <rect x="40" y="60" width="90" height="22" rx="11" />
        <rect x="70" y="92" width="110" height="22" rx="11" />
        <rect x="50" y="124" width="80" height="22" rx="11" />
        <rect x="90" y="156" width="70" height="22" rx="11" />
      </g>
      <g fill="#E8F1F8" opacity="0.9">
        <circle cx="55" cy="71" r="2" />
        <circle cx="85" cy="103" r="2" />
        <circle cx="65" cy="135" r="2" />
        <circle cx="105" cy="167" r="2" />
      </g>
    </svg>
  )
}

function AgentBR() {
  return (
    <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
      <defs>
        <radialGradient id="br-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#BBCCD7" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#0C0C0C" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="br-supervisor" cx="30%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#E8F1F8" />
          <stop offset="100%" stop-color="#3D4A56" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="100" fill="url(#br-glow)" />
      {/* Supervisor agent fanning to sub-agents */}
      <g stroke="#BBCCD7" strokeWidth="1.5" strokeOpacity="0.6" fill="none">
        <path d="M 110 65 Q 65 110 50 165" />
        <path d="M 110 65 Q 90 115 85 170" />
        <path d="M 110 65 Q 130 115 135 170" />
        <path d="M 110 65 Q 155 110 170 165" />
      </g>
      <circle cx="110" cy="55" r="16" fill="url(#br-supervisor)" stroke="#BBCCD7" strokeWidth="1.5" />
      <circle cx="110" cy="55" r="5" fill="#FFFFFF" opacity="0.95" />
      <g fill="url(#br-supervisor)" stroke="#BBCCD7" strokeWidth="1">
        <circle cx="50" cy="170" r="10" />
        <circle cx="85" cy="175" r="10" />
        <circle cx="135" cy="175" r="10" />
        <circle cx="170" cy="170" r="10" />
      </g>
    </svg>
  )
}

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = ABOUT_TEXT.split('')

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center"
    >
      {/* Top-left decoration */}
      <FadeIn
        delay={0.1}
        x={-80}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none"
      >
        <NodeClusterTL />
      </FadeIn>

      {/* Top-right decoration */}
      <FadeIn
        delay={0.15}
        x={80}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none"
      >
        <GraphCubeTR />
      </FadeIn>

      {/* Bottom-left decoration */}
      <FadeIn
        delay={0.25}
        x={-80}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none"
      >
        <TokensBL />
      </FadeIn>

      {/* Bottom-right decoration */}
      <FadeIn
        delay={0.3}
        x={80}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none"
      >
        <AgentBR />
      </FadeIn>

      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          About me
        </h2>
      </FadeIn>

      {/* Animated paragraph */}
      <div className="mt-10 sm:mt-14 md:mt-16 max-w-[640px] mx-auto">
        <p
          className="font-medium text-center leading-relaxed"
          style={{
            color: '#D7E2EA',
            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
          }}
        >
          {chars.map((char, i) => {
            const start = i / chars.length
            const end = (i + 1) / chars.length
            return (
              <AnimatedChar
                key={i}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            )
          })}
        </p>
      </div>

      {/* Contact button */}
      <div className="mt-16 sm:mt-20 md:mt-24">
        <ContactButton />
      </div>
    </section>
  )
}
