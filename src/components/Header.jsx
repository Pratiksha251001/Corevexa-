import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { Building2 } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        {/* Company Logo */}

        <Link to="/" className="logo">
          <div className="logo-icon">
            <Building2 size={30} strokeWidth={1} />
          </div>

          <div className="logo-text">
            <h2>COREVEXA</h2>
            <p>CORPORATION</p>
          </div>
        </Link>

        <Navbar />

        <Link to="/contact" className="btn btn-primary header-btn">
          Contact Us
        </Link>
      </div>
    </header>
  );
}

export default Header;
