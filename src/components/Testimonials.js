import React from "react";
import TestimonialImg from "../assets/photos/testimonial-1.png";

const TestimonialsSection = () => {
  return (
    <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container">
        <div className="row">
          {/* Left side - Header and content */}
          <div className="col-lg-5">
            <div className="text-start mb-3">
              <span
                className="text-uppercase fw-semibold"
                style={{
                  color: "#d97706",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                ■ FROM OUR CLIENTS
              </span>
            </div>
            <h2
              className="text-start display-5 fw-bold fs-3 mb-4"
              style={{ color: "#1f2937" }}
            >
              What Homeowners Are Saying
            </h2>
            <p
              className="text-start text-muted fs-5 mb-5"
              style={{ lineHeight: "1.7" }}
            >
              Under new ownership, Kelly and her team made miracles. I now have
              the most beautiful kitchen imaginable.
            </p>

            <div className="d-flex align-items-end justify-content-start gap-3 mt-5 pt-5">
              <button
                className="btn btn-sm px-3 py-2 fw-semibold"
                style={{
                  backgroundColor: "#d97706",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                View All Testimonials
              </button>
              <button
                className="btn btn-sm px-3 py-2 fw-semibold"
                style={{
                  backgroundColor: "#374151",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                }}
              >
                Explore Our Services
              </button>
            </div>
          </div>

          {/* Right side - Testimonial card */}
          <div className="col-lg-7">
            <div
              className="card border-0 shadow-sm h-100"
              style={{ backgroundColor: "white" }}
            >
              <div className="card-body p-5">
                {/* Google Review header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="d-flex">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="text-warning me-1"
                        style={{ fontSize: "18px" }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="d-flex align-items-center text-muted">
                    <span className="me-2" style={{ fontSize: "14px" }}>
                      🔍
                    </span>
                    <span style={{ fontSize: "14px" }}>Google Review</span>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-start mb-4">
                  <h5 className="fw-bold mb-3" style={{ color: "#1f2937" }}>
                    "The Cabinets Are So Beautiful, And Very Well Made. Superior
                    Quality."
                  </h5>
                  <p
                    className="text-muted"
                    style={{ lineHeight: "1.7", fontSize: "15px" }}
                  >
                    Under new ownership, Kelly and her team made miracles. I now
                    have the most beautiful kitchen imaginable, and I'm not
                    saying that lightly. The demolition was done, without a
                    mess, in a day. The cabinets are so beautiful, and very well
                    made. Superior quality. I'm thrilled to pieces with the
                    service and quality I received. The team are employees, not
                    subcontractors, which I feel made a huge difference.
                  </p>
                </blockquote>

                {/* Customer info and avatars */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <img
                      src={TestimonialImg}
                      alt="Addison Peters"
                      className="rounded-circle me-3"
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="d-flex flex row text-start">
                      <h6
                        className="mb-0 fw-semibold"
                        style={{ color: "#1f2937" }}
                      >
                        Addison Peters
                      </h6>
                      <small className="fs-6 text-muted">Sarasota, FL</small>
                    </div>
                  </div>

                  {/* Multiple customer avatars */}
                  <div className="d-flex align-items-center">
                    <div className="d-flex" style={{ marginRight: "10px" }}>
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src={TestimonialImg}
                          alt={`Customer ${i + 1}`}
                          className="rounded-circle border border-white"
                          style={{
                            width: "35px",
                            height: "35px",
                            objectFit: "cover",
                            marginLeft: i > 0 ? "-8px" : "0",
                            zIndex: 5 - i,
                          }}
                        />
                      ))}
                    </div>
                    <button
                      className="btn btn-sm border-0 bg-transparent"
                      style={{ color: "#6b7280" }}
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
