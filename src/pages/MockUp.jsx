import React from 'react';
import Sidebar from '../components/Sidebar';
import ClassArea from './ClassArea';

const MockUp = () => {
    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Menu bar top */}
            <div style={{ height: '40px', backgroundColor: '#6A4C93', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                <h1>Menubar</h1>
            </div>
            {/* Wrapper div for Top-Sidebar */}
            {/*<div>*/}
            {/*    <Sidebar position="Top" draggable={false} collapsible={true} defaultSize={320} backgroundColor="#FF595E" style={{ flexShrink: 0 }}>*/}
            {/*        <div>Top Sidebar Content Settings</div>*/}
            {/*    </Sidebar>*/}
            {/*</div>*/}
            <Sidebar position="Top" draggable={false} collapsible={true} defaultSize={230} backgroundColor="#FF595E" style={{ flexShrink: 0 }}>
                <div>Top Sidebar Content Settings</div>
            </Sidebar>
            {/* Main area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
                {/* Left Sidebar */}
                <Sidebar position="Left" draggable={false} collapsible={true} defaultSize={230} backgroundColor="#FF924C" style={{ flexShrink: 0 }}>
                    <div>Left Sidebar Content</div>
                </Sidebar>
                {/* Classroom */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <ClassArea />
                </div>
                {/* Right Sidebar */}
                <Sidebar position="Right" draggable={true} collapsible={true} defaultSize={320} backgroundColor="#FFCA3A" style={{ flexShrink: 4 }}>
                    <div>Right Sidebar Content</div>
                </Sidebar>
            </div>
        </div>
    );
};

export default MockUp;