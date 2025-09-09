import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

describe('HomeScreen', () => {
  const mockNavigate = jest.fn();

  it('debe mostrar los botones de navegación', () => {
    const { getByText } = render(<HomeScreen navigation={{ navigate: mockNavigate }} />);

    expect(getByText('Tasks')).toBeTruthy();
    expect(getByText('List')).toBeTruthy();
  });

  it('debe navegar a Tasks cuando se presiona el botón', () => {
    const { getByText } = render(<HomeScreen navigation={{ navigate: mockNavigate }} />);

    fireEvent.press(getByText('Tasks'));
    expect(mockNavigate).toHaveBeenCalledWith('Tasks');
  });

  it('debe navegar a List cuando se presiona el botón', () => {
    const { getByText } = render(<HomeScreen navigation={{ navigate: mockNavigate }} />);

    fireEvent.press(getByText('List'));
    expect(mockNavigate).toHaveBeenCalledWith('List');
  });
});
