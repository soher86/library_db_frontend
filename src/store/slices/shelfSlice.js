import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

const initialState = {
  shelfs: [],
  loading: false,
  error: null,
};

export const fetchShelfs = createAsyncThunk(
  "shelfs/fetchShelfs",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/shelves?populate=*");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
export const addShelf = createAsyncThunk(
  "shelfs/addShelf",
  async (newData, thunkAPI) => {
    try {
      const response = await axiosInstance.post("/shelves?populate=*", newData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.error?.message || error.message,
      );
    }
  },
);
export const editShelf = createAsyncThunk(
  "shelfs/editShelf",
  async ({ documentId, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(
        `/shelves/${documentId}?populate=*`,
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
export const deleteShelf = createAsyncThunk(
  "shelfs/deleteShelf",
  async (documentId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/shelves/${documentId}`);
      return documentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

const shelfSlice = createSlice({
  name: "shelfs",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchShelfs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShelfs.fulfilled, (state, action) => {
        state.loading = false;
        state.shelfs = action.payload;
        console.log(action.payload);
      })
      .addCase(fetchShelfs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addShelf.fulfilled, (state, action) => {
        state.loading = false;
        state.shelfs.push(action.payload);
      })
      .addCase(editShelf.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.shelfs.findIndex(
          (shelf) => shelf.documentId === action.payload.documentId,
        );
        if (index !== -1) {
          state.shelfs[index] = action.payload;
        }
      })
      .addCase(deleteShelf.fulfilled, (state, action) => {
        state.loading = false;
        state.shelfs = state.shelfs.filter(
          (shelf) => shelf.documentId !== action.payload,
        );
      })
      .addCase(deleteShelf.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const shelfReducer = shelfSlice.reducer;
