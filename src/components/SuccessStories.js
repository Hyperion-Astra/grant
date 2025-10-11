import React from "react";
import "./SuccessStories.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Star } from "lucide-react";
import person1 from "../assets/amina.webp";
import person2 from "../assets/james.webp";
import person3 from "../assets/fiona.webp";

const SuccessStories = () => {
  const testimonials = [
    {
      name: "Amina Hassan",
      role: "Health Program Coordinatorr, Health for All Initiative",
      org: "HFAI",
      text: "Receiving the grant helped our organization implement vital health programs during the pandemic. The collaboration with the Global Economic Relief Grant and their partners ensured we reached more people efficiently and effectively.",
      img: person1,
    },
    {
      name: "James Carter",
      role: "Entrepreneur, Innovate Tech Solutions",
      org: "IS",
      text: "The support from the Global Economic Relief Grant was instrumental in launching our startup. Their low clearance fee and quick processing allowed us to focus on our goal leading to successful expansion and job creation.",
      img: person2,
    },
    {
      name: "Maria Lopez",
      role: "Community Leader, Local Development community",
      org: "LDC",
      text: "Thanks to the Grant, Our community was able to access vital funds that supported Local Deveelopment projects, creating sustainable growth and improving lives. Their support made a real difference in our efforts.",
      img: person3,
    },
  ];

  return (
    <section className="success-section">
      <div className="success-container">
        <h2 className="success-title">Success Stories</h2>
        <p className="success-subtext">
          Real experiences from our global community of beneficiaries.
        </p>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          className="success-swiper"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <img src={item.img} alt={item.name} className="testimonial-img" />
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#1e3a8a" stroke="#1e3a8a" />
                  ))}
                </div>
                <p className="testimonial-text">“{item.text}”</p>
                <h4 className="testimonial-name">{item.name}</h4>
                <p className="testimonial-role">
                  {item.role} – <span>{item.org}</span>
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SuccessStories;
