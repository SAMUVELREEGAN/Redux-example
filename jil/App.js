import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import TypesPage from "./pages/TypesPage";

export default function App() {
  return (
    <Provider store={store}>
      <div>
        <h1>Redux API + Local JSON Fallback Example</h1>
        <CategoriesPage />
        <ProductsPage />
        <TypesPage />
      </div>
    </Provider>
  );
}
