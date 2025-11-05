import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../components/Header';
import { BrowserRouter as Router } from 'react-router-dom';
import { mockContextValue } from './mocks/mockContext';

// Mock material-ui components
jest.mock('@material-ui/core', () => ({
  AppBar: ({ children }) => <div data-testid="appbar">{children}</div>,
  Container: ({ children }) => <div>{children}</div>,
  Toolbar: ({ children }) => <div>{children}</div>,
  Typography: ({ children }) => <div>{children}</div>,
  Select: ({ children }) => <select>{children}</select>,
  MenuItem: ({ value, children }) => <option value={value}>{children}</option>,
  makeStyles: () => () => ({})
}));

// Mock the AuthModal component
jest.mock('../components/Authentication/AuthModal', () => ({
  __esModule: true,
  default: () => <div data-testid="auth-modal">Auth Modal</div>
}));

describe('Header Component', () => {
  beforeEach(() => {
    render(
      <Router>
        <Header />
      </Router>
    );
  });

  test('renders logo text', () => {
    expect(screen.getByText('CryptoMon')).toBeInTheDocument();
  });

  test('renders currency selector', () => {
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  test('displays login button when user is not authenticated', () => {
    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });
});