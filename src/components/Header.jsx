import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Phone, Globe, ChevronDown, Sparkles, Home, Building, Users, Mail } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import Button from './ui/Button'
import { SearchInput } from './ui/Input'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { t, language, toggleLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    {
      name: t('nav.properties'),
      href: '#properties',
      icon: Building,
      hasDropdown: true,
      dropdownItems: [
        { name: 'Luxury Apartments', href: '#apartments', description: 'Premium city living' },
        { name: 'Exclusive Villas', href: '#villas', description: 'Private luxury estates' },
        { name: 'Penthouses', href: '#penthouses', description: 'Sky-high luxury' },
        { name: 'Investment Properties', href: '#investment', description: 'High-yield opportunities' }
      ]
    },
    {
      name: t('nav.services'),
      href: '#services',
      icon: Sparkles,
      hasDropdown: true,
      dropdownItems: [
        { name: 'Property Valuation', href: '#valuation', description: 'Expert market analysis' },
        { name: 'Investment Consulting', href: '#consulting', description: 'Strategic advice' },
        { name: 'Property Management', href: '#management', description: 'Full-service care' },
        { name: 'Legal Services', href: '#legal', description: 'Complete legal support' }
      ]
    },
    { name: t('nav.about'), href: '#about', icon: Users },
    { name: t('nav.contact'), href: '#contact', icon: Mail }
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-strong backdrop-blur-xl bg-white/10 shadow-premium border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 z-10"
            >
              <div className="relative">
                <img
                  src="/src/pictures/logo1.png"
                  alt="Agence Europa Logo"
                  className="w-12 h-12 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-europa-500/20 to-europa-secondary-500/20 rounded-full blur-xl animate-pulse-glow" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold gradient-text">Agence Europa</span>
                <span className="text-xs text-white/60 font-medium">Premium Real Estate</span>
              </div>
            </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.a
                  href={item.href}
                  className="nav-link flex items-center space-x-2 px-4 py-2 rounded-xl font-medium group"
                  whileHover={{ scale: 1.02 }}
                >
                  <item.icon className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                  <span>{item.name}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-all duration-200 group-hover:rotate-180" />
                  )}
                </motion.a>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {item.hasDropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-80 glass-strong rounded-2xl p-6 shadow-premium border border-white/20"
                    >
                      <div className="space-y-3">
                        {item.dropdownItems.map((dropdownItem) => (
                          <motion.a
                            key={dropdownItem.name}
                            href={dropdownItem.href}
                            className="block p-3 rounded-xl hover:bg-white/10 transition-colors duration-200 group"
                            whileHover={{ x: 4 }}
                          >
                            <div className="font-semibold text-white group-hover:text-europa-300 transition-colors">
                              {dropdownItem.name}
                            </div>
                            <div className="text-sm text-white/60 mt-1">
                              {dropdownItem.description}
                            </div>
                          </motion.a>
                        ))}
                      </div>

                      {/* Dropdown highlight */}
                      <div className="absolute top-0 left-6 w-12 h-px bg-gradient-to-r from-europa-500 to-europa-secondary-500" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Search Toggle */}
            <motion.button
              onClick={() => setShowSearch(!showSearch)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`glass p-3 rounded-xl transition-all duration-300 ${
                showSearch ? 'bg-europa-500/20 text-europa-300' : 'text-white/80 hover:text-white'
              }`}
            >
              <Search className="w-5 h-5" />
            </motion.button>

            {/* Language Toggle */}
            <motion.button
              onClick={toggleLanguage}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-white/10 transition-all duration-300"
            >
              <Globe className="w-4 h-4 text-white/80" />
              <span className="text-white font-medium text-sm">{language.toUpperCase()}</span>
            </motion.button>

            {/* CTA Button */}
            <Button
              variant="gradient"
              size="md"
              className="shadow-glow"
              onClick={() => window.open('https://www.tiktok.com/@agence_europa', '_blank')}
            >
              <Phone className="w-4 h-4 mr-2" />
              {t('nav.contact')}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden glass p-3 rounded-xl"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Premium Search Overlay */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="max-w-2xl mx-auto">
                  <SearchInput
                    placeholder="Search properties, locations, or services..."
                    className="w-full text-lg"
                    size="lg"
                  />
                  <div className="flex items-center justify-between mt-4 text-sm text-white/60">
                    <div className="flex space-x-4">
                      <span className="hover:text-white cursor-pointer">Properties</span>
                      <span className="hover:text-white cursor-pointer">Locations</span>
                      <span className="hover:text-white cursor-pointer">Services</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <kbd className="px-2 py-1 bg-white/10 rounded text-xs">ESC</kbd>
                      <span>to close</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Premium Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <nav className="px-4 py-6 space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={item.href}
                      className="flex items-center space-x-3 p-4 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon className="w-5 h-5 text-europa-400 group-hover:text-europa-300" />
                      <span className="text-white font-medium group-hover:text-europa-300">
                        {item.name}
                      </span>
                    </a>

                    {/* Mobile Dropdown Items */}
                    {item.hasDropdown && (
                      <div className="ml-8 mt-2 space-y-1">
                        {item.dropdownItems.map((dropdownItem) => (
                          <a
                            key={dropdownItem.name}
                            href={dropdownItem.href}
                            className="block p-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {dropdownItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Mobile Actions */}
                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10">
                  <Button
                    variant="glass"
                    size="md"
                    onClick={() => setShowSearch(true)}
                    className="flex items-center justify-center space-x-2"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </Button>

                  <Button
                    variant="glass"
                    size="md"
                    onClick={toggleLanguage}
                    className="flex items-center justify-center space-x-2"
                  >
                    <Globe className="w-4 h-4" />
                    <span>{language.toUpperCase()}</span>
                  </Button>
                </div>

                <Button
                  variant="gradient"
                  size="lg"
                  className="w-full mt-4"
                  onClick={() => window.open('https://www.tiktok.com/@agence_europa', '_blank')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {t('nav.contact')}
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>

    {/* Search Overlay Backdrop */}
    <AnimatePresence>
      {showSearch && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setShowSearch(false)}
        />
      )}
    </AnimatePresence>
    </>
  )
}

export default Header 