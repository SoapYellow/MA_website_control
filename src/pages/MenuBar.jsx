import React, { useState } from 'react';
import DarkModeToggle from "../components/DarkModeToggle"
/*import Dropdown from "../components/Dropdown"*/
import MyIcon1 from '../logos/Logo_Teach-R.svg'; /* long, including 'Teach-R'*/
import MyIcon2 from '../logos/Teach-R_Icon.png'; /* icon only*/
import './MenuBar.css'


/*
    This component is the top bar in the web app, from 
    which other views can be selected and settings made.
*/
const MenuBar = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const toggleSettings = () => {
        setIsSettingsOpen(!isSettingsOpen);
    };

    return (
        /*<div className="menuBarContainer">*/
            <div className="menuBar">
                {/* Icon und Text */}
                <div className="leftSection">
                    <img src={MyIcon2} alt="Icon" className="menuBarIcon" />
                    <span className="menuBarTitle">Teach-R</span>
                {/*<div className="menuBarDropdown">*/}
                {/*        */}{/* The dropdown options */}
                {/*        <select>*/}
                {/*            <option value="option1">Option 1</option>*/}
                {/*            <option value="option2">Option 2</option>*/}
                {/*            <option value="option3">Option 3</option>*/}
                {/*        </select>*/}
                {/*    </div>*/}
                </div>

                <div className="rightSection">
                    <DarkModeToggle />
                    <button className="menuBarSettingsButton" onClick={toggleSettings}>
                        {'\u2699'}
                    </button>
                    {isSettingsOpen && (
                        <div className="menu">
                            <ul>
                                <li>Option 1</li>
                                <li>Option 2</li>
                                <li>Option 3</li>
                                <li>Option 4</li>
                                <li>Option 5</li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        /*</div>*/
    );
};

export default MenuBar;