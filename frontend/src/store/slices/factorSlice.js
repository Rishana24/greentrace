import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

function getAuthHeader() {
  const stored = localStorage.getItem('user');
  if (!stored) return {};
  try {
    const user = JSON.parse(stored);
    if (!user?.token) return {};
    return { Authorization: `Bearer ${user.token}` };
  } catch {
    return {};
  }
}

export const fetchFactors = createAsyncThunk(
  'factor/fetchFactors',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/factors', {
        params,
        headers: { ...getAuthHeader() }
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch factors');
    }
  }
);

export const createFactor = createAsyncThunk(
  'factor/createFactor',
  async (factorData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/factors', factorData, {
        headers: { ...getAuthHeader() }
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create factor');
    }
  }
);

export const deleteFactor = createAsyncThunk(
  'factor/deleteFactor',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/factors/${id}`, { headers: { ...getAuthHeader() } });
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete factor');
    }
  }
);

const factorSlice = createSlice({
  name: 'factor',
  initialState: {
    items: [],
    totalPages: 0,
    number: 0,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFactors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFactors.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload;
        state.items = Array.isArray(payload) ? payload : payload.content || [];
        state.totalPages = payload?.totalPages ?? 0;
        state.number = payload?.number ?? 0;
      })
      .addCase(fetchFactors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createFactor.pending, (state) => {
        state.error = null;
      })
      .addCase(createFactor.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(createFactor.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteFactor.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteFactor.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export default factorSlice.reducer;