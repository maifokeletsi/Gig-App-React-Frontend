import React from "react";
import styles from "../components/fillWholeParentComponent.module.css";
import { FaBroom, FaTree, FaTruck, FaCar, FaUserGraduate, FaCut, FaHome } from "react-icons/fa";
import { GiBrickPile, GiPlantRoots } from "react-icons/gi";

const services = [
  { title: "Spring Cleaning", description: "Thorough cleaning of your home for a fresh start.", icon: <FaBroom size={32} color="gray" /> },
  { title: "Foroma Ditena At Client's Place", description: "Trained brickmaker brings their own equipment, with the client providing sand and cement.", icon:  <GiBrickPile size={62} color="gray" /> },
  { title: "Cleaning Yard", description: "Keep your outdoor spaces clean and inviting.", icon: <FaTree size={32} color="gray" /> },
  { title: "Hair Dressing", description: "Personalized hair styling and grooming at your convenience.", icon: <FaCut size={32} color="gray" /> },
  { title: "Hire Truck To Move Furniture", description: "Reliable truck services for moving furniture safely.", icon: <FaTruck size={32} color="gray" /> },
  { title: "Tutoring Math And Science Grade 12", description: "Expert tutoring to help students excel in Math & Science.", icon: <FaUserGraduate size={32} color="gray" /> },
  { title: "Garden Maintenance", description: "Regular garden care and maintenance services.", icon: <GiPlantRoots size={62} color="gray" /> },
  { title: "Request Car Wash", description: "Convenient car wash services at your place.", icon: <FaCar size={32} color="gray" /> },
];

const OurServicesPage = () => {
  return (
    <div className={`${styles.fillWholeParentComponent} container mt-5`}>
      <h2 className="text-center mb-5 fw-bold">Our Services</h2>

      <div className="row g-4 justify-content-center">
        {services.map((service, index) => (
          <div key={index} className="col-md-6 col-lg-4">
            <div
              className="p-4 rounded-4 shadow-sm mx-auto text-center"
              style={{
                background: "linear-gradient(135deg, #f9f9f9, #ffffff)",
                borderLeft: "6px solid #8c8d90ff",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
              }}
            >
              <div className="mb-3">{service.icon}</div>
              <h5 className="fw-bold">{service.title}</h5>
              <p className="text-muted" style={{ fontSize: "1rem", lineHeight: "1.6" }}>
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServicesPage;
