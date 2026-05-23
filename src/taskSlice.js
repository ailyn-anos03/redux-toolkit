import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  taskList: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,

  reducers: {
    addTask: (state, action) => {
      state.taskList.push(action.payload);
    },

    deleteTask: (state, action) => {
      state.taskList.splice(action.payload, 1);
    },

    updateTask: (state, action) => {
      const { index, updatedTask } = action.payload;

      state.taskList[index] = updatedTask;
    },
  },
});

export const {
  addTask,
  deleteTask,
  updateTask,
} = taskSlice.actions;

export default taskSlice.reducer;