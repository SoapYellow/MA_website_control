import React, { useState, useRef, useEffect, useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import GanttChart from './GanttChart.jsx';
import SeatedScatterChart from './SeatedScatterChart.jsx';
import './ApexChart.css';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { statusSelector } from '../features/websocket/WebSocketState';


const getTimeRangeFromHeartRate = (data) => {
  if (!data || data.length === 0) return null;
  const times = data.map(d => d.x);
  console.log("Max of HR Timestamp:", Math.min(...times));
  return { min: Math.min(...times), max: Math.max(...times) };
};


const downloadJSON = (filename, data) => {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
};



const ApexChart = () => {

  
 const initialTeacherPosition = useSelector(state => state.websocket.initialTeacherPosition);
  


 const studentNames = useSelector(state => state.websocket.studentNames);
 const heartRates = useSelector(state => state.websocket.heartRateData);
 const behaviourData = useSelector(state => state.websocket.behaviourData);




 const formatHeartRateData = (heartRateData = []) => {
  return heartRateData.map(entry => ({
    x: new Date(entry.timestamp).getTime(), // Convert to UNIX timestamp in ms
    y: parseInt(entry.heartRate, 10)        // Ensure heart rate is a number
  }));
};

  const generateRandomData = formatHeartRateData(heartRates);
  const initialHeartRateDataRef = useRef(generateRandomData);
  const defaultXRange = getTimeRangeFromHeartRate(initialHeartRateDataRef.current) || {
  min: Date.now(),
  max: Date.now() + 60 * 1000, // 1 minute range as fallback
};


const formatBehaviourData = (behaviourData = []) => {
  return behaviourData.map(entry => {
    const time = new Date(entry.timestamp);
    return {
      timestamp: isNaN(time) ? null : time.getTime(),
      studentName: entry.activityName ?? 'Unknown',
      behaviourLabel: entry.instructionType ?? 'Unknown'
    };
  });
}


const parsedBehaviourData = formatBehaviourData(behaviourData);

console.log("Show Parsed Behaviour Data TM: " , parsedBehaviourData);

  const [xRange, setXRange] = useState(defaultXRange);
  const [showGantt, setShowGantt] = useState(true);
  const [annotations, setAnnotations] = useState({ xaxis: [] });
  const [highlightRanges, setHighlightRanges] = useState([]);



  const [analysisTooltip, setAnalysisTooltip] = useState("Run Analysis");
  const [analysisStatus, setAnalysisStatus] = useState(null); // e.g., { msg, type }
  const [showStatusDetails, setShowStatusDetails] = useState(false);

  const [topInfluences, setTopInfluences] = useState([]);

  const [freezeState, setFreezeState] = useState({
    isFrozen: false,
    frozenRange: null,
  });


  const [rawGanttData, setRawGanttData] = useState([]);

  
useEffect(() => {
  const statusOptions = [
    { status: 'Netrual', label: 'Idle' },

    { status: 'Good', label: 'Writing' },
    { status: 'Good', label: 'RaiseArm' },
    { status: 'Good', label: 'AskQuestion' },
    { status: 'Good', label: 'PutOnGoggles' },
    { status: 'Good', label: 'StartNoisyFlame' },
    { status: 'Good', label: 'TurnOffBunsenBurner' },
    { status: 'Good', label: 'HeatUpSubstance' },
    { status: 'Good', label: 'Typing' },

    { status: 'Medium', label: 'Eating' },
    { status: 'Medium', label: 'Drinking' },
    { status: 'Medium', label: 'Playing' },
    { status: 'Medium', label: 'Staring' },
    { status: 'Medium', label: 'Tapping' },

    { status: 'Bad', label: 'Hitting' },
    { status: 'Bad', label: 'Throwing' },
    { status: 'Bad', label: 'Chatting' },
    { status: 'Bad', label: 'Chatting+' },
    { status: 'Bad', label: 'HeatUpSubstanceWrong' },
    { status: 'Bad', label: 'FineKnobToMainKnob' },
    { status: 'Bad', label: 'UseLighterExplosion' },
  ];

  const getStatusFromLabel = (label) => {
    const entry = statusOptions.find(opt => opt.label === label);
    return entry?.status || 'Unknown';
  };

  // Guard clauses
  if (!behaviourData || behaviourData.length === 0 || studentNames.length === 0) return;
  const timestamps = heartRates.map(h => new Date(h.timestamp).getTime());
  if (timestamps.length < 2) return;

  const sessionStart = Math.min(...timestamps);
  const sessionEnd = Math.max(...timestamps);

  // Map and sort
  const sorted = [...behaviourData]
    .map(d => ({
      name: d.activityName,
      label: d.behaviourType,
      timestamp: d.timestamp instanceof Date ? d.timestamp.getTime() : new Date(d.timestamp).getTime()
    }))
    .sort((a, b) => a.timestamp - b.timestamp);

  const active = {}; // Current active behavior per student
  const finalRecords = [];

  for (const { name, label, timestamp } of sorted) {
    const status = getStatusFromLabel(label);
    const current = active[name];

    if (!current) {
      // No previous behavior, start new if not idle
      if (label !== 'Idle') {
        active[name] = { name, label, status, start: timestamp };
      }
    } else {
      // End previous behavior
      current.end = timestamp;
      finalRecords.push(current);

      // Start new or clear
      if (label !== 'Idle') {
        active[name] = { name, label, status, start: timestamp };
      } else {
        delete active[name];
      }
    }
  }

  // Close ongoing behaviors at session end
  for (const name in active) {
    const current = active[name];
    current.end = sessionEnd;
    finalRecords.push(current);
  }

  setRawGanttData(finalRecords);
}, [heartRates, behaviourData, studentNames]);



  const isFrozen = freezeState?.isFrozen;
  const frozenRange = freezeState?.frozenRange;
  const effectiveRange = isFrozen && frozenRange ? frozenRange : xRange;

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleString();
  };


  const [state, setState] = useState({
    series: [
      {
        name: 'Heart Rate',
        data: initialHeartRateDataRef.current,
      },
    ],
    options: {
      chart: {
        type: 'area',
        zoom: { enabled: true },
        toolbar: {
          show: true,
          tools: {
            download: false,
            selection: false,
            zoom: true,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false,
            customIcons: [
              {
                icon: `<img src="https://img.icons8.com/ios/24/000000/info--v1.png" alt="info" />`,
                index: -1,
                title: 'Run Analysis',
                class: 'custom-analysis-btn',
                click: function (chart) {
                  const chartMin = chart?.w?.globals?.minX;
                  const chartMax = chart?.w?.globals?.maxX;
                 
                  if (!chartMin || !chartMax) {
                    alert("❌ Missing range.");
                    return;
                  }
              
                  const range = { min: chartMin, max: chartMax };
              
                  fetch("http://localhost:5000/api/range", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(range),
                  })
                    .then(res => res.json())
                   .then(data => {
                  if (data.success) {
                    const { count, message, top_5, start_time, end_time } = data;

                    let msg = `✅ ${message} (${count} records)\n🕒 Range: ${start_time} → ${end_time}`;

                    setAnalysisStatus({
                      type: 'success',
                      msg,
                    });

                    setTopInfluences(top_5 || []);
                    alert(msg);
                  } else {
                    const msg = `⚠️ ${data.message || 'Failed'}`;
                    setAnalysisStatus({ type: 'warning', msg });
                    setTopInfluences([]);
                    alert(msg);
                  }
                })



                    .catch(err => {
                      console.error("❌ Error:", err);
                      setAnalysisStatus({ type: 'error', msg: '❌ Backend error' });
                      alert("Failed to contact backend.");
                    });
                    
                }
              },

              {
                icon: `<img src="https://img.icons8.com/ios-filled/20/000000/card-exchange.png"/>`,
                index: -1,
                title: 'Toggle Gantt/Seats Chart',
                class: 'toggle-chart-btn',
                click: function () {
                  const scrollX = window.scrollX;
                  const scrollY = window.scrollY;
                  const originalOverflow = document.body.style.overflow;
                  document.body.style.overflow = 'hidden';
                  window.scrollTo(scrollX, scrollY);
                  setShowGantt(prev => !prev);
                  requestAnimationFrame(() => {
                    document.body.style.overflow = originalOverflow;
                    window.scrollTo(scrollX, scrollY);
                  });
                }
              },

              {
                icon: `<img src="https://img.icons8.com/ios-filled/20/000000/broom.png" alt="clear highlights"/>`,
                index: -1,
                title: 'Clear Highlights',
                class: 'clear-highlights-btn',
                click: function () {
                  if (window.clearHighlights) window.clearHighlights();
                }
              },

              {
                icon: `<img src="https://img.icons8.com/ios-glyphs/20/snowflake.png" alt="freeze" />`,
                index: -1,
                title: 'Freeze Gantt&Seat',
                class: 'toggle-freeze-btn',
                click: function (chart) {
                  const chartMin = chart?.w?.globals?.minX;
                  const chartMax = chart?.w?.globals?.maxX;
                
                  setFreezeState(prev => {
                    const nowFrozen = !prev.isFrozen;
                
                    return {
                      isFrozen: nowFrozen,
                      frozenRange: nowFrozen ? { min: chartMin, max: chartMax } : null,
                    };
                  });
                }
              }

            ]
          }
        },
        events: {
          zoomed: (chartContext, event) => {
            handleZoomOrSelection(event?.xaxis);
            console.log('📦ApexChart: Zoom event xaxis:', event?.xaxis);
          },
          selection: (chartContext, event) => {
            handleZoomOrSelection(event?.xaxis);
            console.log('📦 📦ApexChart: Zoom event xaxis:', event?.xaxis);
          },
        },
      },
      annotations: { xaxis: [] },
      xaxis: {
        type: 'datetime',
        labels: {
          formatter: function (value) {
            const date = new Date(value);
            return `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
          },
        },
        min: defaultXRange.min,
        max: defaultXRange.max,
      },
      yaxis: {
        title: { text: 'Heart Rate / min' },
      },
      dataLabels: { enabled: false },
      tooltip: {
        custom: function ({ series, seriesIndex, dataPointIndex, w }) {
          const point = w.config.series[seriesIndex].data[dataPointIndex];
          const timeStr = new Date(point.x).toLocaleString();
          return `
            <div style="padding: 8px;">
              <strong>Time：</strong> ${timeStr}<br/>
              <strong>HR：</strong> ${point.y} bpm<br/>
            </div>
          `;
        },
      },
      title: {
        text: 'Heart Rate',
        align: 'center',
      },
      fill: {
        type: 'gradient',
        gradient: {
          opacityFrom: 0.5,
          opacityTo: 0.1,
        },
      },
    },
  });

  useEffect(() => {
  console.log('📈 xRange updated:', xRange);
}, [xRange]);

  useEffect(() => {
    window.clearHighlights = () => setHighlightRanges([]);
    return () => delete window.clearHighlights;
  }, []);

  useEffect(() => {
    setState(prev => ({
      ...prev,
      options: {
        ...prev.options,
        xaxis: {
          ...prev.options.xaxis,
          min: xRange.min,
          max: xRange.max,
        },
      },
    }));
  }, [xRange]);

  useEffect(() => {
    const highlightAnnotations = highlightRanges.map(range => ({
      x: range.start,
      x2: range.end,
      fillColor: getColorByStatus(range.status),
      label: {
        text: `${range.name}`,
        style: {
          background: '#555',
          color: getColorByStatus(range.status),
          fontSize: '12px',
          fontWeight: 'bold',
        },
      },
    }));


    

    const freezeAnnotations = isFrozen && frozenRange ? [
      {
        x: frozenRange.min,
        borderColor: '#e74c3c',
        strokeDashArray: 0,
        label: {
          text: 'Freeze Start',
          style: {
            color: '#e74c3c',
            background: '#fff0',
          },
        },
      },
      {
        x: frozenRange.max,
        borderColor: '#e74c3c',
        strokeDashArray: 0,
        label: {
          text: 'Freeze End',
          style: {
            color: '#e74c3c',
            background: '#fff0',
          },
        },
      },
    ] : [];

    setAnnotations({ xaxis: [...highlightAnnotations, ...freezeAnnotations] });
  }, [highlightRanges, isFrozen, frozenRange]);

  useEffect(() => {
    const el = document.querySelector(".custom-analysis-btn");
    if (el && analysisTooltip) {
      el.setAttribute("data-tooltip", analysisTooltip);
    }
  }, [analysisTooltip]);

  useEffect(() => {
    const safeAnnotations = Array.isArray(annotations?.xaxis)
      ? annotations.xaxis.map(a => ({ ...a }))
      : [];

    setState(prev => ({
      ...prev,
      options: {
        ...prev.options,
        annotations: { xaxis: safeAnnotations },
      },
    }));
  }, [annotations]);

  const handleZoomOrSelection = (xaxis) => {
    const isValid = (v) => typeof v === 'number' && !isNaN(v);
    if (!xaxis || !isValid(xaxis.min) || !isValid(xaxis.max)) return;
    const min = xaxis.min;
    const max = xaxis.max;
    setXRange({ min, max });

    const hrData = initialHeartRateDataRef.current || [];
    const visiblePoints = hrData.filter(point => point.x >= min && point.x <= max);
    const showLabels = visiblePoints.length <= 20;

    setState(prev => ({
      ...prev,
      options: {
        ...prev.options,
        dataLabels: {
          ...prev.options.dataLabels,
          enabled: showLabels,
        },
      },
    }));
  };

const getColorByStatus = (status) => {
  switch (status) {
    case 'Good': return '#2ecc71';       // Green
    case 'Medium': return '#f1c40f';     // Yellow
    case 'Bad': return '#e74c3c';        // Red
    default: return '#95a5a6';    // Gray
   
  }
};

  const getColorByLabel = (label) => {
  if (label.toLowerCase().includes("drink")) return '#3498db';
  if (label.toLowerCase().includes("chat")) return '#f1c40f';
  if (label.toLowerCase().includes("challeng")) return '#e74c3c';
  return '#7f8c8d'; // default gray
};


  const columns = 6;

 useEffect(() => {
  console.log("💓 First Heart Rate:", heartRates[0]?.timestamp, new Date(heartRates[0]?.timestamp).toLocaleString());
  console.log("📊 Gantt Sample:", rawGanttData[0]);
}, [heartRates, rawGanttData]);


  const ganttChartData = rawGanttData.map(task => ({
  x: task.name,
  y: [Math.floor(task.start), Math.floor(task.end)], // 🔧 ensure integers
  status: task.status,
  fillColor: getColorByStatus(task.status),
  label: task.label,
}));
  return (
    
    
    <div>
      

      {/*Python model report window*/}
      {analysisStatus && (
        <div
          onClick={() => setShowStatusDetails(prev => !prev)}
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            backgroundColor:
              analysisStatus.type === 'success' ? '#2ecc71' :
              analysisStatus.type === 'warning' ? '#f1c40f' : '#e74c3c',
            color: 'white',
            padding: '4px 10px',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '12px',
            boxShadow: '0 0 5px rgba(0,0,0,0.2)',
            zIndex: 20
          }}
          title="Click to toggle details"
        >
          {analysisStatus.type === 'success' ? '🟢 Success' :
          analysisStatus.type === 'warning' ? '🟡 Warning' : '🔴 Error'}
        </div>
      )}
      {showStatusDetails && analysisStatus && (
  <div style={{
    position: 'absolute',
    top: 40,
    left: 10,
    backgroundColor: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '10px',
    width: '260px',
    fontSize: '13px',
    zIndex: 30,
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
  }}>
    

  <div>
  <div>{analysisStatus.msg}</div>

{topInfluences.map((item, idx) => (
  <li key={idx}>
    👤 <strong>{item.name}</strong><br />
    🏷️ <strong>Label:</strong> 
    <span style={{ color: getColorByLabel(item.label), fontWeight: 'bold' }}>
      {' '}{item.label}
    </span><br />
    ❤️ <strong>Avg HR:</strong> {item.mean_hr.toFixed(1)} bpm
  </li>
))}



</div>


    <div style={{ marginTop: '8px', textAlign: 'right' }}>
      <button onClick={() => navigator.clipboard.writeText(analysisStatus.msg)} style={{
        marginRight: '8px', padding: '4px 8px', fontSize: '11px'
      }}>📋 Copy</button>
      <button onClick={() => setAnalysisStatus(null)} style={{
        padding: '4px 8px', fontSize: '11px', color: '#e74c3c'
      }}>❌ Dismiss</button>
    </div>
  </div>
      )}


        <button
          onClick={() => {
            downloadJSON("hr_data.json", initialHeartRateDataRef.current);
            downloadJSON("gantt_data.json", ganttChartData);
          }}
          style={{
            margin: '8px',
            padding: '10px 16px',
            backgroundColor: '#8e44ad',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          💾 Save All Datasets
        </button>


      <ReactApexChart
        options={state.options}
        series={state.series}
        type="area"
        height={250}
        
      />

{isFrozen && (
  <div style={{
    position: 'fixed',
    top: 50,
    right: 10,
    backgroundColor: '#fff',
    color: '#333',
    padding: '8px 10px',
    borderRadius: '8px',
    fontSize: '12px',
    lineHeight: 1.4,
    zIndex: 9999,
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    border: '1px solid #ccc',
    width: '200px'
  }}>
    <div>
      💡 Students Status <span style={{
        color: isFrozen ? '#e74c3c' : '#3498db',
        fontWeight: 500
      }}>
        {isFrozen ? 'freezing' : 'resumed'}
      </span> (via Toolbar)
    </div>

    <div style={{ marginTop: '6px' }}>
      ❄️ <strong>Range:</strong><br />
      {formatTime(frozenRange.min)} –<br />
      {formatTime(frozenRange.max)}
    </div>
  </div>
)}

      <div
        className={`chart-wrapper ${isFrozen ? 'frozen' : ''}`}
        style={{
          position: 'relative',
          backgroundColor: isFrozen ? '#fef9e7' : '#ffffff',
          transition: 'background 0.3s ease',
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '12px',
        }}
      >
        {showGantt ? 
        (
          <GanttChart
            ganttChartData={ganttChartData}
            xRange={xRange}
            
            freezeState={freezeState}
            onRangeClick={(start, end, name, label, status) => {
              if (start && end && name) {
                setHighlightRanges(prev => {
                  const exists = prev.some(r => r.start === start && r.end === end && r.name === name && r.label === label);
                  return exists
                    ? prev.filter(r => !(r.start === start && r.end === end && r.name === name && r.label === label))
                    : [...prev, { start, end, name, label, status }];
                });
              }
            }}
          />
        ) : (
          <SeatedScatterChart
            rawGanttData={rawGanttData}
            xRange={xRange}
            columns={columns}
            freezeState={freezeState}
      
            onFreezeChange={setFreezeState}
            onStudentClick={(records) => {
              setHighlightRanges(prev => {
                const updated = [...prev];
                records.forEach(meta => {
                  if (!meta?.start || !meta?.end) return;
                  const exists = updated.some(r => r.start === meta.start && r.end === meta.end && r.name === meta.name);
                  if (exists) {
                    const index = updated.findIndex(r => r.start === meta.start && r.end === meta.end && r.name === meta.name);
                    if (index !== -1) updated.splice(index, 1);
                  } else {
                    updated.push({
                      start: meta.start,
                      end: meta.end,
                      name: meta.name,
                      label: meta.label,
                      status: meta.status
                    });
                  }
                });
                return updated;
              });
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ApexChart;
