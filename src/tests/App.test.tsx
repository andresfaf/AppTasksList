import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import App from '../../App';

describe('App Navigation', () => {
  it('debe renderizar HomeScreen por defecto', () => {
    const { getByText } = render(<App />);
    expect(getByText('Tasks')).toBeTruthy();
    expect(getByText('List')).toBeTruthy();
  });

  it('debe navegar a la pantalla Tasks', async () => {
    const { getByText } = render(<App />);
    fireEvent.press(getByText('Tasks'));
    expect(getByText('No hay tasks')).toBeTruthy();
  });

  it('debe navegar a la pantalla List', async () => {
    const { getByText } = render(<App />);
    fireEvent.press(getByText('List'));
    expect(getByText('Cargando...')).toBeTruthy();
  });
});
