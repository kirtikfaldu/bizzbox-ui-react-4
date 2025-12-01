import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// --- IMAGE IMPORTS ---
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";
import user4 from "../assets/images/user4.jpg";
import user5 from "../assets/images/user5.jpg";

// --- COMPONENT ---
function ServicesSection() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row">

          {/* LEFT SIDE */}
          <div className="col-lg-6">

            <h2 className="fw-bold">
              We help more than <span className="text-primary">200+ Clients</span>
              to Grow their Business
            </h2>

            <p className="text-secondary">
              Partnering with businesses worldwide to deliver tailored strategies
              that fuel sustainable growth and success.
            </p>

            {/* USER IMAGES */}
            <div className="d-flex align-items-center my-3 user-stack">
  <img src={user1} className="user-img" alt="" />
  <img src={user2} className="user-img" alt="" />
  <img src={user3} className="user-img" alt="" />
  <img src={user4} className="user-img" alt="" />
  <img src={user5} className="user-img" alt="" />
  
</div>


<button className="btn custom-btn px-4">Contact Us</button>
</div>

          {/* RIGHT SIDE SERVICES */}
          <div className="col-lg-6 mt-4 mt-lg-0">

{/* Service 1 */}
<div className="service-box mb-4">
  <div>
    <h5 className="fw-bold">Financial Consulting</h5>
    <p className="text-secondary mb-1">
      Providing expert financial guidance to help businesses optimize
      resources and achieve sustainable growth.
    </p>
  </div>
  <div className="icon">➜</div>
</div>

{/* Service 2 */}
<div className="service-box mb-4">
  <div>
    <h5 className="fw-bold">Business Plan</h5>
    <p className="text-secondary mb-1">
      A structured roadmap designed to guide your business toward
      achieving long-term success.
    </p>
  </div>
  <div className="icon">➜</div>
</div>

{/* Service 3 */}
<div className="service-box mb-4">
  <div>
    <h5 className="fw-bold">Human Resources</h5>
    <p className="text-secondary mb-1">
      Enhancing workplace productivity by hiring top talent and
      building strong teams.
    </p>
  </div>
  <div className="icon">➜</div>
</div>

</div>



        </div>
      </div>
    </section>
  );
}

// --- DEFAULT EXPORT LAST MA ---
export default ServicesSection;
