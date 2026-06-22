import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground'
import profile from '../data/profile'

function Skills() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section id="skills" ref={ref} className="relative px-6 py-28 max-w-6xl mx-auto overflow-hidden">
      <AnimatedBackground />
      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute top-1/2 left-1/3 w-72 h-72 -translate-y-1/2 rounded-full bg-white/5 blur-3xl -z-10"
      />

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl sm:text-4xl font-semibold"
      >
        Tools I <span className="text-gradient">reach for</span>
      </motion.h2>

      <div className="mt-10 flex flex-wrap gap-3" style={{ perspective: 600 }}>
        {profile.skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            whileHover={{ scale: 1.08, rotate: -1, y: -3 }}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-white/80 font-medium cursor-default hover:border-[#e5e5e5]/50 hover:text-white transition-colors"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </section>
  )
}

export default Skills
