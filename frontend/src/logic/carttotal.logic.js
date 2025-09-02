import { useEffect, useState } from "react";

export const carttotalLogic = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/cart/detail");
        const data = await response.json();

        if (data.success) {
          setCartItems(data.cart);
          const total = data.cart.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );
          setTotalPrice(total);
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, []);
  const [isChecked, setIsChecked] = useState(false);
  const handleCheckboxChange = (event) => setIsChecked(event.target.checked);
  return { totalPrice, isChecked, handleCheckboxChange };
};
