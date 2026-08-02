import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import AnimatedSection from '../components/AnimatedSection'
import { PRODUCTS } from '../data'

// Defined OUTSIDE component to prevent re-creation on every render (fixes focus bug)
const Field = ({ label, name, type='text', placeholder, required, value, error, onChange }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
    <label style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color: error ? '#c0392b' : 'rgba(26,26,26,0.5)', fontWeight:500 }}>
      {label}{required && ' *'}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        fontFamily:'var(--sans)', fontSize:'13px', color:'var(--black)',
        background:'transparent', border:'none',
        borderBottom:`1px solid ${error ? '#c0392b' : 'rgba(193,154,107,0.3)'}`,
        padding:'10px 0', outline:'none', transition:'border-color .25s', width:'100%',
      }}
      onFocus={e => !error && (e.target.style.borderBottomColor='var(--tan)')}
      onBlur={e => !error && (e.target.style.borderBottomColor='rgba(193,154,107,0.3)')}
    />
    {error && <span style={{ fontSize:'10px', color:'#c0392b' }}>{error}</span>}
  </div>
)

const SelectField = ({ label, name, options, required, value, onChange }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
    <label style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'rgba(26,26,26,0.5)', fontWeight:500 }}>
      {label}{required && ' *'}
    </label>
    <select
      value={value}
      onChange={onChange}
      style={{
        fontFamily:'var(--sans)', fontSize:'13px', color: value ? 'var(--black)' : 'rgba(26,26,26,0.35)',
        background:'transparent', border:'none', borderBottom:'1px solid rgba(193,154,107,0.3)',
        padding:'10px 0', outline:'none', cursor:'pointer', appearance:'none',
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M0 0l6 8 6-8z' fill='%23C19A6B'/%3E%3C/svg%3E\")",
        backgroundRepeat:'no-repeat', backgroundPosition:'right 4px center', paddingRight:'24px',
      }}
    >
      <option value="">Select…</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
)

