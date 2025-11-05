export const mockContextValue = {
  currency: 'INR',
  setCurrency: jest.fn(),
  symbol: '₹',
  alert: { open: false, message: '', type: 'success' },
  setAlert: jest.fn(),
  user: null,
  coins: [],
  loading: false,
  watchlist: []
};

// Mock the CryptoContext
jest.mock('../../CryptoContext', () => ({
  __esModule: true,
  default: ({ children }) => children,
  Crypto: {
    Provider: ({ children }) => children
  },
  CryptoState: () => mockContextValue
}));