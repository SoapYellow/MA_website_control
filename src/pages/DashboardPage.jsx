import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Divider } from '@blueprintjs/core';
import '../features/ConfigurationContent/ConfigurationStyle.css';
import ApexChart from './ApexChart';
import { initSocket } from '../features/websocket/websocketSlice';
import SumComponent from './SumComponent';
import HeartRatePanel from './HeartRatePanel';

const DashboardPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initSocket());
  }, [dispatch]);

  return (
    <div>
      <p className="custom-label" style={{ width: "auto" }}>
        This page is currently under construction. It will be used to visualize aspects of the VR experience.
      </p>

      <ApexChart />
      {/* You can also add <ApexChart /> and <SumComponent /> if needed */}
    </div>
  );
};

export default DashboardPage;
