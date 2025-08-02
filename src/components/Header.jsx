import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Search, Phone, Globe } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { t, language, toggleLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: t('nav.properties'), href: '#properties' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.contact'), href: '#contact' }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass backdrop-blur-md bg-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <img 
              src="/src/pictures/logo1.png" 
              alt="Agence Europa Logo" 
              className="w-12 h-12 object-contain"
            />
            <span className="text-2xl font-bold gradient-text">Agence Europa</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ scale: 1.05 }}
                className="text-white/80 hover:text-white transition-colors duration-200 font-medium"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="glass-button flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>{t('nav.search')}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={toggleLanguage}
              className="glass-button flex items-center space-x-2"
            >
              <Globe className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </motion.button>
            
            <motion.a
              href="https://www.tiktok.com/@agence_europa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary"
            >
              <Phone className="w-4 h-4 mr-2" />
              {t('nav.contact')}
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden glass p-2 rounded-lg"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-card mt-4 mb-4"
          >
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white transition-colors duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex space-x-4 pt-4">
                <button className="glass-button flex-1 flex items-center justify-center space-x-2">
                  <Search className="w-4 h-4" />
                  <span>{t('nav.search')}</span>
                </button>
                <button 
                  onClick={toggleLanguage}
                  className="glass-button flex-1 flex items-center justify-center space-x-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>{language.toUpperCase()}</span>
                </button>
                <a 
                  href="https://www.tiktok.com/@agence_europa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button flex-1 bg-gradient-to-r from-europa-primary to-europa-secondary"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {t('nav.contact')}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}

export default Header 