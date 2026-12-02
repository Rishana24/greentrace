
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

import { getAuthHeader } from '../../utils/auth';

export const fetchReports = createAsyncThunk(
    'reports/fetchReports',
    async (_, { rejectWithValue }) => {

        try {

            const response = await axios.get(
                '/api/reports',
                {
                    headers: {
                        ...getAuthHeader()
                    }
                }
            );

            return response.data;

        } catch (error) {

            return rejectWithValue(
                error.response?.data?.message ||
                'Failed to fetch reports'
            );
        }
    }
);

const initialState = {
    items: [],
    loading: false,
    error: null
};

const reportSlice = createSlice({

    name: 'reports',

    initialState,

    reducers: {
        clearReportError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        builder

            .addCase(
                fetchReports.pending,
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )

            .addCase(
                fetchReports.fulfilled,
                (state, action) => {
                    state.loading = false;
                    state.items = action.payload || [];
                }
            )

            .addCase(
                fetchReports.rejected,
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload;
                    state.items = [];
                }
            );
    }
});

export const {
    clearReportError
} = reportSlice.actions;

export default reportSlice.reducer;