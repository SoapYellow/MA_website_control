import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    images: [],
    currentSlideIndex: 0,
};

const presentationSlice = createSlice({
    name: 'presentation',
    initialState,
    reducers: {
        addImages: (state, action) => {
            state.images = [...state.images, ...action.payload];
        },
        reorderImages: (state, action) => {
            state.images = action.payload;
        },
        removeImage: (state, action) => {
            state.images = state.images.filter((_, index) => index !== action.payload);
        },
        resetImages: (state) => {
            state.images = [];
            state.currentSlideIndex = 0;
        },
        setCurrentSlide: (state, action) => {
            state.currentSlideIndex = action.payload;
        },
    },
});

export const { addImages, reorderImages, resetImages, removeImage, setCurrentSlide } = presentationSlice.actions;
export const selectImages = (state) => state.presentation.images;
export const selectCurrentSlideIndex = (state) => state.presentation.currentSlideIndex;

export default presentationSlice.reducer;
