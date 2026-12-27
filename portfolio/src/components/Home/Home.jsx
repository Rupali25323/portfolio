import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaDownload, FaArrowRight } from 'react-icons/fa'
import HeroScene from '../HeroScene'
import { profile } from '../../data/profile'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }

export default function Home() {
  return (
    <section id="home" className="relative min-h-screen pt-28 md:pt-32 overflow-hidden grid-bg" aria-label="Introduction">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-16 w-80 h-80 bg-blue-600/20 blur-3xl rounded-full" />
        <div className="absolute top-32 right-0 w-[28rem] h-[28rem] bg-violet-600/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full" />
      </div>

      <div className="section-shell relative z-10 grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-8rem)]">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1 text-center lg:text-left pb-10 lg:pb-0">
          <motion.p variants={item} className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-xs md:text-sm tracking-wide bg-white/5 border border-white/10 text-cyan-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Software Developer at Sprintofy • {profile.location}
          </motion.p>

          <motion.p variants={item} className="text-slate-300 text-base md:text-lg mb-2">Hello, I&apos;m</motion.p>
          <motion.h1 variants={item} className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
            <span className="glow-text">{profile.name}</span>
          </motion.h1>

          <motion.h2 variants={item} className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-100">
            {profile.title}
          </motion.h2>

          <motion.p variants={item} className="mt-4 text-cyan-200/90 font-medium tracking-wide text-sm md:text-base">
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-6 text-slate-300 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            I build responsive ERP/CRM and web applications with React.js, Node.js, Express.js, and MySQL — focused on clean UI, reliable API integration, and real business workflows.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a href={profile.resume} className="btn-primary" download aria-label="Download resume">
              <FaDownload /> Resume
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label="Open GitHub profile">
              <FaGithub /> GitHub
            </a>
            <a href="#contact" className="btn-ghost" aria-label="Go to contact section">
              Contact <FaArrowRight />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-slate-400">
            <div><span className="text-white font-semibold text-lg">1 Year</span> <span className="ml-1">Full-time Experience</span></div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" aria-hidden="true" />
            <div><span className="text-white font-semibold text-lg">ERP/CRM</span> <span className="ml-1">Product Work</span></div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" aria-hidden="true" />
            <div><span className="text-white font-semibold text-lg">Full Stack</span> <span className="ml-1">React • Node • MySQL</span></div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="order-1 lg:order-2 relative"
        >
          <div className="absolute inset-0 m-auto w-[75%] h-[75%] bg-indigo-500/10 rounded-full blur-3xl" aria-hidden="true" />
          <div className="glass rounded-3xl p-2 md:p-3 border border-white/10 shadow-2xl shadow-indigo-950/40 relative overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex gap-2" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <HeroScene />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] md:text-xs text-slate-400 pointer-events-none" aria-hidden="true">
              <span>interactive 3D workspace</span>
              <span>drag to explore</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 text-sm hover:text-cyan-300 transition-colors flex flex-col items-center gap-2" aria-label="Scroll to about section">
        <span>Scroll</span>
        <span className="w-px h-8 bg-gradient-to-b from-cyan-400 to-transparent animate-pulse" aria-hidden="true" />
      </a>
    </section>
  )
}
