import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useCars } from '../context/CarsContext';
import { useBooking } from '../context/BookingContext';
import ConfirmationModal from '../components/booking/ConfirmationModal';
import { calculatePrice, formatCurrency } from '../utils/calculatePrice';
import {
  getTodayStr,
  getMinReturnDate,
  isValidDateRange,
  isPastDate,
} from '../utils/dateHelpers';
import {
  FiArrowLeft,
  FiCalendar,
  FiUser,
  FiPhone,
  FiLoader,
  FiAlertCircle,
  FiShield,
  FiClock,
} from 'react-icons/fi';

// ─── Initial form state ─────────────────────────────────────────────────────
const INITIAL_FORM = {
  customerName: '',
  customerPhone: '',
  pickupDate: '',
  returnDate: '',
};

// ─── Input field component ───────────────────────────────────────────────────
const FormField = ({ label, icon: Icon, error, ...inputProps }) => (
  <div className="space-y-2">
    <label className="block text-text-secondary text-sm font-medium uppercase tracking-wide">
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">
          <Icon size={16} />
        </div>
      )}
      <input
        {...inputProps}
        className={`w-full bg-dark border rounded-xl px-4 py-3 text-white placeholder-text-secondary/50
          focus:outline-none focus:ring-2 transition-all duration-300
          ${Icon ? 'pl-11' : ''}
          ${error
            ? 'border-red-500/60 focus:ring-red-500/30'
            : 'border-white/10 focus:ring-primary/40 focus:border-primary/50 hover:border-white/20'
          }`}
      />
    </div>
    {error && (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-red-400 text-xs flex items-center gap-1"
      >
        <FiAlertCircle size={12} />
        {error}
      </motion.p>
    )}
  </div>
);

// ─── Price Row component ─────────────────────────────────────────────────────
const PriceRow = ({ label, value, highlight }) => (
  <div className={`flex justify-between items-center ${highlight ? 'pt-3 border-t border-white/10' : ''}`}>
    <span className={`text-sm ${highlight ? 'text-white font-semibold' : 'text-text-secondary'}`}>
      {label}
    </span>
    <span className={highlight ? 'text-2xl font-bold text-primary' : 'text-white font-medium text-sm'}>
      {value}
    </span>
  </div>
);

