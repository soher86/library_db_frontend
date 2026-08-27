import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

const initialState = {
  borrowers: [],
  loading: false,
  error: null,
};

export const fetchBorrowers = createAsyncThunk(
  "borrowers/fetchBorrowers",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/borrowers?populate=*");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const editBorrower = createAsyncThunk(
  "borrowers/editBorrower",
  async ({ documentId, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(
        `/borrowers/${documentId}?populate=*`,
        { data: updatedData },
      );
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.error?.message || error.message,
      );
    }
  },
);

export const addBorrower = createAsyncThunk("borrowers/addBorrower", async (data, thunkAPI) => {
  try {
    const response = await axiosInstance.post('/borrowers', { data: data });
    return response.data.data;
    } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export const deleteBorrower = createAsyncThunk("borrowers/deleteBorrower", async (documentId, thunkAPI) => {
  try {
    await axiosInstance.delete(`/borrowers/${documentId}`);
    return documentId;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const borrowersSlice = createSlice({
  name: "borrowers",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchBorrowers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBorrowers.fulfilled, (state, action) => {
        state.loading = false;
        state.borrowers = action.payload;
        
        console.log(action.payload);
      })
      .addCase(fetchBorrowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteBorrower.fulfilled, (state, action) => {
              state.loading = false;
              state.borrowers = state.borrowers.filter(
                (borrower) => (borrower.documentId) !== action.payload
              );
            })
      
      
  },
});
export const borrowersReducer = borrowersSlice.reducer;
