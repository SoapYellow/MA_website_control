import { createSlice } from '@reduxjs/toolkit';

export const configurationSlice = createSlice({
    name: 'configuration',
    initialState: {
        numStudents: 30, 
        unrestLevel: 5, 
        isSilentWork: false, 
        interventionType: 'A',
    },
    reducers: {
        setNumStudents: (state, action) => {
            state.numStudents = action.payload;
        },
        setUnrestLevel: (state, action) => {
            state.unrestLevel = action.payload;
        },
        setIsSilentWork: (state, action) => {
            state.isSilentWork = action.payload;
        },
        setInterventionType: (state, action) => {
            state.interventionType = action.payload;
        },
    },
});

export const { setNumStudents, setUnrestLevel, setIsSilentWork, setInterventionType } = configurationSlice.actions;

// Selectors to get the states from the Redux Store
export const selectNumStudents = (state) => state.configuration.numStudents;
export const selectUnrestLevel = (state) => state.configuration.unrestLevel;
export const selectIsSilentWork = (state) => state.configuration.isSilentWork;
export const selectInterventionType = (state) => state.configuration.interventionType;

export default configurationSlice.reducer;