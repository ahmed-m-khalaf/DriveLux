import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../context/CarsContext';
import CarCard from '../components/cars/CarCard';
import { FiChevronLeft, FiChevronRight, FiShield, FiClock, FiStar, FiHeadphones } from 'react-icons/fi';

// ============ HERO SLIDES DATA ============
const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1920',
    tagline: 'Experience Luxury on Every Mile',
    subtitle: 'Premium vehicles for those who demand excellence',
  },
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920',
    tagline: 'Drive Beyond Ordinary',
    subtitle: 'Unleash the power of world-class engineering',
  },
  {
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920',
    tagline: 'Your Journey, Our Prestige',
    subtitle: 'Where every drive becomes an unforgettable story',
  },
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1920',
    tagline: 'Elegance in Motion',
    subtitle: 'Curated collection of the finest automobiles',
  },
];

// ============ STATS DATA ============
const statsData = [
  { label: 'Luxury Cars', target: 50, suffix: '+' },
  { label: 'Happy Clients', target: 1200, suffix: '+' },
  { label: 'Awards Won', target: 15, suffix: '' },
  { label: 'Years Experience', target: 10, suffix: '+' },
];

// ============ WHY CHOOSE US DATA ============
const whyChooseUs = [
  {
    icon: FiShield,
    title: 'Full Insurance',
    desc: 'Comprehensive coverage on every rental for your complete peace of mind.',
  },
  {
    icon: FiClock,
    title: 'Instant Delivery',
    desc: 'Your dream car delivered to your doorstep within hours of booking.',
  },
  {
    icon: FiStar,
    title: 'VIP Service',
    desc: 'Dedicated concierge and white-glove treatment for every client.',
  },
  {
    icon: FiHeadphones,
    title: '24/7 Support',
    desc: 'Round-the-clock assistance wherever your journey takes you.',
  },
];

// ============ HOW IT WORKS DATA ============
const howItWorks = [
  { step: '01', title: 'Choose Your Car', desc: 'Browse our premium fleet and pick the car that matches your style.' },
  { step: '02', title: 'Select Your Dates', desc: 'Pick your preferred pickup and return dates with flexible scheduling.' },
  { step: '03', title: 'Drive & Enjoy', desc: 'Get behind the wheel and experience luxury like never before.' },
];

// ============ ANIMATED COUNTER HOOK ============
const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutQuart for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, target, duration]);

  return { count, ref };
};

// ============ STAT ITEM COMPONENT ============
const StatItem = ({ label, target, suffix }) => {
  const { count, ref } = useCounter(target);
  return (
    <div ref={ref} className="text-center px-4">
      <p className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-primary">
        {count}
        {suffix}
      </p>
      <p className="text-text-secondary text-sm sm:text-base mt-2 font-medium">{label}</p>
    </div>
  );
};

// ============ HOME PAGE ============
const Home = () => {
  const { cars, loading } = useCars();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideLoaded, setSlideLoaded] = useState({});
  const intervalRef = useRef(null);

  // Featured cars = top 3 most expensive
  const featuredCars = [...cars]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // Auto-play slider
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
  };

  const prevSlide = () => goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => goToSlide((currentSlide + 1) % heroSlides.length);

  return (
    <div className="w-full">

      {/* ========== HERO SLIDER ========== */}
      <section className="relative min-h-screen overflow-hidden -mt-20">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            {/* Background Image */}
            {!slideLoaded[index] && (
              <div className="absolute inset-0 bg-dark flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <img
              src={slide.image}
              alt={slide.tagline}
              onLoad={() => setSlideLoaded((prev) => ({ ...prev, [index]: true }))}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[8000ms] ${index === currentSlide ? 'scale-110' : 'scale-100'
                } ${slideLoaded[index] ? 'opacity-100' : 'opacity-0'}`}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/30 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/70 to-transparent z-10" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-20 min-h-screen flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <p className="text-primary text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-4">
                Premium Car Rental
              </p>
              <h1
                key={currentSlide}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-6 animate-fade-in-up"
              >
                {heroSlides[currentSlide].tagline}
              </h1>
              <p
                key={`sub-${currentSlide}`}
                className="text-text-secondary text-base sm:text-lg md:text-xl mb-10 max-w-lg animate-fade-in-up-delay"
              >
                {heroSlides[currentSlide].subtitle}
              </p>
              <div className="flex flex-wrap gap-5">
                <Link
                  to="/fleet"
                  className="group/cta relative bg-primary text-dark px-10 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg tracking-wide transition-all duration-300 hover:shadow-[0_5px_40px_rgba(212,175,55,0.5)] hover:scale-105 active:scale-95 flex items-center gap-3"
                >
                  Explore Fleet
                  <FiChevronRight className="transition-transform duration-300 group-hover/cta:translate-x-1" size={20} />
                </Link>
                <Link
                  to="/about"
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-10 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg tracking-wide transition-all duration-300 border border-white/10 hover:border-white/30"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
          <button onClick={prevSlide} className="text-white/50 hover:text-primary transition-colors" aria-label="Previous slide">
            <FiChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-1 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-10 bg-primary' : 'w-4 bg-white/30 hover:bg-white/50'
                  }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={nextSlide} className="text-white/50 hover:text-primary transition-colors" aria-label="Next slide">
            <FiChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* ========== STATS BAR ========== */}
      <section className="relative z-30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-dark-secondary/80 backdrop-blur-xl border border-white/10 rounded-2xl py-10 px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {statsData.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED CARS ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">Our Collection</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
            Featured <span className="text-primary">Vehicles</span>
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-3 bg-white/5 border border-primary/30 hover:bg-primary hover:text-dark text-primary px-10 py-4 rounded-xl font-bold text-base tracking-wide transition-all duration-300 hover:shadow-[0_5px_30px_rgba(212,175,55,0.3)] hover:border-transparent"
          >
            View Full Fleet
            <FiChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="bg-dark-secondary py-28 md:py-36 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">Why DriveLux</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
              Why Choose <span className="text-primary">Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="group bg-dark-secondary rounded-2xl p-10 border border-white/5 hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300">
                  <item.icon className="text-primary group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.6)] transition-all duration-300" size={28} />
                </div>
                <h3 className="text-white text-lg font-bold font-heading mb-3">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">Simple Process</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
            How It <span className="text-primary">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          {howItWorks.map((item) => (
            <div key={item.step} className="relative text-center group">
              <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-dark-secondary border-2 border-white/10 group-hover:border-primary/40 flex items-center justify-center transition-all duration-300">
                <span className="text-primary text-4xl font-bold font-heading">{item.step}</span>
              </div>
              <h3 className="text-white text-xl font-bold font-heading mb-3">{item.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent" />
        <div className="absolute inset-0 bg-dark-secondary/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-6">
            Ready to <span className="text-primary">Drive Luxury</span>?
          </h2>
          <p className="text-text-secondary text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied clients who chose DriveLux for an unparalleled driving experience.
          </p>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary-hover text-dark px-12 py-5 rounded-xl font-bold text-lg tracking-wide transition-all duration-300 hover:shadow-[0_5px_40px_rgba(212,175,55,0.5)] hover:scale-105 active:scale-95"
          >
            Browse Our Fleet
            <FiChevronRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
