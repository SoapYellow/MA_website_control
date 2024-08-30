import React from 'react';
import { useDispatch } from 'react-redux';
import { setTab } from '../components/PageTabs/tabSlice';
import '../components/PageTabs/tabsStyle.css'

const ConfigureSessionPage = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Tab 1 Content</h2>
            {/* DEBUG FUNCTIONALITY, REMOVE FOR FINAL VERSION */}
            <button onClick={() => dispatch(setTab(2))}>Config finished</button>
        </div>
    );
};

export default ConfigureSessionPage;