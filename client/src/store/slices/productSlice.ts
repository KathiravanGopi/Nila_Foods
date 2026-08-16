import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';
import { PaginatedProducts, Product } from '../../types';

interface ProductState {
  products: Product[];
  adminProducts: Product[];
  featuredProducts: Product[];
  currentProduct: Product | null;
  pagination: { page: number; pages: number; total: number };
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  adminProducts: [],
  featuredProducts: [],
  currentProduct: null,
  pagination: { page: 1, pages: 1, total: 0 },
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params: { page?: number; category?: string; search?: string } = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (params.page) query.set('page', String(params.page));
      if (params.category) query.set('category', params.category);
      if (params.search) query.set('search', params.search);
      const qs = query.toString();
      return await api.get<PaginatedProducts>(`/products${qs ? `?${qs}` : ''}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchAdminProducts = createAsyncThunk(
  'products/fetchAdminProducts',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      return await api.get<Product[]>('/products/admin/all', state.auth.token ?? undefined);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

interface CreateProductData {
  name: string;
  description: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  stock: number;
  sku?: string;
  weight?: string;
  ingredients?: string;
  usageInstructions?: string;
  images?: {
    url: string;
    altText?: string;
  }[];
  featured?: boolean;
  isActive?: boolean;
}

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (
    data: CreateProductData,
    { getState, rejectWithValue }
  ) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      return await api.post<Product>('/products', data, state.auth.token ?? undefined);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      await api.delete(`/products/${id}`, state.auth.token ?? undefined);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.get<PaginatedProducts>('/products?featured=true&limit=8');
      return data.products;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchProductBySlug = createAsyncThunk(
  'products/fetchBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      return await api.get<Product>(`/products/slug/${slug}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    clearProductError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.pagination = {
          page: action.payload.page,
          pages: action.payload.pages,
          total: action.payload.total,
        };
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProducts = action.payload;
      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProducts.unshift(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.adminProducts = state.adminProducts.filter((product) => product._id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featuredProducts = action.payload;
      })
      .addCase(fetchProductBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentProduct, clearProductError } = productSlice.actions;
export default productSlice.reducer;
