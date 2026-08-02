import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import logoImg from '../assets/logo.png'

export default function Footer() {
  return (
    <footer style={{ background:'var(--cream-mid)', color:'rgba(26,26,26,0.5)', fontFamily:'var(--sans)', borderTop:'1px solid rgba(193,154,107,0.2)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto', padding:'80px 80px 0' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1.5fr', gap:'64px', paddingBottom:'64px', borderBottom:'1px solid rgba(193,154,107,0.2)' }} className="footer-grid">

          {/* Brand */}
          <div>
            <Link to="/"><img src={logoImg} alt="Super Enterprises" style={{ height:'80px', width:'auto', marginBottom:'20px' }}/></Link>
            <p style={{ fontSize:'13px', lineHeight:'1.75', maxWidth:'300px', color:'rgba(26,26,26,0.55)' }}>
              Premium leather processing and export house from Karachi, Pakistan. Supplying global manufacturers and brands since 1991.
            </p>
            <div style={{ display:'flex', gap:'12px', marginTop:'24px' }}>
              {[
                { label:'Facebook', href:'https://facebook.com/superenterprises', icon:'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { label:'Instagram', href:'https://instagram.com/superenterprises', icon:'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 19.5h11a3 3 0 003-3v-11a3 3 0 00-3-3h-11a3 3 0 00-3 3v11a3 3 0 003 3z' },
                { label:'LinkedIn', href:'https://linkedin.com/company/superenterprises', icon:'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                  style={{ width:'36px', height:'36px', border:'1px solid rgba(193,154,107,0.35)', display:'flex', alignItems:'center', justifyContent:'center', transition:'all .2s', color:'rgba(26,26,26,0.4)', background:'transparent' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--tan)'; e.currentTarget.style.color='var(--tan)'; e.currentTarget.style.background='var(--tan-pale)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(193,154,107,0.35)'; e.currentTarget.style.color='rgba(26,26,26,0.4)'; e.currentTarget.style.background='transparent' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.icon}/>
                  </svg>
                </a>
              ))}
            </div>
            <div style={{ display:'flex', gap:'10px', marginTop:'20px', flexWrap:'wrap' }}>
              {['USA Market','EU Export','REACH Compliant','28+ Years'].map(b => (
                <span key={b} style={{ fontSize:'8px', letterSpacing:'.16em', textTransform:'uppercase', padding:'6px 12px', border:'1px solid rgba(193,154,107,0.3)', color:'rgba(26,26,26,0.45)' }}>{b}</span>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <div style={{ fontSize:'9px', letterSpacing:'.26em', textTransform:'uppercase', color:'var(--tan-dark)', marginBottom:'20px', fontWeight:600 }}>Pages</div>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'13px' }}>
              {[['/', 'Home'],['/about','About Us'],['/products','Products'],['/export','Export'],['/contact','Contact']].map(([to,label]) => (
                <li key={to}>
                  <Link to={to} style={{ fontSize:'13px', color:'rgba(26,26,26,0.55)', transition:'color .2s' }}
                    onMouseEnter={e => e.target.style.color='var(--tan-dark)'}
                    onMouseLeave={e => e.target.style.color='rgba(26,26,26,0.55)'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets */}
          <div>
            <div style={{ fontSize:'9px', letterSpacing:'.26em', textTransform:'uppercase', color:'var(--tan-dark)', marginBottom:'20px', fontWeight:600 }}>Markets</div>
            <div style={{ display:'flex', flexDirection:'column', gap:'13px', fontSize:'13px', color:'rgba(26,26,26,0.55)' }}>
              {['USA','United Kingdom','Germany','Italy','UAE','Global'].map(m => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize:'9px', letterSpacing:'.26em', textTransform:'uppercase', color:'var(--tan-dark)', marginBottom:'20px', fontWeight:600 }}>Contact</div>
            <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              <a href="mailto:info@superenterprises.pk" style={{ display:'flex', alignItems:'flex-start', gap:'10px', fontSize:'13px', color:'rgba(26,26,26,0.55)', transition:'color .2s' }}
                onMouseEnter={e => e.currentTarget.style.color='var(--tan-dark)'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(26,26,26,0.55)'}
              >
                <Mail size={14} style={{ marginTop:'2px', flexShrink:0, color:'var(--tan)' }}/>
                info@superenterprises.pk
              </a>
              <a href="tel:+923009249087" style={{ display:'flex', alignItems:'center', gap:'10px', fontSize:'13px', color:'rgba(26,26,26,0.55)', transition:'color .2s' }}
                onMouseEnter={e => e.currentTarget.style.color='var(--tan-dark)'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(26,26,26,0.55)'}
              >
                <Phone size={14} style={{ flexShrink:0, color:'var(--tan)' }}/>
                +92 300 9249087
              </a>
              <div style={{ display:'flex', alignItems:'flex-start', gap:'10px', fontSize:'13px', color:'rgba(26,26,26,0.55)' }}>
                <MapPin size={14} style={{ marginTop:'2px', flexShrink:0, color:'var(--tan)' }}/>
                Karachi, Pakistan
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'24px 0', flexWrap:'wrap', gap:'12px' }}>
          <p style={{ fontSize:'11px', color:'rgba(26,26,26,0.35)' }}>
            © {new Date().getFullYear()} Super Enterprises. All rights reserved. Karachi, Pakistan.
          </p>
          <p style={{ fontSize:'11px', color:'rgba(26,26,26,0.35)', fontFamily:'var(--serif)', fontStyle:'italic' }}>
            Mr. Muhammad Azeem · Qualified Leather Technologist, ILT Gujranwala (1991)
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          footer > div { padding: clamp(40px,6vw,56px) clamp(20px,5vw,40px) 0 !important; }
        }
      `}</style>
    </footer>
  )
}
