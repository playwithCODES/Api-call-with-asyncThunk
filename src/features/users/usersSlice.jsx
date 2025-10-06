// src/features/users/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// 1️⃣ createAsyncThunk: define the async API call
export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await response.json()
  return data   // this becomes "action.payload" when fulfilled
})

// 2️⃣ createSlice: define reducers and handle the async states
const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',  // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},

  // 3️⃣ handle extraReducers for async thunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default usersSlice.reducer
