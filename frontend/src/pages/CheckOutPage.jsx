import "../styles/checkout.css";
import VectorIcon from "../assets/Vector.svg";
import { useNavigate } from "react-router-dom";
import CheckOutForm from "../components/CheckOutForm";
import Orders from "../components/Orders";

function CheckOutPage() {
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate("/cart");
  };

  return (
    <div className="container-fluid">
      <div className="row mt-5 pt-5 ms-5 check-out-page">
        <div className="col-12 d-flex align-items-center custom-checkout-top-heading-margin">
          <button
            className="back-to-product border-0"
            onClick={handleBackClick}
          >
            <img
              src={VectorIcon}
              className="back-to-product-icon mb-5"
              alt="Back to Products"
            />
          </button>
        </div>
        <div className="row">
          <div className="main-heading-checkout mb-3 custom-checkout-top-heading-margin">
            CHECKOUT
          </div>
          <div className="col-12">
            <ul
              className="list-group list-group-flush d-flex flex-row main-checkout-page-top-list"
              type="none"
            >
              <li className="">
                <button className="checkout-main-heading-button fw-bold">
                  INFORMATION
                </button>
              </li>
              <li className="">
                <button className="checkout-main-heading-button">
                  SHIPPING
                </button>
              </li>
              <li className="">
                <button className="checkout-main-heading-button">
                  PAYMENT
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="row justify-content-between custom-checkout-main-margin">
          <CheckOutForm />
          <div className="col-1"></div>
          <Orders />
        </div>
      </div>
    </div>
  );
}
export default CheckOutPage;
