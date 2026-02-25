import { createContext, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';
import useLocalStorage from '../hooks/useLocalStorage';

const WishlistContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};

export const WishlistProvider = ({ children }) => {
    const [wishlistIds, setWishlistIds] = useLocalStorage('drivelux_wishlist', []);

    const isInWishlist = useCallback(
        (carId) => wishlistIds.includes(carId),
        [wishlistIds]
    );

    const toggleWishlist = useCallback(
        (car) => {
            const id = car?.id ?? car;
            const name = car?.name ?? 'Car';

            setWishlistIds((prev) => {
                if (prev.includes(id)) {
                    toast(`Removed from wishlist`, {
                        icon: '💔',
                        style: { background: '#1A1A1A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
                    });
                    return prev.filter((i) => i !== id);
                } else {
                    toast.success(`${name} added to wishlist!`, {
                        icon: '❤️',
                        style: { background: '#1A1A1A', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.3)' },
                    });
                    return [...prev, id];
                }
            });
        },
        [setWishlistIds]
    );

    const clearWishlist = useCallback(() => {
        setWishlistIds([]);
        toast('Wishlist cleared', {
            icon: '🗑️',
            style: { background: '#1A1A1A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
        });
    }, [setWishlistIds]);

    const wishlistCount = wishlistIds.length;

    return (
        <WishlistContext.Provider
            value={{ wishlistIds, wishlistCount, isInWishlist, toggleWishlist, clearWishlist }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export default WishlistContext;
