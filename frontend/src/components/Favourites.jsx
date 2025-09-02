import "../styles/favourites.css";
import { useNavigate } from "react-router-dom";
import { favouritesLogic } from "../logic/favourites.logic";

function Favourites() {
  const navigate = useNavigate();
  const onProductClick = (product) => {
    navigate(`/products/${product.id}`);
  };

  const { products, loading } = favouritesLogic();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="row ms-5 product-list product-list-favourites w-75 overflow-y-scroll flex-wrap">
        {products.map((product) => (
          <div
            key={product.id}
            className=" product-card-favourites d-block "
            onClick={() => onProductClick(product)}
          >
            <img
              src={`http://localhost:3000${
                product.images[0]?.image_path || ""
              }`}
              alt={product.name}
              className="product-image product-image-favourites"
            />
            <div className=" product-details-favourites mt-2">
              <p className=" product-category-favourites d-flex justify-content-between">
                {product.category} <span>{product.sizes[0]?.size || ""}</span>
              </p>
              <h3 className="product-name product-name-favourites d-flex justify-content-between">
                {product.name}
                <span className="price-favourites">${product.price}</span>
              </h3>
            </div>
          </div>
        ))}
      </div>
      <hr className="w-75 ms-5" />
    </div>
  );
}

export default Favourites;
