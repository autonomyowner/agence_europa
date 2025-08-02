import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Bed, Bath, Square, Star, Eye } from 'lucide-react'

const Properties = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', name: 'All Properties' },
    { id: 'apartments', name: 'Apartments' },
    { id: 'villas', name: 'Villas' },
    { id: 'penthouses', name: 'Penthouses' },
    { id: 'investment', name: 'Investment' }
  ]

  const properties = [
    {
      id: 1,
      title: 'Luxury Penthouse in Paris',
      location: 'Champs-Élysées, Paris',
      price: '€2,500,000',
      type: 'penthouses',
      beds: 4,
      baths: 3,
      sqft: 280,
      rating: 4.9,
      views: 156,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      featured: true,
      scarcity: 'Only 2 units left',
      roi: '15% annual return'
    },
    {
      id: 2,
      title: 'Mediterranean Villa',
      location: 'Costa del Sol, Spain',
      price: '€1,800,000',
      type: 'villas',
      beds: 5,
      baths: 4,
      sqft: 350,
      rating: 4.8,
      views: 203,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      featured: false,
      scarcity: 'Last available in complex',
      roi: '12% annual return'
    },
    {
      id: 3,
      title: 'Modern Apartment',
      location: 'Kreuzberg, Berlin',
      price: '€850,000',
      type: 'apartments',
      beds: 3,
      baths: 2,
      sqft: 120,
      rating: 4.7,
      views: 89,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
      featured: false,
      scarcity: '3 other families viewing',
      roi: '8% annual return'
    },
    {
      id: 4,
      title: 'Investment Portfolio',
      location: 'Multiple Locations',
      price: '€3,200,000',
      type: 'investment',
      beds: 12,
      baths: 8,
      sqft: 1200,
      rating: 4.9,
      views: 312,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      featured: true,
      scarcity: 'Limited time offer',
      roi: '18% annual return'
    },
    {
      id: 5,
      title: 'Luxury Villa',
      location: 'Tuscany, Italy',
      price: '€2,100,000',
      type: 'villas',
      beds: 6,
      baths: 5,
      sqft: 450,
      rating: 4.9,
      views: 178,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      featured: false,
      scarcity: 'Exclusive listing',
      roi: '14% annual return'
    },
    {
      id: 6,
      title: 'Premium Apartment',
      location: 'Mayfair, London',
      price: '€1,950,000',
      type: 'apartments',
      beds: 3,
      baths: 2,
      sqft: 180,
      rating: 4.8,
      views: 145,
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop',
      featured: true,
      scarcity: 'Under contract - act fast',
      roi: '10% annual return'
    }
  ]

  const filteredProperties = properties.filter(property => 
    activeFilter === 'all' || property.type === activeFilter
  )

  return (
    <section id="properties" className="py-20 relative">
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
            <span className="gradient-text"> Properties</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Discover our exclusive collection of luxury properties across Europe&apos;s most prestigious locations. 
            Each property is carefully selected for its investment potential and lifestyle appeal.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'glass bg-gradient-to-r from-europa-primary to-europa-secondary'
                  : 'glass-button'
              }`}
            >
              {filter.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className="glass-card group cursor-pointer overflow-hidden"
            >
              {/* Property Image */}
              <div className="relative h-64 mb-6 overflow-hidden rounded-xl">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Featured Badge */}
                {property.featured && (
                  <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs font-medium text-europa-accent">
                    Featured
                  </div>
                )}

                {/* Scarcity Badge */}
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs font-medium text-red-400">
                  {property.scarcity}
                </div>

                {/* ROI Badge */}
                <div className="absolute bottom-4 left-4 glass px-3 py-1 rounded-full text-xs font-medium text-green-400">
                  {property.roi}
                </div>
              </div>

              {/* Property Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{property.title}</h3>
                  <div className="flex items-center text-white/70 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {property.location}
                  </div>
                </div>

                {/* Property Stats */}
                <div className="flex items-center justify-between text-sm text-white/70">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Bed className="w-4 h-4 mr-1" />
                      {property.beds}
                    </div>
                    <div className="flex items-center">
                      <Bath className="w-4 h-4 mr-1" />
                      {property.baths}
                    </div>
                    <div className="flex items-center">
                      <Square className="w-4 h-4 mr-1" />
                      {property.sqft}m²
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400" />
                    {property.rating}
                  </div>
                </div>

                {/* Price and Views */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold gradient-text">{property.price}</div>
                  <div className="flex items-center text-white/60 text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    {property.views} views
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary"
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-button bg-gradient-to-r from-europa-primary to-europa-secondary hover:from-europa-secondary hover:to-europa-primary text-lg px-8 py-4"
          >
            View All Properties
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Properties 