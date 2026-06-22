import { motion } from 'framer-motion'
import { Calendar, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import AnimatedBackground from './AnimatedBackground'
import profile from '../data/profile'

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
  { icon: LinkedinIcon, label: 'LinkedIn', href: profile.linkedin },
  { icon: GithubIcon, label: 'GitHub', href: profile.github },
]

function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28 max-w-5xl mx-auto overflow-hidden">
      <AnimatedBackground />
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl sm:text-4xl font-semibold"
      >
        Let's <span className="text-gradient">work together</span>
      </motion.h2>
      <p className="mt-3 text-white/60 max-w-2xl">
        I'm open to new frontend engineering opportunities. Reach out directly, or book a slot
        that works for you below.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <h3 className="font-display text-lg font-semibold mb-4">Contact details</h3>
          <ul className="space-y-3">
            {contactLinks.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-3 text-white/75 hover:text-white transition-colors"
                >
                  <Icon size={18} className="text-[#ffffff]" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col"
        >
          <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar size={18} className="text-[#ffffff]" />
            Book a meeting
          </h3>
          <p className="text-white/65 text-sm mb-5 flex-1">
            Pick a time that works for you and I'll be there — no back-and-forth emails needed.
          </p>
          <a
            href={profile.calendly}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#e5e5e5] to-[#ffffff] text-[#0a0a0a] font-medium px-6 py-3 hover:brightness-110 transition-all"
          >
            Schedule on Calendly
          </a>
        </motion.div>
      </div>

      <footer className="mt-20 pt-8 border-t border-white/10 text-sm text-white/40 flex flex-col sm:flex-row gap-2 sm:justify-between">
        <span>{profile.name}</span>
        <span>{profile.title}</span>
      </footer>
    </section>
  )
}

export default Contact
