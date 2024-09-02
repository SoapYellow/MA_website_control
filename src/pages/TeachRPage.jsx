import React from 'react';
import { useDispatch } from 'react-redux';
import { setTab } from '../components/PageTabs/tabSlice';
//import '../components/PageTabs/tabsStyle.css'

const TeachRPage = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Tab 2 Content</h2>
            <div>
                {/* DEBUG FUNCTIONALITY, REMOVE FOR FINAL VERSION */}
                <button onClick={() => dispatch(setTab(3))}>Session finished</button>
            </div>
        </div>
    );
};

export default TeachRPage;