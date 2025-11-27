import { configureStore,combineSlices } from "@reduxjs/toolkit";
import todosSlice from "./todos/index";

// const rootReducer = combineSlices(todosSlice)

export type RootState = ReturnType<typeof todosSlice>

export const store = configureStore({
  reducer: {
    todos: todosSlice,
  },
});

export type AppStore = typeof store
export type AppDispatch = AppStore["dispatch"]