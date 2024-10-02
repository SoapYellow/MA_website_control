import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    numStudents: 30,
    unrestLevel: 5,
    isSilentWork: false,
    interventionType: 'A',
    weather: 'sunny',
    noiseLevel: 5,
    logFileName: '', 
    selectAllScript: false,
    isRecording: false,
}

/**
 * configurationSlice manages the global state for classroom session configuration using Redux Toolkit.
 * 
 * It handles the following configurations:
 * - Number of students.
 * - Level of unrest.
 * - Silent work mode.
 * - Disruption intervention type.
 * - Weather conditions.
 * - Noise level.
 * - Log file name.
 * - Event logging settings.
 * - Recording status.
 * 
 * @property {number} numStudents - Number of students in the class.
 * @property {number} unrestLevel - The level of unrest in the classroom.
 * @property {boolean} isSilentWork - Whether silent work is enabled or not.
 * @property {string} interventionType - The type of intervention ('A' or 'B') for disruptions.
 * @property {string} weather - The current weather condition ('sunny', 'raining', 'snowing').
 * @property {number} noiseLevel - The noise level in the classroom.
 * @property {string} logFileName - The name of the log file.
 * @property {boolean} eventLogging - Whether event logging is enabled or not.
 * @property {boolean} isRecording - Whether the session is being recorded.
 * 
 * @returns {object} - Actions to update each configuration, and selectors to access the current values.
 */
export const configurationSlice = createSlice({
    name: 'configuration',
    initialState,
    reducers: {
        setNumStudents: (state, action) => { state.numStudents = action.payload; },
        setUnrestLevel: (state, action) => { state.unrestLevel = action.payload; },
        setIsSilentWork: (state, action) => { state.isSilentWork = action.payload; },
        setInterventionType: (state, action) => { state.interventionType = action.payload; },
        setWeather: (state, action) => { state.weather = action.payload; },
        setNoiseLevel: (state, action) => { state.noiseLevel = action.payload; },
        setLogFileName: (state, action) => { state.logFileName = action.payload; },
        setEventLogging: (state, action) => { state.eventLogging = action.payload; },
        setIsRecording: (state, action) => { state.isRecording = action.payload; },
        resetDefaults: () => {
            return initialState;
        }
    },
});

export const {
    setNumStudents,
    setUnrestLevel,
    setIsSilentWork,
    setInterventionType,
    setWeather,
    setNoiseLevel,
    setLogFileName,
    setEventLogging,
    setIsRecording,
    resetDefaults
} = configurationSlice.actions;

// Selectors to get the states from the Redux Store
export const selectNumStudents = (state) => state.configuration.numStudents;
export const selectUnrestLevel = (state) => state.configuration.unrestLevel;
export const selectIsSilentWork = (state) => state.configuration.isSilentWork;
export const selectInterventionType = (state) => state.configuration.interventionType;
export const selectWeather = (state) => state.configuration.weather;
export const selectNoiseLevel = (state) => state.configuration.noiseLevel;
export const selectLogFileName = (state) => state.configuration.logFileName;
export const selectEventLogging = (state) => state.configuration.eventLogging;
export const selectIsRecording = (state) => state.configuration.isRecording;

export default configurationSlice.reducer;