import "../styles/displayorder.css";
import CrossIcon from "../assets/cross.svg";
import RefreshUpIcon from "../assets/refresh-up.svg";
import RefreshDownIcon from "../assets/refresh-down.svg";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "../assets/Vector (3).svg";
import WishIcon from "../assets/wishlist.svg";
import { displayorderLogic } from "../logic/displayorder.logic.js";

function DisplayOrder() {
  const navigate = useNavigate();
  const onProductClick = (product) => {
    navigate(`/products/${product}`);
  };

  const {
    isCartEmpty,
    cartItems,
    favorites,
    removeItem,
    updateQuantity,
    toggleFavorite,
  } = displayorderLogic();
  return (
    <div>
      {isCartEmpty ? (
        <div className="ms-5">Your cart is empty.</div>
      ) : (
        <div className="row ms-5 main-product-display-checkout w-75 overflow-y-scroll">
          {cartItems.map((item) => (
            <div key={item.id} className="order-item d-block w-50">
              <div className="order-item-image d-flex order-item-image-div-cart position-relative">
                <img
                  src={`http://localhost:3000${item.image}`}
                  alt={item.name}
                  className=" order-item-image-cart"
                  onClick={() => onProductClick(item.productId)}
                />
                <button
                  className="display-order-favorite-button position-absolute"
                  onClick={() => toggleFavorite(item.productId)}
                >
                  <img
                    src={favorites[item.productId] ? WishIcon : FavoriteIcon}
                    alt="favorite icon"
                    className="display-order-favorite-icon"
                  />
                </button>
                <div className="order-item-image-text d-flex flex-column">
                  <button
                    className="remove-from-cart mb-5"
                    onClick={() => removeItem(item.id)}
                  >
                    <img src={CrossIcon} className="cross-icon" />
                  </button>
                  <p className="product-size text-center">{item.size}</p>
                  <div
                    className="color-box mb-4 color-box-cart"
                    style={{
                      backgroundColor: item.color,
                      width: "1.5dvw",
                      height: "2.5dvh",
                      display: "inline-block",
                      marginLeft: "0.2dvw",
                    }}
                  />
                  <button
                    className="main-quantity-product quantity-change-button"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                  <button
                    className="main-quantity-product product-quantity"
                    disabled="disabled"
                  >
                    {item.quantity}
                  </button>
                  <button
                    className="main-quantity-product quantity-change-button"
                    onClick={() => updateQuantity(item.id, -1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <button
                    className="refresh-changes mt-4"
                    onClick={() => window.location.reload()}
                  >
                    <img
                      src={RefreshUpIcon}
                      alt=""
                      className="refresh-icon-up"
                    />
                    <img
                      src={RefreshDownIcon}
                      alt=""
                      className="refresh-icon-down"
                    />
                  </button>
                </div>
              </div>
              <div className="d-block">
                <div>
                  <p>{item.category}</p>
                </div>
                <div className="d-flex justify-content-between product-info product-info-cart">
                  <p className="align-items-center fw-bold">{item.name}</p>
                  <p className="fw-bold">${item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <hr className="w-75 ms-5" />
    </div>
  );
}

export default DisplayOrder;
