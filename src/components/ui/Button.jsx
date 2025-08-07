import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { Loader2 } from 'lucide-react'

const buttonVariants = {
  // Base styles
  base: 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus-ring disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden',
  
  // Sizes
  sizes: {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-2xl',
    xl: 'px-10 py-5 text-xl rounded-2xl',
  },
  
  // Variants
  variants: {
    primary: 'premium-button text-white shadow-glow',
    secondary: 'glass-button text-white hover:bg-white/20',
    outline: 'premium-button-outline',
    ghost: 'text-white hover:bg-white/10 rounded-xl',
    gradient: 'bg-gradient-to-r from-europa-500 via-europa-secondary-500 to-europa-accent-500 text-white shadow-glow-lg hover:shadow-glow-lg hover:scale-105',
    glass: 'glass-strong text-white hover:bg-white/20 hover:scale-105',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg',
    success: 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg',
  }
}

const Button = forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  children, 
  disabled,
  ...props 
}, ref) => {
  const isDisabled = disabled || loading

  return (
    <motion.button
      ref={ref}
      className={clsx(
        buttonVariants.base,
        buttonVariants.sizes[size],
        buttonVariants.variants[variant],
        className
      )}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      {...props}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 -top-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 transform -skew-x-12" />
      
      {loading && (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      )}
      
      {children}
    </motion.button>
  )
})

Button.displayName = 'Button'

export default Button
