import React from "react";
import "../Styles/Header.css";

const Header = () => {
  return (
    <header className="Header_Container">
      <div className="header_holder">
        <div className="logo_section">
          <h1 className="bank_logo">The Curve Bank</h1>
        </div>

        <div className="right_section">
          <span className="name">John Doe</span>
          <button className="logout_btn">Logout</button>
        </div>
      </div>
    </header>
  );
};

export default Header;