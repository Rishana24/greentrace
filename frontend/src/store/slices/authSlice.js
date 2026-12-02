import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

function getStoredUser() {
    const stored = localStorage.getItem('user');

    if (!stored) {
        return null;
    }

    try {
        return JSON.parse(stored);
    } catch {
        return null;
    }
}

export const login = createAsyncThunk(
    'auth/login',
    async (
        { email, password },
        { rejectWithValue }
    ) => {
        try {

            const response = await axios.post(
                '/api/auth/login',
                {
                    email,
                    password
                }
            );

            return response.data;

        } catch (err) {

            return rejectWithValue(
                err.response?.data?.message ||
                'Login failed'
            );
        }
    }
);

export const register = createAsyncThunk(
    'auth/register',
    async (
        payload,
        { rejectWithValue }
    ) => {
        try {

            const response = await axios.post(
                '/api/auth/register',
                payload
            );

            return response.data;

        } catch (err) {

            return rejectWithValue(
                err.response?.data?.message ||
                'Registration failed'
            );
        }
    }
);

const authSlice = createSlice({

    name: 'auth',

    initialState: {
        user: getStoredUser(),
        loading: false,
        error: null
    },

    reducers: {

        logout(state) {

            state.user = null;

            localStorage.removeItem(
                'token'
            );

            localStorage.removeItem(
                'user'
            );
        }

    },

    extraReducers: (builder) => {

        builder


            .addCase(
                login.pending,
                (state) => {

                    state.loading = true;
                    state.error = null;
                }
            )

            .addCase(
                login.fulfilled,
                (state, action) => {

                    state.loading = false;
                    state.error = null;

                    state.user =
                        action.payload;

                    localStorage.setItem(
                        'token',
                        action.payload.token
                    );

                    localStorage.setItem(
                        'user',
                        JSON.stringify(
                            action.payload
                        )
                    );
                }
            )

            .addCase(
                login.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error =
                        action.payload ||
                        'Login failed';
                }
            )

            /*
             * REGISTER
             */

            .addCase(
                register.pending,
                (state) => {

                    state.loading = true;
                    state.error = null;
                }
            )

            .addCase(
                register.fulfilled,
                (state) => {

                    state.loading = false;
                    state.error = null;
                }
            )

            .addCase(
                register.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error =
                        action.payload ||
                        'Registration failed';
                }
            );
    }
});

export const {
    logout
} = authSlice.actions;

export default authSlice.reducer;