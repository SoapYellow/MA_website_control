import React, { useState, useRef } from 'react';
import ReactApexChart from 'react-apexcharts';


const getColorByStatus = (status) => {
  switch (status?.toLowerCase()) {
    case 'slight': return '#3498db';  // blue
    case 'medium': return '#f1c40f';  // yellow
    case 'severe': return '#e74c3c';  // red
    default: return '#bdc3c7';        // gray fallback
  }
};





const generateRandomData = (n = 100) => {
  const now = Date.now();
  const twelveHours = 12 * 60 * 60 * 1000;
  const interval = twelveHours / (n - 1); // spacing between points

  const data = [];

  for (let i = 0; i < n; i++) {
    const timestamp = now - twelveHours + i * interval;
    const value = Math.floor(Math.random() * 20 + 60); // 60–79 bpm
    const note = value < 75 ? "Slight Disturbance" : "Severe Disturbance";

    data.push({
      x: Math.round(timestamp), // rounded for clarity
      y: value,
      note,
    });
  }

  return data;
};



const getTimeRangeFromHeartRate = (data) => {
  if (!data || data.length === 0) return null;
  const times = data.map(d => d.x);
  return {
    min: Math.min(...times),
    max: Math.max(...times),
  };
};



const ApexChart = () => {

 
  const chartRef = useRef(null);
  const ganttRef = useRef(null);
  const seatedRef = useRef(null);


  const initialHeartRateData = useRef(generateRandomData()).current;

// 2️⃣ Compute consistent time range from that data
  const defaultXRange = getTimeRangeFromHeartRate(initialHeartRateData);

// 3️⃣ Set state using only this data




  const [xRange, setXRange] = useState(defaultXRange);
  const [showGantt, setShowGantt] = useState(true);
  
  const now = Date.now();
  const twelveHours = 12 * 60 * 60 * 1000;
  
  const [state] = useState({
    series: [
      {
        name: 'Heart Rate',
        data: initialHeartRateData,
      }
    ],
    options: {

      chart: {
        type: 'datetime',
        zoom: {
          enabled: true,
      },

      
      
      events: {
        zoomed: (chartContext, { xaxis }) => {
          setXRange({ min: xaxis.min, max: xaxis.max });
        },
        selection: (chartContext, { xaxis }) => {
          setXRange({ min: xaxis.min, max: xaxis.max });
        }
      }
  
      },

      
      xaxis: {
        type: 'datetime',
        labels: {
          formatter: function (value, timestamp, opts) {
            const date = new Date(timestamp);
            return `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
          }
        }
      },
   
      yaxis: {
        title: {
          text: 'Heart Rate / min'
        },
      },
      tooltip: {
        custom: function({ series, seriesIndex, dataPointIndex, w }) {
          const point = w.config.series[seriesIndex].data[dataPointIndex];
          const timeStr = new Date(point.x).toLocaleString();
        
      
          return `
            <div style="padding: 8px;">
              <strong>Time：</strong> ${timeStr}<br/>
              <strong>HR：</strong> ${point.y} bpm<br/>
              
            </div>
          `;
        }
      },
      title: {
        text: 'Heart Rate',
        align: 'center'
      },
      fill: {
        type: 'gradient',
        gradient: {
          opacityFrom: 0.5,
          opacityTo: 0.1,
        }
      },
    }

  });


 





  //Gantt Data 

  const getColorByStatus = (status) => {
    switch (status) {
      case 'Slight': return '#3498db';  // blue
      case 'Medium': return '#f1c40f';  // yellow
      case 'Severe': return '#e74c3c';  // red
      default: return '#bdc3c7';        // gray fallback
    }
  };

    const studentNames = Array.from({ length: 12 }, (_, i) => `Student ${i + 1}`);
    const studentsPerRow = 6;

    const studentDotData = studentNames.map((name, index) => {
    const row = Math.floor(index / studentsPerRow); // Row number
    const col = index % studentsPerRow;             // Column number
  
    return {
      x: col + 1,              // Shift column rightward (starts at 1)
      y: -(row + 1),           // Flip Y so top row is highest
      name: name
    };
  });
//Information for Student Activity
const rawGanttData = useRef(
  Array.from({ length: 12 }, (_, i) => {
    const statusOptions = [
      { status: 'Slight', label: 'Drinking' },
      { status: 'Medium', label: 'Chatting' },
      { status: 'Severe', label: 'Challenging Teachers' },
    ];
    const { status, label } = statusOptions[i % 3];

    const duration = 15 * 60 * 1000;
    const now = Date.now();
    const twelveHours = 12 * 60 * 60 * 1000;

    const randomOffset = Math.random() * twelveHours;
    const start = now - randomOffset;
    const end = start + duration;

    return {
      name: `Student ${i + 1}`,
      status,
      label,
      start,
      end,
    };
  })
).current;

  const ganttChartData = rawGanttData.map(task => ({
    x: task.name,
    y: [task.start, task.end],
    fillColor: getColorByStatus(task.status),
    label: task.label 
  }));




ss



  return (
    <div>
      {/* 🔘 Buttons */}
      <div style={{ marginBottom: 10 }}>
       
  
        <button onClick={() => setShowGantt(prev => !prev)}>
          {showGantt ? 'Show Seats Chart' : 'Show Gantt Chart'}
        </button>
      </div>
  
      {/* ✅ Heart Rate Chart (always visible) */}
      <ReactApexChart
        ref={chartRef}
        options={state.options}
        series={state.series}
        type="area"
        height={350}
      />
  
      {/* ✅ Conditional Chart: Gantt OR Seated Students */}
      {showGantt ? (
        <ReactApexChart

          key='gantt'

          options={{
            chart: { type: 'rangeBar', zoom: { enabled: false } },
            plotOptions: { bar: { horizontal: true } },

            xaxis: {
              
              type: 'datetime',
              labels:{show:false},
              ...(xRange ? { min: xRange.min, max: xRange.max } : {}),
            },


            
            dataLabels: {
              enabled: true,
              formatter: function (val, opts) {
                const data = opts.w.config.series[0].data[opts.dataPointIndex];
                return data.label || `No label for ${data.x}`;
              },
              style: { colors: ['#fff'] },
            },
            tooltip: {
              custom: function ({ series, seriesIndex, dataPointIndex, w }) {
                const data = w.config.series[seriesIndex].data[dataPointIndex];
                const start = new Date(data.y[0]).toLocaleString();
                const end = new Date(data.y[1]).toLocaleString();
                const label = data.label || 'No Label';
                const fillColor = data.fillColor || '#666';
  
                return `
                  <div style="padding: 8px;">
                    <strong style="color: ${fillColor};">${data.x}</strong><br/>
                    <strong>Activity:</strong><span style="color: ${fillColor};"> ${label}</span><br/>
                    <span><strong>From:</strong> ${start}</span><br/>
                    <span><strong>To:</strong> ${end}</span>
                  </div>
                `;
              },
            },
          }}
          series={[{ data: ganttChartData }]}
          type="rangeBar"
          height={200}
        />
      ): 
      
      (<ReactApexChart
        key="seated"
        options={{
          chart: {
            type: 'scatter',
            zoom: { enabled: false },
          },
          plotOptions: {
            scatter: {
              markers: { strokeWidth: 0 }
            }
          },
          markers: { size: 12 },
          xaxis: {},
          yaxis: {
            labels: { show: false },
            tickAmount: Math.ceil(rawGanttData.length / 6),
            title: { text: 'Grid Y' },
          },
          dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
              const point = opts.w.config.series[0].data[opts.dataPointIndex];
              return point.meta?.status ? point.meta.name : '';
            },
            style: {
              fontSize: '12px'
              // ❌ DO NOT set `colors` here!
            },
            offsetY: 12,
          },
          tooltip: {
            custom: function({ series, seriesIndex, dataPointIndex, w }) {
              const point = w.config.series[seriesIndex].data[dataPointIndex];
              const { name, label, status, start, end } = point.meta || {};
              const color = point.fillColor || '#ccc';
      
              const startStr = start ? new Date(start).toLocaleString() : 'N/A';
              const endStr = end ? new Date(end).toLocaleString() : 'N/A';
      
              return `
                <div style="padding: 8px;">
                  <strong style="color:${color};">${name}</strong><br/>
                  <span>Status: <span style="color:${color};">${status || 'Inactive'}</span></span><br/>
                  <span>Activity: <span style="color:${color};">${label  || 'None'}</span> </span><br/>
                  <span>From: ${startStr}</span><br/>
                  <span>To: ${endStr}</span>
                </div>
              `;
            }
          }
        }}
        series={[
          {
            name: 'Seated Students',
            data: rawGanttData.map((student, index) => {
              const isActive =
                student.start &&
                student.status &&
                student.label &&
                xRange && ( (student.start <= xRange.min && student.end >= xRange.min)  ||
                            (student.start <= xRange.max && student.end >= xRange.max) ||
                            (student.start >= xRange.min && student.end <= xRange.max) );
        
                
              const fillColor = isActive
                ? getColorByStatus(student.status)
                : '#ccc';
      
              return {
                x: index % 6,
                y: -Math.floor(index / 6),
                fillColor: fillColor,
                meta: {
                  name: student.name,
                  status: isActive ? student.status : null,
                  label: isActive ? student.label : null,
                  start: student.start,
                  end: student.end,
                },
                dataLabels: {
                  style: {
                    colors: isActive ? [fillColor] : ['#ccc']
                  }
                }
              };
            }),
          }
        ]}
        type="scatter"
        height={350}
      />
              )}
    </div>
  );
};

export default ApexChart;