import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import {
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiStar,
  FiLoader,
  FiRefreshCw,
} from 'react-icons/fi';
import { useBooking } from '../context/BookingContext';
import { formatDate, getBookingStatus, getBookingProgress, getTodayStr } from '../utils/dateHelpers';
import { formatCurrency } from '../utils/calculatePrice';
import { BOOKING_STATUS, STATUS_CONFIG, FILTER_TABS } from '../constants/bookingConstants';

// ─── حالة التاريخ الحالي (بتتحدث كل ساعة عشان الحالات تتغير تلقائياً) ────────
function useLiveDate() {
  const [today, setToday] = useState(getTodayStr());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = getTodayStr();
      if (now !== today) setToday(now);
    }, 60 * 60 * 1000); // كل ساعة

    return () => clearInterval(interval);
  }, [today]);

  return today;
}

// ─── Status Badge ────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG[BOOKING_STATUS.UPCOMING];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.color} ${cfg.border} border`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

// ─── Progress Bar ────────────────────────────────────────────────────────────
const ProgressBar = ({ pickupDate, returnDate }) => {
  const progress = getBookingProgress(pickupDate, returnDate);
  if (!progress) return null;

  return (
    <div className="mt-3 space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-text-secondary">
          Day {progress.elapsed} of {progress.total}
        </span>
        <span className="text-emerald-400 font-medium">{progress.percent}%</span>
      </div>
      <div className="h-1.5 bg-dark rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress.percent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
        />
      </div>
      <p className="text-xs text-text-secondary">
        {progress.remaining} day{progress.remaining !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
};

// ─── Star Rating ─────────────────────────────────────────────────────────────
const StarRating = ({ rating, onRate, size = 20 }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        onClick={() => onRate(star)}
        className={`transition-all duration-200 hover:scale-125 ${star <= rating ? 'text-primary' : 'text-white/20 hover:text-primary/50'
          }`}
      >
        <FiStar size={size} fill={star <= rating ? 'currentColor' : 'none'} />
      </button>
    ))}
  </div>
);

