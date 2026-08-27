import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

const initialState = {
  authors: [],
  loading: false,
  error: null,
};

export const fetchAuthors = createAsyncThunk("author/fetchAuthors", async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get('/authors?populate=*');
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export const addAuthor = createAsyncThunk("author/addAuthor", async (authorData, thunkAPI) => {
  try {
    const response = await axiosInstance.post('/authors', authorData);
    return response.data;
    } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export const editeAuthor = createAsyncThunk("author/editeAuthor", async ({ documentId, updatedData }, thunkAPI) => {
  try {
    const response = await axiosInstance.put(`/authors/${documentId}`, updatedData);
    return response.data.data;
  }
    catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const authorsSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      
      .addCase(fetchAuthors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuthors.fulfilled, (state, action) => {
        state.loading = false;
        state.authors = action.payload;
      })
      .addCase(fetchAuthors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
        .addCase(addAuthor.fulfilled, (state, action) => {
        state.loading = false;
        state.authors.push(action.payload);
      })
      .addCase(editeAuthor.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.authors.findIndex(
          (author) => author.documentId === action.payload.documentId
        );
        if (index !== -1) {
          state.authors[index] = action.payload;
        }
      });
  },
});

export const authorsReducer = authorsSlice.reducer;