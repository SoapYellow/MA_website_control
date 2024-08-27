import React from 'react';
import CollapsibleContainer from '../components/CollapsibleContainer';
import SchoolGong from "../features/schoolGong/SchoolGong";

const CollapsibleFeatureTest = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <CollapsibleContainer name="Feature 4" defaultCollapsed={false} orientation="vertical">
                <p>Content For Feature</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Feature 5" defaultCollapsed={true} orientation="vertical" disabled={false}>
                <p>Content For Feature</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Deaktiviertes Feature 6" defaultCollapsed={true} disabled={true}>
                <p>This content is not visible because the container is deactivated.</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Deaktiviertes Feature 7" defaultCollapsed={true} disabled={true}>
                <p>This content is not visible because the container is deactivated.</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Feature 8" defaultCollapsed={true} orientation="vertical" disabled={false}>
                <p>Content For Feature</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Feature 9" defaultCollapsed={true} orientation="vertical" disabled={false}>
                <p>Content For Feature</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Old SchoolGong" defaultCollapsed={true} orientation="vertical" disabled={false}>
                <SchoolGong />
            </CollapsibleContainer>
        </div>
    );
};

export default CollapsibleFeatureTest;
