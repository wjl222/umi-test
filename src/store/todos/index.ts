import { createSlice } from "@reduxjs/toolkit";

export type TodoItemType = {
  text: string;
  date: number,
  status: 'todo' | 'done'; // 明确状态的可能值
};

export type ToDoListStateType = {
  toDoList: TodoItemType[]
}

const initialState:ToDoListStateType = {
  toDoList: []
}

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    todoAdded(state, action) {
      state.toDoList.push(action.payload);
    },
  },
});

export const { todoAdded } = todosSlice.actions;
export default todosSlice.reducer;