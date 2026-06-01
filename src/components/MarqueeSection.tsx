import { useEffect, useRef, useState } from 'react'

const ROW_1 = [
  'LANGGRAPH',
  'AGENTIC AI',
  'CLAUDE SONNET',
  'AWS BEDROCK',
  'RAG',
  'MCP',
  'PGVECTOR',
  'LANGCHAIN',
  'NEO4J',
  'OPENTELEMETRY',
]

const ROW_2 = [
  'LORA / PEFT',
  'FINE-TUNING',
  'RAGAS',
  'GUARDRAILS',
  'HIPAA',
  'FASTAPI',
  'DOCKER',
  'AWS ECS',
  'REDIS',
  'PYTORCH',
]

interface RowProps {
  items: string[]
  direction: 'left' | 'right'
  scrollOffset: number
}

function Row({ items, direction, scrollOffset }: RowProps) {
  // Triple for seamless looping
  const tripled = [...items, ...items, ...items]
  const translation =
    direction === 'right' ? scrollOffset - 200 : -(scrollOffset - 200)

  return (
    <div className="overflow-hidden w-full">
      <div
        className="flex gap-6 sm:gap-8 md:gap-10 whitespace-nowrap"
        style={{
          transform: `translateX(${translation}px)`,
          willChange: 'transform',
        }}
      >
        {tripled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 sm:gap-8 md:gap-10 shrink-0"
          >
            <span
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 7rem)',
              }}
            >
              {item}
            </span>
            <span
              className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 rounded-full"
              style={{ background: '#646973' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [scrollOffset, setScrollOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      const offset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setScrollOffset(offset)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-6 sm:gap-8 md:gap-10"
      style={{ background: '#0C0C0C' }}
    >
      <Row items={ROW_1} direction="right" scrollOffset={scrollOffset} />
      <Row items={ROW_2} direction="left" scrollOffset={scrollOffset} />
    </section>
  )
}
