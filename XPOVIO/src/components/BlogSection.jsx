import React from "react";
import "./BlogSection.css";

// PNG images
import handImage from "../assets/blog-hand.png";
import ctaBg from "../assets/cta-bg.png";

const blogs = [
  {
    title: "How Manage Business In Online, The Passage Experienced A Surge",
    tag: "Creative",
    date: "March 23, 2023",
  },
  {
    title:
      "Pellentesque Dignissim Malesuada Varius Et Semper Semper Rutrum Ad Risus Felis Eros.",
    tag: "Creative",
    date: "March 23, 2023",
  },
  {
    title:
      "Non Sit Libero Viverra Mollis Non Ligula Tincidunt Congue Porta Attention Simply",
    tag: "Creative",
    date: "March 23, 2023",
  },
];

const BlogSection = () => {
  return (
    <section className="blog">
      {/* HEADER */}
      <div className="blog-header">
        <span className="pill">NEWS & BLOG ↗</span>
        <h2>What's New In Blog</h2>
      </div>

      {/* CONTENT */}
      <div className="blog-content">
        {/* LEFT */}
        <div className="blog-list">
          {blogs.map((item, index) => (
            <div key={index} className="blog-item">
              <h3>{item.title}</h3>
              <div className="blog-meta">
                <span className="tag">{item.tag} ↗</span>
                <span className="date">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="blog-image">
          <img src={handImage} alt="Blog Hand" />
        </div>
      </div>

      {/* CTA with background image */}
      <div
        className="cta"
        style={{ backgroundImage: `url(${ctaBg})` }}
      >
        <div className="cta-text">
          <span className="hello">Hello!</span>
          <h3>Ready To Work With Us?</h3>
          <p>Call: +19 3265 003 420</p>
        </div>

        <button className="cta-btn">Start A Project ↗</button>
      </div>

      {/* NEXT PAGE */}
      <div className="next-page">
        <span>NEXT PAGE ↗</span>
      </div>
    </section>
  );
};

export default BlogSection;
