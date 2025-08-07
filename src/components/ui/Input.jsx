import { forwardRef, useState } from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { Eye, EyeOff, Search, AlertCircle } from 'lucide-react'

const inputVariants = {
  base: 'form-input w-full transition-all duration-300 placeholder:text-white/50',
  
  sizes: {
    sm: 'px-3 py-2 text-sm rounded-lg',
    md: 'px-4 py-3 text-base rounded-xl',
    lg: 'px-6 py-4 text-lg rounded-2xl',
  },
  
  variants: {
    default: 'border-white/20 focus:border-europa-500',
    error: 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
    success: 'border-green-400 focus:border-green-500 focus:ring-green-500/20',
  }
}

const Input = forwardRef(({ 
  className, 
  type = 'text',
  size = 'md',
  variant = 'default',
  error,
  success,
  icon: Icon,
  rightIcon: RightIcon,
  placeholder,
  ...props 
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const [focused, setFocused] = useState(false)
  
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type
  
  const currentVariant = error ? 'error' : success ? 'success' : variant

  return (
    <div className="relative">
      {/* Icon */}
      {Icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50">
          <Icon className="w-5 h-5" />
        </div>
      )}
      
      {/* Input */}
      <motion.input
        ref={ref}
        type={inputType}
        className={clsx(
          inputVariants.base,
          inputVariants.sizes[size],
          inputVariants.variants[currentVariant],
          Icon && 'pl-10',
          (RightIcon || isPassword) && 'pr-10',
          className
        )}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        whileFocus={{ scale: 1.01 }}
        {...props}
      />
      
      {/* Right Icon or Password Toggle */}
      {(RightIcon || isPassword) && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-white/50 hover:text-white transition-colors duration-200"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          ) : RightIcon ? (
            <RightIcon className="w-5 h-5 text-white/50" />
          ) : null}
        </div>
      )}
      
      {/* Focus ring */}
      {focused && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-europa-500/50 pointer-events-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        />
      )}
      
      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mt-2 text-red-400 text-sm"
        >
          <AlertCircle className="w-4 h-4 mr-1" />
          {error}
        </motion.div>
      )}
      
      {/* Success message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mt-2 text-green-400 text-sm"
        >
          {success}
        </motion.div>
      )}
    </div>
  )
})

Input.displayName = 'Input'

// Search Input Component
const SearchInput = forwardRef(({ placeholder = 'Search...', ...props }, ref) => (
  <Input
    ref={ref}
    type="search"
    icon={Search}
    placeholder={placeholder}
    {...props}
  />
))

SearchInput.displayName = 'SearchInput'

export { Input, SearchInput }
