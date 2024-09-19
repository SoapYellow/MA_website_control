import { createSlice } from '@reduxjs/toolkit';
import { emit } from '../websocket/websocketSlice';

// Initial state for weather
const initialState = {
    isSunny: true,
    isSnowing: false,
    isRaining: false
};

// Redux slice for managing weather state
const weatherSlice = createSlice({
    name: 'weatherManager',
    initialState,
    reducers: {
        setSunny: (state) => {
            state.isSunny = true;
            state.isSnowing = false;
            state.isRaining = false;
            emit({ type: 'manageWeather', command: 'sunny' });  // Sending update via WebSocket (if needed)
        },
        setSnowing: (state) => {
            state.isSunny = false;
            state.isSnowing = true;
            state.isRaining = false;
            emit({ type: 'manageWeather', command: 'snowing' });
        },
        setRaining: (state) => {
            state.isSunny = false;
            state.isSnowing = false;
            state.isRaining = true;
            emit({ type: 'manageWeather', command: 'raining' });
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
