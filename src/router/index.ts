import { createBrowserRouter } from "react-router";
import Layout from '../layout/index'
import Home from '../Views/TodoList/index';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
    ]

  },
]);

export default router