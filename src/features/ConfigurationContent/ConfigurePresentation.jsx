import Presentation from "../../pages/Presentation" /* OLD */

import React, { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Divider, Icon } from '@blueprintjs/core';
import { selectImages, selectCurrentSlideIndex, addImages, reorderImages, resetImages, removeImage, setCurrentSlide } from './ConfigurePresentationSlice';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import './ConfigurationStyle.css';


const ConfigurePresentation = () => {
    const dispatch = useDispatch();
    const images = useSelector(selectImages);
    const currentSlideIndex = useSelector(selectCurrentSlideIndex);
    const fileInputRef = useRef(null);
    const folderInputRef = useRef(null);

    // Upload images
    const handleFileUpload = (event) => {
        const files = Array.from(event.target.files);
        const imagePaths = files.map((file) => URL.createObjectURL(file)); // Erzeugt Blob-URLs für die Vorschau
        dispatch(addImages(imagePaths));
    };

    // Upload folder
    const handleFolderUpload = (event) => {
        const files = Array.from(event.target.files);
        const imagePaths = files
            .filter(file => file.type.startsWith('image/')) // image files only
            .map(file => URL.createObjectURL(file)); // blob URLs for images
        dispatch(addImages(imagePaths));
    };

    // Delete all slides
    const handleReset = () => {
        dispatch(resetImages());
    }

    // Delete single slide
    const handleDelete = (index) => {
        dispatch(removeImage(index));
    };

    // Drag-and-drop functionality
    const handleOnDragEnd = (result) => {
        if (!result.destination) return;
        const reorderedImages = Array.from(images);
        const [movedImage] = reorderedImages.splice(result.source.index, 1);
        reorderedImages.splice(result.destination.index, 0, movedImage);
        dispatch(reorderImages(reorderedImages));
    };

    // Navigation between slides
    const goToSlide = (index) => {
        if (index >= 0 && index < images.length) {
            dispatch(setCurrentSlide(index));
        }
    };

    return (
        <div className="config-options-container">
            <div className="custom-heading">
                Manage Presentation
            </div>
            <p className="custom-explanation">
                Here you can upload image files to be used as presentations in Unity.
                You can upload individual images or entire folders.
                You can change the order of the slides using drag and drop.
            </p>
            <Divider/>

            <div className="config-section button-group">
                {/* IMAGES */}
                <p className="button-with-left-icon">
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={handleFileUpload}
                    />
                    <Button onClick={() => fileInputRef.current.click()}>
                        <Icon icon="document-share" style={{ marginRight: "5px" }} />
                        Upload Images
                    </Button>
                </p>

                {/* FOLDER */}
                <p className="button-with-left-icon">
                    <input
                        type="file"
                        webkitdirectory="true"
                        directory="true"
                        ref={folderInputRef}
                        style={{ display: 'none' }}
                        onChange={handleFolderUpload}
                    />
                    <Button onClick={() => folderInputRef.current.click()}>
                        <Icon icon="folder-shared" style={{ marginRight: "5px" }} />
                        Upload Folder Content
                    </Button>
                </p>

                {/* RESET */}
                <p className="button-with-left-icon">
                    <Button onClick={handleReset}>
                        <Icon icon="eraser" style={{ marginRight: "5px" }} />
                        Reset Slides
                    </Button>
                </p>
            </div>

            <Divider />

            {/* DISPLAY SLIDES */}
            <DragDropContext onDragEnd={handleOnDragEnd}>
                <Droppable droppableId="slideList" direction="horizontal">
                    {(provided) => (
                        <div className="slide-list" {...provided.droppableProps} ref={provided.innerRef}>
                            {images.map((image, index) => (
                                <Draggable key={image} draggableId={image} index={index}>
                                    {(provided) => (
                                        <div
                                            className={`slide-tile ${index === currentSlideIndex ? 'active' : ''}`}
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            onClick={() => goToSlide(index)}
                                        >
                                            <img src={image} alt={`Slide ${index + 1}`} />

                                            <div className="slide-number">{index + 1}</div>

                                            {/* Delete-Button */}
                                            <button
                                                className="delete-button"
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Prevents the image from being selected when the button is clicked
                                                    handleDelete(index);
                                                }}
                                            >
                                                X
                                            </button>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            {/* NAVIGATION DEBUG */}
            {images.length > 0 && (
                <div className="navigation-section">
                Debug: 
                    <button
                        disabled={currentSlideIndex === 0}
                        onClick={() => goToSlide(currentSlideIndex - 1)}
                    >
                        Previous
                    </button>
                    <span>Slide {currentSlideIndex + 1} / {images.length}</span>
                    <button
                        disabled={currentSlideIndex === images.length - 1}
                        onClick={() => goToSlide(currentSlideIndex + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default ConfigurePresentation;