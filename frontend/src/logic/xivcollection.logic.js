import { useState, useEffect } from "react";

export const xivcollectionLogic = () => {
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const limit = 6;

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3000/api/products/previous-year`
      );
      const data = await response.json();
      if (data.success) {
        let products = data.data.all || [];

        // Filter by category
        if (filterCategory !== "ALL") {
          products = products.filter(
            (product) => product.category.toUpperCase() === filterCategory
          );
        }

        // Sort products
        products.sort((a, b) =>
          sortOrder === "asc" ? a.price - b.price : b.price - a.price
        );

        setFilteredProducts(products);
        setDisplayedProducts(products.slice(0, limit));
      } else {
        setFilteredProducts([]);
        setDisplayedProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setFilteredProducts([]);
      setDisplayedProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filterCategory, sortOrder, page]);

  const handleCategoryChange = (category) => {
    setFilterCategory(category);
    setPage(1);
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
  };

  const handleLoadMore = () => {
    const newPage = page + 1;
    setPage(newPage);
    setDisplayedProducts(filteredProducts.slice(0, newPage * limit));
  };

  const handleLoadLess = () => {
    const newPage = Math.max(1, page - 1);
    setPage(newPage);
    setDisplayedProducts(filteredProducts.slice(0, newPage * limit));
  };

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
      favorites: false,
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
      } else {
        console.error("Failed to add product to cart:", data.message);
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  return {
    displayedProducts,
    filteredProducts,
    filterCategory,
    loading,
    addToCart,
    handleLoadMore,
    handleLoadLess,
    handleCategoryChange,
    handleSortChange,
  };
};
