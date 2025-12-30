import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";

import Root from "./components/Root";
import Brands from "./pages/Brands";
import Models from "./pages/Models";
import ModelDetails from "./pages/ModelDetails";
import Specs from "./pages/Specs";
import ErrorPage from "./components/ErrorPage";
import { carLoader } from "./loaders/carLoader";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />} errorElement={<ErrorPage />}>
      <Route index element={<Brands />} />
      <Route path="brands/:brandName" element={<Models />} />
      
      <Route 
        path="models/:modelId" 
        element={<ModelDetails />} 
        loader={carLoader}
      >
        <Route path="specs" element={<Specs />} />
      </Route>

      <Route path="*" element={<ErrorPage />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);