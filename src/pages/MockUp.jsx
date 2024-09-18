import React from 'react';
import '../constants/ColorCodes.css';
import ClassArea from './ClassArea';
import MenuBar from './MenuBar';
import CollapsibleSection from '../components/CollapsibleSection/CollapsibleSection';
import FeatureCard from '../components/FeatureCard/FeatureCard';
import SchoolGong from '../features/schoolGong/SchoolGong';

/**
 * This component serves as a layout for the teach-r session page with a menu bar,
 * collapsible sections, and the class area. The layout consists of:
 * 
 * - Top Section: TODO
 * - Left Section: TODO
 * - Right Section: TODO
 * - Bottom Section: TODO
 * - ClassArea: ToDo
 *
 * The layout is designed to fill the viewport height and adapt to different screen sizes. 
 * The `CollapsibleSection` components can be collapsed or expanded to show/hide their content.
 *
 * @returns {JSX.Element} The rendered `Teach-RSessionPage` component, which includes a menu bar, collapsible sections, 
 *                        and a class area arranged in a responsive layout.
 */
const MockUp = () => {

    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Menu bar */}
            <div style={{ flexShrink: 0 }}>
                <MenuBar />
            </div>
            {/* Top Section */}
            <div style={{ flexShrink: 0 }}>
                <CollapsibleSection position="top" title="Settings BEFORE the session" size={140} collapsible={true}>
                    <FeatureCard title='Select Theme' collapsible={true} >Select Theme</FeatureCard>
                    <FeatureCard title='Select Scenario' collapsible={true} >Select Scenario</FeatureCard>
                    <FeatureCard title='Top 3' collapsible={true} >Top content 3</FeatureCard>
                </CollapsibleSection>
            </div>
            
            {/* Main Section */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
                {/* Left Section */}
                <CollapsibleSection position="left" title="Settings DURING the session" size={230} collapsible={true}>
                    <FeatureCard title='Weather' collapsible={true} >sunny/rain/wind</FeatureCard>
                    <FeatureCard title='Volume' collapsible={true} >0/1/2/3/4</FeatureCard>
                    <FeatureCard title='Left 3' collapsible={true} >Left content 3</FeatureCard>
                    <FeatureCard title='Left 4' collapsible={true} >Left content 4</FeatureCard>
                    <FeatureCard title='Left 5' collapsible={true} >Left content 5</FeatureCard>
                </CollapsibleSection>

                {/* Classroom in the center */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* ClassArea */}
                    <div style={{ flex: 1 }}>
                        <ClassArea />
                    </div>

                    {/* Bottom Section */}
                    <div style={{ flexShrink: 0 }}>
                        <CollapsibleSection position="bottom" title="Session control" size={140} collapsible={true}>
                            <FeatureCard title='Behaviour' collapsible={true} >Select vStudent Behaviour</FeatureCard>
                            <FeatureCard title='Impulse' collapsible={true} >How does the Immersanti perform?</FeatureCard>
                            <FeatureCard title='Bottom 3' collapsible={true} >Bottom content 3</FeatureCard>
                        </CollapsibleSection>
                    </div>
                </div>

                {/* Right Section */}
                <CollapsibleSection position="right" title="Real-time information" size={230} collapsible={true}>
                    <FeatureCard title='Behaviour' collapsible={true} >Right</FeatureCard>
                    <FeatureCard title='Impulse' collapsible={true} >Right</FeatureCard>
                    {/*<FeatureCard title='Old Gong' collapsible={true}>*/}
                    {/*    <SchoolGong />*/}
                    {/*</FeatureCard>*/}
                </CollapsibleSection>
            </div>
        </div>
    );
};

export default MockUp;
