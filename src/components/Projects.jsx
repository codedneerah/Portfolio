import { useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './icons'
import AnimatedBackground from './AnimatedBackground'
import projects from '../data/projects'
import profile from '../data/profile'

function ProjectCard({ project }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8])

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col h-full transition-colors hover:border-[#e5e5e5]/40 will-change-transform"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        {project.featured && (
          <span className="shrink-0 text-xs rounded-full bg-[#e5e5e5]/15 text-[#d4d4d8] px-2 py-1">
            Featured
          </span>
        )}
      </div>

      <p className="mt-3 text-white/65 text-sm leading-relaxed flex-1">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs rounded-full border border-white/15 text-white/55 px-2.5 py-1">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 text-sm">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
        >
          <GithubIcon size={16} /> Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
          >
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    </motion.div>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], [40, -40])

  const tags = useMemo(() => {
    const set = new Set()
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)))
    return ['All', 'Featured', ...Array.from(set).sort()]
  }, [])

  const visible = projects.filter((p) => {
    if (filter === 'All') return true
    if (filter === 'Featured') return p.featured
    return p.tags.includes(filter)
  })

  return (
    <section id="projects" ref={ref} className="relative px-6 py-28 max-w-6xl mx-auto overflow-hidden">
      <AnimatedBackground />
      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute -top-10 right-10 w-72 h-72 rounded-full bg-white/5 blur-3xl -z-10"
      />

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl sm:text-4xl font-semibold"
      >
        Things I've <span className="text-gradient">built</span>
      </motion.h2>
      <p className="mt-3 text-white/60 max-w-2xl">
        Pulled straight from my{' '}
        <a href={profile.github} target="_blank" rel="noreferrer" className="underline hover:text-white">
          GitHub
        </a>
        . Click a tag to filter.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            className={`text-sm rounded-full px-4 py-1.5 transition-colors border ${
              filter === tag
                ? 'bg-gradient-to-r from-[#e5e5e5] to-[#ffffff] text-[#0a0a0a] border-transparent'
                : 'border-white/15 text-white/60 hover:text-white hover:border-white/40'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1200 }}>
        {visible.map((project) => (
          <ProjectCard key={project.repo} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
