import React from 'react';
import '../constants/ColorCodes.css';
import Sidebar from '../components/Sidebars/Sidebar';
import ClassArea from './ClassArea';
import CollapsibleFeatureTest from './CollapsibleFeatureTest';
import CollapsibleFeatureTestHorizontal from './CollapsibleFeatureTestHorizontal';
import CollapsibleFeatureDraggableContent from './CollapsibleFeatureDraggableContent';
import { Card, CardList, Section, SectionCard } from "@blueprintjs/core";
import MenuBar from './MenuBar';
import CollapsibleSection from '../components/CollapsibleSection/CollapsibleSection';

/* 
    This represents the MainPage on which all other content is displayed.
*/
const MockUp = () => {
    return (
        <div style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Menu bar top */}
            <div style={{ height: '40px', display: 'flex', width: '100%', position: 'relative' }}>
                <MenuBar />
            </div>
            {/* Top Section */}
            <CollapsibleSection position="top" title="Top Section" size={100} collapsible={true}>
                <Card>
                    <h2>Top Section</h2>
                    <p>This section can be collapsed and expanded.</p>
                </Card>
            </CollapsibleSection>
            {/* Main area */}
            <div style={{ display: 'flex', flexDirection: 'row', height: 'calc(100% - 230px)', marginTop: '40px', position: 'relative' }}>
                {/* Left Section */}
                <CollapsibleSection position="left" title="Left Section" size={140} collapsible={true}>
                    <Card>
                        <h2>Left Section</h2>
                        <p>This section can be collapsed and expanded.</p>
                    </Card>
                </CollapsibleSection>
                {/* Classroom */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <ClassArea />
                    <div>
                        {/* Bottom Sidebar */}
                        <CollapsibleSection position="bottom" title="Bottom Section" size={230} collapsible={true}>
                            <Card>
                                <h2>Bottom Section</h2>
                                <p>This section can be collapsed and expanded.</p>
                            </Card>
                        </CollapsibleSection>
                    </div>
                </div>

                {/* Right Section */}
                <CollapsibleSection position="right" title="Right Section" size={100} collapsible={true}>
                    <Card>
                        <h2>Right Section</h2>
                        <p>This section can be collapsed and expanded.</p>
                    </Card>
                </CollapsibleSection>
            </div>
        </div>
    );
};

export default MockUp;
