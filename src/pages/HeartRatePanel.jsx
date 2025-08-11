// import React from 'react';
// import { useSelector } from 'react-redux';
// import { statusSelector } from '../features/websocket/WebSocketState';

// const HeartRatePanel = () => {
//   const heartRates = useSelector(state => state.websocket.heartRateData); // ✅ Select from Redux

//   return (
//     <div>
//       <h3>Heart Rate Data</h3>
//       <ul>
//         {heartRates.map((entry, index) => (
//           <li key={index}>
//             {entry.timestamp.toLocaleString?.() || String(entry.timestamp)} - {entry.heartRate} bpm
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default HeartRatePanel;
