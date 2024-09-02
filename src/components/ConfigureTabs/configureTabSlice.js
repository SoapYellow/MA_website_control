import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    activeTab: 1,
};

const configureTabSlice = createSlice({
    name: 'configureTabs',
    initialState,
    reducers: {
        setTab: (state, action) => {
            state.activeTab = action.payload;
        },
    },
});

export const { setTab } = configureTabSlice.actions;
export default configureTabSlice.reducer;
