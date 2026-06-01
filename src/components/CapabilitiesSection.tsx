import FadeIn from './FadeIn'

const CAPABILITIES = [
  {
    number: '01',
    name: 'Agentic Systems',
    description:
      'LangGraph StateGraphs with supervisor + sub-agent fan-out, human-in-the-loop interrupts, Redis-backed state, and OpenTelemetry-instrumented nodes. Production-tested on code review automation handling HIPAA-aware healthcare APIs.',
  },
  {
    number: '02',
    name: 'RAG Pipelines',
    description:
      'End-to-end retrieval architectures with hybrid dense + BM25 search, cross-encoder rerankers, query planners, and grader loops on pgvector. Measurable reductions in hallucination rate, not vibes.',
  },
  {
    number: '03',
    name: 'LLM Fine-tuning',
    description:
      'LoRA / PEFT adapter training on domain-specific base LLMs. Evaluation against curated golden QA datasets with RAGAS faithfulness, answer relevance, and context precision before anything ships.',
  },
  {
    number: '04',
    name: 'Production MLOps',
    description:
      'Docker, AWS ECS, SQS, CloudWatch, MLflow experiment tracking, OpenTelemetry → Prometheus → Grafana. CI-integrated evaluation harnesses so model regressions get caught before users do.',
  },
  {
    number: '05',
    name: 'Responsible AI',
    description:
      'Guardrails, output filtering, bias checks, HIPAA compliance, and audit trails. Built into the pipeline, not bolted on after a security review fails.',
  },
]

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]"
      style={{ background: '#FFFFFF' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 leading-none tracking-tight"
          style={{
            color: '#0C0C0C',
            fontSize: 'clamp(3rem, 12vw, 160px)',
          }}
        >
          Capabilities
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {CAPABILITIES.map((cap, i) => (
          <FadeIn key={cap.number} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-4 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i === CAPABILITIES.length - 1
                    ? 'none'
                    : '1px solid rgba(12, 12, 12, 0.15)',
                borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : 'none',
              }}
            >
              <div
                className="font-black leading-none shrink-0"
                style={{
                  color: '#0C0C0C',
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                }}
              >
                {cap.number}
              </div>
              <div className="flex-1 flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2">
                <h3
                  className="font-medium uppercase leading-tight"
                  style={{
                    color: '#0C0C0C',
                    fontSize: 'clamp(1rem, 2.2vw, 2.1rem)',
                  }}
                >
                  {cap.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{
                    color: '#0C0C0C',
                    opacity: 0.6,
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                  }}
                >
                  {cap.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
