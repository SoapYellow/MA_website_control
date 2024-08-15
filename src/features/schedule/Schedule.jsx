import React, { useState } from 'react';
import { useSelector } from 'react-redux'
import { selectEvents } from './scheduleSlice'
import { BehaveEvent } from './events/'
import Dispatcher from './Dispatcher'
import '../schoolGong/SidebarStyle.css'; // style in seperate file

const Schedule = () => {
    const events = useSelector(selectEvents)
    const [isSchoolGongVisible, setIsSchoolGongVisible] = useState(true);

    return (
        <div className="schedule">
            <div className="schedule-header">
                <span className="toggle-btn" onClick={() => setIsSchoolGongVisible(!isSchoolGongVisible)}>
                    {isSchoolGongVisible ? "\u25B2" : "\u25BC"}
                </span>
                <h5>Events</h5>
            </div>
            {isSchoolGongVisible && (
                <div className="schedule-events">
                    <Dispatcher />
                    <ul className="list-group">
                        {events.map((e, i) => <BehaveEvent data={e} key={i} />)}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default Schedule
