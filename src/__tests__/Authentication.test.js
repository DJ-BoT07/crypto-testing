import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import AuthModal from '../components/Authentication/AuthModal';
import Login from '../components/Authentication/Login';
import Signup from '../components/Authentication/Signup';
import { Crypto } from '../CryptoContext';

const mockContext = {
  setAlert: jest.fn(),
};

describe('Authentication Components', () => {
  describe('Login Component', () => {
    const renderLogin = (contextValue = mockContext) => {
      return render(
        <Router>
          <Crypto.Provider value={contextValue}>
            <Login handleClose={() => {}} />
          </Crypto.Provider>
        </Router>
      );
    };

    test('renders login form', () => {
      renderLogin();
      expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    });

    test('handles form submission', async () => {
      renderLogin();
      const emailInput = screen.getByPlaceholderText(/email/i);
      const passwordInput = screen.getByPlaceholderText(/password/i);
      const submitButton = screen.getByRole('button', { name: /login/i });

      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(submitButton);

      // Add assertions for form submission
    });
  });

  describe('Signup Component', () => {
    const renderSignup = (contextValue = mockContext) => {
      return render(
        <Router>
          <Crypto.Provider value={contextValue}>
            <Signup handleClose={() => {}} />
          </Crypto.Provider>
        </Router>
      );
    };

    test('renders signup form', () => {
      renderSignup();
      expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/confirm password/i)).toBeInTheDocument();
    });

    test('validates password match', async () => {
      renderSignup();
      const emailInput = screen.getByPlaceholderText(/email/i);
      const passwordInput = screen.getByPlaceholderText(/password/i);
      const confirmPasswordInput = screen.getByPlaceholderText(/confirm password/i);

      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.change(confirmPasswordInput, { target: { value: 'password124' } });

      const submitButton = screen.getByRole('button', { name: /sign up/i });
      fireEvent.click(submitButton);

      // Add assertions for password validation
    });
  });
});