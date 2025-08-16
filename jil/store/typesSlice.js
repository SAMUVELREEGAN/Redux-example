import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/apiService";

export const fetchTypes = createAsyncThunk("types/fetch", async () => {
  return await api.getTypes();
});

const typesSlice = createSlice({
  name: "types",
  initialState: { data: [], loading: false },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTypes.pending, state => {
        state.loading = true;
      })
      .addCase(fetchTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTypes.rejected, state => {
        state.loading = false;
      });
  }
});

export default typesSlice.reducer;
