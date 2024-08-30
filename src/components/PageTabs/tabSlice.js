import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    activeTab: 1,
};

const tabSlice = createSlice({
    name: 'tabs',
    initialState,
    reducers: {
        setTab: (state, action) => {
            state.activeTab = action.payload;
        },
    },
});

export const { setTab } = tabSlice.actions;
export default tabSlice.reducer;
