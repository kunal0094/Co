import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../Components/Home.jsx";
import Error from "../Components/Error.jsx";
import CountryDetail from "../Components/CountryDetail.jsx";
import Contact from "../Components/Contact.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/", // no need to put "/" in child route
        element: <Home />,
      },
      {
        path: "/contact", // no need to put "/" in child route
        element: <Contact />,
      },
      {
        path: "/:country", // no need to put "/" in child route
        element: <CountryDetail />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
