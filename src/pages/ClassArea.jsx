import React from 'react';
import '../constants/ColorCodes.css';
import ClassCanvas from '../features/classCanvas/ClassCanvas';

/**
 * `ClassArea` is a React functional component that represents a container for the classroom section.
 * It includes a header with the title "Classroom" and renders the `ClassCanvas` component 
 * within a styled div that uses flexbox for layout.
 *
 * @returns {JSX.Element} The rendered UI for the class area, including the title and the class canvas.
 */
const ClassArea = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ flex: 1, backgroundColor: 'var(--teachR_beige)', padding: '5px', marginLeft:'14px', overflow: 'visible' }}>
                <h2>Classroom</h2>
                <ClassCanvas/>
            </div>
        </div>
    );
};

export default ClassArea;
