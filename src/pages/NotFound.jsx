import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { FiHome, FiArrowLeft } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 flex flex-col items-center justify-center text-center">

      {/* Animated 404 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
        className="relative mb-8"
      >
        <h1 className="text-[10rem] sm:text-[14rem] font-bold font-heading text-primary/10 leading-none select-none">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          >
            <span className="text-6xl">🚗</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4 mb-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
          Road Not <span className="text-primary">Found</span>
        </h2>
        <p className="text-text-secondary text-lg max-w-md mx-auto leading-relaxed">
          Looks like this route doesn't exist in our fleet.
          Let's get you back on track.
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="flex flex-wrap gap-4 justify-center"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-dark font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 hover:shadow-[0_5px_30px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95"
        >
          <FiHome size={18} />
          Back to Home
        </Link>
        <Link
          to="/fleet"
          className="inline-flex items-center gap-2 bg-dark-secondary border border-white/10 hover:border-primary/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300"
        >
          <FiArrowLeft size={18} />
          Browse Fleet
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
