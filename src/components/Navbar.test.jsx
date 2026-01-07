import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Navbar';

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Navbar Component', () => {
  test('debe renderizar el logo de la app', () => {
    renderWithRouter(<Navbar />);
    const logo = screen.getByText(/Paises del Mundo/i);
    expect(logo).toBeInTheDocument();
  });

  test('debe renderizar los links de navegación', () => {
    renderWithRouter(<Navbar />);
    const homeLink = screen.getByText(/Inicio/i);
    const favoritesLink = screen.getByText(/Favoritos/i);
    
    expect(homeLink).toBeInTheDocument();
    expect(favoritesLink).toBeInTheDocument();
  });

  test('los links deben tener las rutas correctas', () => {
    renderWithRouter(<Navbar />);
    const homeLink = screen.getByText(/Inicio/i).closest('a');
    const favoritesLink = screen.getByText(/Favoritos/i).closest('a');
    
    expect(homeLink).toHaveAttribute('href', '/');
    expect(favoritesLink).toHaveAttribute('href', '/favorites');
  });
});
