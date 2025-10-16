import React from "react";
import "./ApplicationProcess.css";
import { CheckCircle } from "lucide-react";

const ApplicationProcess = () => {
  const steps = [
    "Submit your application form with accurate details.",
    "Receive a confirmation email acknowledging your submission.",
    "Our verification team reviews your information and supporting documents.",
    "Once approved, pay the required clearance fee to finalize processing.",
    "Receive your grant disbursement directly into your provided account.",
  ];

  return (
    <section className="application-section">
      <div className="application-container" data-aos="fade-up">
        <h2 className="application-title">Application Process</h2>
        <ul className="application-list">
          {steps.map((step, index) => (
            <li
              key={index}
              data-aos="fade-right"
              data-aos-delay={index * 150}
            >
              <CheckCircle className="icon" size={24} />
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <p className="application-note">
          <strong>Note:</strong> Clearance fee is only required after your application is
          reviewed and approved. This ensures fairness and transparency for all applicants.
        </p>
      </div>
    </section>
  );
};

export default ApplicationProcess;
