import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { profile } from '../../data/profile'

const contactCards = [
  { icon: MdEmail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: MdPhone, label: 'Phone', value: profile.phoneDisplay, href: `tel:+91${profile.phone}` },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/rupali-rokade1997', href: profile.linkedin },
  { icon: FaGithub, label: 'GitHub', value: 'github.com/Rupali25323', href: profile.github },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', msg: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', msg: 'Please fill in name, email, and message.' })
      return
    }
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`Hi Rupali,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus({ type: 'success', msg: 'Your email client should open. If not, email me directly at rupalirokade97@gmail.com.' })
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden" aria-label="Contact">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />
      <div className="section-shell relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
          <p className="section-kicker text-center">Contact</p>
          <h2 className="section-title text-center mb-4">Let&apos;s build something <span className="glow-text">impactful</span></h2>
          <p className="section-lead text-center max-w-2xl mx-auto mb-12">I&apos;m open to junior full stack opportunities, freelance work, and collaborations. Drop a message and I&apos;ll get back to you.</p>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              {contactCards.map((c) => {
                const Icon = c.icon
                return (
                  <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="glass rounded-2xl p-4 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors group card-hover">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/25 to-violet-500/25 flex items-center justify-center text-cyan-200 group-hover:scale-105 transition-transform shrink-0">
                      <Icon size={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">{c.label}</p>
                      <p className="text-sm text-slate-100 truncate">{c.value}</p>
                    </div>
                  </a>
                )
              })}
              <div className="glass rounded-2xl p-4 border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/25 to-violet-500/25 flex items-center justify-center text-cyan-200 shrink-0">
                  <MdLocationOn size={22} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Location</p>
                  <p className="text-sm text-slate-100">{profile.location}, India</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <form onSubmit={onSubmit} className="glass rounded-3xl p-6 md:p-8 border border-white/10" noValidate>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <label className="block">
                    <span className="text-sm text-slate-300 mb-2 block">Your Name *</span>
                    <input name="name" value={form.name} onChange={onChange} required autoComplete="name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none transition-colors"
                      placeholder="John Doe" />
                  </label>
                  <label className="block">
                    <span className="text-sm text-slate-300 mb-2 block">Your Email *</span>
                    <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none transition-colors"
                      placeholder="john@example.com" />
                  </label>
                </div>
                <label className="block mb-4">
                  <span className="text-sm text-slate-300 mb-2 block">Subject</span>
                  <input name="subject" value={form.subject} onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none transition-colors"
                    placeholder="Project / Opportunity" />
                </label>
                <label className="block mb-5">
                  <span className="text-sm text-slate-300 mb-2 block">Message *</span>
                  <textarea name="message" value={form.message} onChange={onChange} required rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none transition-colors resize-y min-h-[140px]"
                    placeholder="Tell me about your project or opportunity..." />
                </label>
                {status.msg && (
                  <p className={`mb-4 text-sm ${status.type === 'error' ? 'text-rose-300' : 'text-emerald-300'}`} role="status" aria-live="polite">{status.msg}</p>
                )}
                <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
                  <FaPaperPlane /> Send Message
                </button>
                <p className="mt-4 text-xs text-slate-500">This form opens your email app with the message pre-filled.</p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
