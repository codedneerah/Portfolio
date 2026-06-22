import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedBackground from './AnimatedBackground'
import profile from '../data/profile'
import projects from '../data/projects'

const stats = [
  { label: 'Projects shipped', value: `${projects.length}+` },
  { label: 'Frameworks', value: 'React · Vue · Next.js' },
  { label: 'Focus', value: 'Frontend Engineering' },
]

function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <section id="about" ref={ref} className="relative px-6 py-28 max-w-5xl mx-auto overflow-hidden">
      <AnimatedBackground />
      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute top-10 right-0 w-72 h-72 rounded-full bg-[#e5e5e5]/10 blur-3xl -z-10"
      />

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-semibold mb-10"
          >
            About <span className="text-gradient">me</span>
          </motion.h2>

          <div className="space-y-5 text-lg text-white/70 leading-relaxed">
            {profile.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]"
          >
            <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-6 backdrop-blur-sm"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-1">{stat.label}</p>
                <p className="font-display text-lg font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
