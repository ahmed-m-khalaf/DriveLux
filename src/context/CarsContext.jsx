import { createContext, useContext, useState, useEffect } from 'react';
import { API_URLS } from '../constants';

const CarsContext = createContext();

// Helper: check if an image URL loads successfully (with timeout)
const checkImage = (url) =>
  new Promise((resolve) => {
    if (!url) return resolve(false);
    const img = new Image();
    const timer = setTimeout(() => resolve(false), 5000); // 5s timeout
    img.onload = () => { clearTimeout(timer); resolve(true); };
    img.onerror = () => { clearTimeout(timer); resolve(false); };
    img.src = url;
  });

// eslint-disable-next-line react-refresh/only-export-components
export const useCars = () => {
  const context = useContext(CarsContext);
  if (!context) {
    throw new Error('useCars must be used within a CarsProvider');
  }
  return context;
};

export const CarsProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch from both APIs in parallel
      const [resMain, resBackup] = await Promise.all([
        fetch(API_URLS.main).catch(() => null),
        fetch(API_URLS.backup).catch(() => null)
      ]);

      let allCars = [];

      if (resMain && resMain.ok) {
        const dataMain = await resMain.json();
        allCars = [...allCars, ...dataMain];
      }

      if (resBackup && resBackup.ok) {
        const dataBackup = await resBackup.json();
        const backupCars = dataBackup.map((car, index) => ({
          ...car,
          id: car.id ? `backup-${car.id}` : `backup-${index + 1}`
        }));
        allCars = [...allCars, ...backupCars];
      }

      if (allCars.length === 0) throw new Error('Failed to fetch cars from any source');

      // Validate images - remove any car with a broken/slow image
      const validationResults = await Promise.all(
        allCars.map(async (car) => {
          const isValid = await checkImage(car.image);
          return isValid ? car : null;
        })
      );
      const validCars = validationResults.filter(Boolean);

      if (validCars.length === 0) throw new Error('No cars with valid images found');

      setCars(validCars);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const getCarById = (id) => cars.find((car) => car.id === id);

  return (
    <CarsContext.Provider value={{ cars, loading, error, fetchCars, getCarById }}>
      {children}
    </CarsContext.Provider>
  );
};

export default CarsContext;
