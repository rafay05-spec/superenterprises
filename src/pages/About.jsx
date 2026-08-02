import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import AnimatedSection from '../components/AnimatedSection'
import { TIMELINE, STATS, WORKFLOW } from '../data'
import founderHides from '../assets/factory-founder-hides.jpg'
import thicknessCheck from '../assets/factory-thickness-check.jpg'

const WORKSHOP_IMG = founderHides
const TANNERY_IMG = thicknessCheck

export default function About() {
  return (
    <div>
      <PageBanner
        page="about"
        eyebrow="Our Heritage"
        title='Three Decades of <em style="color:var(--tan);font-style:italic">Leather</em> Excellence'
        subtitle="From a single workshop in Karachi to an internationally recognised export house — the Super Enterprises story."
        height="560px"
      />

      {/* ── FOUNDER SECTION ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'96px', alignItems:'center' }} className="two-col">
          <AnimatedSection>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              The Founder
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(28px,3.5vw,46px)', fontWeight:400, lineHeight:1.12 }}>
              Mr. Muhammad <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Azeem</em>
            </h2>
            <p style={{ marginTop:'8px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', color:'var(--gray)' }}>
              Qualified Leather Technologist · ILT Gujranwala (1991)
            </p>
            <div style={{ width:'40px', height:'1px', background:'var(--tan)', margin:'24px 0' }}/>
            <p style={{ fontSize:'14px', color:'var(--gray)', lineHeight:'1.78' }}>
              Mr. Azeem's formal training at the Institute of Leather Technology, Gujranwala provided the scientific foundation that has defined Super Enterprises' approach to leather processing for over three decades. His understanding of tannery chemistry, hide biology, and finishing science is not merely academic — it is applied daily on the production floor.
            </p>
            <p style={{ fontSize:'14px', color:'var(--gray)', lineHeight:'1.78', marginTop:'16px' }}>
              Having spent 28+ years navigating every aspect of the leather trade — from raw hide sourcing and tannage formulation to international export logistics — he has built Super Enterprises into a company whose reputation rests on technical reliability, not just price.
            </p>
            <blockquote style={{ borderLeft:'2px solid var(--tan)', paddingLeft:'24px', marginTop:'32px' }}>
              <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontSize:'16px', color:'var(--black)', lineHeight:'1.65' }}>
                "Every buyer deserves to know exactly what they are receiving. That transparency — in grade, finish, and compliance — is the cornerstone of a lasting trade relationship."
              </p>
            </blockquote>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div style={{ position:'relative' }}>
              <img src={WORKSHOP_IMG} alt="Leather workshop" style={{ width:'100%', aspectRatio:'3/4', objectFit:'cover' }}/>
              <div style={{ position:'absolute', top:'24px', left:'-24px', background:'var(--tan)', padding:'20px 24px' }}>
                <span style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--black)', fontWeight:600 }}>Est. 1991</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <div style={{ background:'var(--section-dark)', padding:'clamp(32px,5vw,64px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(193,154,107,0.1)' }} className="stats-grid">
          {STATS.map((s, i) => (
            <AnimatedSection key={s.num} delay={i * 0.08}>
              <div style={{ background:'var(--card-dark)', padding:'40px 36px', textAlign:'center' }}>
                <span style={{ fontFamily:'var(--serif)', fontSize:'52px', color:'var(--tan)', display:'block', lineHeight:1, marginBottom:'10px' }}>{s.num}</span>
                <span style={{ fontSize:'10px', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(26,26,26,0.5)' }}>{s.label}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* ── TIMELINE ── */}
      <section style={{ background:'var(--section-darker)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'960px', margin:'0 auto' }}>
          <AnimatedSection style={{ textAlign:'center', marginBottom:'80px' }}>
            <div style={{ fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px', fontFamily:'var(--sans)' }}>
              Our Journey
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(30px,4vw,52px)', color:'var(--black)', fontWeight:400, lineHeight:1.1 }}>
              Milestones Since <em style={{ color:'var(--tan)', fontStyle:'italic' }}>1991</em>
            </h2>
          </AnimatedSection>

          <div style={{ position:'relative' }}>
            {/* Center line */}
            <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:'1px', background:'rgba(193,154,107,0.15)', transform:'translateX(-50%)' }} className="timeline-line"/>

            {TIMELINE.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.1} direction={i % 2 === 0 ? 'right' : 'left'}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:'40px', alignItems:'start', marginBottom:'60px' }} className="tl-row">
                  {i % 2 === 0 ? (
                    <>
                      <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(193,154,107,0.12)', padding:'24px 28px', textAlign:'right' }}>
                        <h4 style={{ fontFamily:'var(--serif)', fontSize:'18px', color:'var(--black)', fontWeight:400, marginBottom:'10px' }}>{item.title}</h4>
                        <p style={{ fontSize:'13px', color:'rgba(26,26,26,0.5)', lineHeight:'1.65' }}>{item.desc}</p>
                      </div>
                      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
                        <div style={{ width:'12px', height:'12px', borderRadius:'50%', background:'var(--tan)', boxShadow:'0 0 0 4px rgba(193,154,107,0.15)', flexShrink:0 }}/>
                        <span style={{ fontFamily:'var(--serif)', fontSize:'22px', color:'var(--tan)', fontWeight:400, whiteSpace:'nowrap' }}>{item.year}</span>
                      </div>
                      <div/>
                    </>
                  ) : (
                    <>
                      <div/>
                      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
                        <div style={{ width:'12px', height:'12px', borderRadius:'50%', background:'var(--tan)', boxShadow:'0 0 0 4px rgba(193,154,107,0.15)', flexShrink:0 }}/>
                        <span style={{ fontFamily:'var(--serif)', fontSize:'22px', color:'var(--tan)', fontWeight:400, whiteSpace:'nowrap' }}>{item.year}</span>
                      </div>
                      <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(193,154,107,0.12)', padding:'24px 28px' }}>
                        <h4 style={{ fontFamily:'var(--serif)', fontSize:'18px', color:'var(--black)', fontWeight:400, marginBottom:'10px' }}>{item.title}</h4>
                        <p style={{ fontSize:'13px', color:'rgba(26,26,26,0.5)', lineHeight:'1.65' }}>{item.desc}</p>
                      </div>
                    </>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTION WORKFLOW ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'96px', alignItems:'start' }} className="two-col">
          <AnimatedSection>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              How We Work
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(28px,3.5vw,46px)', fontWeight:400, lineHeight:1.12 }}>
              From <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Hide</em> to<br/>Export Ready
            </h2>
            <p style={{ marginTop:'16px', fontSize:'14px', color:'var(--gray)', lineHeight:'1.78' }}>
              Our production process is built around control — quality checkpoints at every stage ensure what leaves Karachi is exactly what the buyer ordered.
            </p>
            <div style={{ marginTop:'40px' }}>
              <img src={TANNERY_IMG} alt="Tannery process" style={{ width:'100%', aspectRatio:'16/9', objectFit:'cover' }}/>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div style={{ display:'flex', flexDirection:'column', gap:'0' }}>
              {WORKFLOW.map((step, i) => (
                <div key={step.step} style={{ display:'flex', gap:'20px', padding:'24px 0', borderBottom: i < WORKFLOW.length-1 ? '1px solid rgba(193,154,107,0.15)' : 'none' }}>
                  <span style={{ fontFamily:'var(--serif)', fontSize:'13px', color:'rgba(193,154,107,0.4)', fontStyle:'italic', flexShrink:0, width:'28px', marginTop:'2px' }}>{step.step}</span>
                  <div>
                    <div style={{ fontSize:'11px', letterSpacing:'.14em', textTransform:'uppercase', fontWeight:600, marginBottom:'8px' }}>{step.title}</div>
                    <p style={{ fontSize:'13px', color:'var(--gray)', lineHeight:'1.65' }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section style={{ background:'var(--tan)', padding:'clamp(40px,6vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'40px' }}>
          <AnimatedSection>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3vw,44px)', color:'var(--black)', fontWeight:400 }}>
              A team built on <em style={{ fontStyle:'italic' }}>craft and experience.</em>
            </h2>
            <p style={{ marginTop:'12px', fontSize:'14px', color:'rgba(26,26,26,0.65)', lineHeight:'1.7', maxWidth:'480px' }}>
              12–15 full-time skilled professionals supported by 30–50 contractual artisans. From sample batches to large bulk contracts.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <Link to="/contact" style={{ background:'var(--tan)', color:'var(--black)', padding:'16px 40px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px' }}
              onMouseEnter={e => e.currentTarget.style.background='var(--tan-dark)'}
              onMouseLeave={e => e.currentTarget.style.background='var(--tan)'}
            >
              Work With Us <ArrowRight size={13}/>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; gap: 40px !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .tl-row { grid-template-columns: 1fr !important; }
          .tl-row > div:nth-child(1):empty, .tl-row > div:nth-child(3):empty { display: none; }
          .timeline-line { left: 24px !important; }
          section { padding: clamp(40px,6vw,72px) clamp(20px,5vw,40px) !important; }
        }
        @media (max-width: 480px) {
          section { padding: 40px 20px !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}
