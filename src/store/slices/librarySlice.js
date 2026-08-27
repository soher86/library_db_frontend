import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

const initialState = {
  libraries: [],
  loading: false,
  error: null,
};


export const fetchLibraries = createAsyncThunk("library/fetchLibraries", async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get('/libraries?populate=*');
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});


export const deleteLibrary = createAsyncThunk("library/deleteLibrary", async (documentId, thunkAPI) => {
  try {
    await axiosInstance.delete(`/libraries/${documentId}`);
    return documentId;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});


export const updateLibrary = createAsyncThunk("library/updateLibrary", async ({ documentId, updatedData }, thunkAPI) => {
  try {
    
    const response = await axiosInstance.put(`/libraries/${documentId}?populate=*`, updatedData);
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error?.message || error.message);
  }
});

export const createLibrary = createAsyncThunk("library/createLibrary", async (newData, thunkAPI) => {
  try {
    const response = await axiosInstance.post('/libraries?populate=*', newData);
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error?.message || error.message);
  }
});

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      
      .addCase(fetchLibraries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLibraries.fulfilled, (state, action) => {
        state.loading = false;
        state.libraries = action.payload;
      })
      .addCase(fetchLibraries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(deleteLibrary.fulfilled, (state, action) => {
        state.loading = false;
        state.libraries = state.libraries.filter(
          (lib) => (lib.documentId || lib.id) !== action.payload
        );
      })

     
      .addCase(updateLibrary.fulfilled, (state, action) => {
        state.loading = false;
        const updatedItem = action.payload;
        const targetId = updatedItem.documentId || updatedItem.id;

        const index = state.libraries.findIndex(
          (lib) => lib.documentId === targetId
        );

        if (index !== -1) {
          state.libraries[index] = updatedItem;
        }
      })
      .addCase(updateLibrary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createLibrary.fulfilled, (state, action) => {
        state.loading = false;
        const newItem = action.payload;
        state.libraries.unshift(newItem);
      })
      .addCase(createLibrary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }
});

export const libraryReducer = librarySlice.reducer;