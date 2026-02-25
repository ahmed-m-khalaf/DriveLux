const TAX_RATE = 0.15; // 15% tax

/**
 * Calculate booking price breakdown
 * @param {string} pickupDate - YYYY-MM-DD
 * @param {string} returnDate - YYYY-MM-DD
 * @param {number} pricePerDay - price per day in USD
 * @returns {{ days: number, subtotal: number, tax: number, total: number } | null}
 */
export function calculatePrice(pickupDate, returnDate, pricePerDay) {
    if (!pickupDate || !returnDate || !pricePerDay) return null;

    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);

    const diffMs = returnD - pickup;
    if (diffMs <= 0) return null;

    const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
    const subtotal = days * pricePerDay;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return { days, subtotal, tax, total };
}

/**
 * Format a number as USD currency
 * @param {number} amount
 * @returns {string} e.g. "$2,300.00"
 */
export function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}
