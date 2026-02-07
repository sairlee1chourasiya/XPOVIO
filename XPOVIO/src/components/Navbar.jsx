import React, { useEffect, useState } from "react";
import "./Navbar.css";

import logo from "../assets/logo.png";
import phoneIcon from "../assets/phone.png";
import mailIcon from "../assets/mail.png";

const Navbar = () => {
  const [hide, setHide] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setHide(true);
      } else {
        setHide(false);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`navbar ${hide ? "navbar-hide" : ""}`}>
      <div className="navbar-inner">

        {/* Logo */}
        <div className="nav-logo">
          <img src={logo} alt="Xpovio Logo" />
        </div>

        {/* Right Section */}
        <div className="nav-right">

          <div className="contact-item">
            <img src={phoneIcon} alt="Phone" />
            <span>(406) 555-0120</span>
          </div>

          <div className="contact-item">
            <img src={mailIcon} alt="Email" />
            <span>info@xpovio.com</span>
          </div>

          <div className="menu">
            <span>MENU</span>
            <div className="menu-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <button className="talk-btn">LET’S TALK</button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
