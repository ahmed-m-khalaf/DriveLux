import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiCalendar, FiClock, FiArrowRight, FiX } from 'react-icons/fi';
import { formatCurrency } from '../../utils/calculatePrice';
import { formatDate } from '../../utils/dateHelpers';

const ConfirmationModal = ({ booking, onClose }) => {
    const navigate = useNavigate();

    if (!booking) return null;

    return (
        <AnimatePresence>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                {/* Modal Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="relative bg-dark-secondary border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-text-secondary hover:text-white transition-colors duration-200"
                    >
                        <FiX size={20} />
                    </button>

                    {/* Success Icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', damping: 15, stiffness: 300 }}
                        className="flex justify-center mb-6"
                    >
                        <div className="w-20 h-20 rounded-full bg-primary/15 border-2 border-primary flex items-center justify-center">
                            <FiCheckCircle className="text-primary" size={40} />
                        </div>
                    </motion.div>

                    {/* Title */}
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold font-heading text-white mb-1">Booking Confirmed!</h2>
                        <p className="text-text-secondary text-sm">Your reservation has been saved successfully.</p>
                    </div>

                    {/* Booking Summary Card */}
                    <div className="bg-dark rounded-2xl border border-white/5 p-5 space-y-3 mb-6">
                        {/* Car */}
                        <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                            {booking.carImage && (
                                <img
                                    src={booking.carImage}
                                    alt={booking.carName}
                                    className="w-14 h-10 object-cover rounded-lg"
                                />
                            )}
                            <div>
                                <p className="text-text-secondary text-xs uppercase tracking-wide">{booking.carBrand}</p>
                                <p className="text-white font-semibold">{booking.carName}</p>
                            </div>
                        </div>

                        {/* Dates */}
                        <div className="flex items-center gap-2 text-sm">
                            <FiCalendar className="text-primary shrink-0" size={14} />
                            <span className="text-text-secondary">Pickup:</span>
                            <span className="text-white font-medium">{formatDate(booking.pickupDate)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <FiCalendar className="text-primary shrink-0" size={14} />
                            <span className="text-text-secondary">Return:</span>
                            <span className="text-white font-medium">{formatDate(booking.returnDate)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <FiClock className="text-primary shrink-0" size={14} />
                            <span className="text-text-secondary">Duration:</span>
                            <span className="text-white font-medium">{booking.days} day{booking.days > 1 ? 's' : ''}</span>
                        </div>

                        {/* Total */}
                        <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                            <span className="text-text-secondary font-medium">Total Paid</span>
                            <span className="text-2xl font-bold text-primary">{formatCurrency(booking.total)}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => { onClose(); navigate('/dashboard'); }}
                            className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-dark font-bold py-3 px-4 rounded-xl transition-colors duration-300"
                        >
                            My Bookings
                            <FiArrowRight size={16} />
                        </button>
                        <button
                            onClick={() => { onClose(); navigate('/fleet'); }}
                            className="flex-1 py-3 px-4 bg-dark border border-white/10 hover:border-primary/40 text-white rounded-xl transition-all duration-300 font-medium"
                        >
                            Back to Fleet
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ConfirmationModal;
