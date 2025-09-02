import "../styles/side.css";
import VectorIcon from "../assets/Vector.svg";
import BackIcon from "../assets/back.svg";
import ForwardIcon from "../assets/forward.svg";
import SearchIcon from "../assets/search.svg";
import { useNavigate } from "react-router-dom";

function SideSection({ onNext, onPrev }) {
  const navigate = useNavigate();

  const handleSearchClick = () => {
    navigate("/products");
  };
  return (
    <div className="container ms-2 mt-5">
      <ul className="side-menu">
        <li>
          <a href="#">MEN</a>
        </li>
        <li>
          <a href="#">WOMEN</a>
        </li>
        <li>
          <a href="#">KIDS</a>
        </li>
      </ul>
      <div className="input-group rounded">
        <input
          type="search"
          className="rounded custom-search custom-margin"
          placeholder="Search"
          aria-label="Search"
          aria-describedby="search-addon"
        />
        <span className="border-0" id="search-addon">
          <img src={SearchIcon} className="fas fa-search custom-icon" />
        </span>
      </div>
      <div>
        <p className="head custom-margin">
          NEW <br /> COLLECTION
        </p>
        <p className="description custom-margin">
          Summer <br /> 2024
        </p>
      </div>
      <div className="input-group rounded custom-go-container d-flex">
        <input
          type="search"
          className="rounded custom-go custom-margin"
          placeholder="Go To Shop"
          aria-label="Search"
          aria-describedby="search-addon"
          onClick={handleSearchClick}
        />
        <span className="border-0 custom-go-forward-icon" id="search-addon">
          <img src={VectorIcon} className="fas fa-search custom-go-icon" />
        </span>
        <div className="d-flex justify-content-between custom-pagination-hide">
          <nav aria-label="Page navigation" className="">
            <ul className="custom-pagination d-flex">
              <li className="page-item">
                <button
                  className="page-link"
                  aria-label="Previous"
                  onClick={onPrev}
                >
                  <img src={BackIcon} />
                </button>
              </li>
              <li className="page-item">
                <button
                  className="page-link"
                  aria-label="Next"
                  onClick={onNext}
                >
                  <img src={ForwardIcon} />
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default SideSection;
