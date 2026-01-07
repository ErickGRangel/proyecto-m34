import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://restcountries.com/v3.1';

export const fetchAllCountries = createAsyncThunk(
  'countries/fetchAll',
  async () => {
    const response = await axios.get(`${API_URL}/all?fields=name,flags,population,region,capital,cca3`);
    return response.data;
  }
);

export const searchCountries = createAsyncThunk(
  'countries/search',
  async (searchTerm) => {
    const response = await axios.get(`${API_URL}/name/${searchTerm}`);
    return response.data;
  }
);

export const fetchCountryByName = createAsyncThunk(
  'countries/fetchByName',
  async (name) => {
    const response = await axios.get(`${API_URL}/name/${name}?fullText=true`);
    return response.data[0];
  }
);

const initialState = {
  allCountries: [],
  filteredCountries: [],
  selectedCountry: null,
  loading: false,
  error: null,
  searchTerm: '',
};

const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    filterByRegion: (state, action) => {
      const region = action.payload;
      if (region === 'all') {
        state.filteredCountries = state.allCountries;
      } else {
        state.filteredCountries = state.allCountries.filter(
          country => country.region === region
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllCountries.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAllCountries.fulfilled, (state, action) => {
      state.loading = false;
      state.allCountries = action.payload;
      state.filteredCountries = action.payload;
    });
    builder.addCase(fetchAllCountries.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });

    builder.addCase(searchCountries.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(searchCountries.fulfilled, (state, action) => {
      state.loading = false;
      state.filteredCountries = action.payload;
    });
    builder.addCase(searchCountries.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
      state.filteredCountries = [];
    });

    builder.addCase(fetchCountryByName.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCountryByName.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedCountry = action.payload;
    });
    builder.addCase(fetchCountryByName.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

export const { setSearchTerm, filterByRegion } = countriesSlice.actions;
export default countriesSlice.reducer;