// ─── Main Booking Page ───────────────────────────────────────────────────────
const Booking = () => {
  const { id } = useParams();
  const { cars, loading, error, getCarById } = useCars();
  const { addBooking, isCarBooked } = useBooking();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const today = getTodayStr();

  // Get the car being booked
  const car = useMemo(() => {
    if (!loading && cars.length > 0) return getCarById(id);
    return null;
  }, [id, cars, loading, getCarById]);

  // Live price calculation
  const priceBreakdown = useMemo(
    () => calculatePrice(form.pickupDate, form.returnDate, car?.price),
    [form.pickupDate, form.returnDate, car?.price]
  );

  // ── Form change handler ────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      // Reset return date if pickup changes and return is now invalid
      if (name === 'pickupDate' && prev.returnDate && value >= prev.returnDate) {
        updated.returnDate = '';
      }
      return updated;
    });
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};

    if (!form.customerName.trim()) {
      newErrors.customerName = 'Full name is required';
    }
    if (!form.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]{7,}$/.test(form.customerPhone.trim())) {
      newErrors.customerPhone = 'Enter a valid phone number';
    }
    if (!form.pickupDate) {
      newErrors.pickupDate = 'Pickup date is required';
    } else if (isPastDate(form.pickupDate)) {
      newErrors.pickupDate = 'Pickup date cannot be in the past';
    }
    if (!form.returnDate) {
      newErrors.returnDate = 'Return date is required';
    } else if (!isValidDateRange(form.pickupDate, form.returnDate)) {
      newErrors.returnDate = 'Return date must be after pickup date';
    }

    // Overlap check
    if (
      !newErrors.pickupDate &&
      !newErrors.returnDate &&
      isCarBooked(car?.id, form.pickupDate, form.returnDate)
    ) {
      newErrors.returnDate = 'This car is already booked for the selected period';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || !car || !priceBreakdown) return;

    setIsSubmitting(true);

    // Simulate brief async processing for UX
    await new Promise((res) => setTimeout(res, 800));

    const bookingData = {
      carId: car.id,
      carName: car.name,
      carBrand: car.brand,
      carImage: car.image,
      pricePerDay: car.price,
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      pickupDate: form.pickupDate,
      returnDate: form.returnDate,
      days: priceBreakdown.days,
      subtotal: priceBreakdown.subtotal,
      tax: priceBreakdown.tax,
      total: priceBreakdown.total,
    };

    const result = addBooking(bookingData);

    setIsSubmitting(false);

    if (result.success) {
      setConfirmedBooking({ ...bookingData, id: `booking_${Date.now()}` });
      setForm(INITIAL_FORM);
    }
  };

  // ── Derived: is form submittable? ──────────────────────────────────────────
  const isFormComplete =
    form.customerName.trim() &&
    form.customerPhone.trim() &&
    form.pickupDate &&
    form.returnDate &&
    isValidDateRange(form.pickupDate, form.returnDate) &&
    priceBreakdown;

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <FiLoader className="animate-spin text-primary" size={40} />
        <p className="text-text-secondary">Loading vehicle details...</p>
      </div>
    );
  }

  // ── Error / Not Found ──────────────────────────────────────────────────────
  if (error || (!loading && !car)) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 rounded-full bg-dark-secondary flex items-center justify-center">
          <FiAlertCircle className="text-primary" size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold font-heading mb-2">Vehicle Not Found</h2>
          <p className="text-text-secondary mb-6">
            {error || "The car you're looking for doesn't exist."}
          </p>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-dark font-semibold px-6 py-3 rounded-xl transition-colors duration-300"
          >
            <FiArrowLeft size={18} /> Back to Fleet
          </Link>
        </div>
      </div>
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Confirmation Modal */}
      {confirmedBooking && (
        <ConfirmationModal
          booking={confirmedBooking}
          onClose={() => setConfirmedBooking(null)}
        />
      )}

      <div className="min-h-[70vh] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">

        {/* ── Back Button ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to={`/fleet/${car.id}`}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors duration-300 mb-8 group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" size={18} />
            <span className="text-sm font-medium">Back to {car.name}</span>
          </Link>
        </motion.div>

        {/* ── Page Title ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="text-text-secondary text-sm uppercase tracking-widest mb-1">Reservation</p>
          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Book Your <span className="text-primary">{car.name}</span>
          </h1>
        </motion.div>

        {/* ── Two-column Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* ════════ LEFT: FORM (3 cols) ════════ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Section: Personal Info */}
              <div className="bg-dark-secondary border border-white/5 rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-heading text-lg border-l-2 border-primary pl-3">
                  Personal Info
                </h2>
                <FormField
                  label="Full Name"
                  icon={FiUser}
                  type="text"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="Ahmed Mohamed"
                  error={errors.customerName}
                />
                <FormField
                  label="Phone Number"
                  icon={FiPhone}
                  type="tel"
                  name="customerPhone"
                  value={form.customerPhone}
                  onChange={handleChange}
                  placeholder="+20 100 000 0000"
                  error={errors.customerPhone}
                />
              </div>

              {/* Section: Rental Dates */}
              <div className="bg-dark-secondary border border-white/5 rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-heading text-lg border-l-2 border-primary pl-3">
                  Rental Dates
                </h2>
                <FormField
                  label="Pickup Date"
                  icon={FiCalendar}
                  type="date"
                  name="pickupDate"
                  value={form.pickupDate}
                  onChange={handleChange}
                  min={today}
                  error={errors.pickupDate}
                />
                <FormField
                  label="Return Date"
                  icon={FiCalendar}
                  type="date"
                  name="returnDate"
                  value={form.returnDate}
                  onChange={handleChange}
                  min={form.pickupDate ? getMinReturnDate(form.pickupDate) : today}
                  disabled={!form.pickupDate}
                  error={errors.returnDate}
                />
              </div>

              {/* Insurance Badge */}
              <div className="flex items-center gap-3 bg-dark-secondary/60 rounded-xl p-4 border border-primary/20">
                <FiShield className="text-primary shrink-0" size={20} />
                <div>
                  <p className="text-white text-sm font-semibold">Full Insurance Included</p>
                  <p className="text-text-secondary text-xs">Comprehensive coverage at no extra cost</p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormComplete || isSubmitting}
                className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-bold text-lg
                  transition-all duration-300
                  ${isFormComplete && !isSubmitting
                    ? 'bg-primary hover:bg-primary-hover text-dark shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.01]'
                    : 'bg-dark-secondary text-text-secondary cursor-not-allowed border border-white/10'
                  }`}
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin" size={20} />
                    Processing...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </button>
            </form>
          </motion.div>

          {/* ════════ RIGHT: PRICE SUMMARY (2 cols) ════════ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <div className="sticky top-24 space-y-4">
              {/* Car Card */}
              <div className="bg-dark-secondary border border-white/5 rounded-2xl overflow-hidden">
                <div className="relative aspect-video">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.name}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-primary/90 text-dark text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {car.type}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-text-secondary text-xs uppercase tracking-widest">{car.brand}</p>
                  <h3 className="text-white font-bold font-heading text-xl">{car.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-primary font-bold text-2xl">{formatCurrency(car.price)}</span>
                    <span className="text-text-secondary text-sm">/day</span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-dark-secondary border border-white/5 rounded-2xl p-5 space-y-3">
                <h3 className="text-white font-heading text-base border-l-2 border-primary pl-3 mb-4">
                  Price Summary
                </h3>

                {priceBreakdown ? (
                  <>
                    <PriceRow
                      label={`${formatCurrency(car.price)} × ${priceBreakdown.days} day${priceBreakdown.days > 1 ? 's' : ''}`}
                      value={formatCurrency(priceBreakdown.subtotal)}
                    />
                    <PriceRow
                      label="Tax (15%)"
                      value={formatCurrency(priceBreakdown.tax)}
                    />
                    <PriceRow
                      label="Total"
                      value={formatCurrency(priceBreakdown.total)}
                      highlight
                    />
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-center gap-2">
                    <FiClock className="text-text-secondary" size={28} />
                    <p className="text-text-secondary text-sm">Select dates to see price breakdown</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Booking;
