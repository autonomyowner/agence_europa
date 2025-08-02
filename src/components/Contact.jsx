import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, Mail, MapPin, Clock, Send, Download, Users, TrendingUp } from 'lucide-react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    budget: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+33 1 42 86 12 34',
      subtitle: 'Available 24/7'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@agence-europa.com',
      subtitle: 'Response within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Office',
      value: 'Champs-Élysées, Paris',
      subtitle: 'By appointment only'
    },
    {
      icon: Clock,
      title: 'Hours',
      value: 'Mon-Fri: 9AM-7PM',
      subtitle: 'Weekend consultations available'
    }
  ]

  const leadMagnets = [
    {
      icon: Download,
      title: 'Free Property Investment Guide',
      description: 'Learn the secrets of successful European real estate investment',
      downloads: '2,847 downloads'
    },
    {
      icon: Users,
      title: 'VIP Property Access',
      description: 'Get exclusive access to off-market properties before they hit the market',
      downloads: 'Limited spots available'
    },
    {
      icon: TrendingUp,
      title: 'Market Analysis Report',
      description: 'Quarterly insights on Europe\'s hottest real estate markets',
      downloads: 'Updated monthly'
    }
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Get in</span>
            <span className="gradient-text"> Touch</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Ready to start your European real estate journey? Contact our expert team 
            for personalized consultation and exclusive property access.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Start Your Journey</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full glass px-4 py-3 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-europa-accent"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full glass px-4 py-3 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-europa-accent"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full glass px-4 py-3 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-europa-accent"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Property Type
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleInputChange}
                      className="w-full glass px-4 py-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-europa-accent"
                    >
                      <option value="">Select property type</option>
                      <option value="apartment">Apartment</option>
                      <option value="villa">Villa</option>
                      <option value="penthouse">Penthouse</option>
                      <option value="investment">Investment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full glass px-4 py-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-europa-accent"
                  >
                    <option value="">Select budget range</option>
                    <option value="500k-1m">€500K - €1M</option>
                    <option value="1m-2m">€1M - €2M</option>
                    <option value="2m-5m">€2M - €5M</option>
                    <option value="5m+">€5M+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full glass px-4 py-3 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-europa-accent"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <motion.a
                  href="https://www.tiktok.com/@agence_europa"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary text-lg py-4 flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </motion.a>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="glass-card p-6"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-xl flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{info.title}</h4>
                    <p className="text-white/80 font-medium">{info.value}</p>
                    <p className="text-white/60 text-sm">{info.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Lead Magnets */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Free Resources to Get You Started
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadMagnets.map((magnet, index) => (
              <motion.div
                key={magnet.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -10 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <magnet.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{magnet.title}</h4>
                <p className="text-white/70 text-sm mb-4">{magnet.description}</p>
                <div className="text-europa-accent text-xs mb-4">{magnet.downloads}</div>
                <motion.a
                  href="https://www.tiktok.com/@agence_europa"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary"
                >
                  Download Now
                </motion.a>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="glass-card p-8"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-6">
            Our European Network
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">Paris</div>
              <div className="text-white/70 text-sm">Headquarters</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">London</div>
              <div className="text-white/70 text-sm">UK Office</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">Berlin</div>
              <div className="text-white/70 text-sm">German Office</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">Madrid</div>
              <div className="text-white/70 text-sm">Spanish Office</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact 