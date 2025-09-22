import React from "react";
import AboutImg from "../assets/photos/about-us.jpg";

const Stats = () => {
  return (
    <section className="d-flex w-100 py-5 bg-light">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="d-flex justify-content-start col-lg-6 p-0 m-0">
            <img
              src={AboutImg}
              alt="Modern Kitchen Design"
              className="img-fluid shadow-lg"
            />
          </div>

          <div className="col-lg-6 ps-lg-5 mt-5 mt-lg-0">
            <p className="text-uppercase text-muted small fw-semibold mb-2">
              WHY CHOOSE US
            </p>
            <h2 className="display-5 fw-bold mb-4">Design That Reflects You</h2>
            <p className="text-muted mb-5">
              At Logosipsum Cabinetry, we understand that a kitchen should be
              more than functional – it should reflect you. That's why our team
              of expert craftsmen designs custom cabinetry that seamlessly
              blends style with practicality. Every project we design and
              complete is completely customized for you. We listen to our
              clients' vision for their dream kitchen, and our design reflects
              the lifestyle of our clients.
            </p>

            <div className="row g-4 mb-5">
              <div className="col-6 col-sm-3">
                <div className="text-center">
                  <h3 className="display-6 fw-bold text-warning mb-1">20+</h3>
                  <p className="small text-muted fw-semibold mb-0">
                    Years of Experience
                  </p>
                  <p className="small text-muted">In business</p>
                </div>
              </div>

              <div className="col-6 col-sm-3">
                <div className="text-center">
                  <h3 className="display-6 fw-bold text-warning mb-1">500+</h3>
                  <p className="small text-muted fw-semibold mb-0">
                    Kitchens Transformed
                  </p>
                  <p className="small text-muted">Across the region</p>
                </div>
              </div>

              <div className="col-6 col-sm-3">
                <div className="text-center">
                  <h3 className="display-6 fw-bold text-warning mb-1">100%</h3>
                  <p className="small text-muted fw-semibold mb-0">
                    Custom-Built Cabinetry
                  </p>
                  <p className="small text-muted">Tailored to you</p>
                </div>
              </div>

              <div className="col-6 col-sm-3">
                <div className="text-center">
                  <h3 className="display-6 fw-bold text-warning mb-1">4.9</h3>
                  <p className="small text-muted fw-semibold mb-0">
                    Client Satisfaction
                  </p>
                  <p className="small text-muted">Rating average</p>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <button className="btn btn-warning btn-lg px-4 py-3 fw-semibold">
                Book a Free Consultation
              </button>
              <button className="btn btn-outline-dark btn-lg px-4 py-3 fw-semibold">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
