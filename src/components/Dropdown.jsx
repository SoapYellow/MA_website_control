import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './dropdown.css';

const Dropdown = ({ title, items }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const location = useLocation();

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleMouseEnter = () => {
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        setIsOpen(false);
    };

    return (
        <div
            className={`dropdown ${isOpen ? 'open' : ''}`}
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button onClick={toggleDropdown} className="dropdown-toggle">
                {title}
            </button>
            {isOpen && (
                <ul className="dropdown-menu">
                    {items.map((item, index) => (
                        <li
                            key={index}
                            className={`dropdown-item ${item.disabled ? 'disabled' : ''} ${location.pathname === item.to ? 'active' : ''}`}
                        >
                            {item.disabled ? (
                                <span>{item.label}</span>
                            ) : (
                                <Link to={item.to} onClick={() => setIsOpen(false)}>
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Dropdown;
