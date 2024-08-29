import React from 'react';
import '../constants/ColorCodes.css';
/*components*/
import Sidebar from '../components/Sidebar';
/*sidebar content*/
import ClassArea from './ClassArea';
import CollapsibleFeatureTest from './CollapsibleFeatureTest';
import CollapsibleFeatureTestHorizontal from './CollapsibleFeatureTestHorizontal';
import CollapsibleFeatureDraggableContent from './CollapsibleFeatureDraggableContent';
import MenuBar from './MenuBar';

/* 
    This represents the MainPage on which all other content is displayed.
*/
const MockUp = () => {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Menu bar top */}
            <div style={{ height: '40px', display: 'flex', width: '100%' }}>
                <MenuBar></MenuBar>
            </div>
            {/* Top Sidebar */}
            <Sidebar position="Top" draggable={false} collapsible={true} defaultSize={230} style={{ flexShrink: 0 }}>
                <div className="sidebar-content-top">
                    <CollapsibleFeatureTestHorizontal />
                </div>
                {/*<div className="sidebar-content-top">*/}
                {/*    <CollapsibleFeatureTest />*/}
                {/*</div>*/}
            </Sidebar>
            {/* Main area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
                {/* Left Sidebar */}
                <Sidebar position="Left" draggable={false} collapsible={true} defaultSize={230} style={{ flexShrink: 0 }}>
                    <div>Left Sidebar Content</div>
                    {/*<div className="sidebar-content-left">*/}
                    {/*    <CollapsibleFeatureTest />*/}
                    {/*</div>*/}
                    <div>Drag & Drop!</div>
                    <CollapsibleFeatureDraggableContent />
                    {/*<div className="sidebar-content">*/}
                    {/*    <CollapsibleFeatureTestHorizontal />*/}
                    {/*</div>*/}
                </Sidebar>
                {/* Classroom */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <ClassArea />
                </div>
                {/* Right Sidebar */}
                <Sidebar position="Right" draggable={true} collapsible={true} defaultSize={320} style={{ flexShrink: 4 }}>
                    <div>Right Sidebar Content</div>
                    <CollapsibleFeatureTest />
                </Sidebar>
            </div>
        </div>
    );
};

export default MockUp;