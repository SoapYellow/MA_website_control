import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTab } from './tabSlice';
import ConfigureSessionPage from '../../pages/ConfigureSessionPage';
import TeachRPage from '../../pages/TeachRPage';
import DashboardPage from '../../pages/DashboardPage';
import './tabsStyle.css'

/* 
    This component contains the logic for displaying the tabs and switching between them.
*/
const PageTabs = () => {
    const activeTab = useSelector((state) => state.pageTabs.activeTab);

    return (
        <div>
            <div className="tabs">
                <button
                    className={activeTab === 1 ? "active-tab" : "inactive-tab"}
                    disabled>
                    Configure Session
                </button>
                <button
                    className={activeTab === 2 ? "active-tab" : "inactive-tab"}
                    disabled>
                    Teach-R
                </button>
                <button
                    className={activeTab === 3 ? "active-tab" : "inactive-tab"}
                    disabled>
                    Dashboard
                </button>
            </div>

            <div>
                {activeTab === 1 && <ConfigureSessionPage />}
                {activeTab === 2 && <TeachRPage />}
                {activeTab === 3 && <DashboardPage />}
            </div>
        </div>
    );
};

export default PageTabs;