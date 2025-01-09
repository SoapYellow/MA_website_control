import React from 'react';
import '../constants/ColorCodes.css';
import ClassCanvas from '../features/classCanvas/ClassCanvas';

const ClassArea = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            
            {/* Hauptinhalt */}
            <div style={{ flex: 1, backgroundColor: 'var(--teachR_beige)', padding: '20px', overflow: 'auto' }}>
                <h2>Classroom Mockup</h2>
                <p>The entire class is displayed here.</p>
                <ClassCanvas/>
                <p>end</p>
            </div>
        </div>
    );
};

export default ClassArea;
