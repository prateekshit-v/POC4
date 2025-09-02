import ForwardIcon from "../assets/forward.svg";
import "../styles/filter.css";
import { usefilterLogic } from "../logic/filter.logic.jsx";

function Filter({
  filter,
  setFilter,
  availableCount,
  outOfStockCount,
  uniqueColors,
  collections,
  isMobile,
  isFilterOpen,
  setIsFilterOpen,
}) {
  const { renderFilterContent } = usefilterLogic(
    filter,
    setFilter,
    availableCount,
    outOfStockCount,
    uniqueColors,
    collections,
    isMobile,
    isFilterOpen,
    setIsFilterOpen
  );

  return (
    <div
      className={`row ms-3 custom-filter-comp ${isMobile ? "accordion " : ""}`}
    >
      {!isMobile && <h1 className="custom-heading-filter mb-4">Filters</h1>}
      {isMobile && (
        <button
          className="accordion-button custom-filter-button-accordion"
          type="button"
          onClick={() => setIsFilterOpen(false)}
        >
          <h1 className="custom-heading-filter mb-0">
            Filter
            <img src={ForwardIcon} className="open-filter-icon" />
          </h1>
        </button>
      )}
      {renderFilterContent()}
    </div>
  );
}

export default Filter;
