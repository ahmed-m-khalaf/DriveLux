import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCars } from '../context/CarsContext';
import { useCompare } from '../context/CompareContext';
import { formatCurrency } from '../utils/calculatePrice';
import {
  FiColumns,
  FiX,
  FiPlus,
  FiUsers,
  FiZap,
  FiDroplet,
  FiSettings,
  FiCalendar,
  FiStar,
  FiDollarSign,
  FiLoader,
  FiAlertTriangle,
} from 'react-icons/fi';

// ── Confirm Dialog ────────────────────────────────────────────────────────────
const ClearConfirmDialog = ({ onConfirm, onCancel }) => (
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
      <h3 className="text-white font-heading font-bold text-xl text-center mb-2">Clear Comparison?</h3>
      <p className="text-text-secondary text-sm text-center leading-relaxed mb-7">
        This will remove all cars from your comparison. You can re-add them from the fleet.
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
);

// ── Spec rows definition ──────────────────────────────────────────────────────
const SPEC_ROWS = [
  { key: 'price', label: 'Price / Day', icon: FiDollarSign, format: (v) => formatCurrency(v) },
  { key: 'type', label: 'Category', icon: FiColumns, format: (v) => v },
  { key: 'seats', label: 'Seats', icon: FiUsers, format: (v) => `${v} seats` },
  { key: 'acceleration', label: '0-100 km/h', icon: FiZap, format: (v) => v },
  { key: 'fuel', label: 'Fuel Type', icon: FiDroplet, format: (v) => v },
  { key: 'transmission', label: 'Transmission', icon: FiSettings, format: (v) => v || 'Automatic' },
  { key: 'year', label: 'Year', icon: FiCalendar, format: (v) => v || '2024' },
  { key: 'rating', label: 'Rating', icon: FiStar, format: (v) => `⭐ ${v || '4.9'}` },
];

// ── Empty slot placeholder ────────────────────────────────────────────────────
const EmptySlot = () => (
  <div className="flex flex-col items-center justify-center gap-3 h-full min-h-[220px] border-2 border-dashed border-white/10 rounded-2xl p-6 text-center">
    <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center">
      <FiPlus className="text-text-secondary" size={22} />
    </div>
    <p className="text-text-secondary text-sm">Add a car to compare</p>
    <Link
      to="/fleet"
      className="text-primary text-sm font-medium hover:underline"
    >
      Browse Fleet →
    </Link>
  </div>
);

