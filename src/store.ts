import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TaskState {
  tasks: string[];
}

const initialState: TaskState = { tasks: [] };

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      if (action.payload.trim() !== "") {
        state.tasks.push(action.payload);
      }
    }
  }
});

export const { addTask } = taskSlice.actions;

const store = configureStore({
  reducer: {
    tasks: taskSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export default store;
