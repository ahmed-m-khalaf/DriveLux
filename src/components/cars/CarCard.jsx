import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FiUsers, FiZap, FiDroplet, FiHeart, FiColumns } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';

// Shimmer skeleton for image loading
const ImageSkeleton = () => (
  <div className="absolute inset-0 bg-dark-tertiary overflow-hidden">
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.4s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
  </div>
);

const CarCard = ({ car }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();
  const wished = isInWishlist(car.id);
  const comparing = isInCompare(car.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(car);
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(car);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      className="group bg-dark-secondary rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_0_1px_rgba(212,175,55,0.1)] transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-dark-tertiary">
        {!imgLoaded && <ImageSkeleton />}
        <img
          src={car.image}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <span className="absolute top-3 left-3 bg-primary/90 text-dark text-xs font-bold px-3 py-1 rounded-full">
          {car.type}
        </span>

        {/* Top-right action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {/* Wishlist Heart */}
          <motion.button
            onClick={handleWishlist}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            whileTap={{ scale: 0.85 }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${wished
                ? 'bg-primary text-dark shadow-lg shadow-primary/40'
                : 'bg-black/50 text-white hover:bg-primary/80 hover:text-dark'
              }`}
          >
            <FiHeart size={16} className={wished ? 'fill-current' : ''} />
          </motion.button>

          {/* Compare Button */}
          <motion.button
            onClick={handleCompare}
            aria-label={comparing ? 'Remove from compare' : 'Add to compare'}
            title={comparing ? 'Remove from compare' : 'Compare this car'}
            whileTap={{ scale: 0.85 }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${comparing
                ? 'bg-amber-500 text-dark shadow-lg shadow-amber-500/40'
                : 'bg-black/50 text-white hover:bg-amber-500/80 hover:text-dark'
              }`}
          >
            <FiColumns size={15} />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-text-secondary text-sm">{car.brand}</p>
            <h3 className="text-white text-xl font-semibold font-heading">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-primary text-2xl font-bold">${car.price}</p>
            <p className="text-text-secondary text-xs">/day</p>
          </div>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-5 mb-5 text-text-secondary text-sm">
          <span className="flex items-center gap-1.5">
            <FiUsers className="text-primary" size={15} />
            {car.seats}
          </span>
          <span className="flex items-center gap-1.5">
            <FiZap className="text-primary" size={15} />
            {car.acceleration}
          </span>
          <span className="flex items-center gap-1.5">
            <FiDroplet className="text-primary" size={15} />
            {car.fuel}
          </span>
        </div>

        {/* Action */}
        <Link
          to={`/fleet/${car.id}`}
          className="mt-auto block w-full text-center bg-dark-tertiary hover:bg-primary hover:text-dark text-white py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-[0_4px_16px_rgba(212,175,55,0.25)]"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default CarCard;
