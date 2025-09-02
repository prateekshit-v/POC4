import "../styles/approach.css";
import Image1 from "../assets/Rectangle 16.svg";
import Image2 from "../assets/Rectangle 14.svg";
import Image3 from "../assets/product-1.jpeg";
import Image4 from "../assets/Rectangle 15.svg";

function Approach() {
  return (
    <div className="col-12">
      <div className="heading text-center mt-5">
        Our Approach to fashion design
      </div>
      <div className="para text-center mt-2 mb-5 pb-5">
        at elegant vogue , we blend creativity with craftsmanship to create
        <br />
        fashion that transcends trends and stands the test of time each
        <br /> design is meticulously crafted, ensuring the highest quelity
        <br /> exqulsite finish
      </div>
      <div className="images container approach-images d-flex mt-5">
        <div className="image1 me-4">
          <img src={Image1} />
        </div>
        <div className="image2 mt-5 me-4">
          <img src={Image2} />
        </div>
        <div className="image3 me-4">
          <img src={Image3} />
        </div>
        <div className="image1 mt-5">
          <img src={Image4} />
        </div>
      </div>
    </div>
  );
}

export default Approach;
