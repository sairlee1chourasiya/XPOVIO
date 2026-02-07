import React from "react";
import "./Testimonial.css";

// people
import male from "../assets/male.png";
import female from "../assets/female.png";

// icons & logos
import quote from "../assets/quote.png";
import lorem from "../assets/lorem.png";
import dolors from "../assets/dolors.png";
import ipsum from "../assets/ipsum.png";
import lorem2 from "../assets/lorem2.png";
import dolors2 from "../assets/dolors2.png";
import varius from "../assets/varius.png";

const Testimonial = () => {
  return (
    <section className="testimonial">
      {/* TITLE */}
      <h2 className="testimonial-title">
        CLIENT&apos;S TESTIMONIAL <span>↘</span>
      </h2>

      {/* MAIN CONTENT */}
      <div className="testimonial-content">
        {/* LEFT IMAGES */}
        <div className="testimonial-images">
          <img src={female} alt="Female Client" className="client-img faded" />
          <img src={male} alt="Male Client" className="client-img active" />
        </div>

        {/* RIGHT TEXT */}
        <div className="testimonial-text">
          <img src={quote} alt="Quote" className="quote-icon" />

          <p>
            Posuere Luctus Orci. Donec Vitae Mattis Quam, Vitae Tempor Arcu.
            Aenean Non Odio Porttitor, Convallis Erat Sit Amet, Facilisis Velit.
            Nulla Ornare Convallis Malesuada. Phasellus Molestie, Ipsum Ac
            Fringilla.
          </p>

          <h4>Daniel Smith</h4>
          <span className="role">Senior engineer</span>

          <div className="arrows">
            <button>‹</button>
            <button>›</button>
          </div>
        </div>
      </div>

      {/* BRAND LOGOS */}
      <div className="brands">
        <img src={lorem} alt="lorem" />
        <img src={dolors} alt="dolors" />
        <img src={ipsum} alt="ipsum" />
        <img src={lorem2} alt="lorem" />
        <img src={dolors2} alt="dolors" />
        <img src={varius} alt="varius" />
      </div>
    </section>
  );
};

export default Testimonial;
