import favoritesReducer, {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from './favoritesSlice';

const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

describe('favoritesSlice', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
  });

  const mockCountry = {
    name: { common: 'Mexico' },
    cca3: 'MEX',
  };

  const initialState = {
    favorites: [],
  };

  test('debe retornar el estado inicial', () => {
    localStorageMock.getItem.mockReturnValue(null);
    expect(favoritesReducer(undefined, { type: '@@INIT' })).toEqual({
      favorites: [],
    });
  });

  test('debe agregar un país a favoritos', () => {
    const nextState = favoritesReducer(initialState, addFavorite(mockCountry));
    expect(nextState.favorites).toHaveLength(1);
    expect(nextState.favorites[0].name.common).toBe('Mexico');
  });

  test('no debe agregar un país duplicado', () => {
    let nextState = favoritesReducer(initialState, addFavorite(mockCountry));
    nextState = favoritesReducer(nextState, addFavorite(mockCountry));
    expect(nextState.favorites).toHaveLength(1);
  });

  test('debe remover un país de favoritos', () => {
    const stateWithFavorite = {
      favorites: [mockCountry],
    };
    const nextState = favoritesReducer(stateWithFavorite, removeFavorite('Mexico'));
    expect(nextState.favorites).toHaveLength(0);
  });

  test('debe limpiar todos los favoritos', () => {
    const stateWithFavorites = {
      favorites: [mockCountry, { name: { common: 'Spain' }, cca3: 'ESP' }],
    };
    const nextState = favoritesReducer(stateWithFavorites, clearFavorites());
    expect(nextState.favorites).toHaveLength(0);
  });
});
