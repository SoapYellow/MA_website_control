import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import './ApexChart.css';

const SeatedScatterChart = ({ rawGanttData, xRange, onStudentClick, freezeState }) => {
  const chartContainerRef = useRef(null);

  const STATUS_TYPES = ['Slight', 'Medium', 'Severe', 'Focus'];
  const squareOffsetX = 0.004;
  const squareOffsetY = 0.014;

  const isFrozen = freezeState?.isFrozen ?? false;
  const frozenRange = freezeState?.frozenRange ?? null;

  const [seatCoordinates, setSeatCoordinates] = useState({});

  const effectiveRange = useMemo(() => {
    return isFrozen ? frozenRange : xRange;
  }, [isFrozen, frozenRange, xRange]);

  const getColorByStatus = (status) => {
    switch (status) {
      case 'Slight': return '#3498db';
      case 'Medium': return '#f1c40f';
      case 'Severe': return '#e74c3c';
      case 'Focus': return '#2ecc71';
      default: return '#bdc3c7';
    }
  };

  const positionsByStatus = {
    Slight: { dx: -squareOffsetX, dy: squareOffsetY },
    Medium: { dx: squareOffsetX, dy: squareOffsetY },
    Severe: { dx: -squareOffsetX, dy: -squareOffsetY },
    Focus: { dx: squareOffsetX, dy: -squareOffsetY },
  };

  const groupedData = useMemo(() => {
    return (rawGanttData || []).reduce((acc, record) => {
      if (!record.name) return acc;
      if (!acc[record.name]) acc[record.name] = [];
      acc[record.name].push(record);
      return acc;
    }, {});
  }, [rawGanttData]);

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/student_positions.json`)
      .then((res) => res.json())
      .then((data) => setSeatCoordinates(data))
      .catch((err) => console.error('Error loading seat coordinates:', err));
  }, []);

  const activeStudents = useMemo(() => {
    const active = new Set();
    Object.entries(groupedData).forEach(([name, records]) => {
      const hasActive = records.some(r =>
        effectiveRange &&
        r.start <= effectiveRange.max &&
        r.end >= effectiveRange.min
      );
      if (hasActive) active.add(name);
    });
    return active;
  }, [groupedData, effectiveRange]);

  //Student Po
  const series = useMemo(() => {
    return Object.entries(groupedData).map(([studentName, records]) => {
      const original = seatCoordinates[studentName] || { x: 1, y: 1 };
      const baseX = original.y;
      const baseY = 1 - original.x;
      const isActiveStudent = activeStudents.has(studentName);



      const statusPoints = STATUS_TYPES.map(statusType => {
        const matchingRecords = records.filter(r => {
          const overlaps = effectiveRange &&
            r.start &&
            r.end &&
            (
              (r.start <= effectiveRange.min && r.end >= effectiveRange.min) ||
              (r.start <= effectiveRange.max && r.end >= effectiveRange.max) ||
              (r.start >= effectiveRange.min && r.end <= effectiveRange.max)
            );
          return r.status === statusType && overlaps;
        });

        const activeCount = matchingRecords.length;
        const hasData = activeCount > 0;
        const { dx, dy } = positionsByStatus[statusType];

        return {
          x: baseX + dx,
          y: baseY + dy,
          fillColor: hasData ? getColorByStatus(statusType) : '#ccc',
          marker: {
            size: isActiveStudent ? 5.5 : 3.5,
          },
          meta: {
            name: studentName,
            status: statusType,
            hasData,
            activeCount,
          },
        };
      });

      // ➕ Add label marker to right
      const nameLabel = {
          x: baseX + 0.01,
          y: baseY - 0.04,
          fillColor: 'transparent',
       
          meta: {
            name: studentName,
            isLabelOnly: true,
             labelColor: '#000000', // fallback
          },
        };

      return {
        name: studentName,
        data: [...statusPoints, nameLabel],
      };
    });
  }, [groupedData, seatCoordinates, effectiveRange, activeStudents]);

  const options = useMemo(() => ({
    chart: {
      type: 'scatter',
      zoom: { enabled: false },
      selection: { enabled: false },
      toolbar: { show: false },
      animations: { enabled: false },
      parentHeightOffset: 0,
      events: {
        dataPointSelection: function (event, chartContext, config) {
          const point = chartContext.w.config.series[config.seriesIndex].data[config.dataPointIndex];
          const studentName = point.meta?.name;
          const status = point.meta?.status;
          const hasData = point.meta?.hasData;

          if (studentName && status && hasData && typeof onStudentClick === 'function') {
            const filtered = rawGanttData.filter(r => {
              const overlaps =
                r.start <= effectiveRange.max &&
                r.end >= effectiveRange.min;
              return r.name === studentName && r.status === status && overlaps;
            });
            onStudentClick(filtered);
          }
        },
      },
    },

    grid: { show: false },
    legend: { show: false },

    markers: {
      size: 4.5,
      shape: 'square',
      hover: { size: 8, sizeOffset: 0 },
    },

    xaxis: {
      show: false,
      min: -0.05,
      max: 1.1, // Extra room for labels
    },
    yaxis: {
      show: false,
      min: -0.05,
      max: 1.05,
    },

    dataLabels: {
  enabled: true,
  formatter: function (_, opts) {
    const point = opts.w.config.series[opts.seriesIndex].data[opts.dataPointIndex];
    if (point?.meta?.isLabelOnly) return point.meta.name;
    const count = point?.meta?.activeCount;
    return count > 0 ? `${count}` : '';
  },
  style: {
    fontSize: '6px',
    fontWeight: 600,
    // Apply black color to all labels (including names)
    colors: ['#000000']
  },
  background: {
    enabled: false
  },
  dropShadow: { enabled: false },
  offsetY: 0,
},

    tooltip: {
      custom: function ({ seriesIndex, dataPointIndex, w }) {
        const point = w.config.series[seriesIndex].data[dataPointIndex];
        if (point?.meta?.isLabelOnly) return '';
        const { name, status, activeCount } = point.meta || {};
        const color = point.fillColor || '#ccc';
        return `
          <div style="padding: 8px;">
            <strong style="color:${color};">${name}</strong><br/>
            <span>Status: <span style="color:${color};">${status}</span></span><br/>
            <span>Active Records: ${activeCount}</span>
          </div>
        `;
      },
    },
  }), [groupedData, rawGanttData, onStudentClick, effectiveRange]);

  return (
    <div
      ref={chartContainerRef}
      tabIndex="-1"
      style={{
        position: 'relative',
        background: isFrozen ? '#ffffffff' : '#ffffffff',
        transition: 'background 0.3s ease',
        borderRadius: '8px',
        padding: '4px'
      }}
    >
      <ReactApexChart
        key={JSON.stringify(effectiveRange)}
        options={options}
        series={series}
        type="scatter"
        height={400}
      />
    </div>
  );
};

export default SeatedScatterChart;
