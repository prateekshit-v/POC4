import DisplayOrder from "../components/DisplayOrder";
import CartTotal from "../components/CartTotal";
import Favourites from "../components/Favourites";
import FavoriteIcon from "../assets/Vector (3).svg";
import { cartpageLogic } from "../logic/cartpage.logic";

function CartPage() {
  const { viewFavorites, handleShoppingClick, handleFavoritesClick, isMobile } =
    cartpageLogic();

  return (
    <div className="row">
      <div className="col-12 mt-5 ms-5 cart-page-main-heading">
        <button
          type="button"
          className={`btn ${!viewFavorites ? "fw-bold" : ""}`}
          onClick={handleShoppingClick}
        >
          SHOPPING BAG
        </button>
        <button
          type="button"
          className={`btn ${viewFavorites ? "fw-bold" : ""}`}
          onClick={handleFavoritesClick}
        >
          <img
            src={FavoriteIcon}
            alt="Favorite Icon"
            className="custom-favorite-icon-heading"
            style={{
              width: "1dvw",
              height: "2dvh",
              marginTop: "-0.5dvh",
              marginRight: "0.5dvw",
            }}
          />
          FAVOURITES
        </button>
      </div>
      <hr className="w-50 ms-5 cart-page-main-hr" />

      {isMobile ? (
        <div>
          <div className="col-12">
            {viewFavorites ? <Favourites /> : <DisplayOrder />}
          </div>
          <div className="col-12">
            <CartTotal />
          </div>
        </div>
      ) : (
        <div className="row cart-page-desktop d-flex">
          <div className="col-8">
            {viewFavorites ? <Favourites /> : <DisplayOrder />}
          </div>
          <div className="col-4">
            <CartTotal />
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
