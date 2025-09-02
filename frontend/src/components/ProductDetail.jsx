import VectorIcon from "../assets/Vector.svg";
import { useNavigate } from "react-router-dom";
import WishListIcon from "../assets/wishlist.svg";
import WishIcon from "../assets/Vector (3).svg";
import { productdetailLogic } from "../logic/productdetail.logic";

import "../styles/productdetail.css";

const ProductDetail = () => {
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate("/products");
  };
  const {
    mainImage,
    product,
    isFavorite,
    selectedColor,
    selectedSize,
    loading,
    toggleFavorite,
    addToCart,
    setMainImage,
    setSelectedColor,
    setSelectedSize,
  } = productdetailLogic();
  if (loading) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="row mt-5 pt-5 main-product-detail-div">
      <div className="col-6 ">
        <div className="product-detail-container">
          <div className="image-section d-flex flex-row">
            <button className="back-image-button" onClick={handleBackClick}>
              <img src={VectorIcon} alt="back-image" className="back-image" />
            </button>
            <img
              src={`http://localhost:3000${mainImage}`}
              alt={product.name}
              className="product-detail-image"
            />
            <div className="stacked-images">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={`http://localhost:3000${image}`}
                  alt={`${product.name} - ${index + 1}`}
                  className={`stacked-image mb-2 ${
                    mainImage === image
                      ? "highlighted"
                      : "not-highlighted-image"
                  }`}
                  onClick={() => setMainImage(image)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="col-6 info-section d-grid">
        <div className="border border-2 w-75 h-100 justify-content-center align-content-center text-center main-border-info-section">
          <div className="m-5 text-start position-relative">
            <button
              className="favorite-button product-favorite-button position-absolute"
              onClick={toggleFavorite}
            >
              <img
                src={isFavorite ? WishListIcon : WishIcon}
                alt="favorite icon"
                className="favorite-icon custom-favorite-icon-heading"
              />
            </button>
            <h1 className="custom-product-heading">{product.name}</h1>
            <p className="price">${product.price}</p>
            <div className="text-secondary mrp-text">
              MRP incl. of all taxes
            </div>
            <p className="description mt-5 mb-5">{product.description}</p>
            <div className="text-secondary mt-5 color-text">Color</div>
            <div className="color-selection ">
              {product.colors.map((color, index) => (
                <div
                  key={index}
                  className={
                    `color-swatch` +
                    (selectedColor === color.color_code
                      ? " selected-color-product-detail"
                      : "")
                  }
                  style={{ backgroundColor: color.color_code }}
                  onClick={() => setSelectedColor(color.color_code)}
                />
              ))}
            </div>
            <div className="text-secondary mt-3 size-text">Size</div>
            <div className="size-selection">
              {product.sizes.map((size, index) => (
                <button
                  key={index}
                  className={`size-button ${
                    selectedSize === size.size ? "selected" : ""
                  }`}
                  onClick={() => setSelectedSize(size.size)}
                >
                  {size.size}
                </button>
              ))}
            </div>

            <div className="text-secondary mt-3 justify-content-center d-flex base-text">
              FIND YOUR SIZE | MEASUREMENT GUIDE
            </div>
            <div className="add-to-cart-container">
              <button className="add-to-cart mt-2 w-100" onClick={addToCart}>
                ADD
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
