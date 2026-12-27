import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '../../data/projects'

const categories = ['All', 'ERP/CRM', 'Web App', 'Website']

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = useMemo(() => active === 'All' ? projects : projects.filter(p => p.category === active), [active])

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#080d1d]/60" aria-label="Projects">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
          <p className="section-kicker text-center">Projects</p>
          <h2 className="section-title text-center mb-4">Selected <span className="glow-text">work</span></h2>
          <p className="section-lead text-center max-w-2xl mx-auto mb-10">A mix of ERP/CRM module work and web projects that reflect my full-stack foundation and frontend craft.</p>

          <div className="flex flex-wrap justify-center gap-3 mb-10" role="tablist" aria-label="Project categories">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${active === c ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/40 shadow-[0_0_0_1px_rgba(34,211,238,.15)]' : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/25'}`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  layout
                  key={project.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="glass rounded-3xl overflow-hidden border border-white/10 card-hover flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img src={project.image} alt={`${project.name} preview`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1228] via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute top-4 left-4 tag">{project.category}</span>
                    {project.featured && <span className="absolute top-4 right-4 tag !bg-violet-500/20 !text-violet-200 !border-violet-400/30">Featured</span>}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold text-white mb-2">{project.name}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map(t => <span key={t} className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-slate-200 border border-white/10">{t}</span>)}
                    </div>
                    <div className="flex items-center gap-3 mt-auto">
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 !px-4 !text-sm">
                        <FaExternalLinkAlt size={12} /> Live / Demo
                      </a>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5 !px-4 !text-sm" aria-label={`View ${project.name} source on GitHub`}>
                        <FaGithub /> Code
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
