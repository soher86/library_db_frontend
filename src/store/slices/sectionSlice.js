import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

const initialState = {
  sections: [],
  loading: false,
  error: null,
};
export const fetchSections = createAsyncThunk(
  'sections/fetchSections',
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get('/sections?populate=*');
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const deleteSection = createAsyncThunk(
  'sections/deleteSection',
  async (documentId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/sections/${documentId}`);
      return documentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const updateSection = createAsyncThunk(
  'sections/updateSection',
  async ({ documentId, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`/sections/${documentId}?populate=*`, updatedData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error?.message || error.message);
    }
    }
);
export const addSection = createAsyncThunk(
  'sections/addSection',
  async (newData, thunkAPI) => {
    try {
      const response = await axiosInstance.post('/sections?populate=*', newData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error?.message || error.message);
    }
    }
);

const sectionSlice = createSlice({
  name: 'sections',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSections.fulfilled, (state, action) => {
        state.loading = false;
        state.sections = action.payload;
      })
      .addCase(fetchSections.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
    })
    .addCase(deleteSection.fulfilled, (state, action) => {
      state.sections = state.sections.filter((section) => section.documentId !== action.payload);
    })
    .addCase(updateSection.fulfilled, (state, action) => {
      const index = state.sections.findIndex((section) => section.documentId === action.payload.documentId);
        if (index !== -1) {
            state.sections[index] = action.payload;
        }
    })
    .addCase(addSection.fulfilled, (state, action) => {
        console.log(action.payload);
      state.sections.unshift(action.payload);
    });


}
});
export const sectionReducer = sectionSlice.reducer;
