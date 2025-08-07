import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

const cardVariants = {
  base: 'relative overflow-hidden transition-all duration-500',
  
  variants: {
    default: 'glass-card',
    premium: 'glass-card-premium',
    hover: 'glass-card-hover',
    interactive: 'property-card',
    frosted: 'glass-frosted rounded-2xl p-6 shadow-premium',
    ultra: 'glass-ultra rounded-3xl p-8 shadow-premium',
    gradient: 'gradient-border p-6',
  },
  
  sizes: {
    sm: 'p-4 rounded-xl',
    md: 'p-6 rounded-2xl',
    lg: 'p-8 rounded-3xl',
    xl: 'p-10 rounded-3xl',
  }
}

const Card = forwardRef(({ 
  className, 
  variant = 'default', 
  size,
  children, 
  hover = false,
  glow = false,
  ...props 
}, ref) => {
  const cardClass = clsx(
    cardVariants.base,
    size ? cardVariants.sizes[size] : cardVariants.variants[variant],
    hover && 'hover:scale-[1.02] hover:shadow-glow-lg',
    glow && 'shadow-glow',
    className
  )

  return (
    <motion.div
      ref={ref}
      className={cardClass}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -4 } : {}}
      {...props}
    >
      {/* Top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      
      {/* Content */}
      {children}
      
      {/* Bottom glow */}
      {glow && (
        <div className="absolute -bottom-px left-1/2 transform -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-europa-500/50 to-transparent" />
      )}
    </motion.div>
  )
})

Card.displayName = 'Card'

const CardHeader = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={clsx('flex flex-col space-y-1.5 pb-6', className)}
    {...props}
  />
))
CardHeader.displayName = 'CardHeader'

const CardTitle = forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={clsx('text-2xl font-bold leading-none tracking-tight text-white', className)}
    {...props}
  />
))
CardTitle.displayName = 'CardTitle'

const CardDescription = forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={clsx('text-white/70 leading-relaxed', className)}
    {...props}
  />
))
CardDescription.displayName = 'CardDescription'

const CardContent = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={clsx('pt-0', className)} {...props} />
))
CardContent.displayName = 'CardContent'

const CardFooter = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={clsx('flex items-center pt-6', className)}
    {...props}
  />
))
CardFooter.displayName = 'CardFooter'

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
