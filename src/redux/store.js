import { configureStore } from '@reduxjs/toolkit';
import countriesReducer from './countriesSlice';
import favoritesReducer from './favoritesSlice';

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
    favorites: favoritesReducer,
  },
});
