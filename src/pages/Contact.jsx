import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Biz bilan bog‘lanish</h1>
        <p>
          Savollaringiz, takliflaringiz yoki yangi loyiha g‘oyalaringiz bo‘lsa,
          quyidagi forma orqali xabar qoldiring.
        </p>
      </section>

       <Link to="/" className="about-btn2">
                Bosh sahifa sahifasiga o‘tish
              </Link>

      <div className="contact-container">
        <div className="contact-info-card">
          <h2>Aloqa ma'lumotlari</h2>
          <p className="info-subtext">
            Bizga istalgan vaqtda yozishingiz yoki qo‘ng‘iroq qilishingiz mumkin.
          </p>

          <div className="info-item">
            <strong>Email:</strong>
            <span>77abosam77@gmail.com</span>
          </div>

          <div className="info-item">
            <strong>Telefon:</strong>
            <span>+998 93 729 10 30</span>
          </div>

          <div className="info-item">
            <strong>Ish vaqti:</strong>
            <span>Dushanba – Shanba, 09:00 – 18:00</span>
          </div>

          <div className="info-item">
            <strong>Manzil:</strong>
            <span>O‘zbekiston Samarqand viloyati, Narpay tumani, Oqtosh shahri</span>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Xabar yuborish</h2>

          {submitted && (
            <div className="success-message">
              Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beramiz.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Ismingiz</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ismingizni kiriting"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email manzilingiz</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="example@mail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Xabaringiz, savollaringiz yoki takliflaringiz</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Xabaringizni shu yerga yozing..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Xabarni yuborish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;