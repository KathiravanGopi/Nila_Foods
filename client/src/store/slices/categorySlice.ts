import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Category } from '../../types';

interface CategoryState {
  categories: Category[];
  currentCategory: Category | null;
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  currentCategory: null,
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await api.get<Category[]>('/categories');
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const createCategory = createAsyncThunk(
  'categories/create',
  async (
    data: { name: string; description?: string; slug?: string },
    { getState, rejectWithValue }
  ) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      return await api.post<Category>('/categories', data, state.auth.token ?? undefined);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const deleteCategory = createAsyncThunk(
  'categories/delete',
  async (id: string, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      await api.delete(`/categories/${id}`, state.auth.token ?? undefined);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchCategoryBySlug = createAsyncThunk(
  'categories/fetchBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      return await api.get<Category>(`/categories/${slug}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action: PayloadAction<Category>) => {
        state.loading = false;
        state.categories.push(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.categories = state.categories.filter((category) => category._id !== action.payload);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchCategoryBySlug.fulfilled, (state, action) => {
        state.currentCategory = action.payload;
      });
  },
});

export default categorySlice.reducer;

export const selectCategories = (state: { categories: CategoryState }) =>
  state.categories.categories;
