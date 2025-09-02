import { useNavigate } from "react-router-dom";
import "../styles/carttotal.css";
import { carttotalLogic } from "../logic/carttotal.logic";

function CartTotal() {
  const navigate = useNavigate();
  const handleContinue = () => {
    navigate("/checkout");
  };
  const { totalPrice, isChecked, handleCheckboxChange } = carttotalLogic();
  return (
    <div className="cart-total mt-5 w-75">
      <div className="p-5">
        <div className="fw-bold mb-3">ORDER SUMMARY</div>
        <div className="d-flex justify-content-between pt-3">
          <p className="fw-bold">Subtotal</p>
          <p className="fw-bold">${totalPrice}</p>
        </div>
        <div className="d-flex justify-content-between">
          <p className="fw-bold">Shipping</p>
          <p className="fw-bold">$10</p>
        </div>
        <hr className="w-" />
        <div className="d-flex justify-content-between">
          <p className="fw-bold mb-3 ">
            TOTAL<span className="ps-2 text-secondary">(TAX INCL.)</span>
          </p>
          <p className="fw-bold">{totalPrice + 10}</p>
        </div>
        <div className="fw-bold mb-3">
          <input
            type="checkbox"
            name="agree"
            id="agree"
            onChange={handleCheckboxChange}
          />
          <span className="ps-2 text-secondary cart-total-agree">
            I agree to the Terms and Conditions
          </span>
        </div>
        <div>
          <button
            type="button"
            className="btn checkout-submit-button"
            disabled={!isChecked}
            onClick={handleContinue}
          >
            CONTINUE
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartTotal;
