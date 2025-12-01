import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaUsers, FaClipboardList, FaTrophy, FaStar } from "react-icons/fa";

const AchievementsSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          
          {/* LEFT TEXT CONTENT */}
          <Col md={6}>
            <p className="text-primary fw-semibold mb-1">
              Our Achievements by the Numbers
            </p>
            <h2 className="fw-bold display-6">
              Our Success Unveiled: Achievements and <br />
              Milestones by the Numbers
            </h2>
          </Col>

          {/* RIGHT STAT CARDS */}
          <Col md={6}>
            <Row className="g-3">
              
              {/* Card 1 */}
              <Col md={6}>
                <Card className="p-4 shadow-sm text-center rounded-4">
                  <div className="fs-1 text-primary mb-2"><FaUsers /></div>
                  <h4 className="fw-bold">200+</h4>
                  <p className="mb-0 text-muted">Team Member</p>
                </Card>
              </Col>

              {/* Card 2 */}
              <Col md={6}>
                <Card className="p-4 shadow-sm text-center rounded-4">
                  <div className="fs-1 text-primary mb-2"><FaClipboardList /></div>
                  <h4 className="fw-bold">10k+</h4>
                  <p className="mb-0 text-muted">Complete project</p>
                </Card>
              </Col>

              {/* Card 3 */}
              <Col md={6}>
                <Card className="p-4 shadow-sm text-center rounded-4">
                  <div className="fs-1 text-primary mb-2"><FaTrophy /></div>
                  <h4 className="fw-bold">20+</h4>
                  <p className="mb-0 text-muted">Winning awards</p>
                </Card>
              </Col>

              {/* Card 4 */}
              <Col md={6}>
                <Card className="p-4 shadow-sm text-center rounded-4">
                  <div className="fs-1 text-primary mb-2"><FaStar /></div>
                  <h4 className="fw-bold">900+</h4>
                  <p className="mb-0 text-muted">Client review</p>
                </Card>
              </Col>

            </Row>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AchievementsSection;
