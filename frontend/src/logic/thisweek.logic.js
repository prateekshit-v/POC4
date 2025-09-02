import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../../backend/context/cart.context";

export const thisweekLogic = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [product, setProduct] = useState(null);
  const { cartItemsCount, setCartItemsCount, isCartEmpty, setIsCartEmpty } =
    useCart();

  const handleNext = () => {
    if (currentIndex + itemsPerPage < products.length) {
      setCurrentIndex((prev) => prev + itemsPerPage);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage));
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 768 ? 2 : 4);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/products/new-this-week?page=1`
        );
        const data = await response.json();
        if (data.success) {
          setProducts(data.data);
          setTotalCount(data.data.length);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!id) {
      fetchProducts();
    } else {
      const fetchProduct = async () => {
        try {
          const response = await fetch(
            `http://localhost:3000/api/products/${id}`
          );
          const data = await response.json();

          if (data.success) {
            setProduct(data.data);
          } else {
            console.error("Product not found");
            setProduct(null);
          }
        } catch (error) {
          console.error("Error fetching product:", error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id]);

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

  const addToCart = async (product) => {
    if (!product) {
      console.error("Product is null or undefined, cannot add to cart");
      return;
    }

    const cartItem = {
      productId: product.id,
      quantity: 1,
      price: product.price,
      size:
        product.sizes && product.sizes.length > 0
          ? product.sizes[0].size
          : null,
      color:
        product.colors && product.colors.length > 0
          ? product.colors[0].color_code
          : null,
      name: product.name,
      image:
        product.images && product.images.length > 0
          ? product.images[0].image_path
          : null,
      category: product.category,
    };

    try {
      const response = await fetch("http://localhost:3000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cartItem),
      });

      const data = await response.json();
      if (data.success) {
        alert(`Product added to cart successfully: ${product.name}`);
        setCartItemsCount(cartItemsCount + 1);
        setIsCartEmpty(false);
      } else {
        console.error("Failed to add product to cart:", data.message);
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };
  return {
    totalCount,
    currentIndex,
    itemsPerPage,
    loading,
    products,
    handlePrev,
    handleNext,
    addToCart,
  };
};