// ─── Rating Modal ────────────────────────────────────────────────────────────
const RatingModal = ({ booking, onClose, onSubmit }) => {
  const [rating, setRating] = useState(booking.rating || 0);
  const [review, setReview] = useState(booking.review || '');

  const handleSubmit = () => {
    onSubmit(booking.id, rating, review);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-dark-secondary border border-white/10 rounded-2xl p-6 w-full max-w-md space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center">
          <h3 className="text-xl font-bold font-heading text-white">Rate Your Experience</h3>
          <p className="text-text-secondary text-sm mt-1">{booking.carName}</p>
        </div>

        {/* Stars */}
        <div className="flex justify-center">
          <StarRating rating={rating} onRate={setRating} size={32} />
        </div>

        {/* Review */}
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Share your experience... (optional)"
          rows={3}
          className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-white placeholder-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 resize-none transition-all duration-300"
        />

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-text-secondary hover:text-white hover:border-white/20 transition-all duration-300 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${rating > 0
              ? 'bg-primary hover:bg-primary-hover text-dark'
              : 'bg-dark text-text-secondary cursor-not-allowed border border-white/10'
              }`}
          >
            Submit Rating
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Cancel Confirm Dialog ───────────────────────────────────────────────────
const CancelDialog = ({ booking, onConfirm, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="bg-dark-secondary border border-white/10 rounded-2xl p-6 w-full max-w-sm space-y-5"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto mb-4">
          <FiXCircle className="text-red-400" size={32} />
        </div>
        <h3 className="text-xl font-bold font-heading text-white">Cancel Booking?</h3>
        <p className="text-text-secondary text-sm mt-2">
          Are you sure you want to cancel your <span className="text-white font-medium">{booking.carName}</span> reservation?
        </p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-text-secondary hover:text-white hover:border-white/20 transition-all duration-300 text-sm font-medium"
        >
          Keep Booking
        </button>
        <button
          onClick={() => onConfirm(booking.id)}
          className="flex-1 px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-semibold text-sm transition-all duration-300"
        >
          Yes, Cancel
        </button>
      </div>
    </motion.div>
  </motion.div>
);

// ─── Stat Card ───────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="bg-dark-secondary border border-white/5 rounded-2xl p-5 flex items-center gap-4"
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon size={22} />
    </div>
    <div>
      <p className="text-text-secondary text-xs uppercase tracking-wide">{label}</p>
      <p className="text-white text-xl font-bold font-heading">{value}</p>
    </div>
  </motion.div>
);

// ─── Booking Card ────────────────────────────────────────────────────────────
const BookingCard = ({ booking, onCancel, onRate, index }) => {
  const status = booking.computedStatus;
  const isUpcoming = status === BOOKING_STATUS.UPCOMING;
  const isCompleted = status === BOOKING_STATUS.COMPLETED;
  const isActive = status === BOOKING_STATUS.ACTIVE;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="bg-dark-secondary border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300 group"
    >
      {/* Car Image + Status */}
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <img
            src={booking.carImage}
            alt={booking.carName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="absolute top-3 right-3">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Car Info */}
        <div>
          <p className="text-text-secondary text-xs uppercase tracking-widest">{booking.carBrand}</p>
          <h3 className="text-white font-bold font-heading text-lg">{booking.carName}</h3>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <p className="text-text-secondary text-xs uppercase tracking-wide">Pickup</p>
            <div className="flex items-center gap-1.5 text-white text-sm">
              <FiCalendar size={13} className="text-primary" />
              {formatDate(booking.pickupDate)}
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-text-secondary text-xs uppercase tracking-wide">Return</p>
            <div className="flex items-center gap-1.5 text-white text-sm">
              <FiCalendar size={13} className="text-primary" />
              {formatDate(booking.returnDate)}
            </div>
          </div>
        </div>

        {/* Progress Bar — Active bookings only */}
        {isActive && (
          <ProgressBar pickupDate={booking.pickupDate} returnDate={booking.returnDate} />
        )}

        {/* Rating display — if already rated */}
        {isCompleted && booking.rating && (
          <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-3 py-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <FiStar
                  key={s}
                  size={14}
                  className={s <= booking.rating ? 'text-primary' : 'text-white/20'}
                  fill={s <= booking.rating ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            {booking.review && (
              <p className="text-text-secondary text-xs truncate ml-1">"{booking.review}"</p>
            )}
          </div>
        )}

        {/* Price + Days */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-text-secondary text-sm">
            <FiClock size={14} />
            {booking.days} day{booking.days > 1 ? 's' : ''}
          </div>
          <div className="text-primary font-bold text-lg">
            {formatCurrency(booking.total)}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">

          {/* Cancel — Upcoming only */}
          {isUpcoming && (
            <button
              onClick={() => onCancel(booking)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:border-red-500/50 text-text-secondary hover:text-red-400 transition-all duration-300 text-sm font-medium"
            >
              <FiXCircle size={15} />
              Cancel
            </button>
          )}

          {/* Book Again — Completed only */}
          {isCompleted && (
            <Link
              to={`/booking/${booking.carId}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 hover:border-primary/40 transition-all duration-300 text-sm font-semibold"
            >
              <FiRefreshCw size={15} />
              Book Again
            </Link>
          )}

          {/* Rate — Completed + not rated yet */}
          {isCompleted && !booking.rating && (
            <button
              onClick={() => onRate(booking)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-primary/20 hover:border-primary/40 text-primary hover:bg-primary/10 transition-all duration-300 text-sm font-medium"
            >
              <FiStar size={15} />
              Rate
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN DASHBOARD PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const Dashboard = () => {
  const { bookings, cancelBooking, rateBooking } = useBooking();
  const liveDate = useLiveDate(); // eslint-disable-line no-unused-vars

  const [activeFilter, setActiveFilter] = useState('all');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [ratingTarget, setRatingTarget] = useState(null);

  // ── حساب الحالة لكل حجز تلقائياً ──────────────────────────────────────────
  const enrichedBookings = useMemo(() => {
    return bookings.map((b) => ({
      ...b,
      computedStatus: getBookingStatus(b.pickupDate, b.returnDate, b.status),
    }));
  }, [bookings]);

  // ── فلترة حسب التاب المختار ────────────────────────────────────────────────
  const filteredBookings = useMemo(() => {
    if (activeFilter === 'all') return enrichedBookings;
    return enrichedBookings.filter(
      (b) => b.computedStatus.toLowerCase() === activeFilter
    );
  }, [enrichedBookings, activeFilter]);

  // ── ترتيب من الأحدث للأقدم ─────────────────────────────────────────────────
  const sortedBookings = useMemo(() => {
    return [...filteredBookings].sort(
      (a, b) => new Date(b.pickupDate) - new Date(a.pickupDate)
    );
  }, [filteredBookings]);

  // ── إحصائيات ──────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const nonCancelled = enrichedBookings.filter(
      (b) => b.computedStatus !== BOOKING_STATUS.CANCELLED
    );
    return {
      total: bookings.length,
      totalSpent: nonCancelled.reduce((sum, b) => sum + (b.total || 0), 0),
      active: enrichedBookings.filter((b) => b.computedStatus === BOOKING_STATUS.ACTIVE).length,
      completed: enrichedBookings.filter((b) => b.computedStatus === BOOKING_STATUS.COMPLETED).length,
    };
  }, [bookings, enrichedBookings]);

  // ── عدد كل فئة (للـ tab counters) ─────────────────────────────────────────
  const counts = useMemo(() => {
    const c = { all: bookings.length };
    FILTER_TABS.slice(1).forEach((tab) => {
      c[tab.key] = enrichedBookings.filter(
        (b) => b.computedStatus.toLowerCase() === tab.key
      ).length;
    });
    return c;
  }, [bookings, enrichedBookings]);

  // ── Cancel handler ─────────────────────────────────────────────────────────
  const handleCancelConfirm = useCallback(
    (bookingId) => {
      cancelBooking(bookingId);
      setCancelTarget(null);
    },
    [cancelBooking]
  );

  // ── Rate handler ────────────────────────────────────────────────────────────
  const handleRateSubmit = useCallback(
    (bookingId, rating, review) => {
      rateBooking(bookingId, rating, review);
      setRatingTarget(null);
    },
    [rateBooking]
  );

  // ── No bookings at all ────────────────────────────────────────────────────
  const isEmpty = bookings.length === 0;
  const isFilterEmpty = sortedBookings.length === 0 && !isEmpty;

  return (
    <>
      {/* Modals */}
      <AnimatePresence>
        {cancelTarget && (
          <CancelDialog
            booking={cancelTarget}
            onConfirm={handleCancelConfirm}
            onClose={() => setCancelTarget(null)}
          />
        )}
        {ratingTarget && (
          <RatingModal
            booking={ratingTarget}
            onClose={() => setRatingTarget(null)}
            onSubmit={handleRateSubmit}
          />
        )}
      </AnimatePresence>

      <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">

        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-1">Your</p>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white flex items-center gap-3">
            Dashboard
            {bookings.length > 0 && (
              <span className="text-xl bg-primary/20 text-primary border border-primary/30 rounded-full px-3 py-1">
                {bookings.length}
              </span>
            )}
          </h1>
        </motion.div>

        {/* ===== EMPTY STATE (no bookings at all) ===== */}
        {isEmpty && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center gap-6 py-28 text-center"
          >
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-dark-secondary border border-white/5 flex items-center justify-center">
                <FiCalendar className="text-white/20" size={52} />
              </div>
              <span className="absolute -top-1 -right-1 text-2xl animate-bounce">📋</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading text-white mb-3">No bookings yet</h2>
              <p className="text-text-secondary max-w-sm mx-auto leading-relaxed">
                Browse our premium fleet and book your dream car for an unforgettable experience.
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

        {/* ===== STATS + CONTENT (when bookings exist) ===== */}
        {!isEmpty && (
          <>
            {/* ── Stats Bar ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                icon={FiCalendar}
                label="Total Bookings"
                value={stats.total}
                color="bg-blue-500/15 text-blue-400"
                delay={0}
              />
              <StatCard
                icon={FiDollarSign}
                label="Total Spent"
                value={formatCurrency(stats.totalSpent)}
                color="bg-primary/15 text-primary"
                delay={0.05}
              />
              <StatCard
                icon={FiTruck}
                label="Active Rentals"
                value={stats.active}
                color="bg-emerald-500/15 text-emerald-400"
                delay={0.1}
              />
              <StatCard
                icon={FiCheckCircle}
                label="Completed"
                value={stats.completed}
                color="bg-purple-500/15 text-purple-400"
                delay={0.15}
              />
            </div>

            {/* ── Filter Tabs ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeFilter === tab.key
                    ? 'bg-primary text-dark'
                    : 'bg-dark-secondary border border-white/5 text-text-secondary hover:text-white hover:border-white/15'
                    }`}
                >
                  {tab.label}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-md ${activeFilter === tab.key
                      ? 'bg-dark/20 text-dark'
                      : 'bg-white/5 text-text-secondary'
                      }`}
                  >
                    {counts[tab.key] || 0}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* ── Filter Empty State ── */}
            {isFilterEmpty && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-20 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-dark-secondary border border-white/5 flex items-center justify-center">
                  <FiLoader className="text-white/20" size={36} />
                </div>
                <p className="text-text-secondary">
                  No <span className="text-white font-medium">{activeFilter}</span> bookings found
                </p>
              </motion.div>
            )}

            {/* ── Booking Cards Grid ── */}
            <AnimatePresence mode="popLayout">
              {sortedBookings.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {sortedBookings.map((booking, i) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      onCancel={setCancelTarget}
                      onRate={setRatingTarget}
                      index={i}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </>
  );
};

export default Dashboard;
