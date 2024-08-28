import React from 'react';
import CollapsibleContainer from '../components/CollapsibleContainer';

const CollapsibleFeatureTestHorizontal = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'row' }}>
            <CollapsibleContainer name="Feature 1" defaultCollapsed={false} orientation="horizontal">
                <p>1 Content For Feature 1</p>
                {'\n'}
                <p>2 Content For Feature 1</p>
                {'\n'}
                <p>3 Content For Feature 1</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Feature 2" defaultCollapsed={true} orientation="horizontal" disabled={false}>
                <p>Content For Feature 2</p>
            </CollapsibleContainer>
            <CollapsibleContainer name="Deactivated Feature" defaultCollapsed={true} orientation="horizontal" disabled={true}>
                <p>This content is not visible because the container is deactivated.</p>
            </CollapsibleContainer>
        </div>
    );
};

export default CollapsibleFeatureTestHorizontal;
