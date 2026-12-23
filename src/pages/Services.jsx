import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const servicesList = [
    {
      id: 1,
      badge: 'Tezkor yechim',
      title: 'Landing Page yaratish',
      price: '300 000 so‘mdan',
      desc: 'Mahsulot, xizmat yoki shaxsiy brendni tanishtiruvchi zamonaviy va tezkor bir sahifali veb-sayt.'
    },
    {
      id: 2,
      badge: 'React & SPA',
      title: 'Ko‘p sahifali veb-saytlar',
      price: '650 000 so‘mdan',
      desc: 'Sahifalar o‘rtasida qayta yuklanmasdan silliq o‘tuvchi, toza komponentlar asosidagi veb-ilovalar.'
    },
    {
      id: 3,
      badge: 'Responsive UI',
      title: 'Moslashuvchan dizayn',
      price: '250 000 so‘mdan',
      desc: 'Kompyuter, planshet va smartfon ekranlarida birdek chiroyli va qulay ko‘rinadigan interfeys.'
    },
    {
      id: 4,
      badge: 'Optimallashtirish',
      title: 'Tezlik va kodni tartiblash',
      price: '200 000 so‘mdan',
      desc: 'Mavjud sahifalarning vizual tuzilmasini yaxshilash, animatsiyalarni silliqlashtirish va kodni tozalash.'
    }
  ];

  const plans = [
    {
      id: 'start',
      name: 'Start',
      price: '350 000 so‘m',
      subtitle: 'Boshlang‘ich tanishtiruv sayti',
      featured: false,
      features: [
        '1 ta asosiy sahifa (Landing)',
        'Telefon va kompyuterga mos dizayn',
        'Aloqa formasi',
        'Tezkor topshirish'
      ]
    },
    {
      id: 'standart',
      name: 'Standart',
      price: '750 000 so‘m',
      subtitle: 'Kichik biznes va studiyalar uchun',
      featured: true,
      features: [
        '4 tagacha sahifa (Home, About, Services, Contact)',
        'React komponentlari va navigatsiya',
        'Mayin hover va o‘tish animatsiyalari',
        '7 kunlik texnik yordam'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '1 300 000 so‘m',
      subtitle: 'Kengaytirilgan interaktiv loyiha',
      featured: false,
      features: [
        '5+ sahifa va maxsus interaktiv bloklar',
        'Dinamik filtrlash va holat (state) boshqaruvi',
        'To‘liq moslashuvchanlik va optimallashtirish',
        '14 kunlik texnik yordam'
      ]
    }
  ];

  return (
    <div className="services-page">
      {/* Yuqori kirish bloki */}
      <section className="services-hero">
        <h1>Bizning xizmatlarimiz</h1>
        <p>
          <strong>WebStudio</strong> zamonaviy veb-texnologiyalar yordamida tezkor,
          tartibli va foydalanuvchiga qulay veb-sahifalar yaratish bo‘yicha yechimlar taklif etadi.
        </p>
      </section>

      {/* Asosiy xizmatlar kartochkalari */}
      <section className="services-section">
        <h2 className="section-heading">Taklif etiladigan yo‘nalishlar</h2>
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-top">
                <span className="service-badge">{service.badge}</span>
                <span className="service-price">{service.price}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section">
        <h2 className="section-heading">Paketlar va narxlar</h2>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && <span className="popular-tag">Tavsiya etiladi</span>}
              <div>
                <h3>{plan.name}</h3>
                <p className="plan-subtitle">{plan.subtitle}</p>
                <div className="plan-price">{plan.price}</div>
                <ul className="plan-features">
                  {plan.features.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="plan-btn">
                Buyurtma berish
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Pastki chaqiruv bloki */}
      <section className="services-cta">
        <h2>Loyihangizni birgalikda boshlaymizmi?</h2>
        <p>
          O‘zingizga mos yo‘nalish yoki paketni tanlang va tafsilotlarni kelishish uchun bizga yozing.
        </p>
        <Link to="/contact" className="cta-btn">
          Biz bilan bog‘laning
        </Link>
      </section>
    </div>
  );
}

export default Services;