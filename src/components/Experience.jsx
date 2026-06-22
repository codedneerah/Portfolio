import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'
import AnimatedBackground from './AnimatedBackground'
import profile from '../data/profile'

function TimelineItem({ icon: Icon, title, org, location, dates, points, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-10"
    >
      <span className="absolute left-0 top-1.5 flex items-center justify-center w-6 h-6 rounded-full border border-white/20 bg-[#0a0a0a]">
        <Icon size={13} className="text-white/70" />
      </span>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          {dates && <span className="text-xs uppercase tracking-wide text-white/40">{dates}</span>}
        </div>
        <p className="mt-1 text-sm text-white/60">
          {org}
          {location ? ` · ${location}` : ''}
        </p>
        {points && (
          <ul className="mt-4 space-y-2 text-sm text-white/65 leading-relaxed">
            {points.map((point, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-white/30">—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], [-50, 50])

  return (
    <section id="experience" ref={ref} className="relative px-6 py-28 max-w-5xl mx-auto overflow-hidden">
      <AnimatedBackground />
      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute top-0 left-0 w-80 h-80 rounded-full bg-white/5 blur-3xl -z-10"
      />

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl sm:text-4xl font-semibold"
      >
        Experience <span className="text-gradient">& education</span>
      </motion.h2>
      <p className="mt-3 text-white/60 max-w-2xl">
        Before frontend engineering, I worked across digital marketing, CRM administration and virtual
        assistance — work that sharpened the organization and communication skills I now bring to building
        software.
      </p>

      <div className="mt-12 space-y-6 border-l border-white/10 ml-3">
        {profile.experience.map((item, i) => (
          <TimelineItem
            key={item.role}
            icon={Briefcase}
            title={item.role}
            org={item.org}
            location={item.location}
            points={item.points}
            index={i}
          />
        ))}
      </div>

      <h3 className="mt-16 font-display text-xl font-semibold text-white/90">Education</h3>
      <div className="mt-6 space-y-6 border-l border-white/10 ml-3">
        {profile.education.map((item, i) => (
          <TimelineItem
            key={item.program}
            icon={GraduationCap}
            title={item.program}
            org={item.org}
            location={item.location}
            dates={item.dates}
            index={i}
          />
        ))}
      </div>
    </section>
  )
}

export default Experience
