import React from 'react';
import Sidebar from '../components/Sidebar';

const ClassArea = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {/* Hauptinhalt */}
            <div style={{ flex: 1, backgroundColor: '#1982C4', padding: '20px', overflow: 'auto' }}>
                <h2>Main Content</h2>
                <p>This is the main content area where you can add any content you like. It could be text, images, forms, or anything else.</p>
            </div>

            {/* Untere Sidebar */}
            <Sidebar position="Bottom" draggable={false} collapsible={true} defaultSize={230} backgroundColor="#8AC926" style={{ flexShrink: 0 }}>
                <div>
                    <h3>Bottom Sidebar Content</h3>
                    <p>1 This is the bottom sidebar content area, which is part of the main content layout.</p>
                    <p>2 This is the bottom sidebar content area, which is part of the main content layout.</p>
                    <p>3 This is the bottom sidebar content area, which is part of the main content layout.</p>
                </div>
            </Sidebar>
        </div>
    );
};

export default ClassArea;
