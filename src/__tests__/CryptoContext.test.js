import React from 'react';
import { render, act } from '@testing-library/react';
import CryptoContext, { Crypto } from '../CryptoContext';

describe('CryptoContext', () => {
  test('provides currency context to children', () => {
    let contextValue;
    
    const TestComponent = () => {
      contextValue = React.useContext(CryptoContext);
      return null;
    };

    render(
      <CryptoProvider>
        <TestComponent />
      </CryptoProvider>
    );

    expect(contextValue.currency).toBe('USD');
    expect(contextValue.symbol).toBe('$');
  });

  test('allows currency to be updated', () => {
    let contextValue;
    
    const TestComponent = () => {
      contextValue = React.useContext(CryptoContext);
      return null;
    };

    render(
      <CryptoProvider>
        <TestComponent />
      </CryptoProvider>
    );

    act(() => {
      contextValue.setCurrency('EUR');
    });

    expect(contextValue.currency).toBe('EUR');
    expect(contextValue.symbol).toBe('€');
  });

  test('provides user authentication state', () => {
    let contextValue;
    
    const TestComponent = () => {
      contextValue = React.useContext(CryptoContext);
      return null;
    };

    render(
      <CryptoProvider>
        <TestComponent />
      </CryptoProvider>
    );

    expect(contextValue.user).toBe(null);
    expect(typeof contextValue.setAlert).toBe('function');
  });
});