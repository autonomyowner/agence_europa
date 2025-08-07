import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Star, Users, TrendingUp, MapPin, Play, Sparkles, Award, Globe } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import Button from './ui/Button'
import { Card, CardContent } from './ui/Card'

const Hero = () => {
  const { t } = useLanguage()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const stats = [
    {
      icon: Users,
      value: t('hero.stats.clients'),
      label: t('hero.stats.clientsLabel'),
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: TrendingUp,
      value: '€50M+',
      label: 'Properties Sold',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Star,
      value: '4.9/5',
      label: 'Client Rating',
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      icon: MapPin,
      value: t('hero.stats.countries'),
      label: t('hero.stats.countriesLabel'),
      color: 'from-purple-400 to-purple-600'
    }
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Mesh Gradient */}
      <div className="absolute inset-0 hero-gradient">
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        <div className="absolute inset-0 bg-noise opacity-5"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-europa-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Enhanced Video Backgrounds */}
      <div className="absolute left-0 top-0 w-1/3 h-full overflow-hidden hidden lg:block">
        <motion.video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ opacity: 0.3 }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        >
          <source src="/src/videos/fr.mp4" type="video/mp4" />
        </motion.video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent"></div>
        <div className="absolute bottom-4 left-4 glass px-3 py-1 rounded-full text-xs text-white/80">
          🇫🇷 France
        </div>
      </div>

      {/* Right Video Background - Italy */}
      <div className="absolute right-0 top-0 w-1/3 h-full overflow-hidden hidden lg:block">
        <motion.video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ opacity: 0.3 }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", delay: 2 }}
        >
          <source src="/src/videos/italy.mp4" type="video/mp4" />
        </motion.video>
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/70 via-slate-900/30 to-transparent"></div>
        <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-full text-xs text-white/80">
          🇮🇹 Italy
        </div>
      </div>

      {/* Center Logo with Glow Effect */}
      <div className="absolute left-1/3 top-0 w-1/3 h-full overflow-hidden hidden lg:block">
        <motion.div
          className="w-full h-full flex items-center justify-center"
          animate={{
            rotateY: [0, 5, -5, 0],
            scale: [1, 1.02, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="/src/pictures/logo.png"
            alt="Agence Europa Background Logo"
            className="w-64 h-64 object-contain opacity-5"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-europa-500/5 to-transparent"></div>
        </motion.div>
      </div>
      
      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-20 h-20 bg-europa-primary/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-20 right-10 w-32 h-32 bg-europa-secondary/20 rounded-full blur-xl"
      />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Premium Hero Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-3 glass-strong px-8 py-4 rounded-full group hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
              <span className="text-white font-semibold">Europe's #1 Premium Real Estate</span>
              <Award className="w-5 h-5 text-europa-400" />
            </div>
            <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse shadow-glow"></div>
          </motion.div>

          {/* Enhanced Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center space-y-8"
          >
            {/* Animated Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: 0.6, duration: 1, type: "spring" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-europa-500/20 to-europa-secondary-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
              <img
                src="/src/pictures/logo1.png"
                alt="Agence Europa Logo"
                className="w-24 h-24 object-contain relative z-10"
              />
            </motion.div>

            {/* Premium Site Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-responsive-6xl font-bold leading-tight">
                <span className="gradient-text text-shimmer">Agence Europa</span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-responsive-lg text-white/80 max-w-4xl mx-auto leading-relaxed"
              >
                Discover Europe's most exclusive properties with our premium real estate expertise.
                From Parisian penthouses to Mediterranean villas, we unlock extraordinary opportunities.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Premium CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Button
              variant="gradient"
              size="xl"
              className="shadow-glow-lg group"
            >
              <span className="flex items-center">
                {t('hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>

            <Button
              variant="glass"
              size="xl"
              className="group"
              onClick={() => window.open('https://www.tiktok.com/@agence_europa', '_blank')}
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Watch Our Story
            </Button>
          </motion.div>

          {/* Premium Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card text-center group cursor-pointer"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70 group-hover:text-white/90 transition-colors font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Urgency Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="glass-card max-w-md mx-auto mt-8"
          >
            <div className="flex items-center justify-center space-x-2 text-europa-accent">
              <div className="w-2 h-2 bg-europa-accent rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Limited Time: Properties selling 40% faster this month</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero 