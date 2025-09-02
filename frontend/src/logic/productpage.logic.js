import { useState, useEffect } from "react";
export const productpageLogic = () => {
  const [filter, setFilter] = useState({
    category: "ALL",
    size: "ALL",
    availability: {
      available: false,
      outOfStock: false,
    },
    color: "ALL",
    priceRange: {
      min: 0,
      max: 1000,
    },
    collection: "ALL",
    tags: [],
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [uniqueColors, setUniqueColors] = useState([]);
  const [collections, setCollections] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchUniqueColors = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/products/unique-colors`
        );
        const data = await response.json();
        if (data.success) {
          setUniqueColors(data.data);
        }
      } catch (error) {
        console.error("Error fetching unique colors:", error);
      }
    };

    fetchUniqueColors();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { category, size, availability, color, collection, tags } = filter;

      try {
        let query = `http://localhost:3000/api/products/all?category=${category}&size=${size}&color=${color}&collection=${collection}`;

        if (tags.length > 0) {
          query += `&tags=${tags.join(",")}`;
        }

        if (availability.available) query += "&availability=available";
        if (availability.outOfStock) query += "&availability=outOfStock";

        const response = await fetch(query);
        const data = await response.json();

        if (data.success) {
          setProducts(data.data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filter, isMobile]);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/products/collections"
        );
        const data = await response.json();
        if (data.success) {
          setCollections(data.data);
        }
      } catch (error) {
        console.error("Error fetching collections:", error);
      }
    };

    fetchCollections();
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 575);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {}, [isMobile]);

  const availableCount = products.filter((product) => product.stock > 0).length;
  const outOfStockCount = products.filter(
    (product) => product.stock === 0
  ).length;

  return {
    isMobile,
    isFilterOpen,
    setIsFilterOpen,
    filter,
    setFilter,
    uniqueColors,
    collections,
    availableCount,
    outOfStockCount,
    products,
    loading,
    setSelectedProduct,
  };
};
