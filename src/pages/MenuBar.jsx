import React, { useState } from 'react';
import { Navbar, NavbarGroup, NavbarHeading, NavbarDivider, Button } from "@blueprintjs/core";
import { Icon } from "@blueprintjs/icons";
import DarkModeToggle from "../components/DarkModeToggle"
import TeachRIcon from '../logos/Teach-R_Icon.png'; /* icon only*/
/*import './MenuBar.css'*/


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
        <Navbar>
            <NavbarGroup align="left">
                <img src={TeachRIcon} alt="Icon" style={{ width: "30px" }} />
                <NavbarHeading>Teach-R</NavbarHeading>
            </NavbarGroup>
            <NavbarGroup align="right">
                <DarkModeToggle />
                <Button icon="cog" onClick={toggleSettings} minimal={true} />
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
            </NavbarGroup>
        </Navbar>
    );
};

export default MenuBar;