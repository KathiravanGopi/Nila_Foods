import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

export interface AdminStats { totalProducts: number; activeProducts: number; outOfStockProducts: number; lowStockProducts: number; totalOrders: number; pendingOrders: number; deliveredOrders: number; cancelledOrders: number; totalCustomers: number; totalSales: number; recentOrders: unknown[]; recentProducts: unknown[]; }
interface State { stats: AdminStats | null; loading: boolean; error: string | null; }
export const fetchAdminDashboard = createAsyncThunk('admin/dashboard', async (_, { getState, rejectWithValue }) => { try { const token = (getState() as { auth: { token: string | null } }).auth.token; const response = await api.get<{ data: AdminStats }>('/admin/dashboard', token ?? undefined); return response.data; } catch (error) { return rejectWithValue((error as Error).message); } });
const slice = createSlice({ name: 'admin', initialState: { stats: null, loading: false, error: null } as State, reducers: {}, extraReducers: (builder) => builder.addCase(fetchAdminDashboard.pending, (state) => { state.loading = true; state.error = null; }).addCase(fetchAdminDashboard.fulfilled, (state, action) => { state.loading = false; state.stats = action.payload; }).addCase(fetchAdminDashboard.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; }) });
export default slice.reducer;
