import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useCars } from '../context/CarsContext';
import CarCard from '../components/cars/CarCard';
import { FiAlertCircle, FiRefreshCw, FiLoader, FiSearch, FiX, FiSliders, FiChevronDown } from 'react-icons/fi';

const Fleet = () => {
  const { cars, loading, error, fetchCars } = useCars();
  const [visibleCount, setVisibleCount] = useState(6);

  // ============ FILTER STATE ============
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);

  // ============ DERIVED DATA ============
  const availableTypes = useMemo(() => {
    const types = [...new Set(cars.map((car) => car.type).filter(Boolean))];
    return types.sort();
  }, [cars]);

  const availableBrands = useMemo(() => {
    const brands = [...new Set(cars.map((car) => car.brand).filter(Boolean))];
    return brands.sort();
  }, [cars]);

  const priceExtent = useMemo(() => {
    if (cars.length === 0) return [0, 10000];
    const prices = cars.map((car) => car.price);
    return [Math.min(...prices), Math.max(...prices)];
  }, [cars]);

  // Sync priceRange with actual data when cars load
  useMemo(() => {
    setPriceRange(priceExtent);
  }, [priceExtent]);

  // ============ FILTERED CARS ============
  const filteredCars = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return cars.filter((car) => {
      const matchesSearch =
        !query ||
        (car.name && car.name.toLowerCase().includes(query)) ||
        (car.brand && car.brand.toLowerCase().includes(query)) ||
        (car.type && car.type.toLowerCase().includes(query));
      const matchesType = selectedType === 'all' || car.type === selectedType;
      const matchesBrand = selectedBrand === 'all' || car.brand === selectedBrand;
      const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1];
      return matchesSearch && matchesType && matchesBrand && matchesPrice;
    });
  }, [cars, searchQuery, selectedType, selectedBrand, priceRange]);

  const visibleCars = filteredCars.slice(0, visibleCount);
  const hasMore = visibleCount < filteredCars.length;

  // ============ HANDLERS ============
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSelectedBrand('all');
    setPriceRange(priceExtent);
    setVisibleCount(6);
  };

  const activeFilterCount = [
    searchQuery.trim() !== '',
    selectedType !== 'all',
    selectedBrand !== 'all',
    priceRange[0] !== priceExtent[0] || priceRange[1] !== priceExtent[1],
  ].filter(Boolean).length;

  // ============ LOADING STATE ============
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 min-h-[60vh]">
        <FiLoader className="text-primary animate-spin" size={40} />
        <p className="text-text-secondary text-lg">Loading our luxury fleet...</p>
      </div>
    );
  }

  // ============ ERROR STATE ============
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 min-h-[60vh]">
        <FiAlertCircle className="text-red-500" size={40} />
        <p className="text-red-400 text-lg">{error}</p>
        <button
          onClick={fetchCars}
          className="flex items-center gap-2 bg-primary text-dark px-6 py-2.5 rounded-xl font-medium hover:bg-primary-hover transition-colors"
        >
          <FiRefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 min-h-[80vh]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">Our Collection</p>
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Our <span className="text-primary">Fleet</span>
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Explore our curated collection of the world&apos;s finest luxury vehicles
        </p>
      </motion.div>

      {/* ========== SEARCH & FILTER BAR ========== */}
      <div className="mb-10 space-y-4">
        {/* Search + Toggle Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(6);
              }}
              placeholder="Search by name, brand, or type..."
              className="w-full bg-dark-secondary border border-white/10 rounded-xl pl-11 pr-10 py-3.5 text-white text-sm placeholder:text-text-secondary/60 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setVisibleCount(6);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
              >
                <FiX size={16} />
              </button>
            )}
          </div>

          {/* Filter Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 border ${showFilters || activeFilterCount > 0
              ? 'bg-primary/10 border-primary/40 text-primary'
              : 'bg-dark-secondary border-white/10 text-text-secondary hover:text-white hover:border-white/20'
              }`}
          >
            <FiSliders size={16} />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-primary text-dark text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filter Panel */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-hidden transition-all duration-500 ${showFilters ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          {/* Type Filter */}
          <div className="space-y-2">
            <label className="text-text-secondary text-xs font-medium uppercase tracking-wider">Type</label>
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  setVisibleCount(6);
                }}
                className="w-full appearance-none bg-dark-secondary border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300 cursor-pointer"
              >
                <option value="all">All Types</option>
                {availableTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" size={16} />
            </div>
          </div>

          {/* Brand Filter */}
          <div className="space-y-2">
            <label className="text-text-secondary text-xs font-medium uppercase tracking-wider">Brand</label>
            <div className="relative">
              <select
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setVisibleCount(6);
                }}
                className="w-full appearance-none bg-dark-secondary border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300 cursor-pointer"
              >
                <option value="all">All Brands</option>
                {availableBrands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" size={16} />
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <label className="text-text-secondary text-xs font-medium uppercase tracking-wider">
              Price Range <span className="text-primary">${priceRange[0]} — ${priceRange[1]}</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceRange[0]}
                min={priceExtent[0]}
                max={priceRange[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPriceRange([Math.max(priceExtent[0], Math.min(val, priceRange[1])), priceRange[1]]);
                  setVisibleCount(6);
                }}
                className="w-full bg-dark-secondary border border-white/10 rounded-xl px-3 py-3 text-white text-sm text-center focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
                placeholder="Min"
              />
              <span className="text-text-secondary text-sm">—</span>
              <input
                type="number"
                value={priceRange[1]}
                min={priceRange[0]}
                max={priceExtent[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPriceRange([priceRange[0], Math.min(priceExtent[1], Math.max(val, priceRange[0]))]);
                  setVisibleCount(6);
                }}
                className="w-full bg-dark-secondary border border-white/10 rounded-xl px-3 py-3 text-white text-sm text-center focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
                placeholder="Max"
              />
            </div>
          </div>

          {/* Reset Filters */}
          <div className="space-y-2">
            <label className="text-text-secondary text-xs font-medium uppercase tracking-wider">&nbsp;</label>
            <button
              onClick={handleResetFilters}
              disabled={activeFilterCount === 0}
              className="w-full flex items-center justify-center gap-2 bg-dark-tertiary border border-white/10 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:border-primary/30 hover:text-primary"
            >
              <FiRefreshCw size={14} />
              Reset All Filters
            </button>
          </div>
        </div>

        {/* Active Filters Summary */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-text-secondary text-xs">Active:</span>
            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1 rounded-full">
                Search: &quot;{searchQuery}&quot;
                <button onClick={() => { setSearchQuery(''); setVisibleCount(6); }} className="hover:text-white transition-colors">
                  <FiX size={12} />
                </button>
              </span>
            )}
            {selectedType !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1 rounded-full">
                Type: {selectedType}
                <button onClick={() => { setSelectedType('all'); setVisibleCount(6); }} className="hover:text-white transition-colors">
                  <FiX size={12} />
                </button>
              </span>
            )}
            {selectedBrand !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1 rounded-full">
                Brand: {selectedBrand}
                <button onClick={() => { setSelectedBrand('all'); setVisibleCount(6); }} className="hover:text-white transition-colors">
                  <FiX size={12} />
                </button>
              </span>
            )}
            {(priceRange[0] !== priceExtent[0] || priceRange[1] !== priceExtent[1]) && (
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1 rounded-full">
                ${priceRange[0]} — ${priceRange[1]}
                <button onClick={() => { setPriceRange(priceExtent); setVisibleCount(6); }} className="hover:text-white transition-colors">
                  <FiX size={12} />
                </button>
              </span>
            )}
            <button
              onClick={handleResetFilters}
              className="text-text-secondary hover:text-primary text-xs underline underline-offset-2 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-text-secondary text-sm">
            Showing <span className="text-white font-medium">{Math.min(visibleCount, filteredCars.length)}</span> of{' '}
            <span className="text-white font-medium">{filteredCars.length}</span> vehicles
          </p>
        </div>
      </div>

      {/* ========== CARS GRID ========== */}
      {filteredCars.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-20 h-20 rounded-full bg-dark-secondary border border-white/10 flex items-center justify-center mb-2">
            <FiSearch className="text-text-secondary" size={32} />
          </div>
          <h3 className="text-white text-xl font-bold font-heading">No vehicles found</h3>
          <p className="text-text-secondary text-sm text-center max-w-md">
            No cars match your current filters. Try adjusting your search or filter criteria.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-2 flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-primary hover:text-dark transition-all duration-300"
          >
            <FiRefreshCw size={14} />
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleCars.map((car) => (
              <div key={car.id}>
                <CarCard car={car} />
              </div>
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-14">
              <button
                onClick={handleLoadMore}
                className="group/btn relative inline-flex items-center gap-3 bg-gradient-to-r from-primary/10 to-transparent hover:from-primary hover:to-amber-500 text-primary hover:text-dark px-12 py-4 rounded-full font-heading font-bold text-sm uppercase tracking-[0.2em] transition-all duration-500 border border-primary/40 hover:border-transparent hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95"
              >
                <span>Discover More</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Fleet;
