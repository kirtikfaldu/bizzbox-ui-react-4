import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const SubNewsletter = () => {
  return (
    <div className="newsletter-wrapper">
      <Container>
        <Row className="align-items-center text-center text-lg-start">
          
          {/* LEFT TEXT */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <h2 className="newsletter-title">Our Newsletter</h2>
            <p className="newsletter-desc">
              Subscribe to our newsletter for exclusive updates, expert advice, 
              and industry trends delivered straight to your inbox.
            </p>

            <div className="d-flex gap-4 justify-content-center justify-content-lg-start mt-3">
              <div className="newsletter-bullet">
                ✔ Free Consultation
              </div>
              <div className="newsletter-bullet">
                ✔ 24/7 customer support
              </div>
            </div>
          </Col>

          {/* RIGHT FORM */}
          <Col lg={6} className="form-col">
            <Form className="newsletter-form d-flex flex-column align-items-center">
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <Button className="newsletter-btn mt-3">Subscribe</Button>
            </Form>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default SubNewsletter;
