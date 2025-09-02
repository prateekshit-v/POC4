import "../styles/orders.css";
import { orderLogic } from "../logic/orders.logic.js";
import { useNavigate } from "react-router-dom";

function Orders() {
  const navigate = useNavigate();
  const onProductClick = (product) => {
    navigate(`/products/${product}`);
  };
  const { totalPrice, totalCount, isCartEmpty, cartItems, getColorName } =
    orderLogic();

  return (
    <div className="col-6 d-flex flex-column align-items-start order-checkout p-5 me-5">
      <div className="float-end bg-white text-primary total-count-checkout mb-3">
        ({totalCount})
      </div>
      <div className="your-order-heading mt-2 fw-bold">YOUR ORDER</div>
      {isCartEmpty ? (
        <div>Your cart is empty.</div>
      ) : (
        <div className="order-details mt-5">
          <div className=" overflow-y-scroll main-product-display-checkout">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="order-item"
                onClick={() => onProductClick(item.productId)}
              >
                <img
                  src={`http://localhost:3000${item.image}`}
                  alt={item.name}
                  className="checkout-order-item-image"
                />
                <div className="order-item-info">
                  <div className="d-flex justify-content-between">
                    <p className="align-items-center fw-bold">{item.name}</p>
                    <button className="text-decoration-underline fw-bold checkout-change">
                      Change
                    </button>
                  </div>
                  <p className="color-size text-secondary">
                    {getColorName(item.colors)}/{item.sizes}
                  </p>
                  <div className="order-item-quantity d-flex justify-content-between mt-5">
                    <p className="text-primary fw-bold">({item.quantity})</p>
                    <p className=" fw-bold">${item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr className="w-75" />
          <div className="final-add">
            <div className="d-flex justify-content-between">
              <p className=" fw-bold">SubTotal</p>
              <p className=" fw-bold"> ${totalPrice}</p>
            </div>
            <div className="d-flex justify-content-between">
              <p className=" fw-bold">Shipping</p>
              <p className="shipping-total text-secondary">
                Calculated at next step
              </p>
            </div>
          </div>
          <hr className="w-75 custom-hr-order" />
          <div className="order-total">
            <div className="d-flex justify-content-between">
              <p className=" fw-bold">Total</p>
              <p className=" fw-bold">${totalPrice + 10}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
