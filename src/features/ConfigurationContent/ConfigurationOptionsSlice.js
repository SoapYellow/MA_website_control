import { createSlice } from '@reduxjs/toolkit';
import { act } from 'react';

const initialState = {
    numStudentsPreset: Number(localStorage.getItem('numStudentsPreset')) || 30,
    disorderLevel: Number(localStorage.getItem('disorderLevelPreset')) || 5,
    startingSituationPreset: JSON.parse(localStorage.getItem('startingSituation')) || 'seatwork',
    interventionControlPreset: localStorage.getItem('interventionControlPreset') || 'manually',
    NoiseLevelPreset: Number(localStorage.getItem('volumePreset')) || 5,
    logFileNamePreset: localStorage.getItem('logFileNamePreset') || ' ',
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
 * - Level of disorder.
 * - Starting situation.
 * - Disruption intervention type.
 * - Noise level.
 * - Log file name.
 * - use Event logging.
 * - enable all possible scripts for logging
 * - disable all possible scripts for logging 
 * - use SpeechTools.
 * 
 * @property {number} numStudentsPreset - Number of students in the class.
 * @property {number} disorderLevel - The level of disorder in the classroom.
 * @property {boolean} startingSituationPreset -  Seatwork vs. attention forward.
 * @property {string} interventionControlPreset - The type of intervention (manually vs. hybrid) for disruptions.
 * @property {number} noiseLevelPreset - The noise level in the classroom.
 * @property {string} logFileNamePreset - The name of the log file.
 * @property {boolean} useEventLoggingPreset - Whether event logging is enabled or not.
 * @property {boolean} eventLoggingSelectAllPreset - Whether all possible scripts should be enabledor not.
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
        },
        setDisorderLevelPreset: (state, action) => {
            state.disorderLevelPreset = action.payload;
            console.log("set disorder level to ", action.payload);
        },
        setStartingSituationPreset: (state, action) => {
            state.startingSituationPreset = action.payload;
            console.log("set starting situation to ", action.payload);
        },
        setInterventionControlPreset: (state, action) => {
            state.interventionControlPreset = action.payload;
            console.log("set intervention to ", action.payload);
        },
        setVolumePreset: (state, action) => {
            const roundedValue = parseFloat(action.payload.toFixed(2));
            state.volumePreset = roundedValue;
        },
        setNoiseLevelPreset: (state, action) => {
            const roundedValue = parseFloat(action.payload.toFixed(2));
            state.noiseLevelPreset = roundedValue;
        },
        setLogFileNamePreset: (state, action) => {
            state.logFileNamePreset = action.payload;
            console.log("set log file name to ", action.payload);
        },
        setUseEventLoggingPreset: (state, action) => {
            state.useEventLoggingPreset = action.payload;
            console.log("set use event logging to ", action.payload);
        },
        setEnableAllScriptsPreset: (state, action) => {
            state.enableAllScriptsPreset = action.payload;
            console.log("set enableAllScripts to ", action.payload);
        },
        setUseSpeechToolsPreset: (state, action) => {
            state.useSpeechToolsPreset = action.payload;
        },
        resetDefaults: (state) => {
            Object.keys(initialState).forEach((key) => {
                state[key] = initialState[key];
                localStorage.setItem(key, JSON.stringify(initialState[key]));
            });
        }
    },
});

export const {
    setNumStudentsPreset,
    setDisorderLevelPreset,
    setStartingSituationPreset,
    setInterventionControlPreset,
    setNoiseLevelPreset,
    setLogFileNamePreset,
    setUseEventLoggingPreset,
    setEnableAllScriptsPreset,
    setUseSpeechToolsPreset,
    resetDefaults
} = configurationSlice.actions;

// Selectors to get the states from the Redux Store
export const selectNumStudentsPreset = (state) => state.configuration.numStudentsPreset;
export const selectDisorderLevelPreset = (state) => state.configuration.disorderLevelPreset;
export const selectStartingSituationPreset = (state) => state.configuration.startingSituationPreset;
export const selectInterventionControlPreset = (state) => state.configuration.interventionControlPreset;
export const selectNoiseLevelPreset = (state) => state.configuration.noiseLevelPreset;
export const selectLogFileNamePreset = (state) => state.configuration.logFileNamePreset;
export const selectUseEventLoggingPreset = (state) => state.configuration.useEventLoggingPreset;
export const selectEnableAllScriptsPreset = (state) => state.configuration.enableAllScriptsPreset;
export const selectUseSpeechToolsPreset = (state) => state.configuration.useSpeechToolsPreset;

export default configurationSlice.reducer;