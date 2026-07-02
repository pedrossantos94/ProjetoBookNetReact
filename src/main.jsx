import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home/Home.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Consultaacervo from "./pages/ConsultaAcervo/Consultaacervo.jsx";
import Cadastrolivro from "./pages/CadastroLivro/Cadastrolivro.jsx";
import Cadastrocliente from "./pages/CadastroCliente/Cadastrocliente.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
       index: true,
       element: <Home />
      },
      {
        path: "home",
        element: <Home />,
      },

      {
        path: "dashboard",
        element: <Dashboard />,
      },

      {
        path: "consultaacervo",
        element: <Consultaacervo />,
      },

      {
        path: "cadastrolivro",
        element: <Cadastrolivro />,
      },

      {
        path: "cadastrocliente",
        element: <Cadastrocliente />,
      },

      {
        path: "teste",
        element: <p>Teste</p>,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
