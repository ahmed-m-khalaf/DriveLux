/**
 * Get today's date as YYYY-MM-DD string (for date input min attribute)
 * @returns {string}
 */
export function getTodayStr() {
    return new Date().toISOString().split('T')[0];
}

/**
 * Get minimum return date (day after pickup)
 * @param {string} pickupDate - YYYY-MM-DD
 * @returns {string} YYYY-MM-DD
 */
export function getMinReturnDate(pickupDate) {
    if (!pickupDate) return getTodayStr();
    const d = new Date(pickupDate);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
}

/**
 * Check if a date string is in the past
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {boolean}
 */
export function isPastDate(dateStr) {
    const today = getTodayStr();
    return dateStr < today;
}

/**
 * Check if return date is after pickup date
 * @param {string} pickup - YYYY-MM-DD
 * @param {string} returnDate - YYYY-MM-DD
 * @returns {boolean}
 */
export function isValidDateRange(pickup, returnDate) {
    if (!pickup || !returnDate) return false;
    return returnDate > pickup;
}

/**
 * Check if two date ranges overlap
 * @param {string} newPickup
 * @param {string} newReturn
 * @param {string} existingPickup
 * @param {string} existingReturn
 * @returns {boolean}
 */
export function datesOverlap(newPickup, newReturn, existingPickup, existingReturn) {
    return newPickup < existingReturn && newReturn > existingPickup;
}

/**
 * Format a YYYY-MM-DD string to a readable date
 * @param {string} dateStr
 * @returns {string} e.g. "Mar 1, 2026"
 */
export function formatDate(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

/**
 * Determine the computed status of a booking based on dates + manual status
 * بتحسب حالة الحجز تلقائياً بناءً على التواريخ
 * - لو اليوزر لغى → Cancelled
 * - لو تاريخ الاستلام لسه مجاش → Upcoming
 * - لو إحنا في الفترة → Active
 * - لو الفترة خلصت → Completed
 */
export function getBookingStatus(pickupDate, returnDate, manualStatus) {
    if (manualStatus === 'Cancelled') return 'Cancelled';

    const today = getTodayStr();

    if (today < pickupDate) return 'Upcoming';
    if (today >= pickupDate && today < returnDate) return 'Active';
    return 'Completed';
}

/**
 * Calculate how far along an Active booking is (0-100%)
 * بتحسب نسبة التقدم — عدّى كام يوم من إجمالي الأيام
 * @returns {{ percent: number, elapsed: number, remaining: number, total: number } | null}
 */
export function getBookingProgress(pickupDate, returnDate) {
    const pickup = new Date(pickupDate + 'T00:00:00');
    const ret = new Date(returnDate + 'T00:00:00');
    const now = new Date();

    const totalMs = ret - pickup;
    const elapsedMs = now - pickup;

    if (totalMs <= 0) return null;

    const total = Math.round(totalMs / (1000 * 60 * 60 * 24));
    const elapsed = Math.min(total, Math.max(0, Math.round(elapsedMs / (1000 * 60 * 60 * 24))));
    const remaining = total - elapsed;
    const percent = Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));

    return { percent, elapsed, remaining, total };
}
