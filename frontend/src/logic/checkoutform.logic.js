import { useEffect, useState } from "react";

export const checkoutformLogic = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://api.first.org/data/v1/countries");
        const data = await response.json();
        if (data.status === "OK") {
          setCountries(Object.values(data.data));
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);
  return { countries };
};
