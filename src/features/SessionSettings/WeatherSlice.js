import { createSlice } from '@reduxjs/toolkit';

// Initial state for weather
const initialState = {
    isSunny: true,
    isSnowing: false,
    isRaining: false
};

/**
 * WeatherSlice - Redux Slice for Managing Weather State
 *
 * This slice manages the state of weather conditions in the application. It tracks whether 
 * the current weather is sunny, raining, or snowing, and provides actions to update the state.
 *
 * The slice is used to control and synchronize the weather state across the application, 
 * including sending weather data to Unity via WebSocket.
 *
 * Notes:
 * - At this moment, only basic weather states (sunny, snowing, raining) are tracked. 
 *   Future implementations could include additional attributes like wind speed, direction, or thunder.
 */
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
            return { ...state, ...action.payload };
        }
    }
});

export const selectWeather = (state) => state.weatherManager;

// Exporting the actions
export const { setSunny, setSnowing, setRaining, initWeather } = weatherSlice.actions;

// Exporting the reducer
export default weatherSlice.reducer;
