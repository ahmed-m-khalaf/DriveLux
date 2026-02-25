# DriveLux - Luxury Car Rental Platform

> React + Tailwind + Context API + Zero Backend

---

## Project Overview

DriveLux - Premium luxury car rental platform

- **UI/UX Premium** - Dark luxury theme with gold accents
- **Logic** - Dates, Filters, Calculations
- **Clean Architecture** - Component-based, organized folders
- **State Management** - Context API
- **Data Persistence** - localStorage

---

## Tech Stack

| Tech | Usage |
|------|-------|
| React + Vite | Framework |
| React Router | Routing |
| TailwindCSS | Styling |
| Context API | State Management |
| Framer Motion | Animations |
| localStorage | Data Persistence |
| React Icons / Lucide | Icons |
| React Hot Toast | Notifications |

---

## Folder Structure

```
src/
├── assets/              # Images & static files
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── ui/              # Buttons, Modals, Cards
│   ├── cars/            # CarCard, CarGallery
│   └── booking/         # BookingForm, BookingModal
├── pages/
│   ├── Home.jsx
│   ├── Fleet.jsx
│   ├── CarDetails.jsx
│   ├── Booking.jsx
│   ├── Compare.jsx
│   ├── Wishlist.jsx
│   ├── Dashboard.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
├── context/
│   ├── CarsContext.jsx
│   ├── WishlistContext.jsx
│   └── BookingContext.jsx
├── constants/           # Theme, config values
├── data/
│   └── cars.js
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   ├── calculatePrice.js
│   └── dateHelpers.js
└── App.jsx
```

---

## Project Phases

---

### Phase 1 - Foundation & Layout ✅

**Goal:** Project structure + Navigation + Dark Theme

**Tasks:**
- [x] Setup React + Vite + Tailwind
- [x] Setup React Router
- [x] Create Layout (Navbar + Footer)
- [x] Create empty pages (Home, Fleet, CarDetails, Booking, Compare, Wishlist, Dashboard, About, Contact, NotFound)
- [x] Setup Dark Luxury Theme (dark bg, gold/amber accents, clean typography)
- [x] Responsive design from day one

**Result:** Site ready for development with working navigation ✅

**Note:** تم إضافة ScrollToTop component لحل مشكلة الـ scroll عند التنقل بين الصفحات.

---

### Phase 2 - Cars Data & Fleet Page ✅

**Goal:** Fetch and display cars from MockAPI.io + npoint.io (dual API)

**Tasks:**
- [x] إعداد MockAPI.io + npoint.io وإضافة البيانات (15 سيارة فاخرة)
- [x] إنشاء `CarsContext.jsx` يعمل fetch من 2 APIs بالتوازي
- [x] فلترة السيارات اللي صورها باظت تلقائياً (Image Validation)
- [x] إنشاء `CarCard` component
- [x] عرض السيارات في Fleet Page
- [x] Loading state أثناء الـ fetch
- [x] "Discover More" button (premium design)
- [x] Lazy loading للصور
- [x] تغيير الخط لـ Audiowide (headings) + Rajdhani (body)

**Result:** Fleet Page كاملة تجيب بياناتها من 2 APIs حقيقيين ✅

---

### Phase 2.5 - Home Page ✅

**Goal:** بناء صفحة رئيسية احترافية

**Tasks:**
- [x] Hero Slider (4 slides بيتحركوا أوتو كل 5 ثواني)
- [x] Stats Bar (Animated Counters - 50+ Cars, 1200+ Clients, etc.)
- [x] Featured Cars (أغلى 3 عربيات من الـ API)
- [x] Why Choose Us (4 cards - Insurance, Delivery, VIP, Support)
- [x] How It Works (3 steps)
- [x] CTA Banner
- [x] ScrollToTop component

**Result:** Home Page كاملة وشيك ✅

---

### Phase 3 - Filtering & Search ✅

**Goal:** Real filtering logic on Fleet page

