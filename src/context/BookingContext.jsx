import { createContext, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';
import useLocalStorage from '../hooks/useLocalStorage';
import { datesOverlap } from '../utils/dateHelpers';

const BookingContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useBooking = () => {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};

export const BookingProvider = ({ children }) => {
    const [bookings, setBookings] = useLocalStorage('drivelux_bookings', []);

    /**
     * Check if a car is already booked in the given period
     * @param {string} carId
     * @param {string} pickupDate - YYYY-MM-DD
     * @param {string} returnDate - YYYY-MM-DD
     * @returns {boolean}
     */
    const isCarBooked = useCallback(
        (carId, pickupDate, returnDate) => {
            return bookings.some(
                (b) =>
                    b.carId === carId &&
                    b.status !== 'Cancelled' &&
                    datesOverlap(pickupDate, returnDate, b.pickupDate, b.returnDate)
            );
        },
        [bookings]
    );

    /**
     * Add a new booking
     * @param {object} bookingData
     * @returns {{ success: boolean, message?: string }}
     */
    const addBooking = useCallback(
        (bookingData) => {
            const { carId, carName, pickupDate, returnDate } = bookingData;

            // Check for overlapping bookings
            if (isCarBooked(carId, pickupDate, returnDate)) {
                toast.error(`${carName} is already booked for this period!`, {
                    icon: '🚫',
                    style: {
                        background: '#1A1A1A',
                        color: '#ff4d4f',
                        border: '1px solid rgba(255,77,79,0.3)',
                    },
                });
                return { success: false, message: 'Car already booked for this period' };
            }

            const newBooking = {
                ...bookingData,
                id: `booking_${Date.now()}`,
                status: 'Confirmed',
                createdAt: new Date().toISOString(),
            };

            setBookings((prev) => [newBooking, ...prev]);

            toast.success(`${carName} booked successfully! 🎉`, {
                style: {
                    background: '#1A1A1A',
                    color: '#D4AF37',
                    border: '1px solid rgba(212,175,55,0.3)',
                },
            });

            return { success: true };
        },
        [isCarBooked, setBookings]
    );

    /**
     * Cancel a booking by ID
     * @param {string} bookingId
     */
    const cancelBooking = useCallback(
        (bookingId) => {
            setBookings((prev) =>
                prev.map((b) =>
                    b.id === bookingId ? { ...b, status: 'Cancelled' } : b
                )
            );
            toast('Booking cancelled', {
                icon: '❌',
                style: {
                    background: '#1A1A1A',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
            });
        },
        [setBookings]
    );

    /**
     * Rate a completed booking
     * @param {string} bookingId
     * @param {number} rating - 1-5 stars
     * @param {string} review - optional text review
     */
    const rateBooking = useCallback(
        (bookingId, rating, review) => {
            setBookings((prev) =>
                prev.map((b) =>
                    b.id === bookingId ? { ...b, rating, review } : b
                )
            );
            toast.success('Thank you for your rating! ⭐', {
                style: {
                    background: '#1A1A1A',
                    color: '#D4AF37',
                    border: '1px solid rgba(212,175,55,0.3)',
                },
            });
        },
        [setBookings]
    );

    const activeBookings = bookings.filter((b) => b.status !== 'Cancelled');
    const bookingCount = activeBookings.length;

    return (
        <BookingContext.Provider
            value={{ bookings, activeBookings, bookingCount, addBooking, cancelBooking, rateBooking, isCarBooked }}
        >
            {children}
        </BookingContext.Provider>
    );
};

export default BookingContext;
