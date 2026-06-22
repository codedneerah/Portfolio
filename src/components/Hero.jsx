import { motion, useScroll, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef } from 'react'
import { ArrowDown, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import profile from '../data/profile'

const Scene3D = lazy(() => import('./Scene3D'))

const roles = ['Frontend Engineer', 'React & Vue Developer']

function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-grid"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-30 bg-cover bg-center opacity-25"
        aria-hidden="true"
      >
        <img src={profile.background} alt="" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-30 bg-[#0a0a0a]/70" aria-hidden="true" />

      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#e5e5e5]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#ffffff]/15 blur-3xl" />
      </motion.div>

      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] -z-10" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-white/20 mb-6"
        >
          <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.3em] text-white/50 mb-6"
        >
          Hi, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold text-center max-w-4xl leading-tight"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3 text-lg sm:text-xl text-white/70"
        >
          {roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              <span className={i === 0 ? 'text-gradient font-medium' : ''}>{role}</span>
              {i < roles.length - 1 && <span className="text-white/30">•</span>}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-[#e5e5e5] to-[#ffffff] text-[#0a0a0a] font-medium px-6 py-3 hover:scale-105 transition-transform"
          >
            Let's talk
          </a>
          <a
            href={profile.cv}
            download
            className="rounded-full border border-white/20 px-6 py-3 hover:border-white/50 transition-colors"
          >
            Download CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex items-center gap-5 text-white/60"
        >
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors">
            <GithubIcon size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
            <LinkedinIcon size={20} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white transition-colors">
            <Mail size={20} />
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 1.6, repeat: Infinity }}
        className="absolute bottom-8 text-white/40 hover:text-white/70 transition-colors"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  )
}

export default Hero
