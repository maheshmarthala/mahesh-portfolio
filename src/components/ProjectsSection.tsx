import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from './FadeIn'

import p1Img1 from '../assets/project-1-1.svg'
import p1Img2 from '../assets/project-1-2.svg'
import p1Img3 from '../assets/project-1-3.svg'
import p2Img1 from '../assets/project-2-1.svg'
import p2Img2 from '../assets/project-2-2.svg'
import p2Img3 from '../assets/project-2-3.svg'

interface Project {
  number: string
  category: string
  name: string
  stack: string
  href: string
  images: {
    col1Top: string
    col1Bottom: string
    col2: string
  }
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Internal · Cognizant',
    name: 'Agentic Code Review System',
    stack:
      'LangGraph · AWS Bedrock · Neo4j · Redis · OpenTelemetry · FastAPI',
    href: 'https://github.com/maheshmarthala/',
    images: {
      col1Top: p1Img1,
      col1Bottom: p1Img2,
      col2: p1Img3,
    },
  },
  {
    number: '02',
    category: 'Internal · Cognizant',
    name: 'Agentic RAG Research Assistant',
    stack:
      'LangChain · LangGraph · pgvector · RAGAS · MCP · LoRA/PEFT · AWS ECS',
    href: 'https://github.com/maheshmarthala/',
    images: {
      col1Top: p2Img1,
      col1Bottom: p2Img2,
      col2: p2Img3,
    },
  },
]

interface ProjectCardProps {
  project: Project
  index: number
  totalCards: number
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress']
}

function ProjectCard({
  project,
  index,
  totalCards,
  scrollProgress,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(
    scrollProgress,
    [index / totalCards, 1],
    [1, targetScale]
  )

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32" style={{ top: `${96 + index * 28}px` }}>
      <motion.div
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 p-4 sm:p-6 md:p-8"
      >
        <div
          className="rounded-[36px] sm:rounded-[46px] md:rounded-[56px] border-2 p-4 sm:p-6 md:p-8"
          style={{
            background: '#0C0C0C',
            borderColor: '#D7E2EA',
          }}
        >
          {/* Top row */}
          <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 mb-6 sm:mb-8">
            <div
              className="font-black leading-none shrink-0"
              style={{
                color: '#D7E2EA',
                fontSize: 'clamp(3rem, 10vw, 140px)',
              }}
            >
              {project.number}
            </div>
            <div className="flex-1 flex flex-col gap-2 md:gap-3 pt-2 md:pt-4">
              <span
                className="font-light uppercase tracking-widest text-xs sm:text-sm"
                style={{ color: '#646973' }}
              >
                {project.category}
              </span>
              <h3
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="font-light"
                style={{
                  color: '#9bb3c4',
                  fontSize: 'clamp(0.75rem, 1.1vw, 0.95rem)',
                }}
              >
                {project.stack}
              </p>
            </div>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border-2 px-4 sm:px-5 py-2 sm:py-2.5 uppercase tracking-widest text-[10px] sm:text-xs font-medium transition-all duration-300 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] shrink-0 self-start"
              style={{ color: '#D7E2EA', borderColor: '#D7E2EA' }}
            >
              <span>View</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>

          {/* Image grid */}
          <div className="flex gap-3 sm:gap-4">
            {/* Left column 40% */}
            <div className="flex flex-col gap-3 sm:gap-4 w-[40%]">
              <div
                className="overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[44px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              >
                <img
                  src={project.images.col1Top}
                  alt={`${project.name} preview 1`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[44px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              >
                <img
                  src={project.images.col1Bottom}
                  alt={`${project.name} preview 2`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Right column 60% */}
            <div className="w-[60%]">
              <div
                className="overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[44px] h-full"
                style={{ minHeight: 'clamp(300px, 38vw, 580px)' }}
              >
                <img
                  src={project.images.col2}
                  alt={`${project.name} preview 3`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      ref={containerRef}
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32"
      style={{
        background: '#0C0C0C',
        marginTop: '-2.5rem',
      }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {PROJECTS.map((project, index) => (
        <ProjectCard
          key={project.number}
          project={project}
          index={index}
          totalCards={PROJECTS.length}
          scrollProgress={scrollYProgress}
        />
      ))}
    </section>
  )
}
