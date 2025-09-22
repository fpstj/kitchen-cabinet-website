import React from "react";
import ServicesImg1 from "../assets/photos/kitchen-remodeling.jpg";
import ServicesImg2 from "../assets/photos/custom-cabinets.jpg";
import ServicesImg3 from "../assets/photos/cabinet-refacing.jpg";
import ServicesImg4 from "../assets/photos/countertop-replacement.jpg";

const Services = () => {
  return (
    <section className="py-5" style={{ backgroundColor: "#2c2c2c" }}>
      <div className="container">
        <div className="text-center mb-5">
          <p className="text-uppercase text-warning small fw-semibold mb-2">
            OUR SERVICES
          </p>
          <h2 className="display-5 fw-bold text-white mb-0">
            Services Tailored to You
          </h2>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-lg-3 col-md-6">
            <div className="service-card bg-dark p-4 h-100 rounded">
              <div className="mb-3">
                <img
                  src={ServicesImg1}
                  alt="Kitchen Remodeling"
                  className="img-fluid rounded mb-3"
                />
              </div>
              <h5 className="text-white fw-bold mb-3">Kitchen Remodeling</h5>
              <p className="text-white-50 fs-6 small mb-0">
                Transform your kitchen into a culinary masterpiece with our
                comprehensive remodeling services.
              </p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="service-card bg-dark p-4 h-100 rounded">
              <div className="mb-3">
                <img
                  src={ServicesImg2}
                  alt="Custom Cabinets"
                  className="img-fluid rounded mb-3"
                />
              </div>
              <h5 className="text-white fw-bold mb-3">Custom Cabinets</h5>
              <p className="text-white-50 fs-6 small mb-0">
                Handcrafted cabinets built to fit your space and reflect your
                personal style and storage needs.
              </p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="service-card bg-dark p-4 h-100 rounded">
              <div className="mb-3">
                <img
                  src={ServicesImg3}
                  alt="Cabinet Refacing"
                  className="img-fluid rounded mb-3"
                />
              </div>
              <h5 className="text-white fw-bold mb-3">Cabinet Refacing</h5>
              <p className="text-white-50 fs-6 small mb-0">
                Give your kitchen cabinets a brand new look with our
                professional refacing services.
              </p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="service-card bg-dark p-4 h-100 rounded">
              <div className="mb-3">
                <img
                  src={ServicesImg4}
                  alt="Countertop Replacement"
                  className="img-fluid rounded mb-3"
                />
              </div>
              <h5 className="text-white fw-bold mb-3">
                Countertop Replacement
              </h5>
              <p className="text-white-50 fs-6 small mb-0">
                Upgrade your kitchen with beautiful, durable countertops that
                complement your cabinetry.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="btn btn-warning px-3 py-2 fw-semibold me-3">
            Get a Free Estimate Today
          </button>
        </div>
      </div>

      <style jsx>{`
        .service-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </section>
  );
};

export default Services;
