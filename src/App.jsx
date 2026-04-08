import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./App.css";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      Component: Home,
    },
    {
      path: "/about",
      Component: About,
    },
    {
      path:'/contact',
      Component: Contact
    }
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
