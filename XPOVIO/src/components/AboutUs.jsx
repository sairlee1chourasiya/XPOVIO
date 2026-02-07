import React from "react";
import "./AboutUs.css";
import hqImage from "../assets/hq.jpg"; // replace with your image path

const locations = [
  {
    title: "Germany",
    address: "Wolfhager Strasse 425 - 70 Germany",
    phone: "(406) 555-0120",
    email: "info@xpovio.com",
  },
  {
    title: "Poland",
    address: "Hans-Günther Meier, JCB-256, Poland",
    phone: "(406) 555-0120",
    email: "info@xpovio.com",
  },
  {
    title: "India",
    address: "Wolfhager Strasse 425 - 70 Germany",
    phone: "(406) 555-0120",
    email: "info@xpovio.com",
  },
  {
    title: "Bangladesh",
    address: "Hans-Günther Meier, JCB-256, Poland",
    phone: "(406) 555-0120",
    email: "info@xpovio.com",
  },
];

const AboutUs = () => {
  return (
    <section className="about">
      {/* Header */}
      <div className="about-header">
        <h1>
          ABOUT US <span>↘</span>
        </h1>
      </div>

      {/* Content */}
      <div className="about-content">
        {/* HQ Card */}
        <div className="hq-card">
          <div className="hq-image">
            <span>Head Quarters, USA</span>
            <img src={hqImage} alt="HQ" />
          </div>
          <ul>
            <li>📍 901 N Pitt Str., Suite 170 Alexandria, USA</li>
            <li>📞 (406) 555-0120</li>
            <li>✉️ info@xpovio.com</li>
          </ul>
          <a href="/" className="view-map">
            View Map ↗
          </a>
        </div>

        {/* Locations */}
        <div className="locations">
          {locations.map((item, index) => (
            <div key={index} className="location-card">
              <h3>{item.title}</h3>
              <ul>
                <li>📍 {item.address}</li>
                <li>📞 {item.phone}</li>
                <li>✉️ {item.email}</li>
              </ul>
              <a href="/" className="view-map">
                View Map ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
