import React from "react";
import styles from "../components/fillWholeParentComponent.module.css";

const AboutUsPage = () => {
  return (
    <div className={`${styles.fillWholeParentComponent} container mt-5`}>
      <h2 className="text-center mb-5 fw-bold">About Us</h2>

      <div
        className="p-4 rounded-4 shadow-sm mx-auto"
        style={{
          maxWidth: "800px",
          background: "linear-gradient(135deg, #f9f9f9, #ffffff)",
          borderLeft: "6px solid #8c8d90ff", // subtle accent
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
        <p className="mb-0 text-center" style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
          We are a <strong>tech startup company</strong> based in <strong>Soshanguve</strong> that connects our <strong>very own </strong> 
          registered freelancers with people in need of their services. Our goal is to provide reliable, 
          professional, and accessible solutions to everyday problems through our skilled freelancers.
        </p>
      </div>
    </div>
  );
};

export default AboutUsPage;
