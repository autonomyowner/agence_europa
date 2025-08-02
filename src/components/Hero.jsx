import { motion } from 'framer-motion'
import { ArrowRight, Star, Users, TrendingUp, MapPin } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

const Hero = () => {
  const { t } = useLanguage()
  const stats = [
    { icon: Users, value: t('hero.stats.clients'), label: t('hero.stats.clientsLabel') },
    { icon: TrendingUp, value: '€50M+', label: t('properties.viewAll') },
    { icon: Star, value: '4.9/5', label: 'Client Rating' },
    { icon: MapPin, value: t('hero.stats.countries'), label: t('hero.stats.countriesLabel') }
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <div className="absolute inset-0 bg-hero-pattern opacity-20"></div>
      </div>
      
      {/* Left Video Background - French Video */}
      <div className="absolute left-0 top-0 w-1/3 h-full overflow-hidden hidden md:block">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-40"
        >
          <source src="/src/videos/fr.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 to-transparent"></div>
      </div>
      
             {/* Right Video Background - Italy Video */}
       <div className="absolute right-0 top-0 w-1/3 h-full overflow-hidden hidden md:block">
         <video
           autoPlay
           loop
           muted
           playsInline
           className="w-full h-full object-cover opacity-40"
         >
           <source src="/src/videos/italy.mp4" type="video/mp4" />
         </video>
         <div className="absolute inset-0 bg-gradient-to-l from-slate-900/50 to-transparent"></div>
       </div>
       
       {/* Center Logo Background */}
       <div className="absolute left-1/3 top-0 w-1/3 h-full overflow-hidden hidden md:block">
         <img 
           src="/src/pictures/logo.png" 
           alt="Agence Europa Background Logo" 
           className="w-full h-full object-contain opacity-10"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-transparent to-slate-900/30"></div>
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center glass px-6 py-2 rounded-full text-sm font-medium"
          >
            <Star className="w-4 h-4 mr-2 text-yellow-400" />
            {t('hero.stats.clients')} {t('hero.stats.clientsLabel')} across Europe
          </motion.div>

                     {/* Main Heading */}
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="flex flex-col items-center space-y-6"
           >
             {/* Logo */}
             <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.6 }}
               className="flex items-center space-x-4"
             >
               <img 
                 src="/src/pictures/logo1.png" 
                 alt="Agence Europa Logo" 
                 className="w-20 h-20 object-contain"
               />
             </motion.div>
             
             {/* Site Name */}
             <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8 }}
               className="text-6xl md:text-8xl font-bold leading-tight"
             >
               <span className="gradient-text">Agence Europa</span>
             </motion.h1>
           </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary text-lg px-8 py-4 flex items-center space-x-2"
            >
              <span>{t('hero.cta')}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <motion.a
              href="https://www.tiktok.com/@agence_europa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-button text-lg px-8 py-4"
            >
              Free Consultation
            </motion.a>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="glass-card text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-europa-accent" />
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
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