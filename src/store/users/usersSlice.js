import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    count:0,
    title: 'Хранилище Users',
    users: null
}

export const getUsers = createAsyncThunk('usersSlice/getUsers', async () => {
  let res = await fetch('https://jsonplaceholder.typicode.com/users');
  let data = await res.json();
  return data;
});


const usersSlice = createSlice({
    name: 'usersSlice',
    initialState,
    reducers: {
        
    },
    extraReducers: (builder) => {
        builder.addCase(getUsers.pending, (state, action) => {
            console.log('pending');
            
        })
        builder.addCase(getUsers.fulfilled, (state, action) => {
            console.log('fulfilled');
            state.users = action.payload
            
        })
        builder.addCase(getUsers.rejected, (state, action) => {
            console.log('rejected');
            
        })
    }
})

export default usersSlice.reducer