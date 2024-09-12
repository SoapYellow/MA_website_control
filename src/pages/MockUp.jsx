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
        <div style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Menu bar */}
            <div style={{ display: 'flex', width: '100%', position: 'relative', zIndex: 100 }}>
                <MenuBar />
            </div>
            {/* Top Section */}
            <div style={{ flex: 'none', display: 'flex', flexDirection: 'row', width: '100%'}}>
                <CollapsibleSection position="top" title="Top" size={100} collapsible={ true }>
                    <FeatureCard title='Top 1' collapsible={true} >Top content 1</FeatureCard>
                    <FeatureCard title='Top 2' collapsible={true} >Top content 2</FeatureCard>
                    <FeatureCard title='Top 3' collapsible={true} >Top content 3</FeatureCard>
                </CollapsibleSection>
            </div>
            
            {/* Main area */}
            <div style={{ display: 'flex', flex: 1, flexDirection: 'row', position: 'relative' }}>
                {/* Left Section */}
                <CollapsibleSection position="left" title="Left" size={140} collapsible={true}>
                    <FeatureCard title='Left 1' collapsible={true} >Left content 1</FeatureCard>
                    <FeatureCard title='Left 2' collapsible={true} >Left content 2</FeatureCard>
                    <FeatureCard title='Left 3' collapsible={true} >Left content 3</FeatureCard>
                    <FeatureCard title='Left 4' collapsible={true} >Left content 4</FeatureCard>
                    <FeatureCard title='Left 5' collapsible={true} >Left content 5</FeatureCard>
                    {/*<FeatureCard title='Left 6' collapsible={true} >Left content 6</FeatureCard>*/}
                    {/*<FeatureCard title='Left 7' collapsible={true} >Left content 7</FeatureCard>*/}
                </CollapsibleSection>
                {/* Classroom */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ flex: 1, display: 'flex', width: '100%', height: '100%' }}>
                        <ClassArea />
                    </div>
                    
                    {/* Bottom Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                        <CollapsibleSection position="bottom" title="Bottom" size={140} collapsible={true}>
                            <FeatureCard title='Bottom 1' collapsible={true} >Bottom content 1</FeatureCard>
                            <FeatureCard title='Bottom 2' collapsible={true} >Bottom content 2</FeatureCard>
                            <FeatureCard title='Bottom 3' collapsible={true} >Bottom content 3</FeatureCard>
                        </CollapsibleSection>
                    </div>
                </div>

                {/* Right Section */}
                    <CollapsibleSection position="right" title="Right" size={230} collapsible={true}>
                        <FeatureCard title='Right 1' collapsible={true} >Right content 1</FeatureCard>
                        <FeatureCard title='Right 2' collapsible={true} >Right content 2</FeatureCard>
                    <FeatureCard title='Old Gong' collapsible={true}>
                        <SchoolGong />
                    </FeatureCard>
                    </CollapsibleSection>                
            </div>
        </div>
    );
};

export default MockUp;
