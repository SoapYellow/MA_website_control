import { createSlice } from '@reduxjs/toolkit';

// Initial state for weather
const initialState = {
    isSunny: true,
    isSnowing: false,
    isRaining: false
};

// Redux slice for managing weather state
// important: At the moment only the pure weather is processed, 
// but not the extra data such as wind force etc.
const weatherSlice = createSlice({
    name: 'weatherManager',
    initialState,
    reducers: {
        setSunny: (state) => {
            state.isSunny = true;
            state.isSnowing = false;
            state.isRaining = false;
        },
        setSnowing: (state) => {
            state.isSunny = false;
            state.isSnowing = true;
            state.isRaining = false;
        },
        setRaining: (state) => {
            state.isSunny = false;
            state.isSnowing = false;
            state.isRaining = true;
        },
        initWeather: (state, action) => {
            return { ...state, ...action.payload }; // Initializing with payload
        },
    }
});

// Exporting the actions
export const { setSunny, setSnowing, setRaining, initWeather } = weatherSlice.actions;

// Exporting the reducer
export default weatherSlice.reducer;
