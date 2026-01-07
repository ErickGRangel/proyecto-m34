import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CountryDetail from './pages/CountryDetail'
import Favorites from './pages/Favorites'
import './App.scss'

function App() {
  return (
    <div className="app">
      {/* Navbar que aparece en todas las páginas */}
      <Navbar />
      
      {/* Rutas de la aplicación */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:name" element={<CountryDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
