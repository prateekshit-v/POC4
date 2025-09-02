import { useEffect, useState } from "react";

export const useproductLogic = (filter, setFilter, products) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 575);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const [searchQuery, setSearchQuery] = useState("");

  const handleFilterClick = (filterType, filterCategory) => {
    setFilter((prevState) => {
      const newFilterValue =
        prevState[filterCategory] === filterType ? "ALL" : filterType;
      return { ...prevState, [filterCategory]: newFilterValue };
    });
  };

  const transformedProducts = products.map((product) => {
    return {
      ...product,
      images: product.images ? product.images.map((img) => img.image_path) : [],
      color: product.colors ? product.colors.map((c) => c.color_code) : [],
      size: product.sizes ? product.sizes.map((s) => s.size) : [],
      tags: product.tags ? product.tags.map((t) => t.tag) : [],
      collections: product.collections
        ? product.collections.map((col) => col.collection)
        : [],
    };
  });

  const filteredProducts = transformedProducts.filter((product) => {
    const matchesCategory =
      filter.category === "ALL" ||
      product.category.toUpperCase() === filter.category.toUpperCase();

    const matchesSize =
      filter.size === "ALL" || product.size.includes(filter.size);

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesAvailability =
      (filter.availability.available && product.stock > 0) ||
      (filter.availability.outOfStock && product.stock === 0) ||
      (!filter.availability.available && !filter.availability.outOfStock);

    const matchesColor =
      filter.color === "ALL" || product.color.includes(filter.color);

    const matchesPrice =
      product.price >= filter.priceRange.min &&
      product.price <= filter.priceRange.max;

    return (
      matchesCategory &&
      matchesSize &&
      matchesSearch &&
      matchesAvailability &&
      matchesColor &&
      matchesPrice
    );
  });

  const groupProducts = (products) => {
    const grouped = [];

    if (isMobile) {
      for (let i = 0; i < products.length; i += 2) {
        grouped.push(products.slice(i, i + 2));
      }
    } else {
      for (let i = 0; i < products.length; i += 3) {
        grouped.push(products.slice(i, i + 3));
      }
    }

    return grouped;
  };

  const groupedProducts = groupProducts(filteredProducts);

  return { searchQuery, setSearchQuery, handleFilterClick, groupedProducts };
};
