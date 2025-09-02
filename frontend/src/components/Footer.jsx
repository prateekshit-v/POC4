import "../styles/footer.css";
import LogoIcon from "../assets/logo.svg";

function Footer() {
  return (
    <div className="custom-foot d-flex">
      <div className="col-6">
        <ul type="none">
          <li className="custom-footer-head">INFO</li>
          <li className="custom-footer-desc">PRICE</li>
          <li className="custom-footer-desc">ABOUT</li>
          <li className="custom-footer-desc">CONTACTS</li>
        </ul>
        <ul type="none">
          <li className="custom-footer-head">LANGUAGES</li>
          <li className="custom-footer-desc">ENG</li>
          <li className="custom-footer-desc">ESP</li>
          <li className="custom-footer-desc">SVE</li>
        </ul>
      </div>

      <div className="float d-block">
        <div className="footer-logo-behind just">VR</div>
        <img src={LogoIcon} alt="Logo" className="footer" />
        <div className="footer-logo-behind one">XIV</div>
        <div className="footer-logo-behind two">QR</div>
      </div>

      <div className="col-6">
        <ul type="none">
          <li className="custom-footer-head">TECHNOLOGIES</li>
        </ul>
        <ul type="none">
          <li className="custom-footer-head">Near-field communication </li>
        </ul>
      </div>
    </div>
  );
}

export default Footer;
