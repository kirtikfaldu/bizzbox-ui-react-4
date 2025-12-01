import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import ourStory from "../assets/images/our-story.png";

const OurStory = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          {/* Left Side Image */}
          <Col md={6} className="position-relative text-center mb-4 mb-md-0">
            <div className="p-3 bg-white rounded shadow-sm d-inline-block">
              <Image
                src={ourStory}
                alt="Our Story"
                fluid
                rounded
                className="shadow-sm"
              />
            </div>

            {/* 20+ Badge */}
            <div
              className="position-absolute bg-info text-white rounded-3 p-3"
              style={{
                bottom: "-15px",
                left: "30px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h4 className="mb-0 fw-bold text-center">20+</h4>
              <p className="mb-0 small text-center">year of experience</p>
            </div>
          </Col>

          {/* Right Side Content */}
          <Col md={6}>
            <p className="text-primary fw-semibold mb-2">
              Excelling in Business Since 1997
            </p>

            <h2 className="fw-bold mb-3">
              We Drive Growth Through Tailored Consulting Solutions
            </h2>

            <p className="text-muted">
              Founded in 1997, Binford started with a clear mission: to empower
              businesses by providing tailored consulting solutions that drive
              success and innovation. What began as a small team with a big
              vision has grown into a leading consulting firm known for its
              client-centric approach and proven results.
            </p>

            <p className="text-muted">
              From our humble beginnings, we’ve expanded our expertise across
              various industries, adapting to the ever-changing business
              landscape. Our commitment to excellence and innovation has allowed
              us to build lasting relationships with clients, helping them
              navigate challenges and seize opportunities.
            </p>

            <p className="text-muted">
              Over the years, we’ve stayed true to our core values — integrity,
              collaboration, and a relentless pursuit of excellence.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default OurStory;
