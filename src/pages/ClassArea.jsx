import React from 'react';
import '../constants/ColorCodes.css';

const ClassArea = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {/* Hauptinhalt */}
            <div style={{ flex: 1, backgroundColor: 'var(--teachR_beige)', padding: '20px', overflow: 'auto' }}>
                <h2>Classroom Mockup</h2>
                <p>The entire class is displayed here.</p>
            </div>
        </div>
    );
};

export default ClassArea;
