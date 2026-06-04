import React from "react";
import styles from "../components/fillWholeParentComponent.module.css";
import { FaWhatsapp, FaFacebook, FaLinkedin, FaInstagram, FaPhone } from "react-icons/fa";

const contacts = [
  {
    name: "WhatsApp",
    description: "Chat with us directly on WhatsApp.",
    icon: <FaWhatsapp size={60} color="#25D366" />, // doubled size
    link: "https://wa.me/0766682639?text=Hello%20I%20would%20like%20to%20know%20more%20about%20your%20services",
    buttonText: "Message Us",
    buttonClass: "btn-success",
  },
  {
    name: "Phone",
    description: "Call us directly for assistance.",
    icon: <FaPhone size={40} color="#343a40" />, // doubled size
    link: "tel:+1234567890",
    buttonText: "Call Now",
    buttonClass: "btn-dark",
  },
  {
    name: "Facebook",
    description: "Follow us on Facebook for updates.",
    icon: <FaFacebook size={60} color="#1877F2" />, // doubled size
    link: "https://facebook.com/yourpage",
    buttonText: "Visit Page",
    buttonClass: "btn-primary",
  },
  {
    name: "LinkedIn",
    description: "Connect with us professionally.",
    icon: <FaLinkedin size={80} color="#0A66C2" />, // doubled size
    link: "https://linkedin.com/in/yourprofile",
    buttonText: "Connect",
    buttonClass: "btn-dark",
  },
  {
    name: "Instagram",
    description: "Check out our latest posts on Instagram.",
    icon: <FaInstagram size={80} color="#C13584" />, // doubled size
    link: "https://instagram.com/yourpage",
    buttonText: "Follow",
    buttonClass: "btn-danger",
  },
];

const ContactUs = () => {
  return (
    <div className={`${styles.fillWholeParentComponent} container mt-5`}>
      <h2 className="text-center mb-5 fw-bold">📞 Contact Us</h2>

      <div className="row g-4 justify-content-center">
        {contacts.map((contact, index) => (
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
              <div className="mb-3">{contact.icon}</div>
              <h5 className="fw-bold">{contact.name}</h5>
              <p className="text-muted" style={{ fontSize: "1rem", lineHeight: "1.6" }}>
                {contact.description}
              </p>
              <a
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${contact.buttonClass}`}
              >
                {contact.buttonText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;
