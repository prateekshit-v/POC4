import MenuIcon from "../assets/menu.svg";
import LogoIcon from "../assets/logo.svg";
import WishListIcon from "../assets/wishlist.svg";
import CartIcon from "../assets/cart.svg";
import ProfileIcon from "../assets/profile.svg";
import ActiveIcon from "../assets/active.svg";
import { navbarLogic } from "../logic/navbar.logic.js";
import "../styles/navbar.css";

import { useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  const handleCart = () => {
    navigate("/cart", { state: { viewFavorites: false } });
  };
  const handleFavourites = () => {
    navigate("/cart", { state: { viewFavorites: true } });
  };
  const handleHome = () => {
    navigate("/");
  };
  const { cartItemsCount, isCartEmpty } = navbarLogic();

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary custom-nav">
      <div className="container-fluid">
        <div className="me-lg-3 me-0">
          <button
            className="custom-menu"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarToggler"
            aria-controls="navbarToggler"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <img src={MenuIcon} alt="Menu" className="custom-menu-icon" />
          </button>
        </div>
        <div className="container">
          <div
            className="collapse navbar-collapse custom-nav-menu"
            id="navbarToggler"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Collections
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  New
                </a>
              </li>
            </ul>
          </div>
        </div>
        <a>
          <img
            src={LogoIcon}
            alt="Logo"
            className="float-end "
            onClick={handleHome}
            style={{ cursor: "pointer" }}
          />
        </a>
        <div className="container d-flex justify-content-end custom-hide">
          <button onClick={handleFavourites}>
            <img src={WishListIcon} alt="Wishlist" className="custom-hide" />
          </button>
          <button
            className="border-5 bg-black rounded-4 ms-5 text-white custom-cart custom-hide"
            onClick={handleCart}
          >
            Cart
          </button>
          <button className="cart-icon-wrapper" onClick={handleCart}>
            {!isCartEmpty && (
              <img
                src={ActiveIcon}
                alt="Active"
                className="custom-nav-active-icon"
              />
            )}
            <img src={CartIcon} alt="Cart" className="custom-nav-icon" />
          </button>
          <button>
            <img
              src={ProfileIcon}
              alt="Profile"
              className="ms-4 custom-nav-icon"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
