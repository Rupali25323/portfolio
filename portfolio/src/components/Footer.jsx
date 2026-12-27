import React from 'react'
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa'
import { MdEmail, MdPhone } from 'react-icons/md'
import { profile } from '../data/profile'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="pt-14 pb-8 border-t border-white/10 bg-[#050814]">
      <div className="section-shell">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block text-2xl font-bold glow-text mb-3">{profile.name}</a>
            <p className="text-slate-400 max-w-md leading-relaxed mb-5">{profile.title} building modern, reliable web experiences with React.js, Node.js, and MySQL.</p>
            <div className="flex items-center gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"><FaGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"><FaLinkedin /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"><MdEmail /></a>
              <a href={`tel:+91${profile.phone}`} aria-label="Phone" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"><MdPhone /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              {['Home', 'About', 'Projects', 'Contact'].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-cyan-300 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href={`mailto:${profile.email}`} className="hover:text-cyan-300 transition-colors break-all">{profile.email}</a></li>
              <li><a href={`tel:+91${profile.phone}`} className="hover:text-cyan-300 transition-colors">{profile.phoneDisplay}</a></li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <button onClick={scrollTop} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass hover:text-cyan-300 hover:border-cyan-400/40 transition-colors" aria-label="Back to top">
            Back to top <FaArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
