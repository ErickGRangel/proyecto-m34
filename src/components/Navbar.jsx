import { Link } from 'react-router-dom';
import { FaGlobe } from 'react-icons/fa';
import './Navbar.scss';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Paises del Mundo
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className="navbar-link">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/favorites" className="navbar-link">
              Favoritos
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
