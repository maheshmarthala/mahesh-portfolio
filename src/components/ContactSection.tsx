import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import FadeIn from './FadeIn'

const CONTACTS = [
  {
    label: 'Email',
    value: 'maaheshmarthala1@gmail.com',
    href: 'mailto:maaheshmarthala1@gmail.com',
    Icon: Mail,
  },
  {
    label: 'Phone',
    value: '+91 6302422106',
    href: 'tel:+916302422106',
    Icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'maheswar-reddy-marthala',
    href: 'https://www.linkedin.com/in/maheswar-reddy-marthala-853519191',
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'maheshmarthala',
    href: 'https://github.com/maheshmarthala/',
    Icon: Github,
  },
]

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#0C0C0C' }}
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <p
            className="font-light uppercase tracking-widest text-center mb-6 sm:mb-8"
            style={{ color: '#646973', fontSize: 'clamp(0.7rem, 1vw, 0.9rem)' }}
          >
            Let&apos;s build something useful
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Get in touch
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: 'rgba(215, 226, 234, 0.15)' }}>
          {CONTACTS.map((contact, i) => (
            <FadeIn key={contact.label} delay={0.2 + i * 0.08} y={30}>
              <a
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 sm:gap-6 p-6 sm:p-8 md:p-10 transition-colors duration-300 hover:bg-[#1a1f26]"
                style={{ background: '#0C0C0C' }}
              >
                <div
                  className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-colors duration-300 group-hover:bg-[#D7E2EA] group-hover:border-[#D7E2EA]"
                  style={{ borderColor: '#3D4A56' }}
                >
                  <contact.Icon
                    size={20}
                    className="text-[#D7E2EA] group-hover:text-[#0C0C0C] transition-colors duration-300"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span
                    className="font-light uppercase tracking-widest text-xs"
                    style={{ color: '#646973' }}
                  >
                    {contact.label}
                  </span>
                  <span
                    className="font-medium truncate"
                    style={{
                      color: '#D7E2EA',
                      fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)',
                    }}
                  >
                    {contact.value}
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Footer line */}
        <div
          className="mt-20 sm:mt-24 md:mt-32 pt-8 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
          style={{ borderTop: '1px solid rgba(215, 226, 234, 0.15)' }}
        >
          <span
            className="font-light uppercase tracking-widest text-xs"
            style={{ color: '#646973' }}
          >
            © {new Date().getFullYear()} Maheswar Reddy Marthala
          </span>
          <span
            className="font-light uppercase tracking-widest text-xs"
            style={{ color: '#646973' }}
          >
            Bengaluru, India
          </span>
        </div>
      </div>
    </section>
  )
}
