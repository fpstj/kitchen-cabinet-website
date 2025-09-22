import React from "react";
import FooterImg from "../assets/photos/footer.jpg";

const Footer = () => {
  return (
    <section
      className="py-5 position-relative d-flex align-items-center"
      style={{
        backgroundImage: `url(${FooterImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "400px",
      }}
    >
      {/* Dark overlay */}
      <div
        className="position-absolute w-100 h-100"
        style={{ backgroundColor: "rgba(0,0,0,0.7)", top: 0, left: 0 }}
      ></div>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row">
          <div className="col-lg-8 mx-auto text-center">
            <h2 className="display-4 fw-bold text-white mb-4">
              Ready To Bring Your Vision To Life?
            </h2>
            <p className="lead text-white mb-5" style={{ opacity: "0.9" }}>
              Let's discuss your dream kitchen project. Our expert team is ready
              to transform your space into something extraordinary that reflects
              your style and meets your needs.
            </p>

            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <button className="btn btn-warning btn-lg px-5 py-3 fw-semibold">
                Book a Free Consultation
              </button>
              <button className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold">
                📞 (123) 456-7890
              </button>
            </div>

            <div className="mt-4">
              <p
                className="text-white small fs-5 mb-0"
                style={{ opacity: "0.8" }}
              >
                Free consultation • No obligation • Expert guidance
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .btn:hover {
          transform: translateY(-2px);
          transition: transform 0.2s ease;
        }
      `}</style>
    </section>
  );
};

export default Footer;
