import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Home, Calculator, Shield, Palette, Users, TrendingUp, Award, Clock } from 'lucide-react'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const services = [
    {
      icon: Home,
      title: 'Property Valuation',
      description: 'Get accurate market valuations for your property with our expert analysis.',
      features: [
        'Comprehensive market analysis',
        'Investment potential assessment',
        'Comparative market research',
        'Future value projections'
      ],
      price: '€299',
      originalPrice: '€499',
      popular: false
    },
    {
      icon: Calculator,
      title: 'Investment Consulting',
      description: 'Strategic investment advice to maximize your real estate portfolio returns.',
      features: [
        'Portfolio optimization',
        'Tax strategy planning',
        'Risk assessment',
        'ROI projections'
      ],
      price: '€599',
      originalPrice: '€899',
      popular: true
    },
    {
      icon: Shield,
      title: 'Legal Assistance',
      description: 'Complete legal support for all your real estate transactions and compliance.',
      features: [
        'Contract review & negotiation',
        'Legal compliance checks',
        'Title verification',
        'Dispute resolution'
      ],
      price: '€399',
      originalPrice: '€699',
      popular: false
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Transform your property with our premium interior design services.',
      features: [
        'Custom design concepts',
        'Furniture selection',
        'Lighting & decor',
        'Project management'
      ],
      price: '€1,299',
      originalPrice: '€1,999',
      popular: false
    }
  ]

  const additionalServices = [
    {
      icon: Users,
      title: 'Property Management',
      description: 'Full-service property management for investors and absentee owners.',
      value: 'Save 20+ hours monthly'
    },
    {
      icon: TrendingUp,
      title: 'Market Reports',
      description: 'Exclusive market insights and investment opportunities.',
      value: 'Access to €50M+ deals'
    },
    {
      icon: Award,
      title: 'VIP Access',
      description: 'Priority access to off-market properties and exclusive listings.',
      value: 'First access to 80% of deals'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock support for all your real estate needs.',
      value: 'Response within 2 hours'
    }
  ]

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Premium</span>
            <span className="gradient-text"> Services</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Our comprehensive suite of services ensures your real estate journey is seamless, 
            profitable, and stress-free. From initial consultation to property management.
          </p>
        </motion.div>

        {/* Main Services */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className={`glass-card relative ${service.popular ? 'ring-2 ring-europa-accent' : ''}`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 glass px-4 py-1 rounded-full text-xs font-medium text-europa-accent">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/70 text-sm mb-4">{service.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-white/80">
                    <div className="w-2 h-2 bg-europa-accent rounded-full mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <span className="text-3xl font-bold gradient-text">{service.price}</span>
                  <span className="text-white/50 line-through">{service.originalPrice}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Additional Value Services</h3>
          <p className="text-white/80 max-w-2xl mx-auto">
            Enhance your real estate experience with our premium add-on services designed to maximize your investment potential.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {additionalServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
              className="glass-card text-center p-6"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{service.title}</h4>
              <p className="text-white/70 text-sm mb-3">{service.description}</p>
              <div className="text-europa-accent font-semibold text-sm">{service.value}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="glass-card max-w-4xl mx-auto mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Why Choose Our Services?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">500+</div>
              <div className="text-white/70">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">€50M+</div>
              <div className="text-white/70">Properties Sold</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">4.9/5</div>
              <div className="text-white/70">Client Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services 