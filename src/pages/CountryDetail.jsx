import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaMapMarkedAlt, FaArrowLeft } from 'react-icons/fa';
import { fetchCountryByName } from '../redux/countriesSlice';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';
import './CountryDetail.scss';

function CountryDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { selectedCountry, loading, error } = useSelector(state => state.countries);
  const favorites = useSelector(state => state.favorites.favorites);

  useEffect(() => {
    dispatch(fetchCountryByName(name));
  }, [dispatch, name]);

  const isFavorite = selectedCountry && favorites.some(
    fav => fav.name.common === selectedCountry.name.common
  );

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFavorite(selectedCountry.name.common));
    } else {
      dispatch(addFavorite(selectedCountry));
    }
  };

  if (loading) {
    return <div className="loading">Cargando información del país...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>Error al cargar el país: {error}</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Volver al inicio
        </button>
      </div>
    );
  }

  if (!selectedCountry) {
    return null;
  }

  return (
    <div className="country-detail">
      <button onClick={() => navigate(-1)} className="btn btn-secondary back-btn">
        <FaArrowLeft className="btn-icon" /> Volver
      </button>

      <div className="detail-container">
        <div className="detail-flag">
          <img 
            src={selectedCountry.flags.svg} 
            alt={`Bandera de ${selectedCountry.name.common}`}
          />
        </div>

        <div className="detail-info">
          <div className="detail-header">
            <h1>{selectedCountry.name.common}</h1>
            <button 
              onClick={handleFavoriteToggle}
              className={`favorite-btn-large ${isFavorite ? 'is-favorite' : ''}`}
            >
              {isFavorite ? 'Remover de favoritos' : 'Agregar a favoritos'}
            </button>
          </div>

          <div className="info-grid">
            <div className="info-section">
              <h3>Información General</h3>
              <p><strong>Nombre oficial:</strong> {selectedCountry.name.official}</p>
              <p><strong>Capital:</strong> {selectedCountry.capital?.[0] || 'N/A'}</p>
              <p><strong>Región:</strong> {selectedCountry.region}</p>
              <p><strong>Subregión:</strong> {selectedCountry.subregion || 'N/A'}</p>
              <p><strong>Población:</strong> {selectedCountry.population.toLocaleString()}</p>
            </div>

            <div className="info-section">
              <h3>Geografía y Cultura</h3>
              <p><strong>Área:</strong> {selectedCountry.area?.toLocaleString()} km²</p>
              <p><strong>Idiomas:</strong> {
                selectedCountry.languages 
                  ? Object.values(selectedCountry.languages).join(', ')
                  : 'N/A'
              }</p>
              <p><strong>Monedas:</strong> {
                selectedCountry.currencies
                  ? Object.values(selectedCountry.currencies).map(c => `${c.name} (${c.symbol})`).join(', ')
                  : 'N/A'
              }</p>
              <p><strong>Zona horaria:</strong> {selectedCountry.timezones?.[0] || 'N/A'}</p>
            </div>

            <div className="info-section">
              <h3>Otros Datos</h3>
              <p><strong>Dominio de internet:</strong> {selectedCountry.tld?.[0] || 'N/A'}</p>
              <p><strong>Código de llamada:</strong> +{selectedCountry.idd?.root}{selectedCountry.idd?.suffixes?.[0]}</p>
              <p><strong>Continente:</strong> {selectedCountry.continents?.[0] || 'N/A'}</p>
              {selectedCountry.independent !== undefined && (
                <p><strong>Independiente:</strong> {selectedCountry.independent ? 'Sí' : 'No'}</p>
              )}
            </div>
          </div>

          {selectedCountry.maps?.googleMaps && (
            <div className="map-section">
              <a 
                href={selectedCountry.maps.googleMaps} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaMapMarkedAlt className="btn-icon" /> Ver en Google Maps
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryDetail;
