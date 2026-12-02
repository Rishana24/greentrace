import {
  createSlice,
  createAsyncThunk
} from '@reduxjs/toolkit';

import axios from 'axios';



export const getAuthHeader = () => {
  const storedUser = localStorage.getItem('user');

  if (!storedUser) {
    return {};
  }

  try {
    const user = JSON.parse(storedUser);

    if (!user || !user.token) {
      return {};
    }

    return {
      Authorization: `Bearer ${user.token}`
    };

  } catch (error) {
    return {};
  }
};


export const fetchActivities = createAsyncThunk(
  'activities/fetchActivities',

  async (
    { page = 0 } = {},
    { rejectWithValue }
  ) => {

    try {

      const response = await axios.get(
        '/api/activities',
        {
          params: {
            page
          },
          headers: getAuthHeader()
        }
      );

      return response.data;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        'Failed to fetch activities'
      );
    }
  }
);

export const createActivity = createAsyncThunk(
  'activities/createActivity',

  async (
    activityData,
    { rejectWithValue }
  ) => {

    try {

      const response = await axios.post(
        '/api/activities',
        activityData,
        {
          headers: getAuthHeader()
        }
      );

      return response.data;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        'Failed to create activity'
      );
    }
  }
);

export const updateActivity = createAsyncThunk(
  'activities/updateActivity',

  async (
    { id, activityData },
    { rejectWithValue }
  ) => {

    try {

      const response = await axios.put(
        `/api/activities/${id}`,
        activityData,
        {
          headers: getAuthHeader()
        }
      );

      return response.data;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        'Failed to update activity'
      );
    }
  }
);



export const deleteActivity = createAsyncThunk(
  'activities/deleteActivity',

  async (
    id,
    { rejectWithValue }
  ) => {

    try {

      await axios.delete(
        `/api/activities/${id}`,
        {
          headers: getAuthHeader()
        }
      );

      return id;

    } catch (error) {

      return rejectWithValue(
        error.response?.data?.message ||
        'Failed to delete activity'
      );
    }
  }
);




const initialState = {
  items: [],
  loading: false,
  crudError: null,
  totalPages: 1,
  number: 0
};



const activitySlice = createSlice({

  name: 'activities',

  initialState,

  reducers: {},

  extraReducers: (builder) => {


    builder.addCase(
      fetchActivities.pending,
      (state) => {
        state.loading = true;
        state.crudError = null;
      }
    );

    builder.addCase(
      fetchActivities.fulfilled,
      (state, action) => {

        state.loading = false;
        state.crudError = null;

        if (
          action.payload &&
          Array.isArray(action.payload.content)
        ) {

          state.items = action.payload.content;

          state.totalPages =
            action.payload.totalPages ?? 1;

          state.number =
            action.payload.number ?? 0;

        } else if (Array.isArray(action.payload)) {

          state.items = action.payload;
          state.totalPages = 1;
          state.number = 0;

        } else {

          state.items = [];
          state.totalPages = 1;
          state.number = 0;
        }
      }
    );

    builder.addCase(
      fetchActivities.rejected,
      (state, action) => {

        state.loading = false;

        state.crudError =
          action.payload ||
          action.error?.message ||
          'Failed to fetch activities';
      }
    );



builder

  .addCase(
    createActivity.pending,
    (state) => {
      state.loading = true;
      state.crudError = null;
    }
  )

  .addCase(
    createActivity.fulfilled,
    (state, action) => {
      state.loading = false;
      state.crudError = null;

      if (action.payload) {
        state.items.unshift(action.payload);
      }
    }
  )

  .addCase(
    createActivity.rejected,
    (state, action) => {
      state.loading = false;

      state.crudError =
        action.payload?.message ||
        action.payload ||
        action.error?.message ||
        'Failed to create activity';
    }
  )
  .addCase(
    'activities/create/rejected',
    (state, action) => {
      state.loading = false;

      state.crudError =
        action.payload?.message ||
        action.payload ||
        action.error?.message ||
        'Failed to create activity';
    }
  );

    builder.addCase(
      updateActivity.pending,
      (state) => {

        state.loading = true;
        state.crudError = null;
      }
    );

    builder.addCase(
      updateActivity.fulfilled,
      (state, action) => {

        state.loading = false;
        state.crudError = null;

        const updated = action.payload;

        if (!updated) {
          return;
        }

        const index =
          state.items.findIndex(
            (activity) =>
              activity?.id === updated?.id
          );

        if (index !== -1) {
          state.items[index] = updated;
        }
      }
    );

    builder.addCase(
      updateActivity.rejected,
      (state, action) => {

        state.loading = false;

        state.crudError =
          action.payload ||
          action.error?.message ||
          'Failed to update activity';
      }
    );



    builder.addCase(
      deleteActivity.pending,
      (state) => {

        state.loading = true;
        state.crudError = null;
      }
    );

    builder.addCase(
      deleteActivity.fulfilled,
      (state, action) => {

        state.loading = false;
        state.crudError = null;

        state.items =
          state.items.filter(
            (activity) =>
              activity?.id !== action.payload
          );
      }
    );

    builder.addCase(
      deleteActivity.rejected,
      (state, action) => {

        state.loading = false;

        state.crudError =
          action.payload ||
          action.error?.message ||
          'Failed to delete activity';
      }
    );

  }
});

export default activitySlice.reducer;