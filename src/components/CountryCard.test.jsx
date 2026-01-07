import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import CountryCard from './CountryCard';
import favoritesReducer from '../redux/favoritesSlice';

const mockCountry = {
  name: {
    common: 'Mexico',
  },
  flags: {
    png: 'https://example.com/flag.png',
  },
  population: 128932753,
  region: 'Americas',
  capital: ['Mexico City'],
  cca3: 'MEX',
};

const renderWithProviders = (component, initialState = {}) => {
  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
    preloadedState: {
      favorites: { favorites: [] },
      ...initialState,
    },
  });

  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};

describe('CountryCard Component', () => {
  test('debe renderizar la información del país', () => {
    renderWithProviders(<CountryCard country={mockCountry} />);
    
    expect(screen.getByText('Mexico')).toBeInTheDocument();
    expect(screen.getByText(/128,932,753/)).toBeInTheDocument();
    expect(screen.getByText(/Americas/)).toBeInTheDocument();
    expect(screen.getByText(/Mexico City/)).toBeInTheDocument();
  });

  test('debe mostrar la bandera del país', () => {
    renderWithProviders(<CountryCard country={mockCountry} />);
    const flag = screen.getByAltText(/Bandera de Mexico/i);
    expect(flag).toBeInTheDocument();
    expect(flag).toHaveAttribute('src', mockCountry.flags.png);
  });

  test('debe tener un link hacia el detalle del país', () => {
    renderWithProviders(<CountryCard country={mockCountry} />);
    const link = screen.getByText('Mexico').closest('a');
    expect(link).toHaveAttribute('href', '/country/Mexico');
  });

  test('debe mostrar el botón de favoritos', () => {
    renderWithProviders(<CountryCard country={mockCountry} />);
    const favoriteBtn = screen.getByRole('button');
    expect(favoriteBtn).toBeInTheDocument();
  });
});
