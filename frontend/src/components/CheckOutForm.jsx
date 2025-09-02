import "../styles/checkoutform.css";
import VectorIcon from "../assets/Vector.svg";
import { checkoutformLogic } from "../logic/checkoutform.logic";

function CheckOutForm() {
  const { countries } = checkoutformLogic();

  return (
    <div className="col-6 align-items-center">
      <div>
        <form action="post" className="checkout-form">
          <label htmlFor="contact" className="mt-4 checkout-contact fw-bold">
            CONTACT INFO
          </label>
          <input
            type="email"
            className="form-control"
            name="email"
            id="contact"
            placeholder="Email"
          />
          <input
            type="text"
            className="form-control"
            name="phone"
            id="contact"
            placeholder="Phone"
          />
          <label htmlFor="shipping" className="mt-5 checkout-shipping fw-bold">
            SHIPPING ADDRESS
          </label>
          <div className="d-flex">
            <input
              type="text"
              className="form-control w-50 me-2"
              name="first"
              id="first"
              placeholder="First Name"
            />
            <input
              type="text"
              className="form-control w-50"
              name="last"
              id="last"
              placeholder="Last Name"
            />
          </div>
          <select className="form-control" name="country" id="country">
            <option value="Country">Country</option>
            {countries.map((country) => (
              <option key={country.country} value={country.country}>
                {country.country}
              </option>
            ))}
          </select>

          <input
            type="text"
            className="form-control"
            name="state"
            id="state"
            placeholder="State/Region"
          />
          <input
            type="text"
            className="form-control"
            name="address"
            id="address"
            placeholder="Address"
          />
          <div className="d-flex">
            <input
              type="text"
              className="form-control w-50 me-2"
              name="city"
              id="city"
              placeholder="City"
            />
            <input
              type="text"
              className="form-control w-50"
              name="postal"
              id="postal"
              placeholder="Postal Code"
            />
          </div>
          <button
            type="button"
            className="btn float-end checkout-submit-button mt-3 fw-bold"
          >
            Shipping <img src={VectorIcon} className="" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckOutForm;
