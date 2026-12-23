import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-logo">
          Web<span>Studio</span>
        </h2>

        <nav className="navbar-links">
          <NavLink to="/" className="nav-item">
            Bosh sahifa
          </NavLink>
          <NavLink to="/about" className="nav-item">
            Biz haqimizda
          </NavLink>
          <NavLink to="/contact" className="nav-item">
            Bog‘lanish
          </NavLink>
          <NavLink to="/services" className="nav-item">
            Xizmatlar
          </NavLink>
          <NavLink to="/reviews" className="nav-item">
            Mijozlar fikri
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;