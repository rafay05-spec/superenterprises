import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { to: '/',          label: 'Home' },
  { to: '/about',     label: 'About' },
  { to: '/products',  label: 'Products' },
  { to: '/export',    label: 'Export' },
  { to: '/contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Determine if we're on a dark-hero page
  const darkHeroPages = ['/', '/about', '/products', '/export', '/contact']
  const isDarkHero = darkHeroPages.includes(location.pathname)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navStyle = {
    position: 'fixed', top: '38px', left: 0, right: 0, zIndex: 1000,
    padding: scrolled ? '4px 80px' : '6px 80px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
    background: 'rgba(250,249,246,0.98)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(193,154,107,0.2)',
    boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.08)' : '0 1px 12px rgba(0,0,0,0.04)',
  }

  const linkColor = 'rgba(26,26,26,0.6)'

  return (
    <>
      {/* Shipping Banner */}
      <div style={{ background:'var(--tan)', color:'var(--black)', textAlign:'center', padding:'9px 20px', fontSize:'10px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600, fontFamily:'var(--sans)', zIndex:1001, position:'relative' }}>
        🌍 &nbsp; Delivered Duty Paid — USA · UK · EU · UAE · Canada &nbsp;|&nbsp; Worldwide Export Since 1991
      </div>
      <nav style={navStyle}>
        {/* Logo */}
        <Link to="/" style={{ display:'flex', alignItems:'center' }}>
          <img
            src={logoImg}
            alt="Super Enterprises"
            style={{
              height: scrolled ? '90px' : '110px',
              width: 'auto',
              transition: 'height .4s',
            }}
          />
        </Link>

        {/* Desktop nav */}
        <ul style={{ display:'flex', gap:'36px', listStyle:'none', alignItems:'center' }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  fontSize:'10px', letterSpacing:'.18em', textTransform:'uppercase',
                  color: isActive ? 'var(--tan)' : linkColor,
                  fontWeight: isActive ? '600' : '400',
                  transition:'color .3s',
                  paddingBottom:'2px',
                  borderBottom: isActive ? '1px solid var(--tan)' : '1px solid transparent',
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className="desktop-nav"
          style={{
            background:'var(--tan)', color:'var(--black)',
            padding:'11px 26px', fontSize:'10px', letterSpacing:'.16em',
            textTransform:'uppercase', fontWeight:600, transition:'background .25s',
          }}
          onMouseEnter={e => e.target.style.background='var(--tan-light)'}
          onMouseLeave={e => e.target.style.background='var(--tan)'}
        >
          Request Quote
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="hamburger-btn"
          style={{ background:'none', border:'none', color:'var(--tan)', display:'none', cursor:'pointer' }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26}/> : <Menu size={26}/>}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity:0, x:'100%' }}
            animate={{ opacity:1, x:0 }}
            exit={{ opacity:0, x:'100%' }}
            transition={{ duration:0.35, ease:[0.4,0,0.2,1] }}
            style={{
              position:'fixed', inset:0, zIndex:999,
              background:'var(--black-deep)',
              display:'flex', flexDirection:'column',
              alignItems:'center', justifyContent:'center', gap:'32px',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0 }}
                transition={{ delay: i * 0.07 }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    fontFamily:'var(--serif)', fontStyle:'italic',
                    fontSize:'26px', color: isActive ? 'var(--tan)' : 'rgba(255,255,255,0.75)',
                    transition:'color .2s',
                  })}
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                style={{ background:'var(--tan)', color:'var(--black)', padding:'14px 40px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600 }}
              >
                Request Quote
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          nav .desktop-nav { display: none !important; }
          nav .cta-btn { display: none !important; }
          .hamburger-btn { display: flex !important; align-items: center; justify-content: center; }
          nav { 
            padding-left: 20px !important; 
            padding-right: 20px !important; 
            display: grid !important;
            grid-template-columns: 1fr auto 1fr !important;
            align-items: center !important;
          }
          nav > a:first-of-type { 
            grid-column: 2 !important;
            justify-self: center !important;
          }
          .hamburger-btn {
            grid-column: 3 !important;
            justify-self: end !important;
          }
        }
      `}</style>
    </>
  )
}
