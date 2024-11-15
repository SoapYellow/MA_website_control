import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    chair: 'Fishbone',
    classroom: 'DefaultClass',
    front: 'whiteboardFront',
    outdoor: 'PlasteredCourt',
    messiness: 0,
    isEnabled: false,
};

const configureRoomModulesSlice = createSlice({
    name: 'roomModules',
    initialState,
    reducers: {
        setIsEnabled: (state, action) => { state.isEnabled = action.payload; },
        setChair: (state, action) => { state.chair = action.payload; },
        setClassroom: (state, action) => { state.classroom = action.payload; },
        setFront: (state, action) => { state.front = action.payload; },
        setOutdoor: (state, action) => { state.outdoor = action.payload; },
        setMessiness: (state, action) => { state.messiness = action.payload; },
        loadRoomModuleOptions: (state, action) => {
            state.chair = action.payload.chair;
            state.classroom = action.payload.classroom;
            state.front = action.payload.front;
            state.outdoor = action.payload.outdoor;
            state.messiness = action.payload.messiness;
            state.isEnabled = action.payload.isEnabled;
        },
        resetDefaults: (state) => {
            Object.keys(initialState).forEach((key) => {
                state[key] = initialState[key];
            });
        },
    },
});

// Selectors to get the states from the Redux Store
export const selectChair = (state) => state.roomModules.chair;
export const selectClassroom = (state) => state.roomModules.classroom;
export const selectFront = (state) => state.roomModules.front;
export const selectOutdoor = (state) => state.roomModules.outdoor;
export const selectMessiness = (state) => state.roomModules.messiness;
export const selectIsEnabled = (state) => state.roomModules.isEnabled;

export const { setChair, setClassroom, setFront, setOutdoor, setMessiness, setIsEnabled, loadRoomModuleOptions, resetDefaults } = configureRoomModulesSlice.actions;

export default configureRoomModulesSlice.reducer;
