import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

// Images
import team1 from "../assets/images/team1.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";
import team5 from "../assets/images/team5.jpg";


const teamData = [
  {
    img: team1,
    name: "Mark Davis",
    role: "Co-Founder",
  },
  {
    socials: true,
  },
  {
    img: team3,
    name: "James Patel",
    role: "Group Manager",
  },
  {
    img: team4,
    name: "James Patel",
    role: "CEO",
  },
  {
    img: team5,
    name: "Jessica Lee",
    role: "Manager",
  },
];

const TeamSection = () => {
  return (
    <section className="py-5">
      <Container>
        <p className="text-black">Meet Our Team</p>

        <h2 className="fw-bold mb-5">
          Meet the Experts Behind Our Success
        </h2>

        <Row className="justify-content-center gy-4">
  {teamData.map((team, index) => (
    <Col key={index} md={2} xs={6} className="text-center">
      <div
        className="team-card p-3"
        style={{
          borderRadius: "50px",
          background: team.socials ? "#F9F8F6" : "#fff", // dark background for social card
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          color: team.socials ? "#fff" : "#000", // white text/icons on dark bg
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Only render image if it exists */}
        {team.img && (
          <img
            src={team.img}
            alt={team.name}
            className="img-fluid mb-3"
            style={{
              width: "100%",
              borderRadius: "50px",
              height: "200px",
              objectFit: "cover",
            }}
          />
        )}

        {/* Social Icons */}
        {team.socials && (
          <div className="mb-3 w-100 d-flex flex-column align-items-center text-center" 
          style={{ 
            background: "#F9F8F6", 
            borderRadius: "20px", 
            color: "#fff",
            padding: "1.5rem 2rem" // top-bottom 1.5rem, left-right 2rem
          }}>
          <p className="mb-1 text-black">Peter Jems</p>
          <h4 className="mb-3 text-black">Chief Manager</h4>
        
          {/* Social Icons in a row */}
          <div className="d-flex gap-3">
            <FaFacebookF className="text-primary" size={20} />
            <FaLinkedinIn className="text-primary" size={20} />
            <FaWhatsapp className="text-success" size={20} />
          </div>
        </div>
        
        )}

        {/* Name & Role */}
        {!team.socials && (
          <>
            <h5 className="fw-semibold">{team.name}</h5>
            <p className="text-muted small">{team.role}</p>
          </>
        )}
      </div>
    </Col>
  ))}
</Row>

      </Container>
    </section>
  );
};

export default TeamSection;
