import { ArrowUpRight } from 'lucide-react'

interface ContactButtonProps {
  label?: string
  href?: string
}

export default function ContactButton({
  label = "Let's talk",
  href = '#contact',
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 sm:gap-3 rounded-full border-2 border-[#D7E2EA] px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 md:py-3.5 text-[#D7E2EA] uppercase tracking-widest text-xs sm:text-sm md:text-base font-medium transition-all duration-300 hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
    >
      <span>{label}</span>
      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:rotate-45"
      />
    </a>
  )
}
