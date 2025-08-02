import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Target, Globe, Star, TrendingUp } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const team = [
    {
      name: 'Marcus Weber',
      position: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      experience: '15+ years',
      expertise: 'European Markets'
    },
    {
      name: 'Isabella Rossi',
      position: 'Head of Sales',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
      experience: '12+ years',
      expertise: 'Luxury Properties'
    },
    {
      name: 'Alexander Schmidt',
      position: 'Investment Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      experience: '18+ years',
      expertise: 'Portfolio Management'
    }
  ]

  const achievements = [
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Users, value: '500+', label: 'Happy Families' },
    { icon: Target, value: '€50M+', label: 'Properties Sold' },
    { icon: Star, value: '4.9/5', label: 'Client Rating' }
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">About</span>
            <span className="gradient-text"> Agence Europa</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We are Europe&apos;s premier real estate agency, connecting discerning buyers with 
            exceptional properties across the continent&apos;s most prestigious locations.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <div className="space-y-4 text-white/80">
              <p>
                Founded in 2008, Agence Europa began with a simple mission: to provide 
                exceptional real estate services to international buyers seeking premium 
                properties across Europe.
              </p>
              <p>
                What started as a small team in Paris has grown into a comprehensive 
                network spanning 15+ European cities, serving clients from over 40 countries.
              </p>
              <p>
                Our deep understanding of local markets, combined with international 
                investment expertise, has made us the trusted partner for luxury property 
                transactions across Europe.
              </p>
            </div>
            
            <div className="flex items-center space-x-4 pt-4">
              <div className="w-12 h-12 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-semibold">15+ European Cities</div>
                <div className="text-white/60 text-sm">Comprehensive coverage</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-8">
              <h4 className="text-xl font-bold text-white mb-4">Our Mission</h4>
              <p className="text-white/80 mb-6">
                To connect families with their perfect European home while delivering 
                exceptional investment returns through our expertise and market knowledge.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-europa-accent rounded-full"></div>
                  <span className="text-white/80">Premium property selection</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-europa-accent rounded-full"></div>
                  <span className="text-white/80">Investment optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-europa-accent rounded-full"></div>
                  <span className="text-white/80">White-glove service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-europa-accent rounded-full"></div>
                  <span className="text-white/80">Long-term partnerships</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="glass-card text-center"
            >
              <achievement.icon className="w-8 h-8 mx-auto mb-2 text-europa-accent" />
              <div className="text-2xl font-bold gradient-text">{achievement.value}</div>
              <div className="text-white/70 text-sm">{achievement.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Meet Our Leadership</h3>
          <p className="text-white/80 max-w-2xl mx-auto">
            Our experienced team brings together decades of real estate expertise 
            and deep market knowledge across Europe&apos;s most prestigious locations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className="glass-card text-center p-6"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
              <p className="text-europa-accent font-medium mb-2">{member.position}</p>
              <div className="text-white/70 text-sm mb-3">
                <div>{member.experience} experience</div>
                <div>Expertise: {member.expertise}</div>
              </div>
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl font-bold text-white text-center mb-8">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Excellence</h4>
                <p className="text-white/70 text-sm">
                  We maintain the highest standards in every transaction, ensuring 
                  exceptional service and results for our clients.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Trust</h4>
                <p className="text-white/70 text-sm">
                  Building long-term relationships based on transparency, integrity, 
                  and consistent delivery of exceptional results.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-europa-primary to-europa-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Innovation</h4>
                <p className="text-white/70 text-sm">
                  Continuously evolving our services and leveraging technology to 
                  provide cutting-edge real estate solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 