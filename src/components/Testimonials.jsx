import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, Play, Users, TrendingUp, Award } from 'lucide-react'

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const testimonials = [
    {
      id: 1,
      name: 'Sarah & Michael Johnson',
      location: 'New York → Paris',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      text: 'Agence Europa made our dream of owning a Parisian apartment a reality. Their expertise in the European market is unmatched. We found our perfect home in just 3 weeks!',
      property: 'Luxury Penthouse, Champs-Élysées',
      investment: '€2.5M',
      roi: '15% annual return'
    },
    {
      id: 2,
      name: 'David Chen',
      location: 'Singapore → London',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      text: 'As an international investor, I needed a partner who understood both local markets and global investment strategies. Agence Europa delivered exceptional results.',
      property: 'Investment Portfolio, Multiple Cities',
      investment: '€3.2M',
      roi: '18% annual return'
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      location: 'Madrid → Costa del Sol',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      text: 'The team at Agence Europa is incredibly professional and knowledgeable. They helped us find the perfect Mediterranean villa that exceeded our expectations.',
      property: 'Mediterranean Villa, Costa del Sol',
      investment: '€1.8M',
      roi: '12% annual return'
    }
  ]

  const stats = [
    { icon: Users, value: '500+', label: 'Happy Families' },
    { icon: TrendingUp, value: '€50M+', label: 'Properties Sold' },
    { icon: Award, value: '4.9/5', label: 'Client Rating' },
    { icon: Star, value: '98%', label: 'Satisfaction Rate' }
  ]

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Client</span>
            <span className="gradient-text"> Success Stories</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Hear from our satisfied clients who have found their dream homes and achieved 
            exceptional investment returns across Europe&apos;s most prestigious locations.
          </p>
        </motion.div>

        {/* Video Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="glass-card p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Featured Client Stories</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="relative mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto object-cover"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-full flex items-center justify-center"
                    >
                      <Play className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{testimonial.name}</h4>
                  <p className="text-europa-accent text-sm mb-3">{testimonial.location}</p>
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm italic mb-3">&quot;{testimonial.text}&quot;</p>
                  <div className="text-xs text-white/60">
                    <div>{testimonial.property}</div>
                    <div className="text-europa-accent font-semibold">{testimonial.investment} • {testimonial.roi}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="glass-card text-center"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-europa-accent" />
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Success Stories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className="glass-card p-6"
            >
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                  <p className="text-europa-accent text-sm">{testimonial.location}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <Quote className="w-6 h-6 text-europa-accent mb-2" />
                <p className="text-white/80 text-sm italic">&quot;{testimonial.text}&quot;</p>
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <div className="text-sm text-white/60 mb-1">{testimonial.property}</div>
                <div className="flex justify-between items-center">
                  <span className="text-europa-accent font-semibold">{testimonial.investment}</span>
                  <span className="text-green-400 text-sm">{testimonial.roi}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-card max-w-2xl mx-auto p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Success Story?
            </h3>
            <p className="text-white/80 mb-6">
              Join hundreds of satisfied clients who have found their dream homes and achieved 
              exceptional investment returns with Agence Europa.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary text-lg px-8 py-4"
            >
              Start Your Journey Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials 