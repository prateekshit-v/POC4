import { useEffect, useState } from "react";

export const favouritesLogic = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/favorites");
        const data = await response.json();

        if (data.success) {
          const favorites = data.data;
          // Fetch full product details for each favorite
          const productDetailsPromises = favorites.map(async (fav) => {
            const res = await fetch(
              `http://localhost:3000/api/products/${fav.product_id}`
            );
            const productData = await res.json();
            return productData.success ? productData.data : null;
          });
          const productsWithDetails = await Promise.all(productDetailsPromises);
          // Filter out any nulls (failed fetches)
          setProducts(productsWithDetails.filter((p) => p !== null));
        }
      } catch (error) {
        console.error("Error fetching favourites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavourites();
  }, []);

  return { products, loading };
};
