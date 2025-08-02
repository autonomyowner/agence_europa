import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext.jsx'
import Header from './components/Header'
import Hero from './components/Hero'
import Properties from './components/Properties'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Properties />
                <Services />
                <Testimonials />
                <About />
                <Contact />
              </>
            } />
          </Routes>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App 