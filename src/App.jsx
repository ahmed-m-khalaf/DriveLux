import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CarsProvider } from './context/CarsContext';
import { WishlistProvider } from './context/WishlistContext';
import { BookingProvider } from './context/BookingContext';
import { CompareProvider } from './context/CompareContext';
import ScrollToTop from './components/layout/ScrollToTop';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Fleet from './pages/Fleet';
import CarDetails from './pages/CarDetails';
import Booking from './pages/Booking';
import Compare from './pages/Compare';
import Wishlist from './pages/Wishlist';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <CarsProvider>
      <WishlistProvider>
        <BookingProvider>
          <CompareProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#1A1A1A',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                  },
                }}
              />
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="fleet" element={<Fleet />} />
                  <Route path="fleet/:id" element={<CarDetails />} />
                  <Route path="booking/:id" element={<Booking />} />
                  <Route path="compare" element={<Compare />} />
                  <Route path="wishlist" element={<Wishlist />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </CompareProvider>
        </BookingProvider>
      </WishlistProvider>
    </CarsProvider>
  );
}

export default App;
