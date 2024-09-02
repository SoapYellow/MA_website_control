import React from 'react';
import { useDispatch } from 'react-redux';
import { setTab } from '../components/PageTabs/tabSlice';
/*import '../components/PageTabs/tabsStyle.css'*/

const DashboardPage = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Tab 3 Content</h2>
            {/* DEBUG FUNCTIONALITY, REMOVE FOR FINAL VERSION */}
            <button onClick={() => dispatch(setTab(1))}>New Session</button>
        </div>
    );
};

export default DashboardPage;