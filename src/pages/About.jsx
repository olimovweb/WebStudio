// src/pages/About.jsx
import React from "react";
import "./About.css";

const stats = [
  { value: "5+", label: "Amaliy tajriba" },
  { value: "120+", label: "Yakunlangan loyiha" },
  { value: "98%", label: "Mamnun mijozlar" },
];

const About = () => {
  return (
    <section className="about-white">
      <div className="about-white__inner">
        <div className="about-white__top">
          <div className="about-white__text">
            <span className="about-white__label">WebStudio</span>
            <h1>Biz haqimizda</h1>
            <p>
              Biz zamonaviy veb-saytlar, qulay interfeyslar va barqaror
              arxitektura yaratadigan jamoamiz. Har bir loyihada tezlik,
              soddalik va foydalanuvchi tajribasini ustuvor qo‘yamiz.
            </p>
            <ul className="about-white__highlights">
              <li>Aniq UI/UX dizayn va moslashuvchan sahifalar</li>
              <li>Toza kod, tez yuklanish va SEO tayyorgarligi</li>
              <li>Ishga tushirilgandan keyingi texnik qo‘llab-quvvatlash</li>
            </ul>
          </div>

          <figure className="about-white__media">
            <img
              src="/images.jpg"
              alt="WebStudio jamoasi va Biz haqimizda illyustratsiyasi"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="about-white__stats" aria-label="Asosiy ko‘rsatkichlar">
          {stats.map((item) => (
            <div className="about-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;