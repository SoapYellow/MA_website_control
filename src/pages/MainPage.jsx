import React from 'react';
import PageTabs from "../components/PageTabs/PageTabs";
import MenuBar from './MenuBar';

/* 
    This component contains the MenuBar and the tabs.
*/
const MainPage = () => {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', margin: '0', padding: '0' }}>
            <div>
                <MenuBar />
            </div>
            <div>
                <PageTabs />
            </div>
        </div>
    );
};

export default MainPage;