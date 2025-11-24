import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todos/index";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export type AppStore = typeof store

