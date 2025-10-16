import React, { useState } from "react";
import "./FAQSection.css";

const faqs = [
  {
    question: "How do I apply for a grant?",
    answer:
      "Visit our Grants page and follow the application guidelines to submit your request.",
  },
  {
    question: "What are the eligibility requirements?",
    answer:
      "Eligibility varies by grant, but generally includes being a registered NGO or community organization. Check specific criteria on each grant listing.",
  },
  {
    question: "Are there any fees involved?",
    answer:
      "Our grants have a low clearance fee, which is detailed in the application process section. No hidden charges apply.",
  },
  {
    question: "Who can I contact for support?",
    answer:
      "Reach out via our Contact page for assistance with your application or any questions.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState(null);

  const toggle = (i) => setActive(active === i ? null : i);

  return (
    <section className="faq-section" data-aos="fade-up">
      <div className="faq-inner">
        <div className="faq-left">
          <h1 className="faq-main-title">FAQs</h1>
          <p className="faq-desc">
            Find answers to common questions about applying for grants,
            eligibility criteria, and fee structures to simplify your funding
            journey.
          </p>
          <button className="faq-contact">Contact Us</button>
        </div>

        <div className="faq-right">
          {faqs.map((f, i) => (
            <div
              className="faq-item"
              key={i}
              data-aos="fade-left"
              data-aos-delay={i * 120}
            >
              <button
                className={`faq-question ${active === i ? "open" : ""}`}
                onClick={() => toggle(i)}
                aria-expanded={active === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="faq-q-text">{f.question}</span>
                <svg
                  className={`faq-chevron ${active === i ? "rotated" : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="#111"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                id={`faq-answer-${i}`}
                className={`faq-answer ${active === i ? "visible" : ""}`}
              >
                <p>{f.answer}</p>
              </div>

              <div className="faq-divider" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
