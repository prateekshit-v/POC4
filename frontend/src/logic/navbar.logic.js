import { useCart } from "../../../backend/context/cart.context";
import { useEffect } from "react";

export const navbarLogic = () => {
  const { cartItemsCount, setCartItemsCount, isCartEmpty, setIsCartEmpty } =
    useCart();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/cart/detail");
        const data = await response.json();

        if (data && Array.isArray(data.cart)) {
          setIsCartEmpty(data.cart.length === 0);
          setCartItemsCount(data.cart.length);
        } else {
          console.error("Unexpected cart data:", data);
        }
      } catch (error) {
        console.error("Error fetching cart data:", error);
      }
    };

    fetchCart();
  }, [setIsCartEmpty, setCartItemsCount]);
  return { cartItemsCount, isCartEmpty, setCartItemsCount, setIsCartEmpty };
};
