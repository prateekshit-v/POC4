import { useEffect, useState } from "react";

export const usefilterLogic = (
  filter,
  setFilter,
  availableCount,
  outOfStockCount,
  uniqueColors,
  collections,
  isMobile
) => {
  const [availability, setAvailability] = useState({
    available: false,
    outOfStock: false,
  });

  const [tags, setTags] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100);
  const [localMinPrice, setLocalMinPrice] = useState(0);
  const [localMaxPrice, setLocalMaxPrice] = useState(100);
  const [openSections, setOpenSections] = useState({
    // filter: false,
    availability: false,
    category: false,
    color: false,
    priceRange: false,
    collection: false,
    tags: false,
  });

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/products/tags");
        const data = await response.json();

        if (data.success) {
          setTags(data.data.map((t) => t.tag));
        }
      } catch (error) {
        console.error("Error fetching tags:", error);
      }
    };

    fetchTags();
  }, []);

  useEffect(() => {
    setOpenSections((prev) => ({
      ...prev,
      filter: !isMobile,
    }));
  }, [isMobile]);

  const handleTagsChange = (tag, isChecked) => {
    setFilter((prevState) => {
      let updatedTags;

      if (isChecked) {
        updatedTags = [...prevState.tags, tag];
      } else {
        updatedTags = prevState.tags.filter((t) => t !== tag);
      }

      return { ...prevState, tags: updatedTags };
    });
  };

  const handleFilterClick = (filterType, filterCategory) => {
    setFilter((prevState) => {
      if (prevState[filterCategory] === filterType) {
        return { ...prevState, [filterCategory]: "ALL" };
      } else {
        return { ...prevState, [filterCategory]: filterType };
      }
    });
  };

  const handleAvailabilityChange = (e) => {
    const { name, checked } = e.target;

    setAvailability((prev) => ({
      ...prev,

      [name]: checked,
    }));

    setFilter((prevState) => ({
      ...prevState,

      availability: {
        available:
          name === "available" ? checked : prevState.availability.available,

        outOfStock:
          name === "outOfStock" ? checked : prevState.availability.outOfStock,
      },
    }));
  };

  const handleCheckboxChange = (type) => {
    setFilter((prevState) => ({
      ...prevState,

      availability: {
        ...prevState.availability,

        [type]: !prevState.availability[type],
      },
    }));
  };

  const handleColorChange = (color) => {
    setFilter((prevState) => ({
      ...prevState,

      color: color === "ALL" ? "ALL" : color,
    }));
  };

  const handlePriceChange = () => {
    const min = parseFloat(minPrice) || 0;
    const max = parseFloat(maxPrice) || 1000;
    if (min > max) {
      setMaxPrice(min);
    }

    setFilter((prevState) => ({
      ...prevState,
      priceRange: { min: localMinPrice, max: localMaxPrice },
    }));
  };

  const handleCollectionChange = (event) => {
    const selectedCollection = event.target.value;

    setFilter((prevState) => ({
      ...prevState,

      collection: selectedCollection,
    }));
  };

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,

      [section]: !prev[section],
    }));
  };

  const renderFilterContent = () => {
    return (
      <div>
        <div
          className={`row ms-sm-2 accordion ${
            !isMobile
              ? "d-md-block custom-filter-mobile"
              : "custom-filter-accordian-button"
          }`}
          id="accordionExample"
        >
          <div className="col-12">
            Size
            <ul
              type="none"
              className="d-flex border-2 border-secondary custom-filter-ul ps-0 pt-1"
            >
              {["XS", "S", "M", "L", "XL", "2X"].map((size) => (
                <li
                  key={size}
                  className={`filter-button me-2 ${
                    filter.size === size ? "custom-selected-size" : ""
                  }`}
                  onClick={() => handleFilterClick(size, "size")}
                >
                  {size}
                </li>
              ))}
            </ul>
            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("availability")}
              aria-expanded={openSections.availability}
            >
              Availability
            </button>

            {openSections.availability && (
              <div className="accordion-content ms-2">
                <div
                  className="btn-group d-grid custom-grid mt-3 gap-2"
                  role="group"
                  aria-label="Basic checkbox toggle button group"
                >
                  <input
                    type="checkbox"
                    name="available"
                    className="custom-checkbox"
                    checked={filter.availability.available}
                    onChange={() => handleCheckboxChange("available")}
                  />

                  <label>
                    Availability (
                    <span className="custom-count">{availableCount}</span>)
                  </label>

                  <input
                    type="checkbox"
                    name="outOfStock"
                    className="custom-checkbox"
                    checked={filter.availability.outOfStock}
                    onChange={() => handleCheckboxChange("outOfStock")}
                  />

                  <label>
                    Out Of Stock (
                    <span className="custcom-count">{outOfStockCount}</span>)
                  </label>
                </div>
              </div>
            )}

            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("category")}
              aria-expanded={openSections.category}
            >
              Category
            </button>

            {openSections.category && (
              <ul
                type="none"
                className="d-flex border-2 border-secondary custom-filter-ul-category ps-0 pt-3 ms-2"
              >
                {["Men", "Women", "Kids"].map((category) => (
                  <li
                    key={category}
                    className={`filter-button-category me-2 ${
                      filter.category.toLowerCase() === category.toLowerCase()
                        ? "custom-selected-size"
                        : ""
                    }`}
                    onClick={() =>
                      handleFilterClick(category.toLowerCase(), "category")
                    }
                  >
                    {category}
                  </li>
                ))}
              </ul>
            )}

            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("color")}
              aria-expanded={openSections.color}
            >
              Color
            </button>

            {openSections.color && (
              <div className="color-grid">
                <div
                  key="ALL"
                  className={`filter-button me-2 d-flex justify-content-center align-items-center ${
                    filter.color === "ALL" ? "custom-selected-size" : ""
                  }`}
                  onClick={() => handleColorChange("ALL")}
                  style={{
                    backgroundColor: "transparent",
                    width: "40px",
                    height: "40px",
                    border: "1px solid #000",
                    display: "inline-block",
                    cursor: "pointer",
                  }}
                >
                  A
                </div>

                {uniqueColors.map((color) => (
                  <div
                    key={color}
                    className={`filter-button me-2 ${
                      filter.color === color ? "custom-selected-size" : ""
                    }`}
                    onClick={() => handleColorChange(color)}
                    style={{
                      backgroundColor: color,

                      width: "40px",

                      height: "40px",

                      border: "1px solid #000",

                      display: "inline-block",

                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            )}

            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("priceRange")}
              aria-expanded={openSections.priceRange}
            >
              Price Range
            </button>

            {openSections.priceRange && (
              <div className="d-block justify-content-between ms-2">
                <div className="d-flex col-12 justify-content-between w-75">
                  <span>Min: ${localMinPrice}</span>
                  <span>Max: ${localMaxPrice}</span>
                </div>
                <div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={localMinPrice}
                    step={10}
                    onChange={(e) => {
                      const value = Math.min(
                        Number(e.target.value),
                        localMaxPrice
                      );
                      setLocalMinPrice(value);
                    }}
                    onMouseUp={handlePriceChange}
                    className="custom-range"
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={localMaxPrice}
                    onChange={(e) => {
                      const value = Math.max(
                        Number(e.target.value),
                        localMinPrice
                      );
                      setLocalMaxPrice(value);
                    }}
                    onMouseUp={handlePriceChange}
                    className="custom-range"
                  />
                </div>
              </div>
            )}

            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("collection")}
              aria-expanded={openSections.collection}
            >
              Collection
            </button>

            {openSections.collection && (
              <div className="filter-section d-flex ms-2">
                <label htmlFor="collection" className="w-75">
                  <select
                    id="collection"
                    className="w-100 text-center"
                    value={filter.collection}
                    onChange={handleCollectionChange}
                  >
                    <option value="ALL">All</option>

                    {collections.map((collection) => (
                      <option
                        key={collection.collection}
                        value={collection.collection}
                      >
                        {collection.collection}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            <hr className="text-secondary custom-line" />
          </div>

          <div className="col-11">
            <button
              className="accordion-button"
              type="button"
              onClick={() => toggleSection("tags")}
              aria-expanded={openSections.tags}
            >
              Tags
            </button>

            {openSections.tags && (
              <div className="d-flex flex-wrap mt-3 gap-2 flex-column  ms-2">
                {tags.map((tag) => (
                  <label key={tag} className="filter-checkbox-label ">
                    <input
                      type="checkbox"
                      value={tag}
                      checked={filter.tags.includes(tag)}
                      onChange={(e) =>
                        handleTagsChange(e.target.value, e.target.checked)
                      }
                    />

                    {tag}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return { renderFilterContent };
};
