import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    numStudentsPreset: Number(localStorage.getItem('numStudentsPreset')) || 30,
    unrestLevelPreset: Number(localStorage.getItem('unrestLevelPreset')) || 5,
    isSilentWorkPreset: JSON.parse(localStorage.getItem('isSilentWorkPreset')) || false,
    interventionTypePreset: localStorage.getItem('interventionTypePreset') || 'A',
    volumePreset: Number(localStorage.getItem('volumePreset')) || 5,
    NoiseLevelPreset: Number(localStorage.getItem('volumePreset')) || 5,
    logFileNamePreset: localStorage.getItem('logFileNamePreset') || 'logfile',
    useEventLoggingPreset: JSON.parse(localStorage.getItem('useEventLoggingPreset')) || false,
    eventLoggingSelectAllPreset: JSON.parse(localStorage.getItem('eventLoggingSelectAllPreset')) || false,
    eventLoggingSelectNonePreset: JSON.parse(localStorage.getItem('eventLoggingSelectNonePreset')) || false,
    useSpeechToolsPreset: JSON.parse(localStorage.getItem('useSpeechToolsPreset')) || false,
}

/**
 * configurationSlice manages the global state for classroom session configuration using Redux Toolkit and local storage.
 * 
 * It handles the following configurations:
 * - Number of students.
 * - Level of unrest.
 * - Silent work mode.
 * - Disruption intervention type.
 * - Volume level.
 * - Noise level.
 * - Log file name.
 * - use Event logging.
 * - enable all possible scripts for logging
 * - disable all possible scripts for logging 
 * - use SpeechTools.
 * 
 * @property {number} numStudentsPreset - Number of students in the class.
 * @property {number} unrestLevelPreset - The level of unrest in the classroom.
 * @property {boolean} isSilentWorkPreset - Whether silent work is enabled or not.
 * @property {string} interventionTypePreset - The type of intervention ('A' or 'B') for disruptions.
 * @property {number} volumePreset - The volume level in the classroom.
 * @property {number} noiseLevelPreset - The noise level in the classroom.
 * @property {string} logFileNamePreset - The name of the log file.
 * @property {boolean} useEventLoggingPreset - Whether event logging is enabled or not.
 * @property {boolean} eventLoggingSelectAllPreset - Whether all possible scripts should be enabledor not.
 * @property {boolean} eventLoggingSelectNonePreset - Whether all possible scripts should be disabledor not.
 * @property {boolean} useSpeechToolsPreset - Whether the sppech tools should be used as soon as possible.
 * 
 * @returns {object} - Actions to update each configuration, and selectors to access the current values.
 */
export const configurationSlice = createSlice({
    name: 'configuration',
    initialState,
    reducers: {
        setNumStudentsPreset: (state, action) => {
            state.numStudentsPreset = action.payload;
            localStorage.setItem('numStudentsPreset', action.payload.toString());
            console.log("setNumStudentsPreset to", action.payload);
        },
        setUnrestLevelPreset: (state, action) => {
            state.unrestLevelPreset = action.payload;
            localStorage.setItem('unrestLevelPreset', action.payload.toString());
            console.log("setUnrestLevelPreset to", action.payload);
        },
        setIsSilentWorkPreset: (state, action) => {
            state.isSilentWorkPreset = action.payload;
            localStorage.setItem('isSilentWorkPreset', JSON.stringify(action.payload));
            console.log("setIsSilentWorkPreset to", action.payload);
        },
        setInterventionTypePreset: (state, action) => {
            state.interventionTypePreset = action.payload;
            localStorage.setItem('interventionTypePreset', action.payload);
            console.log("setInterventionTypePreset to", action.payload);
        },
        setVolumePreset: (state, action) => {
            const roundedValue = parseFloat(action.payload.toFixed(2));
            state.volumePreset = roundedValue;
            localStorage.setItem('volumePreset', roundedValue.toString());
            console.log("setVolumePreset to", roundedValue);
        },
        setNoiseLevelPreset: (state, action) => {
            const roundedValue = parseFloat(action.payload.toFixed(2));
            state.noiseLevelPreset = roundedValue;
            localStorage.setItem('noiseLevelPreset', roundedValue.toString());
            console.log("setNoiseLevelPreset to", roundedValue);
        },
        setLogFileNamePreset: (state, action) => {
            state.logFileNamePreset = action.payload;
            localStorage.setItem('logFileNamePreset', action.payload);
            console.log("setLogFileNamePreset to", action.payload);
        },
        setUseEventLoggingPreset: (state, action) => {
            state.useEventLoggingPreset = action.payload;
            localStorage.setItem('useEventLoggingPreset', JSON.stringify(action.payload));
            console.log("setUseEventLoggingPreset to", action.payload);
        },
        setEnableAllScriptsPreset: (state, action) => {
            state.enableAllScriptsPreset = action.payload;
            localStorage.setItem('enableAllScriptsPreset', JSON.stringify(action.payload));
            console.log("setEnableAllScriptsPreset to", action.payload);
        },
        setDisableAllScriptsPreset: (state, action) => {
            state.disableAllScriptsPreset = action.payload;
            localStorage.setItem('disableAllScriptsPreset', JSON.stringify(action.payload));
            console.log("setDisableAllScriptsPreset to", action.payload);
        },
        setUseSpeechToolsPreset: (state, action) => {
            state.useSpeechToolsPreset = action.payload;
            localStorage.setItem('useSpeechToolsPreset', JSON.stringify(action.payload));
            console.log("setUseSpeechToolsPreset to", action.payload);
        },
        resetDefaults: () => {
            Object.keys(initialState).forEach((key) => {
                state[key] = initialState[key];
                localStorage.setItem(key, JSON.stringify(initialState[key]));
            });
            console.log("State reset to default values");
        }
    },
});

export const {
    setNumStudentsPreset,
    setUnrestLevelPreset,
    setIsSilentWorkPreset,
    setInterventionTypePreset,
    setNoiseLevelPreset,
    setVolumePreset,
    setLogFileNamePreset,
    setUseEventLoggingPreset,
    setEnableAllScriptsPreset,
    setDisableAllScriptsPreset,
    setUseSpeechToolsPreset,
    resetDefaults
} = configurationSlice.actions;

// Selectors to get the states from the Redux Store
export const selectNumStudentsPreset = (state) => state.configuration.numStudentsPreset;
export const selectUnrestLevelPreset = (state) => state.configuration.unrestLevelPreset;
export const selectIsSilentWorkPreset = (state) => state.configuration.isSilentWorkPreset;
export const selectInterventionTypePreset = (state) => state.configuration.interventionTypePreset;
export const selectVolumePreset = (state) => state.configuration.volumePreset;
export const selectNoiseLevelPreset = (state) => state.configuration.noiseLevelPreset;
export const selectLogFileNamePreset = (state) => state.configuration.logFileNamePreset;
export const selectUseEventLoggingPreset = (state) => state.configuration.useEventLoggingPreset;
export const selectEnableAllScriptsPreset = (state) => state.configuration.enableAllScriptsPreset;
export const selectDisableAllScriptsPreset = (state) => state.configuration.disableAllScriptsPreset;
export const selectUseSpeechToolsPreset = (state) => state.configuration.useSpeechToolsPreset;

export default configurationSlice.reducer;