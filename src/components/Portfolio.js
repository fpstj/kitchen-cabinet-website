import React, { useState } from "react";
import GaleryImg1 from "../assets/photos/gallery-1.jpg";
import GaleryImg2 from "../assets/photos/gallery-2.jpg";
import GaleryImg3 from "../assets/photos/gallery-3.jpg";
import GaleryImg4 from "../assets/photos/gallery-4.jpg";

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      id: 1,
      image: GaleryImg1,
      title: "Modern Minimalist Kitchen",
      description:
        "A sleek and functional design featuring clean lines and premium materials.",
    },
    {
      id: 2,
      image: GaleryImg2,
      title: "Rustic Farmhouse Style",
      description:
        "Warm wood tones and traditional craftsmanship create a cozy atmosphere.",
    },
    {
      id: 3,
      image: GaleryImg3,
      title: "Contemporary Urban Design",
      description:
        "Bold colors and innovative storage solutions for modern living.",
    },
    {
      id: 4,
      image: GaleryImg4,
      title: "Elegant Traditional Kitchen",
      description:
        "Timeless design meets modern functionality in this stunning kitchen.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center mb-4">
          <div className="d-flex flex-column col-lg-8 text-start">
            <p className="text-uppercase text-muted small fw-semibold mb-2">
              OUR WORK
            </p>
            <h2 className="text-secondary display-5 fw-bold mb-0">
              See the Possibilities
            </h2>
          </div>
          <div className="col-auto">
            <div className="d-flex gap-2">
              <button className="btn btn-warning px-3 py-2 fw-semibold">
                Book a Free Consultation
              </button>
              <button className="btn btn-outline-dark px-3 py-2 fw-semibold">
                View Full Gallery
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8">
            <div className="position-relative">
              <div className="portfolio-slider overflow-hidden rounded shadow-lg">
                <div
                  className="d-flex transition-all"
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                    transition: "transform 0.5s ease",
                  }}
                >
                  {projects.map((project, index) => (
                    <div key={project.id} className="w-100 flex-shrink-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="img-fluid w-100"
                        style={{ height: "400px", objectFit: "cover" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation buttons */}
              <button
                className="btn btn-light position-absolute top-50 start-0 translate-middle-y ms-3"
                onClick={prevSlide}
                style={{ borderRadius: "50%", width: "50px", height: "50px" }}
              >
                ‹
              </button>
              <button
                className="btn btn-light position-absolute top-50 end-0 translate-middle-y me-3"
                onClick={nextSlide}
                style={{ borderRadius: "50%", width: "50px", height: "50px" }}
              >
                ›
              </button>

              {/* Slide indicators */}
              <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3">
                <div className="d-flex gap-2">
                  {projects.map((_, index) => (
                    <button
                      key={index}
                      className={`btn btn-sm ${
                        index === currentSlide
                          ? "btn-warning"
                          : "btn-outline-light"
                      }`}
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        padding: "0",
                      }}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 ps-lg-4 mt-4 mt-lg-0">
            <div className="h-100 d-flex flex-column justify-content-start text-start">
              <h3 className="fw-bold text-secondary mb-3">
                {projects[currentSlide].title}
              </h3>
              <p className="text-muted mb-4">
                {projects[currentSlide].description}
              </p>

              <div className="border-top pt-3">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="small text-muted">
                    {currentSlide + 1}/{projects.length}
                  </span>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={prevSlide}
                    >
                      Previous
                    </button>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={nextSlide}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .portfolio-slider {
          height: 400px;
          overflow: hidden;
        }
        .transition-all {
          transition: transform 0.5s ease;
        }
      `}</style>
    </section>
  );
};

export default Portfolio;
