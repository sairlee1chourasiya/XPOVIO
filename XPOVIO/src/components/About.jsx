import "./About.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">

        {/* LEFT */}
        <div className="left">

          <div className="image-wrap">
            <div className="image-bg"></div>
            <img src="/about-main.png" alt="Team" />

            <span className="arrow arrow-top"></span>
            <span className="arrow arrow-bottom"></span>

            <div className="dots dots-1"></div>
            <div className="dots dots-2"></div>
          </div>

          <div className="glass-box">
            <span>ABOUT US ↗</span>
          </div>

        </div>

        {/* RIGHT */}
        <div className="right">
          <h1>
            We Are Digital <br />
            Creative 
            Agency In <br />
            London
          </h1>

          <p>
            Bring to the table win-win survival strategies to ensure proactive
            domination. At the end of the day, going forward, a new normal that
            has evolved from generation on the runway heading towards a
            streamlined cloud solution going forward porttitor dictum sapien.
          </p>

          <div className="stats">
            <div>
              <strong>12+</strong>
              <span>Years Of Experience</span>
            </div>
            <div>
              <strong>25k</strong>
              <span>Completed Projects</span>
            </div>
            <div>
              <strong>120+</strong>
              <span>Team Members</span>
            </div>
          </div>

          <div className="actions">
            <div className="clutch">
              <img src="/clutch.png" alt="clutch" />
              ★★★★★ <small>7 REVIEWS</small>
            </div>
            <button>Book A Call</button>
          </div>
        </div>

      </div>
    </section>
  );
}
