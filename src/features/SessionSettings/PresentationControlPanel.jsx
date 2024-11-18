import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectImages, selectCurrentSlideIndex, setCurrentSlide } from '../ConfigurationContent/ConfigurePresentationSlice';
import { useContentIsActive } from '../../components/FeatureCard/ContentIsActiveContext';
import { Button, Divider, Icon } from '@blueprintjs/core';
import { emitMsg } from '../websocket/websocketSlice'
import './PresentationControlPanel.css';

/**
 * This component can be used to control a previously uploaded presentation. 
 * It is intended to be used within a FeatureCard environment.
 * @returns { JSX.Element } The rendered `PresentationControlPanel` component.
 */
const PresentationControlPanel = () => {
    const dispatch = useDispatch();
    const images = useSelector(selectImages);
    const currentSlideIndex = useSelector(selectCurrentSlideIndex);
    const { contentIsActive, setContentIsActive } = useContentIsActive(); // tell FeatureCard if content is active or not
    const [isPresentationVisible, setPresentationVisible] = useState(false);

    // Function for switching the presentation (Show/Hide)
    const togglePresentationVisibility = () => {
        setPresentationVisible(!isPresentationVisible);
        // EMIT
    };

    // tell Feature cards about the activity state
    const setContentVisibility = () => {
        setContentIsActive((images.length > 0));
    };

    // Navigation to the next slide
    const goToNextSlide = () => {
        if (currentSlideIndex < images.length - 1) {
            dispatch(setCurrentSlide(currentSlideIndex + 1));
            sendSlideIndexToUnity(currentSlideIndex);
        }
    };

    // Navigation to the previous slide
    const goToPreviousSlide = () => {
        if (currentSlideIndex > 0) {
            dispatch(setCurrentSlide(currentSlideIndex - 1));
            sendSlideIndexToUnity(currentSlideIndex);
        }
    };

    const sendSlideIndexToUnity = (index) => {
        emitMsg("changeSlide", index)
    }

    // check if presentation was uploaded or not
    setContentVisibility()

    /* No presentation was uploaded: */
    if (!contentIsActive) {
        return (
            <div className="presentation-control-panel">
                <h2>No presentation uploaded</h2>
            </div>
        );
    }

    /* Presentation was uploaded: */
    return (
        <div className="presentation-control-panel">
            {/* SHOW/HIDE */}
            <p className="button-with-left-icon">
                <Button onClick={togglePresentationVisibility}>
                    <Icon icon={isPresentationVisible ? "eye-off" : "eye-open"} style={{ marginRight: "5px" }} />
                    {(isPresentationVisible ? "Hide in Unity" : "Show in Unity")}
                </Button>
            </p>

            {/* PREVIEW */}
            <div className="slides-preview">
                <div className="current-slide-preview">
                    <h6>Current</h6>
                    <img src={images[currentSlideIndex]} alt={`Slide ${currentSlideIndex + 1}`} />
                </div>
                <div className="next-slide-preview">
                    <h6>Next</h6>
                    {currentSlideIndex < images.length - 1 && (
                        <img src={images[currentSlideIndex + 1]} alt={`Slide ${currentSlideIndex + 2}`} />
                    )}
                </div>
            </div>

            {/* BUTTONS */}
            <div className="button-group">
                {/* PREV */}
                <p className="button-with-icon">
                    <Button
                        onClick={goToPreviousSlide}
                        disabled={currentSlideIndex === 0}
                    >
                        <Icon icon="double-chevron-left" style={{ marginRight: "3px" }} />
                    </Button>
                </p>
                {/* INFO */}
                <span>Slide {currentSlideIndex + 1} / {images.length}</span>
                {/* NEXT */}
                <p className="button-with-icon">
                    <Button
                        onClick={goToNextSlide}
                        disabled={currentSlideIndex === images.length - 1}
                    >
                        <Icon icon="double-chevron-right" style={{ marginLeft: "3px" }} />
                    </Button>
                </p>
            </div>

            {/* DEBUG */ }
            {isPresentationVisible && (
                <div className="presentation-view">
                    <h7>Presentation visible in Unity!</h7>
                </div>
            )}
        </div>
    );
};

export default PresentationControlPanel;