import "../styles/thisweek.css";
import BackIcon from "../assets/back.svg";
import ForwardIcon from "../assets/forward.svg";
import AddIcon from "../assets/add.svg";
import { useNavigate } from "react-router-dom";
import { thisweekLogic } from "../logic/thisweek.logic";

function ThisWeek() {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/products");
  };

  const onProductClick = (product) => {
    navigate(`/products/${product.id}`);
  };
  const {
    totalCount,
    currentIndex,
    itemsPerPage,
    loading,
    products,
    handlePrev,
    handleNext,
    addToCart,
  } = thisweekLogic();
  return (
    <div className="col-12">
      <div className="ms-4 mt-5 custom-head text-black ps-3">
        New <br />
        This Week<sup className="custom-sup">({totalCount})</sup>
        <div className="float-end see-all custom-hide" onClick={handleNavigate}>
          See All
        </div>
      </div>

      {loading ? (
        <div className="loading ms-4 ps-1">Loading...</div>
      ) : (
        <div className="product-list-container ms-4 ps-1">
          <div className="product-list">
            {products
              .slice(currentIndex, currentIndex + itemsPerPage)
              .map((product) => (
                <div
                  key={product.id}
                  className="product-item d-flex flex-column align-items-center"
                >
                  <img
                    src={`http://localhost:3000${
                      product.images[0].image_path || ""
                    }`}
                    alt={product.name}
                    className="product-image"
                    onClick={() => onProductClick(product)}
                  />
                  <button
                    className="add-icon-container-week d-grid justify-content-center align-items-center"
                    onClick={() => addToCart(product)}
                  >
                    <img src={AddIcon} alt="Add to cart" className="add-icon" />
                  </button>
                  <div className="product-info">
                    <div className="product-description mb-1">
                      {product.category}
                      <div
                        className="color-box"
                        style={{
                          backgroundColor: product.colors[0],
                          width: "0.5dvw",
                          height: "1dvh",
                          display: "inline-block",
                          marginLeft: "10px",
                        }}
                      />
                      {product.colors.length > 1 && (
                        <span className="product-description mb-1">
                          +{product.colors.length - 1}
                        </span>
                      )}
                    </div>
                    <h5 className="product-name text-black">
                      {product.name}{" "}
                      <span className="product-price text-black">
                        ${product.price}
                      </span>
                    </h5>
                  </div>
                </div>
              ))}
          </div>

          <div className="pagination-controls">
            <button onClick={handlePrev} disabled={currentIndex === 0}>
              <img src={BackIcon} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex + itemsPerPage >= products.length}
            >
              <img src={ForwardIcon} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ThisWeek;
