import { useproductLogic } from "../logic/product.logic";
import "../styles/products.css";
import SearchIcon from "../assets/search.svg";

function Products({
  filter,
  setFilter,
  products,
  loading,
  onProductClick,
  isMobile,
  isFilterOpen,
}) {
  const { searchQuery, setSearchQuery, handleFilterClick, groupedProducts } =
    useproductLogic(
      filter,
      setFilter,
      products,
      loading,
      onProductClick,
      isFilterOpen
    );

  return (
    <div>
      <div
        className={`col-12 custom-product-main-heading mt-5 custom-sticky-position ${
          isFilterOpen ? "margin-left-negative" : ""
        }`}
      >
        <span className="text-secondary custom-product-main-heading">Home</span>
        /Products
      </div>

      <div
        className={`col-12 custom-product-sub-heading mt-2 custom-sticky-position ${
          isFilterOpen ? "margin-left-negative" : ""
        }`}
      >
        PRODUCTS
      </div>

      <div className="col-12 d-flex flex-sm-row flex-column mt-2">
        <div className="col-4 custom-sticky-position">
          <div className="input-group rounded custom-product-search-bar-parent">
            <input
              type="search"
              className={`rounded custom-search custom-product-search-bar ${
                isFilterOpen ? "margin-left-negative-bar" : ""
              }`}
              placeholder="Search"
              aria-label="Search"
              aria-describedby="search-addon"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <span className="border-0" id="search-addon">
              <img
                src={SearchIcon}
                className="fas fa-search custom-icon custom-product-search-bar-icon"
              />
            </span>
          </div>
        </div>

        <div className="col-sm-8 col-12">
          <ul type="none" className="custom-products-heading-ul d-flex mb-2">
            {[
              "NEW",
              "SHIRT",
              "POLO SHIRT",
              "SHORT",
              "SUIT",
              "BEST SELLERS",
              "TSHIRT",
              "JEANS",
              "JACKET",
              "COAT",
            ].map((category) => (
              <li
                key={category}
                className={`filter-button mb-1 ${
                  filter.category.toLowerCase() === category.toLowerCase()
                    ? "custom-selected-category"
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
        </div>
      </div>

      <div className="col-12">
        {loading ? (
          <div className="loading ms-4 ps-1">Loading...</div>
        ) : (
          <div className="main-product-list-container d-flex flex-wrap">
            {groupedProducts.map((group, index) => (
              <div
                key={group[0]?.id || index}
                className="product-row d-flex justify-content-between mb-3 custom-display-product"
              >
                {group.map((product) => (
                  <div
                    key={product.id}
                    className="main-product-item col-4 me-5"
                  >
                    <img
                      src={`http://localhost:3000${product.images[0]}`}
                      alt={product.name}
                      className="main-product-image"
                      onClick={() => onProductClick(product)}
                    />

                    <div className="main-product-info">
                      <div className="main-product-description mb-1">
                        {product.category}

                        <div
                          className="color-box"
                          style={{
                            backgroundColor: product.color[0],
                            width: "0.5dvw",
                            height: "1dvh",
                            display: "inline-block",
                            marginLeft: "10px",
                          }}
                        />

                        {product.color.length > 1 && (
                          <span className="additional-colors">
                            +{product.color.length - 1}
                          </span>
                        )}
                      </div>

                      <h5 className="product-name text-black">
                        {product.name}
                        <span className="product-price text-black">
                          ${product.price}
                        </span>
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
