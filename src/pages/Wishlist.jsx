import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiTrash2, FiArrowRight, FiLoader, FiAlertTriangle } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useCars } from '../context/CarsContext';
import CarCard from '../components/cars/CarCard';

// ── Confirm Dialog ────────────────────────────────────────────────────────────
const ConfirmDialog = ({ onConfirm, onCancel }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-dark-secondary border border-white/10 rounded-2xl p-7 max-w-sm w-full shadow-2xl"
      >
        <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
          <FiAlertTriangle className="text-red-400" size={26} />
        </div>
        <h3 className="text-white font-heading font-bold text-xl text-center mb-2">Clear Wishlist?</h3>
        <p className="text-text-secondary text-sm text-center leading-relaxed mb-7">
          This will remove all saved cars from your wishlist. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl border border-white/10 text-text-secondary hover:text-white hover:border-white/20 transition-all duration-200 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-red-500/80 hover:bg-red-500 text-white transition-all duration-200 text-sm font-bold"
          >
            Yes, Clear All
          </button>
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

// ═════════════════════════════════════════════════════════════════════════════
const Wishlist = () => {
  const { wishlistIds, wishlistCount, clearWishlist } = useWishlist();
  const { cars, loading } = useCars();
  const [showConfirm, setShowConfirm] = useState(false);

  const wishlistCars = useMemo(() => {
    if (!cars.length) return [];
    return wishlistIds.map((id) => cars.find((c) => c.id === id)).filter(Boolean);
  }, [wishlistIds, cars]);

  const handleClear = () => {
    clearWishlist();
    setShowConfirm(false);
  };

  return (
    <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">

      {/* Confirm Dialog */}
      {showConfirm && (
        <ConfirmDialog onConfirm={handleClear} onCancel={() => setShowConfirm(false)} />
      )}

      {/* ===== HEADER ===== */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-10 flex-wrap gap-4"
      >
        <div>
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-1">Your</p>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white flex items-center gap-3">
            Wishlist
            {wishlistCount > 0 && (
              <span className="text-xl bg-primary/20 text-primary border border-primary/30 rounded-full px-3 py-1">
                {wishlistCount}
              </span>
            )}
          </h1>
        </div>

        {wishlistCount > 0 && (
          <button
            onClick={() => setShowConfirm(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 hover:border-red-500/50 hover:text-red-400 text-text-secondary transition-all duration-300 text-sm"
          >
            <FiTrash2 size={16} />
            Clear All
          </button>
        )}
      </motion.div>

      {/* ===== LOADING STATE ===== */}
      {loading && (
        <div className="flex flex-col items-center justify-center gap-4 py-32">
          <FiLoader className="animate-spin text-primary" size={40} />
          <p className="text-text-secondary">Loading saved cars...</p>
        </div>
      )}

      {/* ===== EMPTY STATE ===== */}
      {!loading && wishlistCount === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center justify-center gap-6 py-28 text-center"
        >
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-dark-secondary border border-white/5 flex items-center justify-center">
              <FiHeart className="text-white/20" size={52} />
            </div>
            <span className="absolute -top-1 -right-1 text-2xl animate-bounce">💔</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading text-white mb-3">No saved cars yet</h2>
            <p className="text-text-secondary max-w-sm mx-auto leading-relaxed">
              Browse our fleet and tap the <span className="text-primary">❤</span> on any car to save it here for later.
            </p>
          </div>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-dark font-semibold px-7 py-3.5 rounded-xl transition-colors duration-300"
          >
            Browse Fleet
            <FiArrowRight size={18} />
          </Link>
        </motion.div>
      )}

      {/* ===== CARS GRID ===== */}
      {!loading && wishlistCars.length > 0 && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {wishlistCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default Wishlist;
