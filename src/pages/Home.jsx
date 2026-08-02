import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { PRODUCTS, STATS } from '../data'
import sprayFinishing from '../assets/factory-spray-finishing.jpg'
import nappaDrum from '../assets/factory-nappa-drum.jpg'
import embossedCroco from '../assets/factory-embossed-croco.jpg'

const HERO_BG = sprayFinishing
const CRAFT_IMG = nappaDrum
const LEATHER2 = embossedCroco

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4)

  return (
    <div>
      {/* ── HERO ── */}
      <div style={{ position:'relative', minHeight:'100vh', display:'flex', alignItems:'center', overflow:'hidden' }}>
        {/* BG Image - Ken Burns */}
        <motion.div
          initial={{ scale:1.1 }}
          animate={{ scale:1 }}
          transition={{ duration:10, ease:'linear' }}
          style={{
            position:'absolute', inset:0,
            backgroundImage:`url(${HERO_BG})`,
            backgroundSize:'cover', backgroundPosition:'center 30%',
          }}
        />
        {/* Overlays */}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(10,8,5,0.85) 0%, rgba(26,18,8,0.75) 50%, rgba(10,8,5,0.6) 100%)' }}/>
        <div style={{ position:'absolute', inset:0, backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cpath d='M0 80L80 0M-10 10L10-10M70 90L90 70' stroke='rgba(193,154,107,0.05)' stroke-width='1'/%3E%3C/svg%3E\")" }}/>

        {/* Content */}
        <div className="hero-content" style={{ position:'relative', zIndex:2, maxWidth:'1280px', margin:'0 auto', padding:'0 clamp(20px,5vw,80px)', width:'100%', paddingTop:'180px' }}>
          <motion.div
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.2 }}
            style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'22px', fontFamily:'var(--sans)', fontWeight:500 }}
          >
            <span style={{ width:'28px', height:'1px', background:'var(--tan)', display:'block' }}/>
            Karachi, Pakistan · Since 1991
          </motion.div>

          <motion.h1
            initial={{ opacity:0, y:36 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8, delay:0.3 }}
            style={{ fontFamily:'var(--serif)', fontSize:'clamp(48px,7vw,96px)', color:'#fff', lineHeight:1.03, fontWeight:400, maxWidth:'780px' }}
          >
            Heritage in <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Leather.</em><br/>
            Precision in <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Export.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, delay:0.5 }}
            style={{ marginTop:'24px', fontSize:'15px', color:'rgba(255,255,255,0.5)', lineHeight:'1.8', maxWidth:'480px', fontFamily:'var(--sans)' }}
          >
            28+ years of crafting premium leather under the expertise of Mr. Muhammad Azeem, Qualified Leather Technologist — supplying USA, Europe and global markets.
          </motion.p>

          <motion.div
            initial={{ opacity:0, y:16 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.65 }}
            style={{ display:'flex', gap:'16px', marginTop:'44px', flexWrap:'wrap' }}
          >
            <Link to="/contact" style={{ background:'var(--tan)', color:'var(--black)', padding:'16px 40px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600, fontFamily:'var(--sans)', display:'inline-flex', alignItems:'center', gap:'8px', transition:'background .25s' }}
              onMouseEnter={e => e.currentTarget.style.background='var(--tan-light)'}
              onMouseLeave={e => e.currentTarget.style.background='var(--tan)'}
            >
              Request Bulk Quote <ArrowRight size={14}/>
            </Link>
            <Link to="/products" style={{ border:'1px solid rgba(255,255,255,0.28)', color:'rgba(255,255,255,0.85)', padding:'16px 40px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontFamily:'var(--sans)', display:'inline-flex', alignItems:'center', gap:'8px', transition:'all .25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--tan)'; e.currentTarget.style.color='var(--tan)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.28)'; e.currentTarget.style.color='rgba(255,255,255,0.85)' }}
            >
              View Catalog
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, delay:0.8 }}
            style={{ marginTop:'72px', paddingTop:'44px', borderTop:'1px solid rgba(255,255,255,0.1)', display:'flex', gap:'56px', flexWrap:'wrap' }}
          >
            {STATS.map(s => (
              <div key={s.num}>
                <span style={{ fontFamily:'var(--serif)', fontSize:'38px', color:'var(--tan)', display:'block', lineHeight:1 }}>{s.num}</span>
                <span style={{ fontSize:'9.5px', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.38)', marginTop:'6px', display:'block' }}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.2 }}
          style={{ position:'absolute', bottom:'40px', left:'50%', transform:'translateX(-50%)', zIndex:2, display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}
        >
          <span style={{ fontSize:'8px', letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)' }}>Scroll</span>
          <motion.div animate={{ y:[0,6,0] }} transition={{ repeat:Infinity, duration:1.5 }}>
            <ChevronDown size={16} color="rgba(255,255,255,0.3)"/>
          </motion.div>
        </motion.div>
      </div>

      {/* ── INTRO STRIP ── */}
      <div style={{ background:'var(--tan)', padding:'20px clamp(20px,5vw,80px)', display:'flex', justifyContent:'center', gap:'64px', flexWrap:'wrap' }}>
        {['Premium Leather Since 1991','Global Export Standards','REACH Compliant','24hr B2B Response'].map(t => (
          <span key={t} style={{ fontSize:'10px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--black)', fontWeight:600, fontFamily:'var(--sans)' }}>
            ✦ {t}
          </span>
        ))}
      </div>

      {/* ── ABOUT STRIP ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'96px', alignItems:'center' }} className="two-col">
          <AnimatedSection>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px', fontFamily:'var(--sans)', fontWeight:500 }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Our Foundation
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(30px,4vw,52px)', fontWeight:400, lineHeight:1.1 }}>
              Where <em style={{ fontStyle:'italic', color:'var(--tan)' }}>Science</em><br/>Meets Craft
            </h2>
            <p style={{ marginTop:'16px', fontSize:'14px', color:'var(--gray)', lineHeight:'1.78', maxWidth:'460px' }}>
              Founded by Mr. Muhammad Azeem — a Qualified Leather Technologist from the Institute of Leather Technology, Gujranwala — Super Enterprises has spent 28+ years translating academic precision into export-grade leather products.
            </p>
            <blockquote style={{ borderLeft:'2px solid var(--tan)', paddingLeft:'24px', marginTop:'32px' }}>
              <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontSize:'16px', color:'var(--black)', lineHeight:'1.65' }}>
                "Leather is not simply processed — it is engineered. Every tannage decision carries the full weight of the end product's quality."
              </p>
              <footer style={{ marginTop:'12px', fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase', color:'var(--tan)' }}>
                — Mr. Muhammad Azeem, Founder
              </footer>
            </blockquote>
            <div style={{ marginTop:'36px' }}>
              <Link to="/about" style={{ display:'inline-flex', alignItems:'center', gap:'8px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', color:'var(--tan)', borderBottom:'1px solid var(--tan)', paddingBottom:'4px', transition:'opacity .2s' }}>
                Our Full Story <ArrowRight size={12}/>
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div style={{ position:'relative' }}>
              <img src={CRAFT_IMG} alt="Leather craftsmanship" style={{ width:'100%', aspectRatio:'4/5', objectFit:'cover' }}/>
              <div style={{ position:'absolute', bottom:'-20px', right:'-20px', background:'var(--black)', color:'#fff', padding:'24px 28px', maxWidth:'220px' }}>
                <span style={{ fontFamily:'var(--serif)', fontSize:'36px', color:'var(--tan)', display:'block', lineHeight:1 }}>28+</span>
                <span style={{ fontSize:'10px', letterSpacing:'.14em', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', marginTop:'6px', display:'block' }}>Years of Excellence</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PRODUCT PREVIEW ── */}
      <section style={{ background:'var(--section-dark)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>
          <AnimatedSection style={{ textAlign:'center', marginBottom:'64px' }}>
            <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              Our Range
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(30px,4vw,52px)', color:'var(--black)', fontWeight:400, lineHeight:1.1 }}>
              Premium <em style={{ fontStyle:'italic', color:'var(--tan)' }}>Leather</em> Grades
            </h2>
            <p style={{ marginTop:'14px', fontSize:'14px', color:'rgba(26,26,26,0.5)', lineHeight:'1.75', maxWidth:'480px', margin:'14px auto 0' }}>
              Ten carefully developed grades covering five animal origins and multiple finish types.
            </p>
          </AnimatedSection>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(193,154,107,0.12)' }} className="product-preview-grid">
            {featuredProducts.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.08}>
                <div
                  style={{ background:'var(--card-dark)', padding:'36px 28px', position:'relative', overflow:'hidden', cursor:'pointer', transition:'background .25s' }}
                  onMouseEnter={e => e.currentTarget.style.background='#d9d0c3'}
                  onMouseLeave={e => e.currentTarget.style.background='var(--card-dark)'}
                >
                  <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:p.color, marginBottom:'20px', boxShadow:'inset 0 2px 8px rgba(0,0,0,0.3)' }}/>
                  <div style={{ fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'10px' }}>{p.origin} leather</div>
                  <div style={{ fontFamily:'var(--serif)', fontSize:'20px', color:'var(--black)', lineHeight:'1.2', marginBottom:'12px' }}>{p.name}</div>
                  <p style={{ fontSize:'12px', color:'rgba(26,26,26,0.5)', lineHeight:'1.65', marginBottom:'20px' }}>{p.description.substring(0,80)}…</p>
                  <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'20px' }}>
                    {p.applications.map(a => (
                      <span key={a} style={{ fontSize:'9px', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 10px', border:'1px solid rgba(193,154,107,0.4)', color:'rgba(26,26,26,0.55)' }}>{a}</span>
                    ))}
                  </div>
                  <div style={{ borderTop:'1px solid rgba(193,154,107,0.25)', paddingTop:'16px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:'10px', color:'rgba(26,26,26,0.4)' }}>{p.thickness}</span>
                    <Link to="/contact" style={{ fontSize:'10px', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--tan)', display:'flex', alignItems:'center', gap:'4px' }}>
                      Inquire <ArrowRight size={10}/>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection style={{ textAlign:'center', marginTop:'48px' }}>
            <Link to="/products" style={{ display:'inline-flex', alignItems:'center', gap:'10px', background:'transparent', border:'1px solid rgba(193,154,107,0.4)', color:'var(--tan)', padding:'14px 36px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', transition:'all .25s' }}
              onMouseEnter={e => { e.currentTarget.style.background='var(--tan)'; e.currentTarget.style.color='var(--black)' }}
              onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--tan)' }}
            >
              View Full Catalog <ArrowRight size={12}/>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SECOND IMAGE SECTION ── */}
      <section style={{ position:'relative', height:'480px', overflow:'hidden', display:'flex', alignItems:'center' }}>
        <motion.div
          initial={{ scale:1.05 }}
          whileInView={{ scale:1 }}
          transition={{ duration:6 }}
          viewport={{ once:true }}
          style={{ position:'absolute', inset:0, backgroundImage:`url(${LEATHER2})`, backgroundSize:'cover', backgroundPosition:'center' }}
        />
        <div style={{ position:'absolute', inset:0, background:'rgba(15,15,13,0.72)' }}/>
        <div style={{ position:'relative', zIndex:2, maxWidth:'1280px', margin:'0 auto', padding:'0 clamp(20px,5vw,80px)', width:'100%' }}>
          <AnimatedSection>
            <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontSize:'clamp(22px,3vw,38px)', color:'rgba(255,255,255,0.85)', lineHeight:1.4, maxWidth:'700px' }}>
              "From sheep and goat nappa to buffalo heavy suede — every hide we process carries the full weight of 28 years of craft."
            </p>
            <div style={{ marginTop:'20px', fontSize:'10px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--tan)' }}>
              — Super Enterprises · Karachi, Pakistan
            </div>
            <div style={{ marginTop:'32px' }}>
              <Link to="/export" style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--tan)', color:'var(--black)', padding:'14px 32px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600 }}>
                View Export Markets <ArrowRight size={12}/>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>
          <AnimatedSection style={{ marginBottom:'64px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Why Super Enterprises
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(30px,4vw,52px)', fontWeight:400, lineHeight:1.1 }}>
              The Technical <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Advantage</em>
            </h2>
          </AnimatedSection>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(193,154,107,0.15)' }} className="feature-grid">
            {[
              { num:'01', title:'Thickness Precision', body:'±0.1mm tolerance across the full hide. Consistent splitting for uniform garment and footwear cuts.' },
              { num:'02', title:'Color Consistency', body:'Batch-matched dyeing. Repeat orders delivered within ΔE < 1.5 for reliable production runs.' },
              { num:'03', title:'REACH Compliance', body:'EU chemical regulation adherence. Tested for azo dyes, heavy metals, and restricted substances.' },
              { num:'04', title:'Custom Tannage', body:'Chrome, vegetable, and combination tannage. Formulations tailored to your softness, temper, and stretch spec.' },
            ].map((f, i) => (
              <AnimatedSection key={f.num} delay={i * 0.09}>
                <div style={{ background:'var(--cream)', padding:'40px 28px', borderTop:'2px solid transparent', transition:'all .3s' }}
                  onMouseEnter={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.borderTopColor='var(--tan)' }}
                  onMouseLeave={e => { e.currentTarget.style.background='var(--cream)'; e.currentTarget.style.borderTopColor='transparent' }}
                >
                  <span style={{ fontFamily:'var(--serif)', fontSize:'48px', color:'rgba(193,154,107,0.2)', fontStyle:'italic', display:'block', lineHeight:1, marginBottom:'20px' }}>{f.num}</span>
                  <h3 style={{ fontFamily:'var(--sans)', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, marginBottom:'12px' }}>{f.title}</h3>
                  <p style={{ fontSize:'13px', color:'var(--gray)', lineHeight:'1.7' }}>{f.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAMPLE REQUEST ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,100px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center' }} className="two-col">
            <AnimatedSection>
              <div style={{ fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px', display:'flex', alignItems:'center', gap:'10px' }}>
                <span style={{ width:'24px', height:'1px', background:'var(--tan)' }}/>
                Sample Program
              </div>
              <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(28px,3.5vw,48px)', color:'var(--black)', fontWeight:400, lineHeight:1.15, marginBottom:'20px' }}>
                Request a <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Leather Sample</em>
              </h2>
              <p style={{ fontSize:'14px', color:'rgba(26,26,26,0.6)', lineHeight:'1.85', marginBottom:'28px' }}>
                We understand that quality must be felt before it's ordered. Request physical leather swatches from our active grades — our team dispatches samples worldwide with full spec sheets.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:'14px', marginBottom:'36px' }}>
                {[
                  'Physical swatch dispatched within 48 hours',
                  'Full technical spec sheet included',
                  'Available for all 9 active leather grades',
                  'Worldwide shipping — express available',
                ].map(item => (
                  <div key={item} style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'13px', color:'rgba(26,26,26,0.7)' }}>
                    <span style={{ width:'6px', height:'6px', background:'var(--tan)', flexShrink:0, display:'inline-block' }}/>
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/contact"
                style={{ background:'var(--tan)', color:'var(--black)', padding:'15px 36px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px', transition:'background .25s' }}
                onMouseEnter={e => e.currentTarget.style.background='var(--tan-light)'}
                onMouseLeave={e => e.currentTarget.style.background='var(--tan)'}
              >
                Request Samples <ArrowRight size={13}/>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px' }}>
                {[
                  { label:'Nappa', desc:'Sheep & Goat' },
                  { label:'Suede', desc:'All Origins' },
                  { label:'Full Grain', desc:'Cow & Buffalo' },
                  { label:'Embossed', desc:'Custom Patterns' },
                  { label:'Pull-Up', desc:'Oily Finish' },
                  { label:'Oily Nubuck', desc:'Vintage Effect' },
                ].map(g => (
                  <div key={g.label} style={{ background:'var(--card-dark)', padding:'28px 24px' }}>
                    <div style={{ fontSize:'12px', fontWeight:600, color:'var(--tan)', letterSpacing:'.1em', textTransform:'uppercase', marginBottom:'6px' }}>{g.label}</div>
                    <div style={{ fontSize:'11px', color:'rgba(26,26,26,0.5)' }}>{g.desc}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ background:'var(--section-darker)', padding:'80px' }}>
        <div style={{ maxWidth:'640px', margin:'0 auto', textAlign:'center' }}>
          <AnimatedSection>
            <div style={{ fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>Stay Updated</div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(24px,3vw,38px)', color:'var(--black)', fontWeight:400, marginBottom:'12px' }}>
              Leather Market <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Intelligence</em>
            </h2>
            <p style={{ fontSize:'13px', color:'rgba(26,26,26,0.55)', lineHeight:'1.8', marginBottom:'32px' }}>
              New grades, pricing updates, export insights, and trade news — delivered to your inbox.
            </p>
            <form onSubmit={e => { e.preventDefault(); const el = e.target.querySelector('input'); if(el.value){ el.value=''; alert('Thank you! We will be in touch.'); } }}
              style={{ display:'flex', gap:'0', maxWidth:'480px', margin:'0 auto' }}>
              <input type="email" placeholder="Your business email" required
                style={{ flex:1, padding:'14px 20px', fontSize:'13px', background:'rgba(255,255,255,0.7)', border:'1px solid rgba(193,154,107,0.35)', borderRight:'none', color:'var(--black)', outline:'none', fontFamily:'var(--sans)' }}
              />
              <button type="submit"
                style={{ background:'var(--tan)', color:'var(--black)', padding:'14px 24px', fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, border:'none', cursor:'pointer', whiteSpace:'nowrap' }}
              >
                Subscribe
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background:'var(--tan)', padding:'80px' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'32px' }}>
          <AnimatedSection>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3vw,44px)', color:'var(--black)', fontWeight:400, lineHeight:1.15 }}>
              Ready to source <em style={{ fontStyle:'italic' }}>premium leather?</em>
            </h2>
            <p style={{ marginTop:'10px', fontSize:'14px', color:'rgba(26,26,26,0.6)', lineHeight:'1.7' }}>
              Our technical team responds within 24 hours with pricing and sample availability.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>
              <Link to="/contact" style={{ background:'var(--black)', color:'#fff', padding:'16px 40px', fontSize:'11px', letterSpacing:'.18em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px', transition:'background .25s' }}
                onMouseEnter={e => e.currentTarget.style.background='var(--tan-dark)'}
                onMouseLeave={e => e.currentTarget.style.background='var(--card-dark)'}
              >
                Start an Inquiry <ArrowRight size={13}/>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; gap: 48px !important; }
          .product-preview-grid { grid-template-columns: repeat(2,1fr) !important; }
          .feature-grid { grid-template-columns: repeat(2,1fr) !important; }
          section { padding: 72px 40px !important; }
          div[style*="padding: 0 80px"] { padding: 0 40px !important; }
        }
        @media (max-width: 600px) {
          .product-preview-grid { grid-template-columns: 1fr !important; }
          .feature-grid { grid-template-columns: 1fr !important; }
          section { padding: 64px 24px !important; }
          div[style*="padding: 0 80px"] { padding: 0 24px !important; }
        }
      `}</style>
    </div>
  )
}
