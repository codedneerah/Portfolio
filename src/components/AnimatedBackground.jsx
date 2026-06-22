import { motion } from 'framer-motion'

function AnimatedBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden="true">
      <motion.div
        className="absolute w-[28rem] h-[28rem] rounded-full bg-white/[0.06] blur-3xl"
        initial={{ x: '-10%', y: '-10%' }}
        animate={{ x: ['-10%', '8%', '-10%'], y: ['-10%', '6%', '-10%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '5%', left: '0%' }}
      />
      <motion.div
        className="absolute w-[24rem] h-[24rem] rounded-full bg-white/[0.05] blur-3xl"
        initial={{ x: '5%', y: '0%' }}
        animate={{ x: ['5%', '-8%', '5%'], y: ['0%', '10%', '0%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ bottom: '0%', right: '5%' }}
      />
      <motion.div
        className="absolute inset-0 bg-grid opacity-40"
        animate={{ backgroundPosition: ['0px 0px', '48px 48px'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

export default AnimatedBackground
