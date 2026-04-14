import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { CartProvider } from './context/CartContext'
import { ConfigProvider } from './context/ConfigContext'
import { About } from './pages/About'
import { Build } from './pages/Build'
import { Cart } from './pages/Cart'
import { Home } from './pages/Home'
import { Templates } from './pages/Templates'

function PageTransition() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4 }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}

function SiteLayout() {
  return (
    <>
      <Navbar />
      <main className="min-h-[50vh]">
        <PageTransition />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route
              path="/build"
              element={
                <ConfigProvider>
                  <Build />
                </ConfigProvider>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
