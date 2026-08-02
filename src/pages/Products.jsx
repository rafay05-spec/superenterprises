import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import AnimatedSection from '../components/AnimatedSection'
import { PRODUCTS } from '../data'

const ORIGINS  = ['All','Sheep','Goat','Cow','Buffalo']
const FINISHES = ['All','Nappa','Suede','Oily','Pullup','Embossed']

function FilterBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding:'8px 18px',
        border: active ? 'none' : '1px solid rgba(193,154,107,0.25)',
        background: active ? 'var(--black)' : 'transparent',
        color: active ? '#fff' : 'rgba(26,26,26,0.6)',
        fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase',
        cursor:'pointer', transition:'all .2s', fontFamily:'var(--sans)', fontWeight: active ? 600 : 400,
      }}
    >
      {label}
    </button>
  )
}

export default function Products() {
  const [origin, setOrigin]   = useState('all')
  const [finish, setFinish]   = useState('all')
  const [hoveredId, setHoveredId] = useState(null)

  const filtered = PRODUCTS.filter(p =>
    (origin === 'all' || p.origin === origin) &&
    (finish === 'all' || p.finish === finish)
  )

  return (
    <div>
      <PageBanner
        page="products"
        eyebrow="Product Catalog"
        title='Premium <em style="color:var(--tan);font-style:italic">Leather</em> Grades'
        subtitle="Nine carefully developed leather grades across four origins — sheep, goat, cow, and buffalo. Available in nappa, suede, oily, pull-up, and embossed finishes."
        height="520px"
      >
        <div style={{ display:'flex', gap:'14px', marginTop:'36px', flexWrap:'wrap' }}>
          <Link to="/contact" style={{ background:'var(--tan)', color:'var(--black)', padding:'14px 32px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px' }}>
            Request Samples <ArrowRight size={12}/>
          </Link>
        </div>
      </PageBanner>

      {/* ── FILTER + GRID ── */}
      <section style={{ background:'var(--cream)', padding:'80px 80px 112px' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

          {/* Filter bar */}
          <AnimatedSection>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'10px', alignItems:'center', paddingBottom:'28px', borderBottom:'1px solid rgba(193,154,107,0.2)', marginBottom:'2px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'6px', marginRight:'8px' }}>
                <Filter size={12} color="var(--gray)"/>
                <span style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--gray)' }}>Origin</span>
              </div>
              {ORIGINS.map(o => (
                <FilterBtn key={o} label={o} active={origin === o.toLowerCase()} onClick={() => setOrigin(o.toLowerCase())}/>
              ))}
              <div style={{ width:'1px', height:'24px', background:'rgba(193,154,107,0.2)', margin:'0 10px' }}/>
              <span style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--gray)', marginRight:'8px' }}>Finish</span>
              {FINISHES.map(f => (
                <FilterBtn key={f} label={f} active={finish === f.toLowerCase()} onClick={() => setFinish(f.toLowerCase())}/>
              ))}
              <div style={{ marginLeft:'auto', fontSize:'11px', color:'var(--gray)' }}>
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              </div>
            </div>
          </AnimatedSection>

          {/* Product grid */}
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              <motion.div
                layout
                style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(193,154,107,0.15)', marginTop:'1px' }}
                className="product-grid"
              >
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity:0, y:20 }}
                    animate={{ opacity:1, y:0 }}
                    exit={{ opacity:0, scale:0.95 }}
                    transition={{ duration:0.35, delay: i * 0.04 }}
                    onMouseEnter={() => setHoveredId(p.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      background: hoveredId === p.id ? '#fff' : 'var(--cream)',
                      padding:'36px 28px', position:'relative', overflow:'hidden',
                      cursor:'pointer', transition:'background .25s',
                    }}
                  >
                    {/* Hover bar */}
                    <motion.div
                      initial={{ scaleX:0 }}
                      animate={{ scaleX: hoveredId === p.id ? 1 : 0 }}
                      transition={{ duration:0.3 }}
                      style={{ position:'absolute', bottom:0, left:0, right:0, height:'2px', background:'var(--tan)', transformOrigin:'left' }}
                    />

                    <div style={{ width:'100%', height:'200px', marginBottom:'20px', overflow:'hidden', position:'relative' }}>
                      <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform .4s' }}
                        onMouseEnter={e => e.currentTarget.style.transform='scale(1.05)'}
                        onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
                      />
                      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 55%, rgba(20,16,12,0.5))' }}/>
                      <div style={{ position:'absolute', bottom:'10px', left:'12px', fontSize:'9px', letterSpacing:'.16em', textTransform:'uppercase', color:'rgba(255,255,255,0.75)', fontWeight:600 }}>
                        {p.finish} · {p.thickness}
                      </div>
                    </div>
                    <div style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'10px', fontFamily:'var(--sans)' }}>
                      {p.origin} leather
                    </div>
                    <h3 style={{ fontFamily:'var(--serif)', fontSize:'20px', fontWeight:400, lineHeight:'1.2', marginBottom:'12px' }}>{p.name}</h3>
                    <p style={{ fontSize:'12px', color:'var(--gray)', lineHeight:'1.65', marginBottom:'20px' }}>{p.description}</p>

                    <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'20px' }}>
                      {p.applications.map(a => (
                        <span key={a} style={{ fontSize:'9px', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 10px', border:'1px solid rgba(193,154,107,0.22)', color:'var(--gray)' }}>{a}</span>
                      ))}
                      <span style={{ fontSize:'9px', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 10px', border:'1px solid rgba(193,154,107,0.22)', color:'var(--tan)' }}>{p.finish}</span>
                    </div>

                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:'16px', borderTop:'1px solid rgba(193,154,107,0.18)' }}>
                      <span style={{ fontSize:'10px', letterSpacing:'.1em', textTransform:'uppercase', color:'var(--gray)' }}>
                        Thickness: <strong style={{ color:'var(--black)' }}>{p.thickness}</strong>
                      </span>
                      <Link to="/contact" style={{ fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--tan)', display:'flex', alignItems:'center', gap:'4px', transition:'color .2s' }}
                        onMouseEnter={e => e.currentTarget.style.color='var(--tan-dark)'}
                        onMouseLeave={e => e.currentTarget.style.color='var(--tan)'}
                      >
                        Inquire <ArrowRight size={10}/>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity:0 }}
                animate={{ opacity:1 }}
                style={{ padding:'clamp(40px,6vw,80px)', textAlign:'center', color:'var(--gray)', fontSize:'14px', background:'rgba(193,154,107,0.05)', marginTop:'1px' }}
              >
                No products match the selected filters.
                <div style={{ marginTop:'16px' }}>
                  <button onClick={() => { setOrigin('all'); setFinish('all') }} style={{ fontSize:'11px', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--tan)', background:'none', border:'1px solid var(--tan)', padding:'8px 20px', cursor:'pointer' }}>
                    Clear Filters
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── SPEC TABLE ── */}
      <section style={{ background:'var(--section-dark)', padding:'clamp(40px,6vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>
          <AnimatedSection style={{ marginBottom:'40px' }}>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3vw,40px)', color:'var(--black)', fontWeight:400 }}>
              Quick <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Reference</em> Spec Sheet
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:'var(--sans)', fontSize:'12px' }}>
                <thead>
                  <tr style={{ borderBottom:'1px solid rgba(193,154,107,0.2)' }}>
                    {['Grade Name','Origin','Finish','Thickness','Applications'].map(h => (
                      <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--tan-dark)', fontWeight:500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom:'1px solid rgba(193,154,107,0.15)', transition:'background .2s' }}
                      onMouseEnter={e => e.currentTarget.style.background='rgba(193,154,107,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background='transparent'}
                    >
                      <td style={{ padding:'14px 16px', color:'var(--black)', display:'flex', alignItems:'center', gap:'10px' }}>
                        <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:p.color, flexShrink:0, display:'inline-block' }}/>
                        {p.name}
                      </td>
                      <td style={{ padding:'14px 16px', color:'rgba(26,26,26,0.55)', textTransform:'capitalize' }}>{p.origin}</td>
                      <td style={{ padding:'14px 16px', color:'rgba(26,26,26,0.55)', textTransform:'capitalize' }}>{p.finish}</td>
                      <td style={{ padding:'14px 16px', color:'var(--tan-dark)' }}>{p.thickness}</td>
                      <td style={{ padding:'14px 16px', color:'rgba(26,26,26,0.55)' }}>{p.applications.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2} style={{ marginTop:'32px', textAlign:'center' }}>
            <Link to="/contact" style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--tan)', color:'var(--black)', padding:'14px 36px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600 }}>
              Request Full Technical Data Sheet <ArrowRight size={12}/>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @media (max-width: 1100px) {
          .product-grid { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 900px) {
          .product-grid { grid-template-columns: repeat(2,1fr) !important; }
          section { padding: 72px 40px !important; }
          div[style*="padding: 80px 80px"] { padding: 56px 40px !important; }
        }
        @media (max-width: 600px) {
          .product-grid { grid-template-columns: 1fr !important; }
          section { padding: 64px 24px !important; }
          div[style*="padding: 80px"] { padding: 56px 24px !important; }
        }
      `}</style>
    </div>
  )
}