**Tasks:**
- [x] Search bar (real-time filtering)
- [x] Filter by: Price range, Type (SUV/Sedan/Sports), Brand
- [x] Reset filters button

**Logic:**
- Derived state (filter without mutating original data)
- Controlled inputs
- `useMemo` for performance

**Result:** Interactive, professional Fleet page ✅

---

### Phase 4 - Car Details Page ✅

**Goal:** Dynamic route for each car

**Tasks:**
- [x] Route with car ID (`/fleet/:id`)
- [x] Image gallery with thumbnail switching
- [x] Full specs display
- [x] Related cars section (same category, exclude current)

**Logic:**
- `useParams` for dynamic routing
- Filter cars by same category
- Prevent showing same car in related

**Result:** Car Details Page كاملة مع Gallery و Specs و Related Cars ✅

---

### Phase 5 - Wishlist System ✅

**Goal:** Favorites management with Context API

**Tasks:**
- [x] Create WishlistContext
- [x] Add/Remove car from wishlist
- [x] Sync with localStorage
- [x] Wishlist page with all saved cars
- [x] Empty state when no cars saved

**Logic:**
- Global state management
- localStorage sync
- Prevent duplicate items

**Result:** Wishlist system fully implemented with heart buttons on cards + details page ✅

---

### Phase 6 - Booking System

**Goal:** Core booking functionality (the main feature)

**Tasks:**
- [ ] Booking form (pickup date, return date, customer info)
- [ ] Date validation (no past dates, return after pickup)
- [ ] Calculate number of days
- [ ] Calculate total price: `total = days * pricePerDay + tax`
- [ ] Disable submit button if form incomplete
- [ ] Confirmation Modal/Popup on success
- [ ] Save booking to localStorage

**Logic:**
- Date validation
- Price calculation
- Form validation

---

### Phase 7 - User Dashboard ✅

**Goal:** View past bookings

**Tasks:**
- [x] Read bookings from localStorage
- [x] Display as cards or table
- [x] Booking status (Upcoming / Active / Completed / Cancelled)
- [x] Cancel booking option with confirm dialog
- [x] Empty state ("No bookings yet")
- [x] Sorting (newest first)
- [x] Progress bar for Active bookings
- [x] "Book Again" button for Completed bookings
- [x] Rating system (5 stars + review) for Completed bookings
- [x] Auto-refresh date (useEffect + setInterval)
- [x] Status constants (BOOKING_STATUS object)
- [x] Stats bar (total bookings, total spent, active, completed)
- [x] Filter tabs with counters

**Result:** Dashboard كامل مع كل التحسينات ✅

---

### Phase 8 - Compare Page

**Goal:** Compare 2-3 cars side by side

**Tasks:**
- [ ] Select cars for comparison (max 3)
- [ ] Show toast "Max 3 cars allowed" when trying to add 4th
- [ ] Dynamic comparison table
- [ ] Remove car from comparison

**Logic:**
- Store selected car IDs in Context
- Render dynamic comparison table

---

### Phase 9 - UI Polish & Micro Interactions ✅

**Goal:** Transform from good to product-level

**Tasks:**
- [x] Hover effects on cards and buttons
- [x] Smooth page transitions (Framer Motion AnimatePresence)
- [x] Confirm dialogs for destructive actions
- [x] Toast notifications for all user actions
- [x] Empty states for all pages
- [x] About page content (Hero + Mission/Vision + Stats + Features + Values + CTA)
- [x] Contact page content (Form with validation + Info Cards)
- [x] NotFound page (Animated 404 + action buttons)
- [x] Fixed navbar-title spacing (Layout pt-20)

**Result:** UI polish complete — product-level quality ✅

---

## UI Direction

- Dark theme (rich blacks, dark grays)
- Gold / Amber accent colors
- Large, clean typography
- High-quality car images
- Generous spacing
- Light glassmorphism touches

---

## What This Project Demonstrates

- React component patterns
- Context API state management
- UX thinking & empty states
- Component reusability
- Clean architecture
- Real-world product structure
- Responsive design
