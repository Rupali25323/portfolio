import React from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaBootstrap, FaDatabase } from 'react-icons/fa'
import { SiJavascript, SiExpress, SiMysql, SiTailwindcss, SiTypescript, SiRedux, SiPostman, SiFigma } from 'react-icons/si'
import { TbApi, TbJson } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'
import { profile } from '../../data/profile'
import aboutImg from '../../assets/images/about.jpg'

const iconMap = {
  'React.js': <FaReact className="text-cyan-300" />,
  'JavaScript (ES6+)': <SiJavascript className="text-yellow-300" />,
  'Node.js': <FaNodeJs className="text-green-400" />,
  'Express.js': <SiExpress className="text-slate-200" />,
  'MySQL': <SiMysql className="text-sky-300" />,
  'HTML5': <FaHtml5 className="text-orange-400" />,
  'CSS3': <FaCss3Alt className="text-blue-400" />,
  'Tailwind CSS': <SiTailwindcss className="text-cyan-300" />,
  'Bootstrap': <FaBootstrap className="text-violet-400" />,
  'REST API Integration': <TbApi className="text-pink-300" />,
  'Git': <FaGitAlt className="text-orange-500" />,
  'GitHub': <FaGithub className="text-white" />,
  'TypeScript': <SiTypescript className="text-blue-400" />,
  'Redux Toolkit': <SiRedux className="text-violet-400" />,
  'Postman': <SiPostman className="text-orange-400" />,
  'Figma': <SiFigma className="text-pink-300" />,
  'JSON': <TbJson className="text-amber-300" />,
  'VS Code': <VscVscode className="text-blue-400" />,
  'MySQL Workbench': <FaDatabase className="text-sky-300" />,
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden" aria-label="About Rupali Rokade">
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />
      <div className="section-shell">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
          <motion.p variants={fadeUp} className="section-kicker">About Me</motion.p>
          <motion.h2 variants={fadeUp} className="section-title mb-10">Building digital products with <span className="glow-text">purpose</span></motion.h2>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <motion.div variants={fadeUp} className="relative">
              <div className="absolute -inset-3 bg-gradient-to-tr from-cyan-500/20 via-transparent to-violet-500/20 rounded-3xl blur-xl" aria-hidden="true" />
              <div className="glass rounded-3xl p-3 relative">
                <img src={aboutImg} alt="Rupali Rokade, Full Stack Developer" className="w-full h-[340px] md:h-[420px] object-cover rounded-2xl" loading="lazy" />
                <div className="absolute -bottom-5 -right-2 md:right-6 glass rounded-2xl px-5 py-4 shadow-xl">
                  <p className="text-2xl font-bold glow-text">1 Year</p>
                  <p className="text-xs text-slate-300">Full-time + 6-month<br />internship experience</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="section-lead mb-4">{profile.summary}</p>
              <p className="section-lead mb-6">{profile.about}</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="glass rounded-2xl p-4">
                  <p className="text-xs text-slate-400 mb-1">Location</p>
                  <p className="font-medium">{profile.location}</p>
                </div>
                <div className="glass rounded-2xl p-4">
                  <p className="text-xs text-slate-400 mb-1">Current Role</p>
                  <p className="font-medium">Software Developer @ Sprintofy</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5 !px-5 !text-sm">LinkedIn</a>
                <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5 !px-5 !text-sm">Portfolio</a>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mt-16">
            <motion.div variants={fadeUp} className="glass rounded-3xl p-6 md:p-8 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-300"><FaDatabase /></div>
                <h3 className="text-xl font-semibold">Experience</h3>
              </div>
              <div className="space-y-8">
                {profile.experience.map((exp) => (
                  <div key={exp.role} className="relative pl-4 border-l border-cyan-400/20">
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400" aria-hidden="true" />
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="font-semibold text-white">{exp.role}</p>
                        <p className="text-violet-300 text-sm">{exp.company}</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-200 border border-cyan-400/20">{exp.duration}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {exp.points.map((p) => (
                        <li key={p} className="text-sm text-slate-300 leading-relaxed flex gap-2">
                          <span className="text-cyan-400 mt-1.5 shrink-0">▹</span><span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-8">
              <div className="glass rounded-3xl p-6 md:p-8 card-hover">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-300">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </div>
                  <h3 className="text-xl font-semibold">Education</h3>
                </div>
                <div className="space-y-5">
                  {profile.education.map((ed) => (
                    <div key={ed.degree} className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-white">{ed.degree}</p>
                        <p className="text-slate-300 text-sm mt-1">{ed.school}</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-violet-400/10 text-violet-200 border border-violet-400/20">{ed.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-3xl p-6 md:p-8 card-hover">
                <h3 className="text-lg font-semibold mb-4">Certifications</h3>
                <ul className="space-y-2">
                  {profile.certifications.map((c) => (
                    <li key={c} className="text-sm text-slate-300 leading-relaxed flex gap-2">
                      <span className="text-violet-300 mt-1.5 shrink-0">▹</span><span>{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-sm text-slate-400"><span className="text-slate-200 font-medium">Languages:</span> {profile.languages.join(', ')}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="mt-10">
            <h3 className="text-xl font-semibold mb-5">Technical Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {profile.skills.map((skill) => (
                <motion.div
                  key={skill}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass rounded-2xl p-4 flex flex-col items-center gap-3 text-center card-hover"
                >
                  <div className="text-2xl" aria-hidden="true">{iconMap[skill] || <FaDatabase className="text-cyan-300" />}</div>
                  <span className="text-xs sm:text-sm text-slate-200">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
