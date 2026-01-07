import countriesReducer, {
  setSearchTerm,
  filterByRegion,
} from './countriesSlice';

describe('countriesSlice', () => {
  const initialState = {
    allCountries: [
      { name: { common: 'Mexico' }, region: 'Americas' },
      { name: { common: 'Spain' }, region: 'Europe' },
      { name: { common: 'Japan' }, region: 'Asia' },
    ],
    filteredCountries: [
      { name: { common: 'Mexico' }, region: 'Americas' },
      { name: { common: 'Spain' }, region: 'Europe' },
      { name: { common: 'Japan' }, region: 'Asia' },
    ],
    selectedCountry: null,
    loading: false,
    error: null,
    searchTerm: '',
  };

  test('debe retornar el estado inicial', () => {
    expect(countriesReducer(undefined, { type: '@@INIT' })).toEqual({
      allCountries: [],
      filteredCountries: [],
      selectedCountry: null,
      loading: false,
      error: null,
      searchTerm: '',
    });
  });

  test('debe setear el término de búsqueda', () => {
    const nextState = countriesReducer(initialState, setSearchTerm('Mexico'));
    expect(nextState.searchTerm).toBe('Mexico');
  });

  test('debe filtrar países por región', () => {
    const nextState = countriesReducer(initialState, filterByRegion('Europe'));
    expect(nextState.filteredCountries).toHaveLength(1);
    expect(nextState.filteredCountries[0].name.common).toBe('Spain');
  });

  test('debe mostrar todos los países cuando la región es "all"', () => {
    let nextState = countriesReducer(initialState, filterByRegion('Asia'));
    expect(nextState.filteredCountries).toHaveLength(1);
    
    nextState = countriesReducer(nextState, filterByRegion('all'));
    expect(nextState.filteredCountries).toHaveLength(3);
  });
});
