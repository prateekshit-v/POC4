import { useState } from "react";
import SideSection from "../components/SideSection";
import NewCollection from "../components/NewCollection";
import ThisWeek from "../components/ThisWeek";
import XIVCollection from "../components/XIVCollection";
import Approach from "../components/Approach";

function HomePage() {
  const [currentPage, setCurrentPage] = useState(1);

  const handleNext = () => setCurrentPage((prev) => prev + 1);

  const handlePrev = () => setCurrentPage((prev) => Math.max(1, prev - 1));

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-3">
          <SideSection onNext={handleNext} onPrev={handlePrev} />
        </div>
        <div className="col-9">
          <NewCollection currentPage={currentPage} />
        </div>
      </div>
      <div className="row">
        <ThisWeek />
      </div>
      <div className="row">
        <XIVCollection />
      </div>
      <div className="row mt-5">
        <Approach />
      </div>
    </div>
  );
}

export default HomePage;
