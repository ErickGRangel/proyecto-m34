import { useSelector, useDispatch } from 'react-redux';
import { FaHeart, FaTrash, FaSadTear, FaRegHeart } from 'react-icons/fa';
import { clearFavorites } from '../redux/favoritesSlice';
import CountryCard from '../components/CountryCard';
import './Favorites.scss';

function Favorites() {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);

  const handleClearAll = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todos tus favoritos?')) {
      dispatch(clearFavorites());
    }
  };

  return (
    <div className="favorites">
      <div className="favorites-header">
        <h1 className="page-title">Mis Países Favoritos <FaHeart className="title-icon" /></h1>
        {favorites.length > 0 && (
          <button onClick={handleClearAll} className="btn btn-danger">
            <FaTrash className="btn-icon" /> Limpiar todos
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <p>No tienes países favoritos aún <FaSadTear className="icon" /></p>
          <p>Explora países y agrégalos a tus favoritos haciendo click en el corazón <FaRegHeart className="icon" /></p>
        </div>
      ) : (
        <>
          <div className="favorites-count">
            Tienes {favorites.length} país{favorites.length !== 1 ? 'es' : ''} favorito{favorites.length !== 1 ? 's' : ''}
          </div>
          <div className="countries-grid">
            {favorites.map(country => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Favorites;
