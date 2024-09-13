import React from 'react';

const DashboardPage = ({ onNext }) => {
    return (
        <div>
            <h2>Tab 3 Content</h2>
            {/* DEBUG FUNCTIONALITY, REMOVE FOR FINAL VERSION */}
            <button onClick={onNext}>New Session</button>
        </div>
    );
};

export default DashboardPage;