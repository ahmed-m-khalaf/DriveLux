import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCars } from '../context/CarsContext';
import { useWishlist } from '../context/WishlistContext';
import CarCard from '../components/cars/CarCard';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import {
  FiArrowLeft,
  FiUsers,
  FiZap,
  FiDroplet,
  FiSettings,
  FiCheck,
  FiCalendar,
  FiShield,
  FiStar,
  FiLoader,
  FiAlertCircle,
  FiHeart,
} from 'react-icons/fi';

// ============ PREMIUM FEATURES ============
const premiumFeatures = [
  'Leather Interior',
  'Bluetooth & CarPlay',
  'Reverse Camera',
  'GPS Navigation',
  'Panoramic Sunroof',
  'Heated Seats',
  'Keyless Entry',
  'Adaptive Cruise Control',
];

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, loading, error, getCarById } = useCars();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [prevId, setPrevId] = useState(id);

  // Reset selected image when navigating to a different car
  if (prevId !== id) {
    setPrevId(id);
    setSelectedImage(0);
  }

  // Get car data
  const car = useMemo(() => {
    if (!loading && cars.length > 0) {
      return getCarById(id);
    }
    return null;
  }, [id, cars, loading, getCarById]);

  // Related cars: same type, exclude current, max 3
  const relatedCars = useMemo(() => {
    if (!car || cars.length === 0) return [];
    return cars
      .filter((c) => c.type === car.type && c.id !== car.id)
      .slice(0, 3);
  }, [car, cars]);

  // Gallery images (simulate multiple angles from single source)
  const galleryImages = useMemo(() => {
    if (!car) return [];
    // If car has a gallery array, use it; otherwise create from single image
    if (car.gallery && car.gallery.length > 0) return car.gallery;
    return [car.image];
  }, [car]);

  // ============ LOADING STATE ============
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <FiLoader className="animate-spin text-primary" size={40} />
        <p className="text-text-secondary">Loading vehicle details...</p>
      </div>
    );
  }

  // ============ ERROR / NOT FOUND STATE ============
  if (error || (!loading && !car)) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 rounded-full bg-dark-secondary flex items-center justify-center">
          <FiAlertCircle className="text-primary" size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold font-heading mb-2">Vehicle Not Found</h2>
          <p className="text-text-secondary mb-6">
            {error || "The car you're looking for doesn't exist or has been removed."}
          </p>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-dark font-semibold px-6 py-3 rounded-xl transition-colors duration-300"
          >
            <FiArrowLeft size={18} />
            Back to Fleet
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
      {/* ============ BACK BUTTON ============ */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/fleet"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors duration-300 mb-8 group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" size={18} />
          <span className="text-sm font-medium">Back to Fleet</span>
        </Link>
      </motion.div>

      {/* ============ MAIN CONTENT ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* ---------- LEFT: IMAGE GALLERY ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Main Image */}
          <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-dark-secondary border border-white/5">
            <img
              src={galleryImages[selectedImage]}
              alt={`${car.brand} ${car.name}`}
              className="w-full h-full object-cover"
            />
            {/* Type Badge */}
            <span className="absolute top-4 left-4 bg-primary/90 text-dark text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
              {car.type}
            </span>
          </div>

          {/* Thumbnails */}
          {galleryImages.length > 1 && (
            <div className="flex gap-3">
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-16/10 flex-1 rounded-xl overflow-hidden border-2 transition-all duration-300 ${selectedImage === index
                    ? 'border-primary opacity-100 scale-[1.02]'
                    : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                >
                  <img
                    src={img}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* ---------- RIGHT: CAR DETAILS ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col"
        >
          {/* Brand & Name */}
          <div className="mb-6">
            <p className="text-text-secondary text-sm uppercase tracking-widest mb-1">{car.brand}</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white leading-tight">
              {car.name}
            </h1>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-8">
            <span className="text-4xl sm:text-5xl font-bold text-primary">${car.price}</span>
            <span className="text-text-secondary text-lg">/day</span>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiUsers className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">Seats</p>
              <p className="text-white font-semibold text-lg">{car.seats || '4'}</p>
            </div>
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiZap className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">0-100 km/h</p>
              <p className="text-white font-semibold text-lg">{car.acceleration || '4.5s'}</p>
            </div>
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiDroplet className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">Fuel</p>
              <p className="text-white font-semibold text-lg">{car.fuel || 'Petrol'}</p>
            </div>
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiSettings className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">Transmission</p>
              <p className="text-white font-semibold text-lg">{car.transmission || 'Auto'}</p>
            </div>
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiCalendar className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">Year</p>
              <p className="text-white font-semibold text-lg">{car.year || '2024'}</p>
            </div>
            <div className="bg-dark-secondary rounded-xl p-4 border border-white/5 hover:border-primary/20 transition-colors duration-300">
              <FiStar className="text-primary mb-2" size={20} />
              <p className="text-text-secondary text-xs uppercase tracking-wide">Rating</p>
              <p className="text-white font-semibold text-lg">{car.rating || '4.9'}</p>
            </div>
          </div>

          {/* Description */}
          {car.description && (
            <div className="mb-8">
              <h3 className="text-white font-heading text-lg mb-3 border-l-2 border-primary pl-3">
                About This Vehicle
              </h3>
              <p className="text-text-secondary leading-relaxed text-sm">{car.description}</p>
            </div>
          )}

          {/* Premium Features */}
          <div className="mb-8">
            <h3 className="text-white font-heading text-lg mb-4 border-l-2 border-primary pl-3">
              Premium Features
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {premiumFeatures.map((feature, idx) => (
                <span key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
                  <FiCheck className="text-primary shrink-0" size={14} />
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Insurance Badge */}
          <div className="flex items-center gap-3 bg-dark-secondary rounded-xl p-4 border border-white/5 mb-8">
            <FiShield className="text-primary shrink-0" size={22} />
            <div>
              <p className="text-white text-sm font-semibold">Full Insurance Included</p>
              <p className="text-text-secondary text-xs">Comprehensive coverage at no extra cost</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-auto flex-wrap">
            <Link
              to={`/booking/${car.id}`}
              className="flex-1 text-center bg-primary hover:bg-primary-hover text-dark font-bold py-4 px-6 rounded-xl transition-colors duration-300 text-lg"
            >
              Book Now
            </Link>
            <button
              onClick={() => toggleWishlist(car)}
              className={`flex items-center gap-2 px-6 py-4 rounded-xl font-medium transition-all duration-300 border ${isInWishlist(car.id)
                  ? 'bg-primary text-dark border-primary shadow-lg shadow-primary/30'
                  : 'bg-dark-secondary border-white/10 hover:border-primary/40 text-white'
                }`}
            >
              <FiHeart size={18} className={isInWishlist(car.id) ? 'fill-current' : ''} />
              {isInWishlist(car.id) ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-4 bg-dark-secondary border border-white/10 hover:border-primary/40 text-white rounded-xl transition-all duration-300 font-medium"
            >
              Go Back
            </button>
          </div>
        </motion.div>
      </div>

      {/* ============ RELATED CARS ============ */}
      {relatedCars.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-24"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-10 bg-primary rounded-full" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Similar Vehicles
              </h2>
              <p className="text-text-secondary text-sm mt-1">
                More {car.type} options you might love
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCars.map((relatedCar) => (
              <CarCard key={relatedCar.id} car={relatedCar} />
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default CarDetails;
