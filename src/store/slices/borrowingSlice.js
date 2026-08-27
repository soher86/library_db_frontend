import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

const initialState = {
  borrowings: [],
  loading: false,
  error: null,
};

export const fetchBorrowings = createAsyncThunk(
  "borrowings/fetchBorrowings",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/borrowings?populate=*");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const addBorrowing = createAsyncThunk("borrowings/addBorrowing", async (data, thunkAPI) => {
  try {
    const response = await axiosInstance.post('/borrowings?populate=*', { data});
    return response.data.data;
    } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const borrowingsSlice = createSlice({
  name: "borrowings",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchBorrowings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBorrowings.fulfilled, (state, action) => {
        state.loading = false;
        state.borrowings = action.payload;
        
        console.log(action.payload);
      })
      .addCase(fetchBorrowings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addBorrowing.fulfilled, (state, action) => {
        state.borrowings.push(action.payload);
      });
      
  },
});
export const borrowingsReducer = borrowingsSlice.reducer;
