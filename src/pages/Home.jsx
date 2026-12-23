import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <h1 className="hero-title">
          Web<span>Studio </span> 
        </h1>
        <img src="gemini.jpeg" alt="rasm" className='rasm'/>
        <p className="hero-description">
          Zamonaviy veb-dasturlashni amaliy o‘rganish va sahifalar o‘rtasida tezkor o‘tish imkoniyatini taqdim etuvchi loyiha.
        </p>
        <Link to="/about" className="hero-btn">
          Biz haqimizda
        </Link>
        <Link to="/Contact" className="hero-btn2">
          Biz bilan bog'laning
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Tez ishlash</h3>
          <p>Sahifalar qaytadan yuklanmasdan bir zumda almashadi.</p>
        </div>

        <div className="feature-card">
          <h3>Qulay navigatsiya</h3>
          <p>Aniq manzillar va faol menyu holati bilan ishlash oson.</p>
        </div>

        <div className="feature-card">
          <h3>Toza tuzilma</h3>
          <p>Har bir sahifa alohida komponent ko‘rinishida ajratilgan.</p>
        </div>
      </section>

      <section className="technologies-section">
        <h1 className="hero-title">Bizning texnologiyalarimiz</h1>
        <div className="technologies">
          <h3 className="html">HTML</h3>
          <h3 className="css">CSS</h3>
          <h3 className="javascript">JavaScript</h3>
          <h3 className="react">React</h3>
        </div>
      </section>
    </main>
  )
}

export default Home