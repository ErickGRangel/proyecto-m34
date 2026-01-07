import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';
import './CountryCard.scss';

function CountryCard({ country }) {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);
  
  const isFavorite = favorites.some(
    fav => fav.name.common === country.name.common
  );

  const handleFavoriteClick = (e) => {
    e.preventDefault(); 
    if (isFavorite) {
      dispatch(removeFavorite(country.name.common));
    } else {
      dispatch(addFavorite(country));
    }
  };

  return (
    <div className="country-card">
      <Link to={`/country/${country.name.common}`} className="card-link">
        <div className="card-flag">
          <img 
            src={country.flags.png} 
            alt={`Bandera de ${country.name.common}`}
          />
        </div>
        <div className="card-body">
          <h3 className="card-title">{country.name.common}</h3>
          <div className="card-info">
            <p><strong>Población:</strong> {country.population.toLocaleString()}</p>
            <p><strong>Región:</strong> {country.region}</p>
            <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
          </div>
        </div>
      </Link>
      <button 
        className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? "Remover de favoritos" : "Agregar a favoritos"}
      >
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}

export default CountryCard;
