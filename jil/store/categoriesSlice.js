import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/apiService";

export const fetchCategories = createAsyncThunk("categories/fetch", async () => {
  return await api.getCategories();
});

const categoriesSlice = createSlice({
  name: "categories",
  initialState: { data: [], loading: false },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCategories.pending, state => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCategories.rejected, state => {
        state.loading = false;
      });
  }
});

export default categoriesSlice.reducer;
