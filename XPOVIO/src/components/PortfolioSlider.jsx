import { useState } from "react";
import "./PortfolioSlider.css";

const images = [
  "/portfolio1.png",
  "/portfolio2.png",
  "/portfolio3.png",
];

function PortfolioSlider() {
  const [active, setActive] = useState(1); // center image active

  const prev = () => {
    setActive((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="portfolio-section">
      <div className="portfolio-header">
        <span>DIGITAL</span> PORTFOLIO
      </div>

      <div className="portfolio-slider">
        {/* Left Arrow */}
        <button className="slider-btn left" onClick={prev}>
          &#10094;
        </button>

        {/* Images */}
        <div className="slider-track">
          {images.map((img, i) => (
            <div
              key={i}
              className={`slider-item ${i === active ? "active" : ""}`}
            >
              <img src={img} alt="portfolio" />

              {i === active && (
                <div className="portfolio-card">
                  <img src="/arrow-orange.png" alt="arrow" />
                  <p>Digital Marketing</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button className="slider-btn right" onClick={next}>
          &#10095;
        </button>
      </div>
    </section>
  );
}

export default PortfolioSlider;
