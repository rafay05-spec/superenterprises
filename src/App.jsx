import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home     from './pages/Home'
import About    from './pages/About'
import Products from './pages/Products'
import Export   from './pages/Export'
import Contact  from './pages/Contact'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.25 } },
}

function PageWrapper({ children }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"         element={<PageWrapper><Home/></PageWrapper>} />
          <Route path="/about"    element={<PageWrapper><About/></PageWrapper>} />
          <Route path="/products" element={<PageWrapper><Products/></PageWrapper>} />
          <Route path="/export"   element={<PageWrapper><Export/></PageWrapper>} />
          <Route path="/contact"  element={<PageWrapper><Contact/></PageWrapper>} />
          <Route path="*" element={
            <PageWrapper>
              <div style={{ minHeight:'80vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'16px', fontFamily:'var(--sans)' }}>
                <span style={{ fontFamily:'var(--serif)', fontSize:'80px', color:'var(--tan)', lineHeight:1 }}>404</span>
                <h2 style={{ fontFamily:'var(--serif)', fontSize:'28px', fontWeight:400 }}>Page Not Found</h2>
                <a href="/" style={{ marginTop:'8px', fontSize:'11px', letterSpacing:'.16em', textTransform:'uppercase', color:'var(--tan)', borderBottom:'1px solid var(--tan)', paddingBottom:'3px' }}>Return Home</a>
              </div>
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
