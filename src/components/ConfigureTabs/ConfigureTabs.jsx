import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTab } from '../ConfigureTabs/configureTabSlice';
//import ConfigureOptions from '../../features/ConfigurationContent/ConfigureOptions'
//import ConfigureScenario from '../../features/ConfigurationContent/ConfigureScenario'
//import ConfigurePresentation from '../../features/ConfigurationContent/ConfigurePresentation'
//import ConfigureRoomModules from '../../features/ConfigurationContent/ConfigureRoomModules'
//import ConfigureDocumentation from '../../features/ConfigurationContent/ConfigureDocumentation'
import '../ConfigureTabs/configureTabsStyle.css'

const ConfigureTabs = () => {
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.configureTabs.activeTab);

    const handleTabClick = (tabIndex) => {
        dispatch(setTab(tabIndex));
    };

    return (
        <div style={{ display: 'flex', margin: '0' }}>
            <div className="configuretabs"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    margin: '0',
                    padding: '0',
                    width: '140px'
                }}
            >
                <button
                    className={activeTab === 1 ? "active-configuretab" : "inactive-configuretab"}
                    onClick={() => handleTabClick(1)}
                >
                    Options
                </button>
                <button
                    className={activeTab === 2 ? "active-configuretab" : "inactive-configuretab"}
                    onClick={() => handleTabClick(2)}
                >
                    Scenario
                </button>
                <button
                    className={activeTab === 3 ? "active-configuretab" : "inactive-configuretab"}
                    onClick={() => handleTabClick(3)}
                >
                    Presentation
                </button>
                <button
                    className={activeTab === 4 ? "active-configuretab" : "inactive-configuretab"}
                    onClick={() => handleTabClick(4)}
                >
                    Room Modules
                </button>
                <button
                    className={activeTab === 5 ? "active-configuretab" : "inactive-configuretab"}
                    onClick={() => handleTabClick(5)}
                >
                    Documentation
                </button>
            </div>

            {/*<div style={{ flexGrow: 1, padding: '20px' }}>*/}
            {/*    {activeTab === 1 && <ConfigureOptions />}*/}
            {/*    {activeTab === 2 && <ConfigureScenario />}*/}
            {/*    {activeTab === 3 && <ConfigurePresentation />}*/}
            {/*    {activeTab === 4 && <ConfigureRoomModules />}*/}
            {/*    {activeTab === 5 && <ConfigureDocumentation />}*/}
            {/*</div>*/}
        </div>
    );
};

export default ConfigureTabs;