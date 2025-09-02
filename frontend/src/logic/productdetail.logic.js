import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../../backend/context/cart.context";
export const productdetailLogic = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stock, setStock] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [mainImage, setMainImage] = useState("");
  const { cartItemsCount, setCartItemsCount, setIsCartEmpty } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/products/${id}`
        );

        const data = await response.json();

        if (data.success) {
          setProduct(data.data);
          setStock(data.data.is_in_stock);
          setMainImage(data.data.images[0]?.image_path || "");
          setSelectedSize(data.data.sizes[0]?.size || "");
          setSelectedColor(data.data.colors[0]?.color_code || "");
        } else {
          console.error("Product not found");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const toggleFavorite = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsFavorite(!isFavorite);
      } else {
        console.error(
          "Failed to toggle favorite:",
          data.message || "Unknown error"
        );
        alert(`Error: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      alert("An unexpected error occurred while toggling favorite.");
    }
  };

  useEffect(() => {
    const checkIfFavorite = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/favorites/check/${id}`
        );
        const data = await response.json();

        if (data.success) {
          setIsFavorite(true);
        } else {
          setIsFavorite(false);
        }
      } catch (error) {
        console.error("Error checking favorite status:", error);
      }
    };

    if (id) checkIfFavorite();
  }, [id]);

  const addToCart = async () => {
    const cartItem = {
      productId: product.id,
      quantity: 1,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      name: product.name,
      image: mainImage,
    };

    try {
      const response = await fetch("http://localhost:3000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(cartItem),
      });

      const data = await response.json();

      if (data.success) {
        setCartItemsCount(cartItemsCount + 1);
        setIsCartEmpty(false);
        alert(`Product added to cart successfully: ${product.name}`);
      } else {
        console.error("Failed to add product to cart:", data.message);
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  return {
    mainImage,
    product,
    isFavorite,
    selectedColor,
    selectedSize,
    loading,
    toggleFavorite,
    addToCart,
    setMainImage,
    setSelectedColor,
    setSelectedSize,
  };
};
