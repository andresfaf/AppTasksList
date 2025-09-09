import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import ListScreen from '../screens/ListScreen';
import axios from 'axios';

// Mock de axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ListScreen', () => {
  const mockData = [
    { id: '1', name: 'Item 1', avatar: 'https://image.jpg' },
    { id: '2', name: 'Item 2', avatar: 'https://image.jpg' },
  ];

  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({ data: mockData });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería mostrar el indicador de loading', () => {
    const { getByTestId } = render(<ListScreen />);
    const loader = getByTestId('loading-indicator');
    expect(loader).toBeTruthy();
  });

  it('debería mostrar los datos despues del loading', async () => {
    const { getByText, queryByTestId } = render(<ListScreen />);

    //Se espera a que el loading termine
    await waitFor(() => {
      expect(queryByTestId('loading-indicator')).toBeNull();
    });

    // Se verifica que los datos se carguen en pantalla
    mockData.forEach(item => {
      expect(getByText(item.name)).toBeTruthy();
    });
  });
});
