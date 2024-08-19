import React from 'react';
import ClassState from '../features/classState/ClassState';
import WebSocketState from '../features/websocket/WebSocketState';
import ClassroomAtmosphere from '../features/classState/ClassroomAtmosphere';

const Dashboard = () => {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className='col-12'>
                    {/*<div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">*/}
                    <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                        <h1 className="h2">Classroom</h1>
                        <ClassroomAtmosphere />
                        <WebSocketState />
                    </div>
                    <ClassState />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
