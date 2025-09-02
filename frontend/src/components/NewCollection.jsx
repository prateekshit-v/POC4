import "../styles/collection.css";
import { useNavigate } from "react-router-dom";
import { usenewcollectionLogic } from "../logic/newcollection.logic";

function NewCollection({ currentPage, collectionType = "summer", limit = 2 }) {
  const navigate = useNavigate();

  const onProductClick = (product) => {
    navigate(`/products/${product.id}`);
  };

  const { loading, products } = usenewcollectionLogic(
    currentPage,
    collectionType,
    limit
  );

  return (
    <div className="container ms-0 ps-0 custom-margin-collection">
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="my-4">
          <div className="row main-new-collection-div">
            {products.length > 0 ? (
              products.map((product, index) => (
                <div className="col-6 mb-2" key={product.id}>
                  <div className="card w-75 h-75 custom-card d-flex g-1">
                    <img
                      src={`http://localhost:3000${product.images[0].image_path}`}
                      className="card-img-top custom-img"
                      alt={product.name}
                      style={{
                        objectPosition: index === 0 ? "bottom" : "center",
                      }}
                      onClick={() => onProductClick(product)}
                    />
                    <div className="mobile-view product-info">
                      <div className="product-description">
                        {product.category}
                      </div>
                      <div className="product-name d-flex justify-content-between">
                        <span>{product.name}</span>
                        <span>${product.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No products available in this collection.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NewCollection;
