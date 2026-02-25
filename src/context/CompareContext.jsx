import { createContext, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';
import useLocalStorage from '../hooks/useLocalStorage';

const MAX_COMPARE = 3;
const CompareContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCompare = () => {
    const context = useContext(CompareContext);
    if (!context) throw new Error('useCompare must be used within a CompareProvider');
    return context;
};

export const CompareProvider = ({ children }) => {
    const [compareIds, setCompareIds] = useLocalStorage('drivelux_compare', []);

    const isInCompare = useCallback(
        (carId) => compareIds.includes(carId),
        [compareIds]
    );

    const toggleCompare = useCallback(
        (car) => {
            const id = car?.id ?? car;
            const name = car?.name ?? 'Car';

            setCompareIds((prev) => {
                // Remove if already in list
                if (prev.includes(id)) {
                    toast(`Removed from comparison`, {
                        icon: '➖',
                        style: { background: '#1A1A1A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
                    });
                    return prev.filter((i) => i !== id);
                }

                // Block if max reached
                if (prev.length >= MAX_COMPARE) {
                    toast.error(`Max ${MAX_COMPARE} cars allowed for comparison!`, {
                        icon: '🚫',
                        style: { background: '#1A1A1A', color: '#ff4d4f', border: '1px solid rgba(255,77,79,0.3)' },
                    });
                    return prev;
                }

                // Add to list
                toast.success(`${name} added to comparison!`, {
                    icon: '⚡',
                    style: { background: '#1A1A1A', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.3)' },
                });
                return [...prev, id];
            });
        },
        [setCompareIds]
    );

    const removeFromCompare = useCallback(
        (carId) => {
            setCompareIds((prev) => prev.filter((id) => id !== carId));
        },
        [setCompareIds]
    );

    const clearCompare = useCallback(() => {
        setCompareIds([]);
    }, [setCompareIds]);

    return (
        <CompareContext.Provider
            value={{
                compareIds,
                compareCount: compareIds.length,
                isInCompare,
                toggleCompare,
                removeFromCompare,
                clearCompare,
                maxCompare: MAX_COMPARE,
            }}
        >
            {children}
        </CompareContext.Provider>
    );
};

export default CompareContext;
