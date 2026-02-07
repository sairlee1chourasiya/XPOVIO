import "./Hero.css";

import hero from "../assets/hero.png";
import zshape from "../assets/zshape.png";
import dots from "../assets/dots.png";
import arrow from "../assets/arrow.png";
import linkedin from "../assets/linkedin.png";
import team from "../assets/team.png";

const Hero = () => {
  return (
    <section className="hero">

      <img src={hero} className="hero-bg" alt="" />
      <div className="overlay"></div>

      <img src={zshape} className="zshape" alt="" />
      <img src={dots} className="dots" alt="" />

      <div className="social">
        <img src={linkedin} alt="linkedin" />
      </div>

      <div className="content">
        <h1>
          Awesome IT Services <br />
          for Your Business
        </h1>

        <button className="btn">
          Our Services
          <img src={arrow} alt="arrow" />
        </button>
      </div>

      <div className="bottom">
        <div className="item">
          <span>01</span>
          <p>TECHNOLOGY CONSULTANTS</p>
        </div>

        <div className="item">
          <span>02</span>
          <p>SOFTWARE ENGINEERS</p>
        </div>

        <div className="item">
          <span>03</span>
          <p>PRODUCT STRATEGY ADVISORS</p>
        </div>

        <div className="video">
          <img src={team} alt="team" />
          <div className="play">▶</div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
