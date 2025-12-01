import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import logo from "../assets/images/logo.png";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer className="footer-section pt-0 py-5">

      {/* 🚀 SUB FOOTER START */}


      <Container className="pt-5">

    

        {/* Main Footer */}
        <Row className="mt-4 text-center text-md-start">

          {/* Logo + Description */}
          <Col lg={4} md={12} className="mb-4">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
              <img src={logo} alt="BizBox" className="footer-logo" />
            </div>

            <p className="pe-4 mx-auto">
              Our team of experts delivers customized strategies and actionable solutions
              to help your business overcome challenges, optimize operations, and achieve
              long-term growth.
            </p>

            {/* Social Icons inside this column */}
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
              <div className="social-icon"><i className="bi bi-facebook"></i></div>
              <div className="social-icon"><i className="bi bi-linkedin"></i></div>
              <div className="social-icon"><i className="bi bi-whatsapp"></i></div>
              <div className="social-icon"><i className="bi bi-youtube"></i></div>
            </div>
          </Col>

          {/* Company */}
          <Col lg={2} md={4} sm={6} className="mb-4">
            <h5 className="text-white mb-3">Company</h5>
            <ul className="footer-links">
              <li>Our Team</li>
              <li>About Us</li>
              <li>Mission & Vision</li>
              <li>Blogs</li>
              <li>Plan & Pricing</li>
            </ul>
          </Col>

          {/* Services */}
          <Col lg={3} md={4} sm={6} className="mb-4">
            <h5 className="text-white mb-3">Services</h5>
            <ul className="footer-links">
              <li>Corporate Finance</li>
              <li>Advanced Analysis</li>
              <li>Business Consultancy</li>
              <li>Business Analysis</li>
              <li>Research Planning</li>
              <li>Partnership System</li>
            </ul>
          </Col>

          {/* Contact */}
          <Col lg={3} md={4} className="mb-4">
            <h5 className="text-white mb-3">Contact Us</h5>
            <ul className="footer-contact">
              <li><i className="bi bi-geo-alt-fill me-2"></i>2118 Thornridge Cir. Syracuse, Connecticut 35624</li>
              <li><i className="bi bi-envelope-fill me-2"></i>BizBox@example.com</li>
              <li><i className="bi bi-telephone-fill me-2"></i>+919055555781</li>
            </ul>
          </Col>
        </Row>

        <hr className="footer-divider mt-4" />

        {/* Bottom */}
        <Row className="align-items-center mt-3 text-center">
          <Col md={12}>
            <p className="mb-0">
              Copyright©2024. All Rights Reserved
            </p>
          </Col>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;
