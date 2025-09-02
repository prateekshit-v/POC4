import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export const cartpageLogic = () => {
  const location = useLocation();
  const [viewFavorites, setViewFavorites] = useState(
    location.state?.viewFavorites || false
  );
  const [isMobile, setIsMobile] = useState(false);

  const handleFavoritesClick = () => {
    setViewFavorites(true);
  };

  const handleShoppingClick = () => {
    setViewFavorites(false);
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 575);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return { viewFavorites, handleShoppingClick, handleFavoritesClick, isMobile };
};
