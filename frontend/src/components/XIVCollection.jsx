import "../styles/xivcollection.css";
import DownIcon from "../assets/down.svg";
import AddIcon from "../assets/add.svg";
import { useNavigate } from "react-router-dom";
import { xivcollectionLogic } from "../logic/xivcollection.logic";

function XIVCollection() {
  const navigate = useNavigate();
  const onProductClick = (product) => {
    navigate(`/products/${product.id}`);
  };
  const {
    displayedProducts,
    loading,
    filteredProducts,
    filterCategory,
    addToCart,
    handleLoadMore,
    handleLoadLess,
    handleCategoryChange,
    handleSortChange,
  } = xivcollectionLogic();

  return (
    <div className="col-12">
      <div className="ms-4 mt-5 custom-head text-black ps-3 product-list-container">
        XIV
        <br />
        Collections
        <br />
        23-24
      </div>
      <div className="col-12 custom-hover">
        <div className="d-flex justify-content-end me-5 custom-hover custom-pagination-hide">
          <div className="custom-margin-year">Filters(+)</div>
          <div className="custom-margin-year">Sorts(-)</div>
        </div>
      </div>
      <div className="col-12 border-bottom border-2 custom-tags">
        <div
          className={`float-start custom-heading custom-hover ${
            filterCategory === "ALL" ? "highlight" : ""
          }`}
          onClick={() => handleCategoryChange("ALL")}
        >
          ALL
        </div>
        <div
          className={`float-start custom-heading custom-hover ${
            filterCategory === "MEN" ? "highlight" : ""
          }`}
          onClick={() => handleCategoryChange("MEN")}
        >
          MEN
        </div>
        <div
          className={`float-start custom-heading custom-hover ${
            filterCategory === "WOMEN" ? "highlight" : ""
          }`}
          onClick={() => handleCategoryChange("WOMEN")}
        >
          WOMEN
        </div>
        <div
          className={`float-start custom-heading custom-hover ${
            filterCategory === "KIDS" ? "highlight" : ""
          }`}
          onClick={() => handleCategoryChange("KIDS")}
        >
          KID
        </div>
        <div className="d-grid justify-content-end me-5 custom-hover custom-pagination-hide">
          <button
            onClick={() => handleSortChange("asc")}
            className="custom-button"
          >
            Less to More
          </button>
          <button
            onClick={() => handleSortChange("desc")}
            className="custom-button"
          >
            More to Less
          </button>
        </div>
      </div>
      {loading ? (
        <div className="loading ms-4 ps-1">Loading...</div>
      ) : (
        <div className="collection-product-list-container ms-4 ps-1">
          <div
            className={`collection-product-list ${
              window.innerWidth <= 575 ? "" : "row"
            }`}
            style={{ gap: "16px" }}
          >
            {displayedProducts.length > 0 ? (
              displayedProducts.map((product) => (
                <div
                  key={product.id}
                  className="col-4 modal-collection-product-item  d-flex flex-column align-items-center"
                >
                  <img
                    src={`http://localhost:3000${product.images[0]?.image_path}`}
                    alt={product.name}
                    className="collection-product-image img-fluid"
                    onClick={() => onProductClick(product)}
                  />
                  <button
                    className="add-icon-container-xiv d-grid justify-content-center align-items-center"
                    onClick={() => addToCart(product)}
                  >
                    <img src={AddIcon} alt="Add to cart" className="add-icon" />
                  </button>
                  <div className="modal-collection-product-info">
                    <div className="modal-collection-product-description">
                      {product.category}
                      <div
                        className="color-box"
                        style={{
                          backgroundColor:
                            product.colors && product.colors.length > 0
                              ? product.colors[0].color_code
                              : "transparent",
                          width: "0.5dvw",
                          height: "1dvh",
                          display: "inline-block",
                          marginLeft: "10px",
                        }}
                      />
                      {product.colors && product.colors.length > 1 && (
                        <span className="product-description mb-1">
                          +{product.colors.length - 1}
                        </span>
                      )}
                    </div>
                    <h5 className="modal-collection-product-name">
                      {product.name}
                      <span className="modal-collection-product-price">
                        ${product.price}
                      </span>
                    </h5>
                  </div>
                </div>
              ))
            ) : (
              <p>No products available.</p>
            )}
          </div>

          {displayedProducts.length < filteredProducts.length && (
            <div className="text-center mt-4">
              <button className="custom-button" onClick={handleLoadMore}>
                More
                <br />
                <img src={DownIcon} className="custom-image" />
              </button>
            </div>
          )}
        </div>
      )}
      {displayedProducts.length == filteredProducts.length && (
        <div className="text-center mt-4">
          <button className="custom-button" onClick={handleLoadLess}>
            Less
            <br />
            <img
              src={DownIcon}
              style={{ transform: "rotate(180deg)" }}
              className="custom-image"
            />
          </button>
        </div>
      )}
    </div>
  );
}

export default XIVCollection;
