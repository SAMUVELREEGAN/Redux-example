import axios from "axios";
import categoriesData from "../json/categories";
import productsData from "../json/products";
import typesData from "../json/types";

const apiClient = axios.create({
  baseURL: "https://yourapi.com", // change your API URL
  timeout: 5000
});

export const api = {
  getCategories: async () => {
    try {
      const res = await apiClient.get("/categories");
      return res.data;
    } catch (err) {
      console.warn("Using local categories data", err.message);
      return categoriesData;
    }
  },

  getProducts: async () => {
    try {
      const res = await apiClient.get("/products");
      return res.data;
    } catch (err) {
      console.warn("Using local products data", err.message);
      return productsData;
    }
  },

  getTypes: async () => {
    try {
      const res = await apiClient.get("/types");
      return res.data;
    } catch (err) {
      console.warn("Using local types data", err.message);
      return typesData;
    }
  }
};
