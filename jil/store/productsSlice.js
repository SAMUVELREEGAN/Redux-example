import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/apiService";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  return await api.getProducts();
});

const productsSlice = createSlice({
  name: "products",
  initialState: { data: [], loading: false },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, state => {
        state.loading = false;
      });
  }
});

export default productsSlice.reducer;
