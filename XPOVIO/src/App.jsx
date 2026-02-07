import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import PortfolioSlider from "./components/PortfolioSlider";
import WorkProcess from "./components/WorkProcess";
import Testimonial from "./components/Testimonial";
import BlogSection from "./components/BlogSection";
import AboutUs from "./components/AboutUs";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services/>
      <About/>
      <PortfolioSlider />
      <WorkProcess />
      <Testimonial />
      <BlogSection/>
      <AboutUs />
    </>
  );
}

export default App;