// ── Compare Page ──────────────────────────────────────────────────────────────
const Compare = () => {
  const { cars, loading } = useCars();
  const { compareIds, removeFromCompare, clearCompare, maxCompare } = useCompare();
  const [showConfirm, setShowConfirm] = useState(false);

  // Resolve car objects from IDs
  const selectedCars = useMemo(
    () => compareIds.map((id) => cars.find((c) => c.id === id)).filter(Boolean),
    [compareIds, cars]
  );

  // Build placeholder slots (always show maxCompare columns)
  const slots = Array.from({ length: maxCompare }, (_, i) => selectedCars[i] ?? null);

  const hasCars = selectedCars.length > 0;
  const handleClear = () => { clearCompare(); setShowConfirm(false); };

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <FiLoader className="animate-spin text-primary" size={40} />
        <p className="text-text-secondary">Loading vehicles...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
      {/* Confirm Dialog */}
      <AnimatePresence>
        {showConfirm && (
          <ClearConfirmDialog onConfirm={handleClear} onCancel={() => setShowConfirm(false)} />
        )}
      </AnimatePresence>


      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
      >
        <div>
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-1">Side by Side</p>
          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Compare <span className="text-primary">Vehicles</span>
          </h1>
          <p className="text-text-secondary text-sm mt-2">
            Select up to {maxCompare} cars from the fleet to compare specs
          </p>
        </div>

        {/* Counter badge + clear */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm text-text-secondary">
            <span className="text-primary font-bold text-lg">{selectedCars.length}</span>
            /{maxCompare} selected
          </span>
          {hasCars && (
            <button
              onClick={() => setShowConfirm(true)}
              className="text-sm text-text-secondary hover:text-red-400 transition-colors duration-200 border border-white/10 hover:border-red-400/40 px-4 py-2 rounded-xl"
            >
              Clear All
            </button>
          )}
          <Link
            to="/fleet"
            className="text-sm bg-primary hover:bg-primary-hover text-dark font-semibold px-4 py-2 rounded-xl transition-colors duration-300"
          >
            + Add Cars
          </Link>
        </div>
      </motion.div>

      {/* ── Empty State ── */}
      {!hasCars && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center gap-6 py-24 text-center"
        >
          <div className="w-24 h-24 rounded-full bg-dark-secondary border border-white/5 flex items-center justify-center">
            <FiColumns className="text-primary" size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading text-white mb-2">No Cars Selected</h2>
            <p className="text-text-secondary max-w-sm">
              Use the <span className="text-amber-400">⚡ compare button</span> on any car card in the Fleet to start comparing.
            </p>
          </div>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-dark font-bold px-6 py-3 rounded-xl transition-colors duration-300"
          >
            <FiPlus size={18} /> Browse Fleet
          </Link>
        </motion.div>
      )}

      {/* ── Comparison Table ── */}
      {hasCars && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto"
        >
          <div
            className="grid gap-4 min-w-[600px]"
            style={{ gridTemplateColumns: `180px repeat(${maxCompare}, 1fr)` }}
          >

            {/* ── CAR HEADER ROW ── */}
            {/* Empty label cell */}
            <div />

            {/* Car cards + empty slots */}
            {slots.map((car, idx) =>
              car ? (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-dark-secondary border border-white/5 rounded-2xl overflow-hidden relative"
                >
                  {/* Remove button */}
                  <button
                    onClick={() => removeFromCompare(car.id)}
                    className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/60 hover:bg-red-500/80 text-white flex items-center justify-center transition-all duration-200"
                    title="Remove"
                  >
                    <FiX size={14} />
                  </button>

                  {/* Image */}
                  <div className="relative aspect-video">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.name}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-primary/90 text-dark text-xs font-bold px-2 py-0.5 rounded-full">
                      {car.type}
                    </span>
                  </div>

                  {/* Name + Price */}
                  <div className="p-4">
                    <p className="text-text-secondary text-xs uppercase tracking-wide">{car.brand}</p>
                    <h3 className="text-white font-bold font-heading text-base leading-tight mb-2">{car.name}</h3>
                    <p className="text-primary font-bold text-xl">{formatCurrency(car.price)}<span className="text-text-secondary text-xs font-normal">/day</span></p>

                    <Link
                      to={`/booking/${car.id}`}
                      className="mt-3 block w-full text-center bg-primary hover:bg-primary-hover text-dark text-sm font-bold py-2 rounded-xl transition-colors duration-300"
                    >
                      Book Now
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <div key={`empty-${idx}`}>
                  <EmptySlot />
                </div>
              )
            )}

            {/* ── SPEC ROWS ── */}
            {SPEC_ROWS.map(({ key, label, icon: Icon, format }, rowIdx) => (
              <>
                {/* Row Label */}
                <div
                  key={`label-${key}`}
                  className={`flex items-center gap-2 px-3 py-4 ${rowIdx % 2 === 0 ? 'bg-dark-secondary/40' : ''} rounded-xl`}
                >
                  <Icon className="text-primary shrink-0" size={15} />
                  <span className="text-text-secondary text-sm font-medium">{label}</span>
                </div>

                {/* Value cells */}
                {slots.map((car, colIdx) => {
                  const rawVal = car?.[key];
                  const displayVal = car ? format(rawVal) : '—';

                  // Highlight best value for price (lowest) and rating (highest)
                  const allVals = selectedCars.map((c) => Number(c[key]));
                  const isValidNum = !isNaN(Number(rawVal));
                  const isBestPrice = key === 'price' && isValidNum && Number(rawVal) === Math.min(...allVals);
                  const isBestRating = key === 'rating' && isValidNum && Number(rawVal) === Math.max(...allVals);
                  const highlight = isBestPrice || isBestRating;

                  return (
                    <div
                      key={`${key}-${colIdx}`}
                      className={`flex items-center justify-center px-3 py-4 rounded-xl text-sm font-semibold text-center
                        ${rowIdx % 2 === 0 ? 'bg-dark-secondary/40' : ''}
                        ${highlight ? 'text-primary' : 'text-white'}
                      `}
                    >
                      {displayVal}
                      {highlight && (
                        <span className="ml-1 text-xs text-primary/70">
                          {isBestPrice ? '✓ Best' : '✓ Top'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Compare;
