import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaSearch, FaTimes, FaGlobeAmericas } from 'react-icons/fa';
import { fetchAllCountries, searchCountries, filterByRegion } from '../redux/countriesSlice';
import CountryCard from '../components/CountryCard';
import './Home.scss';

function Home() {
  const dispatch = useDispatch();
  const { filteredCountries, loading, error } = useSelector(state => state.countries);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  useEffect(() => {
    dispatch(fetchAllCountries());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      dispatch(searchCountries(searchTerm));
    } else {
      dispatch(fetchAllCountries());
    }
  };

  const handleRegionChange = (e) => {
    const region = e.target.value;
    setSelectedRegion(region);
    dispatch(filterByRegion(region));
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSelectedRegion('all');
    dispatch(fetchAllCountries());
  };

  return (
    <div className="home">
      <h1 className="page-title">Explora Países del Mundo <FaGlobeAmericas className="title-icon" /></h1>
      
      <div className="filters">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Buscar país..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                type="button"
                onClick={handleClearSearch}
                className="clear-btn"
                aria-label="Limpiar búsqueda"
              >
                <FaTimes />
              </button>
            )}
          </div>
          <button type="submit" className="btn btn-primary">
            <FaSearch className="btn-icon" /> Buscar
          </button>
        </form>

        <div className="region-filter">
          <label htmlFor="region">Filtrar por región:</label>
          <select 
            id="region"
            value={selectedRegion} 
            onChange={handleRegionChange}
            className="region-select"
          >
            <option value="all">Todas las regiones</option>
            <option value="Africa">África</option>
            <option value="Americas">América</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europa</option>
            <option value="Oceania">Oceanía</option>
          </select>
        </div>
      </div>

      {loading && <div className="loading">Cargando países...</div>}
      
      <div className="countries-grid">
        {!loading && !error && filteredCountries.map(country => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>

      {!loading && !error && filteredCountries.length === 0 && (
        <div className="no-results">
          No se encontraron países 
        </div>
      )}
    </div>
  );
}

export default Home;
