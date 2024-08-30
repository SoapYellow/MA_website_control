import React, { useState } from 'react';
import { emitJson } from '../websocket/websocketSlice';
import Timer from './Timer';
import '../../OldSidebar.css'; // style in seperate file

const SchoolGong = () => {
    const [isTimerVisible, setIsTimerVisible] = useState(true);

    const playChime = () => {
        emitJson("playSound", { sound: "chime" });
    };

    return (
        <div className="school-gong">
            <div className="school-gong-header">
                <span className="toggle-btn" onClick={() => setIsTimerVisible(!isTimerVisible)}>
                    {isTimerVisible ? "\u25B2" : "\u25BC"}
                </span>
                <h5>School Gong</h5>
            </div>
            {isTimerVisible && (
                <div className="school-gong-controls">
                    <span className="play-gong-label">Play Gong:</span>
                    <button
                        className="play-gong"
                        onClick={playChime}
                        aria-label="Play Gong"
                    >
                        {"\u266A"}
                    </button>
                </div>
            )}
            {isTimerVisible && <Timer onTimerExpired={playChime} />}
        </div>
    );
};

export default SchoolGong;
