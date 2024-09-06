import React from 'react';
import Sidebar from '../components/Sidebars/Sidebar';
import '../constants/ColorCodes.css';

const ClassArea = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {/* Hauptinhalt */}
            <div style={{ flex: 1, backgroundColor: 'var(--teachR_beige)', padding: '20px', overflow: 'auto' }}>
                <h2>Classroom Mockup</h2>
                <p>The entire class is displayed here.</p>
            </div>

            {/* Untere Sidebar */}
            {/*<Sidebar position="Bottom" draggable={false} collapsible={true} defaultSize={230} style={{ backgroundColor: '#8AC926', flexShrink: 0 }}>*/}
            {/*    <div>*/}
            {/*        <h3>Bottom Sidebar Content</h3>*/}
            {/*        <p>1 This is the bottom sidebar content area, which is part of the main content layout.</p>*/}
            {/*        <p>2 This is the bottom sidebar content area, which is part of the main content layout.</p>*/}
            {/*    </div>*/}
            {/*</Sidebar>*/}
        </div>
    );
};

export default ClassArea;
