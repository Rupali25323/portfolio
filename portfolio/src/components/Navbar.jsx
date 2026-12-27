import React from 'react'
import { motion } from 'framer-motion'
import { RiMenu2Line, RiCloseLine } from 'react-icons/ri'
import { profile } from '../data/profile'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState('#home')

  React.useEffect(() => {
    const ids = ['home', 'about', 'projects', 'contact']
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id) })
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 })
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4"
    >
      <nav className="section-shell glass rounded-2xl px-5 md:px-7 py-4 flex items-center justify-between" aria-label="Primary">
        <a href="#home" className="text-lg md:text-xl font-bold tracking-wide" aria-label="Go to home">
          <span className="glow-text">{profile.name}</span>
        </a>
        <button className="md:hidden text-white p-1" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen(v => !v)}>
          {open ? <RiCloseLine size={28} /> : <RiMenu2Line size={28} />}
        </button>
        <ul id="nav-menu" className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-4 right-4 mt-3 md:mt-0 flex-col md:flex-row gap-2 md:gap-7 p-4 md:p-0 glass md:bg-transparent md:border-0 rounded-xl`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className={`nav-link block px-2 py-2 ${active === l.href ? 'active' : ''}`}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="md:hidden pt-2">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">Hire Me</a>
          </li>
        </ul>
        <a href="#contact" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 !text-sm">Hire Me</a>
      </nav>
    </motion.header>
  )
}

export default Navbar
