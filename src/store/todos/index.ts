import { createSlice } from "@reduxjs/toolkit";

export type TodoItemType = {
  text: string;
  date: number,
  status: 'todo' | 'done'; // 明确状态的可能值
};

export type ToDoListStateType = {
  toDoList: TodoItemType[]
  abc: number
}

const initialState:ToDoListStateType = {
  toDoList: [],
  abc: 123
}

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    todoAdded(state, action) {
      state.toDoList.push(action.payload);
    },
  },
    selectors: {
      selectTodoList: counter => counter.toDoList,
      selectAbc: counter => counter.abc,

    }
});

export const { todoAdded } = todosSlice.actions;
export const { selectTodoList, selectAbc } = todosSlice.selectors;

export default todosSlice.reducer;