export default function Contact() {
  const [form, setForm] = useState({ company:'', contact:'', country:'', email:'', phone:'', leatherType:'', quantity:'', message:'' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = useCallback((name, value) => {
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: undefined }))
  }, [])

  const validate = () => {
    const e = {}
    if (!form.company.trim())  e.company  = 'Required'
    if (!form.contact.trim())  e.contact  = 'Required'
    if (!form.email.trim())    e.email    = 'Required'
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.country.trim())  e.country  = 'Required'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setSubmitting(true)
    try {
      const res = await fetch('https://formspree.io/f/mykonzbp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          company: form.company,
          contact: form.contact,
          country: form.country,
          email: form.email,
          phone: form.phone,
          leatherType: form.leatherType,
          quantity: form.quantity,
          message: form.message,
          _replyto: form.email,
          _subject: `New Inquiry from ${form.company} — Super Enterprises`,
        })
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        alert('Something went wrong. Please email us directly at info@superenterprises.pk')
      }
    } catch {
      alert('Network error. Please email us directly at info@superenterprises.pk')
    }
    setSubmitting(false)
  }


  return (
    <div>
      <PageBanner
        page="contact"
        eyebrow="B2B Inquiries"
        title='Start a Business <em style="color:var(--tan);font-style:italic">Conversation</em>'
        subtitle="We work with manufacturers, trading houses, and brands worldwide. Our technical team reviews all inquiries and responds within 24 hours."
        height="480px"
      />

      {/* ── MAIN FORM + INFO ── */}
      <section style={{ background:'var(--cream)', padding:'clamp(40px,8vw,112px) clamp(20px,5vw,80px)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:'96px', alignItems:'start' }} className="two-col">

          {/* Left: Info + Trust */}
          <AnimatedSection>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>
              <span style={{ width:'24px', height:'1px', background:'var(--tan)', display:'block' }}/>
              Get in Touch
            </div>
            <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3vw,40px)', fontWeight:400, lineHeight:1.15 }}>
              We're Ready to <em style={{ color:'var(--tan)', fontStyle:'italic' }}>Work With You</em>
            </h2>
            <p style={{ marginTop:'14px', fontSize:'14px', color:'var(--gray)', lineHeight:'1.75' }}>
              Whether you're sourcing a sample batch or placing a large contract order, our team provides the same technical attention and prompt response.
            </p>

            {/* Contact details */}
            <div style={{ marginTop:'36px', display:'flex', flexDirection:'column', gap:'20px' }}>
              {[
                { icon:<Mail size={15} color="var(--tan)"/>, label:'Email', val:'info@superenterprises.pk', href:'mailto:info@superenterprises.pk' },
                { icon:<Phone size={15} color="var(--tan)"/>, label:'Phone', val:'+92 300 9249087', href:'tel:+923009249087' },
                { icon:<MapPin size={15} color="var(--tan)"/>, label:'Location', val:'Karachi, Pakistan', href:null },
                { icon:<Clock size={15} color="var(--tan)"/>, label:'Response Time', val:'Within 24 hours', href:null },
              ].map(item => (
                <div key={item.label} style={{ display:'flex', gap:'14px', alignItems:'flex-start' }}>
                  <div style={{ width:'36px', height:'36px', border:'1px solid rgba(193,154,107,0.25)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize:'9px', letterSpacing:'.18em', textTransform:'uppercase', color:'var(--gray)', marginBottom:'3px' }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} style={{ fontSize:'14px', color:'var(--black)', transition:'color .2s' }}
                        onMouseEnter={e => e.target.style.color='var(--tan)'}
                        onMouseLeave={e => e.target.style.color='var(--black)'}
                      >{item.val}</a>
                    ) : (
                      <span style={{ fontSize:'14px', color:'var(--black)' }}>{item.val}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div style={{ marginTop:'44px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
              {[
                { title:'ISO Quality', sub:'Internationally aligned processes' },
                { title:'REACH Compliant', sub:'EU chemical standards met' },
                { title:'24hr Response', sub:'Technical team replies fast' },
                { title:'Email Support', sub:'Direct line to export team' },
              ].map(b => (
                <div key={b.title} style={{ padding:'16px', border:'1px solid rgba(193,154,107,0.18)', display:'flex', flexDirection:'column', gap:'5px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                    <CheckCircle size={12} color="var(--tan)"/>
                    <span style={{ fontSize:'10px', letterSpacing:'.12em', textTransform:'uppercase', fontWeight:600 }}>{b.title}</span>
                  </div>
                  <p style={{ fontSize:'11px', color:'var(--gray)', lineHeight:'1.5' }}>{b.sub}</p>
                </div>
              ))}
            </div>


          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection delay={0.15}>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" initial={{ opacity:1 }} exit={{ opacity:0, y:-20 }}>
                  <p style={{ fontSize:'12px', color:'var(--gray)', lineHeight:'1.65', marginBottom:'32px', paddingBottom:'24px', borderBottom:'1px solid rgba(193,154,107,0.18)' }}>
                    All inquiries are kept confidential. Our technical team responds within 24 hours with pricing, lead times, and sample availability.
                  </p>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px 24px' }} className="form-grid">
                    <Field label="Company Name" name="company" placeholder="Your company name" required value={form.company} error={errors.company} onChange={e => handleChange('company', e.target.value)}/>
                    <Field label="Contact Person" name="contact" placeholder="Full name" required value={form.contact} error={errors.contact} onChange={e => handleChange('contact', e.target.value)}/>
                    <Field label="Country" name="country" placeholder="Country of operation" required value={form.country} error={errors.country} onChange={e => handleChange('country', e.target.value)}/>
                    <Field label="Email Address" name="email" type="email" placeholder="business@email.com" required value={form.email} error={errors.email} onChange={e => handleChange('email', e.target.value)}/>
                    <Field label="Phone" name="phone" type="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={e => handleChange('phone', e.target.value)}/>
                    <SelectField label="Leather Type" name="leatherType" options={[...PRODUCTS.map(p => p.name), 'Multiple / Discuss']} value={form.leatherType} onChange={e => handleChange('leatherType', e.target.value)}/>
                  </div>

                  <div style={{ marginTop:'20px' }}>
                    <SelectField label="Estimated Quantity" name="quantity" value={form.quantity} onChange={e => handleChange('quantity', e.target.value)} options={[
                      'Sample / Trial (Under 50 hides)',
                      'Small Batch (50–500 hides)',
                      'Medium Order (500–2,000 hides)',
                      'Bulk Contract (2,000+ hides)',
                      'Discuss based on requirements',
                    ]}/>
                  </div>

                  <div style={{ marginTop:'20px', display:'flex', flexDirection:'column', gap:'6px' }}>
                    <label style={{ fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'rgba(26,26,26,0.5)', fontWeight:500 }}>Message</label>
                    <textarea
                      placeholder="Describe your requirements — end application, finish preferences, delivery timeline, target price..."
                      value={form.message}
                      onChange={e => handleChange('message', e.target.value)}
                      rows={4}
                      style={{ fontFamily:'var(--sans)', fontSize:'13px', color:'var(--black)', background:'transparent', border:'none', borderBottom:'1px solid rgba(193,154,107,0.3)', padding:'10px 0', outline:'none', resize:'none', width:'100%', transition:'border-color .25s' }}
                      onFocus={e => e.target.style.borderBottomColor='var(--tan)'}
                      onBlur={e => e.target.style.borderBottomColor='rgba(193,154,107,0.3)'}
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    style={{ marginTop:'28px', background: submitting ? 'var(--gray)' : 'var(--black)', color:'#fff', width:'100%', padding:'17px', fontSize:'11px', letterSpacing:'.2em', textTransform:'uppercase', fontWeight:600, border:'none', cursor: submitting ? 'wait' : 'pointer', transition:'background .25s', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}
                    onMouseEnter={e => !submitting && (e.currentTarget.style.background='var(--tan)')}
                    onMouseLeave={e => !submitting && (e.currentTarget.style.background='var(--black)')}
                    onMouseOver={e => !submitting && (e.currentTarget.style.color='var(--black)')}
                    onMouseOut={e => !submitting && (e.currentTarget.style.color='#fff')}
                  >
                    {submitting ? 'Sending Inquiry…' : <><span>Send Inquiry</span><ArrowRight size={13}/></>}
                  </button>
                  <p style={{ marginTop:'12px', fontSize:'11px', color:'var(--gray)', textAlign:'center' }}>
                    Our technical team responds within 24 hours
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity:0, y:20 }}
                  animate={{ opacity:1, y:0 }}
                  style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', minHeight:'480px', padding:'48px' }}
                >
                  <motion.div
                    initial={{ scale:0 }}
                    animate={{ scale:1 }}
                    transition={{ type:'spring', stiffness:200, delay:0.2 }}
                    style={{ width:'56px', height:'56px', border:'1px solid rgba(193,154,107,0.35)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'28px' }}
                  >
                    <CheckCircle size={22} color="var(--tan)"/>
                  </motion.div>
                  <p style={{ fontSize:'9px', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'16px' }}>Inquiry Received</p>
                  <h3 style={{ fontFamily:'var(--serif)', fontSize:'28px', fontWeight:400, lineHeight:1.15, marginBottom:'14px' }}>
                    Thank you for<br/><em style={{ fontStyle:'italic', color:'var(--tan)' }}>reaching out.</em>
                  </h3>
                  <p style={{ fontSize:'14px', color:'var(--gray)', lineHeight:'1.75', maxWidth:'320px', marginBottom:'36px' }}>
                    Our technical team will review your inquiry and respond within 24 hours with pricing and sample availability.
                  </p>
                  <a href="mailto:info@superenterprises.pk"
                    style={{ background:'var(--black)', color:'#fff', padding:'14px 36px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, display:'inline-flex', alignItems:'center', gap:'8px' }}
                  >
                    Email Us <ArrowRight size={12}/>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; gap: 40px !important; }
          .form-grid { grid-template-columns: 1fr !important; }
          section { padding: clamp(40px,6vw,72px) clamp(20px,5vw,40px) !important; }
        }
        @media (max-width: 480px) {
          section { padding: 40px 20px !important; }
        }
      `}</style>
    </div>
  )
}
