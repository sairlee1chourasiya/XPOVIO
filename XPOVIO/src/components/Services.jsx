import { useState } from "react";
import "./Services.css";

const services = [
  {
    id: "01",
    title: "Digitalization",
    description:
      "We build intelligent next-generation solutions at the intersection of new business opportunities and technological innovations.",
    points: [
      "Legacy Modernization",
      "Solution Design",
      "Technology Enabling",
      "Mobile-First Systems",
    ],
  },
  { id: "02", title: "Modernization" },
  { id: "03", title: "Accelerating Innovation" },
  { id: "04", title: "Business Consulting" },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="services">
      <div className="services-header">
        <h2>Our Main Services</h2>
        <button className="view-all">View All Service</button>
      </div>

      <div className="services-layout">
        {/* LEFT */}
        <div className="services-left">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`service-row ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              <div className="service-text">
                <span className="service-id">{s.id}</span>
                <h3>{s.title}</h3>
                {s.description && active === i && (
                  <p>{s.description}</p>
                )}
              </div>

              <span className="icon">
                {active === i ? "–" : "+"}
              </span>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="services-right">
          {services[active].points && (
            <>
              <span className="orange-dash"></span>
              <ul>
                {services[active].points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </>
          )}

          <img src="/palm.png" alt="Palm" />
        </div>
      </div>
    </section>
  );
}
