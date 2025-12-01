import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import teamMain from "../assets/images/team-main.jpg"; // ✅ Correct import

const AboutSection = () => {
  return (
    <section className="py-5 about-wrapper">
      <Container>
        <Row className="align-items-center">

          {/* LEFT IMAGES */}
          <Col md={6} className="position-relative mb-4 mb-md-0">

            <div className="main-image-box">
              <img
                src={teamMain}
                alt="Team"
                className="img-fluid rounded main-image"
              />
            </div>

            {/* EXPERIENCE BADGE */}
            <div className="exp-box shadow-lg">
              <h4 className="mb-0 fw-bold">20+</h4>
              <p className="mb-0">year of experience</p>
            </div>
          </Col>

          {/* RIGHT CONTENT */}
          <Col md={6}>
            <p className="text-primary small fw-semibold">
              Excelling in Business Since 1997
            </p>

            <h2 className="fw-bold mb-3">
              We Drive Growth Through Tailored <br /> Consulting Solutions
            </h2>

            <p className="text-muted mb-3">
              Founded in 1997, Binford started with a clear mission: to empower
              businesses by providing tailored consulting solutions that drive
              success and innovation.
            </p>

            <p className="text-muted mb-3">
              From our humble beginnings, we've expanded our expertise across
              various industries.
            </p>

            <p className="text-muted">
              Over the years, we’ve stayed true to our core values —
              integrity, collaboration, and excellence.
            </p>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AboutSection;
