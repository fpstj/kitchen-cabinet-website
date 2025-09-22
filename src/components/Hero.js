import React from "react";
import HeroImg from "../assets/photos/hero.jpg";

const Hero = () => {
  return (
    <section
      className="hero-section position-relative d-flex align-items-center min-vh-100"
      style={{
        backgroundImage: `url(${HeroImg})`,
        // backgroundImage: `url('/images/hero.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="position-absolute w-100 h-100"
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      ></div>

      <div className="container position-relative z-index-1">
        <div className="row">
          <div className="d-flex flex-column align-items-start col-lg-6 col-md-10 col-12 text-start">
            <h1 className="d-flex flex-row justify-content-start display-4 fw-bold text-white mb-4">
              Crafting Kitchens
              <br />
              That Feel Like Home
            </h1>
            <p className="lead text-white mb-5" style={{ opacity: "0.9" }}>
              At Logosipsum Cabinetry, we understand that a kitchen should be
              more than functional – it should reflect you. That's why our team
              of expert craftsmen designs custom cabinetry that seamlessly
              blends style with practicality. From conceptual design to final
              installation, we're dedicated to creating spaces that inspire
              culinary creativity – and look stunning – and feel inspired.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn btn-warning btn-lg px-4 py-3 fw-semibold">
                Book a Free Consultation
              </button>
              <button className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .z-index-1 {
          z-index: 1;
        }
        .hero-section {
          min-height: 600px;
        }
      `}</style>
    </section>
  );
};

export default Hero;
