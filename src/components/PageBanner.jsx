import { motion } from 'framer-motion'
import sprayFinishing from '../assets/factory-spray-finishing.jpg'
import hideCutting from '../assets/factory-hide-cutting.jpg'
import teamHides from '../assets/factory-team-hides.jpg'
import warehouseHides from '../assets/factory-warehouse-hides.jpg'

// Real factory photography by page
const BANNER_IMAGES = {
  home: sprayFinishing,
  about: hideCutting,
  products: teamHides,
  export: warehouseHides,
  contact: sprayFinishing,
}

export default function PageBanner({ page = 'home', eyebrow, title, subtitle, height = '520px', overlay = 0.65, children }) {
  const img = BANNER_IMAGES[page] || BANNER_IMAGES.home

  return (
    <div style={{ position:'relative', width:'100%', height, overflow:'hidden', display:'flex', alignItems:'center' }}>
      {/* Background image with Ken Burns animation */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'linear' }}
        style={{
          position:'absolute', inset:0,
          backgroundImage:`url(${img})`,
          backgroundSize:'cover',
          backgroundPosition:'center',
        }}
      />

      {/* Gradient overlay */}
      <div style={{
        position:'absolute', inset:0,
        background:`linear-gradient(135deg, rgba(15,15,13,${overlay}) 0%, rgba(26,20,10,${overlay - 0.1}) 50%, rgba(15,15,13,${overlay - 0.2}) 100%)`,
      }}/>

      {/* Diagonal pattern */}
      <div style={{
        position:'absolute', inset:0,
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 60L60 0M-10 10L10-10M50 70L70 50' stroke='rgba(193,154,107,0.06)' stroke-width='1'/%3E%3C/svg%3E\")",
        pointerEvents:'none',
      }}/>

      {/* Content */}
      <div style={{ position:'relative', zIndex:2, maxWidth:'1280px', margin:'0 auto', padding:'0 80px', width:'100%' }}>
        {eyebrow && (
          <motion.div
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.1 }}
            style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'9px', letterSpacing:'.32em', textTransform:'uppercase', color:'var(--tan)', marginBottom:'18px', fontFamily:'var(--sans)', fontWeight:500 }}
          >
            <span style={{ display:'block', width:'24px', height:'1px', background:'var(--tan)', flexShrink:0 }}/>
            {eyebrow}
          </motion.div>
        )}
        {title && (
          <motion.h1
            initial={{ opacity:0, y:28 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, delay:0.2 }}
            style={{ fontFamily:'var(--serif)', fontSize:'clamp(40px, 6vw, 80px)', color:'#fff', lineHeight:1.06, fontWeight:400, maxWidth:'700px' }}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        )}
        {subtitle && (
          <motion.p
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.35 }}
            style={{ marginTop:'20px', fontSize:'15px', color:'rgba(255,255,255,0.5)', lineHeight:'1.75', maxWidth:'520px', fontFamily:'var(--sans)' }}
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity:0, y:16 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay:0.45 }}
          >
            {children}
          </motion.div>
        )}
      </div>

      {/* Bottom fade */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'120px', background:'linear-gradient(to top, var(--cream), transparent)', pointerEvents:'none' }}/>

      <style>{`
        @media (max-width: 640px) {
          div[style*="padding: 0 80px"] { padding: 0 24px !important; }
        }
      `}</style>
    </div>
  )
}
