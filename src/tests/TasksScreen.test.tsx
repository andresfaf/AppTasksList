import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import TasksScreen from '../screens/TasksScreen';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import { addTask } from '../store';

const mockStore = configureStore([]);
let store: any;

describe('TasksScreen', () => {
  beforeEach(() => {
    store = mockStore({
      tasks: { tasks: ['Tarea 1', 'Tarea 2'] }
    });
    store.dispatch = jest.fn();
  });

  const renderWithProvider = () =>
    render(
      <Provider store={store}>
        <TasksScreen />
      </Provider>
    );

  it('debería mostrar una lista de tareas', () => {
    const { getByText } = renderWithProvider();

    expect(getByText('Tarea 1')).toBeTruthy();
    expect(getByText('Tarea 2')).toBeTruthy();
    expect(getByText('New Task')).toBeTruthy();
  });

  it('debería abrirse el modal cuando se presiona el botón de nueva tarea', () => {
    const { getByText, getByPlaceholderText } = renderWithProvider();

    fireEvent.press(getByText('New Task'));
    expect(getByPlaceholderText('Descripción')).toBeTruthy();
  });

  it('debería mostrar mensaje de error al tratar de agregar una tarea vacía', () => {
    const { getByText, getByPlaceholderText } = renderWithProvider();

    fireEvent.press(getByText('New Task'));
    fireEvent.press(getByText('Add'));

    expect(getByText('La descripción no debe estar vacia')).toBeTruthy();
  });

  it('debería agregar una nueva tarea y cerrar el modal', async () => {
    const { getByText, getByPlaceholderText, queryByPlaceholderText } = renderWithProvider();

    fireEvent.press(getByText('New Task'));
    const input = getByPlaceholderText('Descripción');
    fireEvent.changeText(input, 'Tarea 3');
    fireEvent.press(getByText('Add'));

    expect(store.dispatch).toHaveBeenCalledWith(addTask('Tarea 3'));

    await waitFor(() => {
      expect(queryByPlaceholderText('Descripción')).toBeNull();
    });
  });
});
