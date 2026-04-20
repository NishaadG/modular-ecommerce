import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  
  // NEW: Track the logged-in buyer
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || null);
  const [userToken, setUserToken] = useState(localStorage.getItem('userToken') || null);

  const loginContext = (email, token) => {
    setUserEmail(email);
    setUserToken(token);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userToken', token);
  };

  const logoutContext = () => {
    setUserEmail(null);
    setUserToken(null);
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userToken');
    setCart([]); // Clear cart on logout
  };

  // ... keep your existing addToCart, removeFromCart, getCartTotal, clearCart ...
  const addToCart = (product) => setCart((prevCart) => [...prevCart, product]);
  const removeFromCart = (indexToRemove) => setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
  const getCartTotal = () => cart.reduce((total, item) => total + item.price, 0);
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ 
        cart, addToCart, removeFromCart, getCartTotal, clearCart,
        userEmail, userToken, loginContext, logoutContext // Export the new user functions
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);