import React from "react";
import "./WorkProcess.css";

import girl from "../assets/girl.png";
import circle from "../assets/circle-text.png";
import arrow from "../assets/arrow1.png";

const steps = [
  { title: "Discover & Strategy", percent: "25%" },
  { title: "Wireframes & User-Flows", percent: "50%" },
  { title: "Hi-Fidelity Design", percent: "75%" },
];

const WorkProcess = () => {
  return (
    <section className="work-process">
      {/* Header */}
      <span className="working-tag">WORKING STEPS ↗</span>
      <h1 className="title">Our Work Process</h1>

      {/* Right description */}
      <p className="work-description">
        Bring to the table win-win survival strategies to ensure proactive
        domination. At the end of the day, going forward, a new normal that has
        evolved from generation on the runway heading towards
      </p>

      {/* First 3 steps */}
      <div className="steps-wrapper">
        {steps.map((step, index) => (
          <div className={`step-card offset-${index}`} key={index}>
            <span className="percent">{step.percent}</span>

            <div className="image-pill">
              <img src={girl} alt="step" />
            </div>

            <button className="step-btn">{step.title}</button>
          </div>
        ))}
      </div>

      {/* 4th Half Image */}
      <div className="fourth-step">
        <div className="image-pill half">
          <img src={girl} alt="step" />
        </div>
      </div>

      {/* 100% Progress */}
      <div className="final-progress">
        <span className="progress-line"></span>
        <span className="percent-final">100%</span>
        <button className="step-btn active">Development Phase</button>
      </div>

      {/* Circle Arrow */}
      <div className="right-ui">
        <img src={circle} className="circle-text" alt="circle" />
        <img src={arrow} className="arrow" alt="arrow" />
      </div>
    </section>
  );
};

export default WorkProcess;
