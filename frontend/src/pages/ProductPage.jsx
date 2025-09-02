import Filter from "../components/Filter";
import Products from "../components/Products";
import { useNavigate } from "react-router-dom";
import ForwardIcon from "../assets/forward.svg";
import { productpageLogic } from "../logic/productpage.logic";

function ProductPage() {
  const navigate = useNavigate();
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    navigate(`/products/${product.id}`);
  };

  const {
    isMobile,
    isFilterOpen,
    setIsFilterOpen,
    filter,
    setFilter,
    uniqueColors,
    collections,
    availableCount,
    outOfStockCount,
    products,
    loading,
    setSelectedProduct,
  } = productpageLogic();

  return (
    <div className="container-fluid">
      <div className="row">
        {isMobile ? (
          <>
            <div className="d-flex">
              <div
                className="filter-parent-container"
                style={{ position: "relative" }}
              >
                {!isFilterOpen && (
                  <button
                    className="accordion-button custom-button-show-filter"
                    onClick={() => setIsFilterOpen(true)}
                  >
                    Filter
                    <img src={ForwardIcon} className="close-filter-icon" />
                  </button>
                )}
              </div>
              {isFilterOpen && (
                <div className="col-5">
                  <Filter
                    filter={filter}
                    setFilter={setFilter}
                    uniqueColors={uniqueColors}
                    collections={collections}
                    availableCount={availableCount}
                    outOfStockCount={outOfStockCount}
                    isMobile={isMobile}
                    isFilterOpen={isFilterOpen}
                    setIsFilterOpen={setIsFilterOpen}
                  />
                </div>
              )}
              <div className="col-12">
                <Products
                  filter={filter}
                  setFilter={setFilter}
                  products={products}
                  loading={loading}
                  onProductClick={handleProductClick}
                  isMobile={isMobile}
                  isFilterOpen={isFilterOpen}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="col-3">
              <Filter
                filter={filter}
                setFilter={setFilter}
                uniqueColors={uniqueColors}
                collections={collections}
                availableCount={availableCount}
                outOfStockCount={outOfStockCount}
                isMobile={isMobile}
              />
            </div>
            <div className="col-9">
              <Products
                filter={filter}
                setFilter={setFilter}
                products={products}
                loading={loading}
                onProductClick={handleProductClick}
                isMobile={isMobile}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductPage;
