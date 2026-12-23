import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Web<span>Studio</span></h3>
          <p>React va zamonaviy veb-texnologiyalar asosida yaratilgan loyiha.</p>
        </div>

        <div className="footer-links">
          <h4>Sahifalar</h4>
          <Link to="/">Bosh sahifa</Link>
          <Link to="/about">Biz haqimizda</Link>
          <Link to="/contact">Bog‘lanish</Link>
          <Link to="/services">Xizmatlar</Link>
          <Link to="/reviews">Sharhlar</Link>
        </div>

        <div className="footer-contact">
          <h4>Aloqa</h4>
          <p>Email: 77abosam77@gmail.com</p>
          <p>Tel: +998 93 729 10 30</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 WebStudio. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  )
}

export default Footer