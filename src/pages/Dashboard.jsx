import React, { useState } from 'react'
import ClassState from '../features/classState/ClassState'
import WebSocketState from '../features/websocket/WebSocketState'
import Schedule from '../features/schedule/Schedule'
import ClassroomAtmosphere from '../features/classState/ClassroomAtmosphere'

const Dashboard = () => {
    const [isEventTabCollapsed, setIsEvenTabCollapsed] = useState(false)

    const toggleSchedule = () => {
        setIsEvenTabCollapsed(!isEventTabCollapsed)
    }

    return (
        <div className="row">
            <div className={isEventTabCollapsed ? 'col-11' : 'col-9'}>
                <div className={`d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom`}>
                    <h1 className='h2 row'>Classroom</h1>
                    <ClassroomAtmosphere />
                    <WebSocketState />
                </div>
                <ClassState />
            </div>
            <div className={`col-${isEventTabCollapsed ? '1' : '3'} pt-3 position-relative`}>
                {!isEventTabCollapsed && <Schedule />}
                <button
                    className="btn btn-secondary"
                    onClick={toggleSchedule}
                    style={{
                        position: 'absolute',
                        top: '23px',
                        right: isEventTabCollapsed ? '5px' : '5px',
                        zIndex: 1000,
                        transition: 'right 0.3s'
                    }}>
                    {isEventTabCollapsed ? '<<' : '>>'}
                </button>
            </div>
        </div>
    )
}

export default Dashboard
