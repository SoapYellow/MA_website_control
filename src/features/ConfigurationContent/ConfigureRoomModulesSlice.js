import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    chair: 'fishbone',
    classroom: 'default_class',
    front: 'whiteboard',
    outdoor: 'plastered_court',
    messiness: 0,
    isEnabled: false,
};

const configureRoomModulesSlice = createSlice({
    name: 'configureRoom',
    initialState,
    reducers: {
        setChair: (state, action) => {
            state.chair = action.payload;
        },
        setClassroom: (state, action) => {
            state.classroom = action.payload;
        },
        setFront: (state, action) => {
            state.front = action.payload;
        },
        setOutdoor: (state, action) => {
            state.outdoor = action.payload;
        },
        setMessiness: (state, action) => {
            state.messiness = action.payload;
        },
        setIsEnabled: (state, action) => {
            state.isEnabled = action.payload;
        },
    },
});

export const { setChair, setClassroom, setFront, setOutdoor, setMessiness, setIsEnabled } = configureRoomModulesSlice.actions;

export default configureRoomModulesSlice.reducer;
