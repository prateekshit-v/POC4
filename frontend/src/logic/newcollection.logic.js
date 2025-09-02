import { useState, useEffect } from "react";

export const usenewcollectionLogic = (
  currentPage,
  collectionType = "summer",
  limit = 2
) => {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!collectionType) {
        console.error("Collection type is undefined.");
        return;
      }

      try {
        const fetchUrl = `http://localhost:3000/api/products?collections=${encodeURIComponent(
          collectionType
        )}&page=${currentPage}&limit=${limit}`;
        const response = await fetch(fetchUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success) {
          setProducts(data.data);

          setTotalPages(data.totalPages);
        } else {
          console.log("No products found for this collection.");
        }
      } catch (error) {
        console.error("Error fetching products by collection:", error);
      } finally {
        setLoading(false);
      }
    };

    if (collectionType) {
      setLoading(true);

      fetchProducts();
    }
  }, [collectionType, currentPage, limit]);

  return { loading, products };
};
