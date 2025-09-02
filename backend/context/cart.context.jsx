import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [isCartEmpty, setIsCartEmpty] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/cart/detail");
        const data = await response.json();

        if (data.success) {
          if (data.cart.length === 0) {
            setIsCartEmpty(true);
            setCartItemsCount(0);
          } else {
            setIsCartEmpty(false);
            setCartItemsCount(data.cart.length);
          }
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, []);
  return (
    <CartContext.Provider
      value={{ cartItemsCount, isCartEmpty, setCartItemsCount, setIsCartEmpty }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
