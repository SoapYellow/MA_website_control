import React from 'react';

const TeachRPage = ({ onNext }) => {
    return (
        <div>
            <h2>Tab 2 Content</h2>
            <div>
                {/* DEBUG FUNCTIONALITY, REMOVE FOR FINAL VERSION */}
                <button onClick={onNext}>Session finished</button>
            </div>
        </div>
    );
};

export default TeachRPage;