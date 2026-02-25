// ─── Booking Status Constants ────────────────────────────────────────────────
// بدل ما نكتب strings في كل مكان (واحتمال نغلط في الكتابة)
// بنستخدم object ثابت عشان نضمن إن كل الحالات موحدة

export const BOOKING_STATUS = {
    UPCOMING: 'Upcoming',
    ACTIVE: 'Active',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
};

// ─── Status Visual Config ────────────────────────────────────────────────────
// كل حالة ليها ألوان ولون badge وأيقونة مختلفة
export const STATUS_CONFIG = {
    [BOOKING_STATUS.UPCOMING]: {
        color: 'text-blue-400',
        bg: 'bg-blue-500/15',
        border: 'border-blue-500/30',
        dot: 'bg-blue-400',
        label: 'Upcoming',
    },
    [BOOKING_STATUS.ACTIVE]: {
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/15',
        border: 'border-emerald-500/30',
        dot: 'bg-emerald-400',
        label: 'Active',
    },
    [BOOKING_STATUS.COMPLETED]: {
        color: 'text-primary',
        bg: 'bg-primary/15',
        border: 'border-primary/30',
        dot: 'bg-primary',
        label: 'Completed',
    },
    [BOOKING_STATUS.CANCELLED]: {
        color: 'text-red-400',
        bg: 'bg-red-500/15',
        border: 'border-red-500/30',
        dot: 'bg-red-400',
        label: 'Cancelled',
    },
};

// ─── Filter Tabs ─────────────────────────────────────────────────────────────
export const FILTER_TABS = [
    { key: 'all', label: 'All' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
];
