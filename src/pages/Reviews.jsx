import React, { useState } from 'react';
import './Reviews.css';

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: 'Sardorbek Karimov',
      role: 'Kafe va yetkazib berish xizmati egasi',
      project: 'Landing Page',
      rating: 5,
      date: '2026-yil, Noyabr',
      comment:
        'Sayt juda tezkor va telefonda ham chiroyli ochiladigan bo‘ldi. Menyu va buyurtma qismi mijozlarimizga juda qulay, hammasi aytilgan muddatda topshirildi.'
    },
    {
      id: 2,
      name: 'Nilufar Nizomova',
      role: 'O‘quv markazi administratori',
      project: 'Savol va javoblar sahifasi',
      rating: 5,
      date: '2026-yil, Noyabr',
      comment:
        'Kurslarimiz haqidagi barcha ma’lumotlar tartibli joylashtirildi. Dizayni ko‘zga yoqimli, sahifalar o‘rtasida o‘tish esa umuman kutishsiz ishlaydi.'
    },
    {
      id: 3,
      name: 'Jasur Toshpo‘latov',
      role: 'Avtosalon menejeri',
      project: 'Katalog sayt',
      rating: 5,
      date: '2026-yil, Dekabr',
      comment:
        'Avtomobillar ro‘yxati va texnik ko‘rsatkichlarni ko‘rsatadigan sahifa yaratib berishdi. Ish jarayonida har bir taklifimiz inobatga olindi.'
    },
    {
      id: 4,
      name: 'Dilnoza Qodirova',
      role: 'Shaxsiy brend asoschisi',
      project: 'Portfolio sayt',
      rating: 5,
      date: '2026-yil, Dekabr',
      comment:
        'Oddiy, ortiqcha bezaklarsiz, lekin zamonaviy ko‘rinishdagi sayt xohlagandim. WebStudio aynan o‘zim o‘ylagandek natija qilib berdi.'
    }
  ]);

  const [newReview, setNewReview] = useState({
    name: '',
    project: '',
    rating: 5,
    comment: ''
  });

  const [addedMessage, setAddedMessage] = useState(false);

  const handleChange = (e) => {
    setNewReview({
      ...newReview,
      [e.target.name]: e.target.value
    });
  };

  const handleAddReview = (e) => {
    e.preventDefault();

    const createdItem = {
      id: Date.now(),
      name: newReview.name,
      role: 'WebStudio mijozi',
      project: newReview.project || 'Veb-loyiha',
      rating: Number(newReview.rating),
      date: 'Hozirgina',
      comment: newReview.comment
    };

    setReviews([createdItem, ...reviews]);
    setNewReview({ name: '', project: '', rating: 5, comment: '' });
    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 3500);
  };

  return (
    <div className="reviews-page">
      {/* Yuqori sarlavha qismi */}
      <section className="reviews-hero">
        <h1>Mijozlarimiz fikrlari</h1>
        <p>
          <strong>WebStudio</strong> bilan hamkorlik qilgan mijozlarning loyihalar sifati,
          tezligi va xizmat ko‘rsatish jarayoni haqidagi taassurotlari.
        </p>

        <div className="reviews-stats">
          <div className="stat-box">
            <strong>4.9 / 5.0</strong>
            <span>O‘rtacha baho</span>
          </div>
          <div className="stat-box">
            <strong>100%</strong>
            <span>O‘z vaqtida topshirilgan</span>
          </div>
          <div className="stat-box">
            <strong>10+</strong>
            <span>Mamnun mijozlar</span>
          </div>
        </div>
      </section>

      {/* Izohlar kartochkalari */}
      <section className="reviews-grid">
        {reviews.map((item) => (
          <div key={item.id} className="review-card">
            <div className="review-header">
              <div className="avatar-circle">
                {item.name.charAt(0).toUpperCase()}
              </div>
              <div className="reviewer-info">
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
              <span className="project-tag">{item.project}</span>
            </div>

            <div className="review-stars">
              {'★'.repeat(item.rating)}
              {'☆'.repeat(5 - item.rating)}
            </div>

            <p className="review-text">“{item.comment}”</p>

            <div className="review-footer">
              <span>{item.date}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Yangi izoh qoldirish formasi */}
      <section className="add-review-section">
        <h2>Siz ham fikringizni qoldiring</h2>
        <p className="add-review-sub">
          Loyihamiz yoki xizmatlarimiz haqidagi taassurotingizni yozib qoldirishingiz mumkin.
        </p>

        {addedMessage && (
          <div className="review-success">
            Fikringiz muvaffaqiyatli qo‘shildi! Rahmat.
          </div>
        )}

        <form onSubmit={handleAddReview} className="review-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Ismingiz</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ism-familiyangiz"
                value={newReview.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="project">Loyiha turi</label>
              <input
                type="text"
                id="project"
                name="project"
                placeholder="Masalan: Landing Page"
                value={newReview.project}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="rating">Baho (1–5)</label>
              <select
                id="rating"
                name="rating"
                value={newReview.rating}
                onChange={handleChange}
              >
                <option value="5">★★★★★ (5)</option>
                <option value="4">★★★★☆ (4)</option>
                <option value="3">★★★☆☆ (3)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="comment">Fikringiz</label>
            <textarea
              id="comment"
              name="comment"
              rows="3"
              placeholder="Xizmat sifati haqida fikringizni yozing..."
              value={newReview.comment}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="review-submit-btn">
            Fikr qoldirish
          </button>
        </form>
      </section>
    </div>
  );
}

export default Reviews;