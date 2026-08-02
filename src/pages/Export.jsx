import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, TrendingUp, Package, Shield } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import AnimatedSection from '../components/AnimatedSection'
import { MARKETS, STATS } from '../data'
import measuringScale from '../assets/factory-measuring-scale.jpg'
import tapeMeasure from '../assets/factory-tape-measure.jpg'

const SHIPPING_IMG = measuringScale
const GOODS_IMG = tapeMeasure

export default function Export() {
  return (
    <div>
      <PageBanner
        page="export"
        eyebrow="International Trade"
        title='Reaching <em style="color:var(--tan);font-style:italic">Global</em> Markets'
        subtitle="Since 2013, Super Enterprises has established consistent supply relationships with buyers, trading houses, and manufacturers across the USA, Europe, and beyond."
        height="540px"
      >
        <div style={{ display:'flex', gap:'14px', marginTop:'36px', flexWrap:'wrap' }}>
          <Link to="/contact" style={{ background:'var(--tan)', color:'var(--black)', padding:'14px 32px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px' }}>
            Become a Buyer <ArrowRight size={12}/>
          </Link>
        </div>
      </PageBanner>

      {/* ── MARKETS + MAP ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:'80px', alignItems:'center' }} className="two-col">
          <AnimatedSection>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Export Destinations
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(28px,3.5vw,46px)', fontWeight:400, lineHeight:1.12 }}>
              Active Markets &<br/><em style={{ color:'var(--tan)', fontStyle:'italic' }}>Trade Partners</em>
            </h2>
            <p style={{ marginTop:'16px', fontSize:'14px', color:'var(--gray)', lineHeight:'1.75' }}>
              We work with manufacturers, sourcing agents, wholesale importers, and private label brands across six major markets.
            </p>
            <div style={{ marginTop:'36px', display:'flex', flexDirection:'column', gap:'14px' }}>
              {MARKETS.map((m, i) => (
                <AnimatedSection key={m.name} delay={i * 0.06}>
                  <div style={{ display:'flex', alignItems:'center', gap:'16px', padding:'16px 20px', background: i === 0 ? 'rgba(193,154,107,0.08)' : 'transparent', border:'1px solid rgba(193,154,107,0.12)', transition:'background .2s' }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(193,154,107,0.08)'}
                    onMouseLeave={e => e.currentTarget.style.background= i === 0 ? 'rgba(193,154,107,0.08)' : 'transparent'}
                  >
                    <span style={{ fontSize:'22px' }}>{m.flag}</span>
                    <span style={{ fontSize:'14px', fontWeight:500, flex:1 }}>{m.name}</span>
                    <span style={{ fontSize:'8px', letterSpacing:'.16em', textTransform:'uppercase', color: i === 0 ? 'var(--tan)' : 'var(--gray)', padding:'4px 10px', border:`1px solid ${i === 0 ? 'var(--tan)' : 'rgba(193,154,107,0.2)'}` }}>
                      {m.status}
                    </span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>

          {/* SVG World Map */}
          <AnimatedSection delay={0.2} direction="left">
            <div style={{ background:'#f5f0e8', padding:'32px', borderRadius:'2px', boxShadow:'0 8px 40px rgba(0,0,0,0.06)' }}>
              <svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg" style={{ width:'100%' }}>
                <rect width="800" height="460" fill="#ede7da"/>
                {/* Continents */}
                <path d="M85 85 L185 75 L225 95 L245 145 L225 185 L205 205 L195 245 L175 265 L155 255 L135 235 L105 215 L85 185 L65 165 L75 125 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1.5"/>
                <path d="M165 275 L205 265 L225 295 L215 345 L195 385 L175 395 L155 375 L145 345 L150 305 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1.5"/>
                {/* Europe - highlighted */}
                <path d="M358 68 L428 63 L448 83 L438 108 L418 118 L398 112 L375 98 Z" fill="#C19A6B" stroke="#9a7a4e" strokeWidth="2" opacity="0.85"/>
                {/* UK */}
                <path d="M354 70 L368 65 L373 82 L364 88 Z" fill="#C19A6B" stroke="#9a7a4e" strokeWidth="1.5" opacity="0.9"/>
                {/* Germany */}
                <path d="M398 77 L420 74 L426 92 L416 99 L399 94 Z" fill="#d4a870" opacity="0.8"/>
                {/* Italy */}
                <path d="M406 104 L418 100 L423 120 L414 130 L406 122 Z" fill="#d4a870" opacity="0.75"/>
                {/* Africa */}
                <path d="M368 132 L432 122 L464 154 L464 234 L444 274 L414 284 L384 274 L362 244 L358 194 L363 162 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1.5"/>
                {/* Asia */}
                <path d="M445 72 L605 62 L655 82 L665 122 L645 152 L625 162 L585 157 L545 142 L505 132 L472 112 L452 92 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1.5"/>
                {/* Pakistan - highlighted with pulse */}
                <path d="M532 108 L564 103 L575 118 L558 129 L537 123 Z" fill="#C19A6B" stroke="#9a7a4e" strokeWidth="2" opacity="0.95"/>
                {/* UAE */}
                <path d="M508 132 L524 129 L526 140 L512 143 Z" fill="#C19A6B" opacity="0.85"/>
                {/* India */}
                <path d="M560 121 L582 115 L588 143 L577 168 L560 171 L549 152 L551 132 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1"/>
                {/* Australia */}
                <path d="M624 282 L694 267 L724 292 L724 344 L694 362 L654 357 L622 332 L617 302 Z" fill="#d8cfc2" stroke="#c8b89a" strokeWidth="1.5"/>
                {/* USA - highlighted */}
                <path d="M86 87 L180 77 L220 97 L222 147 L194 180 L158 188 L112 181 L80 158 L78 122 Z" fill="#C19A6B" stroke="#9a7a4e" strokeWidth="2" opacity="0.85"/>

                {/* Export route lines */}
                <motion.line x1="550" y1="115" x2="152" y2="133"
                  stroke="rgba(193,154,107,0.5)" strokeWidth="1.5" strokeDasharray="5 4"
                  initial={{ pathLength:0, opacity:0 }} animate={{ pathLength:1, opacity:1 }}
                  transition={{ duration:2, delay:0.5 }}
                />
                <motion.line x1="550" y1="115" x2="392" y2="83"
                  stroke="rgba(193,154,107,0.5)" strokeWidth="1.5" strokeDasharray="5 4"
                  initial={{ pathLength:0, opacity:0 }} animate={{ pathLength:1, opacity:1 }}
                  transition={{ duration:1.8, delay:0.8 }}
                />
                <motion.line x1="550" y1="115" x2="516" y2="135"
                  stroke="rgba(193,154,107,0.5)" strokeWidth="1.5" strokeDasharray="5 4"
                  initial={{ pathLength:0, opacity:0 }} animate={{ pathLength:1, opacity:1 }}
                  transition={{ duration:1, delay:1 }}
                />

                {/* Destination dots */}
                {[{x:152,y:133},{x:358,y:78},{x:366,y:73},{x:408,y:88},{x:411,y:112},{x:516,y:135}].map((dot,i) => (
                  <motion.circle key={i} cx={dot.x} cy={dot.y} r="5" fill="var(--tan)" opacity="0.8"
                    initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay: 1.2 + i*0.1 }}
                  />
                ))}

                {/* Origin — Karachi with pulse rings */}
                <circle cx="550" cy="115" r="16" fill="none" stroke="rgba(193,154,107,0.15)" strokeWidth="1">
                  <animate attributeName="r" from="10" to="22" dur="2s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" from="0.4" to="0" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="550" cy="115" r="7" fill="var(--tan)" opacity="0.9"/>
                <circle cx="550" cy="115" r="3" fill="#fff" opacity="0.9"/>

                {/* Labels */}
                <text x="140" y="150" fontSize="9" fill="#7a5030" fontFamily="Jost,sans-serif" letterSpacing="1" fontWeight="600">USA</text>
                <text x="368" y="62" fontSize="8" fill="#7a5030" fontFamily="Jost,sans-serif" letterSpacing="1">EUROPE</text>
                <text x="538" y="101" fontSize="8" fill="#7a5030" fontFamily="Jost,sans-serif" letterSpacing="1" fontWeight="700">KARACHI</text>
                <text x="502" y="150" fontSize="7" fill="#7a5030" fontFamily="Jost,sans-serif">UAE</text>
              </svg>
              <p style={{ fontSize:'10px', color:'var(--gray)', textAlign:'center', marginTop:'12px', letterSpacing:'.08em' }}>
                Export origin: Karachi, Pakistan · Active destination markets shown
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── IMAGE + QUOTE ── */}
      <section style={{ position:'relative', height:'420px', overflow:'hidden', display:'flex', alignItems:'center' }}>
        <motion.div
          initial={{ scale:1.05 }}
          whileInView={{ scale:1 }}
          transition={{ duration:6 }}
          viewport={{ once:true }}
          style={{ position:'absolute', inset:0, backgroundImage:`url(${SHIPPING_IMG})`, backgroundSize:'cover', backgroundPosition:'center 45%' }}
        />
        <div style={{ position:'absolute', inset:0, background:'rgba(10,8,5,0.75)' }}/>
        <div style={{ position:'relative', zIndex:2, maxWidth:'1280px', margin:'0 auto', padding:'0 clamp(20px,5vw,80px)', width:'100%' }}>
          <AnimatedSection>
            <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontSize:'clamp(20px,2.5vw,34px)', color:'rgba(255,255,255,0.9)', lineHeight:1.45, maxWidth:'680px' }}>
              "We don't just supply leather — we supply consistency. The same grade, the same finish, the same weight — order after order."
            </p>
            <div style={{ marginTop:'16px', fontSize:'10px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--tan)' }}>
              Super Enterprises Export Philosophy
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── EXPORT PROCESS ── */}
      <section style={{ background:'var(--section-dark)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>
          <AnimatedSection style={{ marginBottom:'64px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Export Process
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(28px,3.5vw,46px)', color:'var(--black)', fontWeight:400, lineHeight:1.12 }}>
              How an Order <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Works</em>
            </h2>
          </AnimatedSection>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'1px', background:'rgba(193,154,107,0.1)' }} className="process-grid">
            {[
              { icon:<Globe size={18}/>, step:'01', title:'Initial Inquiry', desc:'Submit requirements via form or WhatsApp. Grade, quantity, thickness, finish, end application.' },
              { icon:<TrendingUp size={18}/>, step:'02', title:'Technical Review', desc:'Our team evaluates your spec. Samples dispatched within 5 business days.' },
              { icon:<Package size={18}/>, step:'03', title:'Order Confirmation', desc:'Price, lead time, and payment terms agreed. Purchase order issued.' },
              { icon:<Shield size={18}/>, step:'04', title:'Production & QC', desc:'Leather produced to spec. Quality inspection reports prepared for each batch.' },
              { icon:<ArrowRight size={18}/>, step:'05', title:'Shipping & Docs', desc:'Packed and shipped. Full export documentation — invoice, packing list, test reports.' },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.08}>
                <div style={{ background:'var(--card-dark)', padding:'32px 24px', transition:'background .2s' }}
                  onMouseEnter={e => e.currentTarget.style.background='#d9d0c3'}
                  onMouseLeave={e => e.currentTarget.style.background='var(--card-dark)'}
                >
                  <div style={{ color:'var(--tan)', marginBottom:'16px' }}>{item.icon}</div>
                  <div style={{ fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(26,26,26,0.35)', marginBottom:'12px' }}>{item.step}</div>
                  <div style={{ fontSize:'11px', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--black)', fontWeight:500, marginBottom:'10px' }}>{item.title}</div>
                  <p style={{ fontSize:'12px', color:'rgba(26,26,26,0.55)', lineHeight:'1.65' }}>{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,6vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center' }} className="two-col">
          <AnimatedSection>
            <img src={GOODS_IMG} alt="Leather goods" style={{ width:'100%', aspectRatio:'16/9', objectFit:'cover' }}/>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Compliance & Documentation
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3vw,40px)', fontWeight:400, lineHeight:1.15 }}>
              Export-Grade <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Documentation</em>
            </h2>
            <div style={{ marginTop:'28px', display:'flex', flexDirection:'column', gap:'16px' }}>
              {[
                'REACH Compliance Test Reports',
                'Certificate of Origin',
                'Commercial Invoice & Packing List',
                'Material Safety Data Sheets (MSDS)',
                'Leather Grade / Technical Data Sheet',
                'Customs & HS Code Support',
              ].map(item => (
                <div key={item} style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'13px', color:'var(--gray)' }}>
                  <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--tan)', flexShrink:0 }}/>
                  {item}
                </div>
              ))}
            </div>
            <div style={{ marginTop:'32px' }}>
              <Link to="/contact" style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--tan)', color:'var(--black)', padding:'14px 32px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600 }}>
                Request Documents <ArrowRight size={12}/>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; gap: 40px !important; }
          .process-grid { grid-template-columns: repeat(2,1fr) !important; }
          section { padding: clamp(40px,6vw,72px) clamp(20px,5vw,40px) !important; }
        }
        @media (max-width: 480px) {
          .process-grid { grid-template-columns: 1fr !important; }
          section { padding: 40px 20px !important; }
        }
      `}</style>
    </div>
  )
}
