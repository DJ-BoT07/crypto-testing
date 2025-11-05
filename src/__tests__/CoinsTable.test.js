import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import CoinsTable from '../components/CoinsTable';
import { mockContextValue } from './mocks/mockContext';

// Mock the material-ui components
jest.mock('@material-ui/core', () => ({
  Container: ({ children }) => <div>{children}</div>,
  Typography: ({ children }) => <div>{children}</div>,
  TextField: () => <input type="text" />,
  TableContainer: ({ children }) => <div>{children}</div>,
  TableHead: ({ children }) => <div>{children}</div>,
  TableRow: ({ children }) => <div>{children}</div>,
  TableCell: ({ children }) => <div>{children}</div>,
  TableBody: ({ children }) => <div>{children}</div>,
  Table: ({ children }) => <table>{children}</table>,
  LinearProgress: () => <div>Loading...</div>,
  makeStyles: () => () => ({})
}));

// Mock the axios get request
jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({
    data: [
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        current_price: 50000,
        price_change_percentage_24h: 2.5,
        market_cap: 1000000000
      }
    ]
  }))
}));

describe('CoinsTable Component', () => {
  beforeEach(() => {
    render(
      <Router>
        <CoinsTable />
      </Router>
    );
  });

  test('renders title', () => {
    expect(screen.getByText(/cryptocurrency prices by market cap/i)).toBeInTheDocument();
  });

  test('renders search input', () => {
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  test('renders table headers', () => {
    expect(screen.getByText(/coin/i)).toBeInTheDocument();
    expect(screen.getByText(/price/i)).toBeInTheDocument();
  });
});