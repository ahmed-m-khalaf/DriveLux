export const THEME = {
  colors: {
    primary: '#D4AF37',
    primaryHover: '#C5A028',
    dark: '#0A0A0A',
    darkSecondary: '#1A1A1A',
    darkTertiary: '#2A2A2A',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
    accent: '#D4AF37',
  },
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Fleet', path: '/fleet' },
  { name: 'Compare', path: '/compare' },
  { name: 'Wishlist', path: '/wishlist' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const API_URLS = {
  main: 'https://6996f9797d1786436575ef14.mockapi.io/api/v1/cars', // MockAPI
  backup: 'https://api.npoint.io/7ebf44e8e1fcf9522bc3' // JSON Data
};

export const TAX_RATE = 0.14;
export const MAX_COMPARE_CARS = 3;
export const CARS_PER_PAGE = 6;
