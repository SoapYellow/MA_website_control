import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import './ApexChart.css';

const scattersOffsetX = 0.1;
const scattersOffsetY = 0.2;
const scattersLabelOffSetX = 0.02;
const scattersLabelOffSetY = 0;

const SeatedScatterChart = ({ rawGanttData, xRange, onStudentClick, freezeState }) => {
  const studentPosition = useSelector(state => state.websocket.studentPosition);
  const teacherPosition = useSelector(state => state.websocket.initialTeacherPosition);
  const chartContainerRef = useRef(null);

  const STATUS_TYPES = ['Netrual', 'Medium', 'Bad', 'Good'];
  const squareOffsetX = 0.004;
  const squareOffsetY = 0.013;

  const isFrozen = freezeState?.isFrozen ?? false;
  const frozenRange = freezeState?.frozenRange ?? null;

  const [seatCoordinates, setSeatCoordinates] = useState({});

  const effectiveRange = useMemo(() => {
    return isFrozen ? frozenRange : xRange;
  }, [isFrozen, frozenRange, xRange]);

  const getColorByStatus = (status) => {
    switch (status) {
      case 'Good': return '#2ecc71';
      case 'Medium': return '#f1c40f';
      case 'Bad': return '#e74c3c';
      case 'Netrual': return '#95a5a6';
      default: return '#bdc3c7';
    }
  };

  const positionsByStatus = {
    Good: { dx: -squareOffsetX, dy: squareOffsetY },
    Medium: { dx: squareOffsetX, dy: squareOffsetY },
    Bad: { dx: -squareOffsetX, dy: -squareOffsetY },
    Netrual: { dx: squareOffsetX, dy: -squareOffsetY },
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
    if (studentPosition && Object.keys(studentPosition).length > 0) {
      setSeatCoordinates(studentPosition);
    }
  }, [studentPosition]);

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

  const series = useMemo(() => {
    const studentSeries = Object.entries(groupedData).map(([studentName, records]) => {
      const original = seatCoordinates[studentName] || { x: 1, y: 1 };
      const baseX = original.x + scattersOffsetX;
      const baseY = original.y + scattersOffsetY;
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

      const nameLabel = {
        x: baseX + scattersLabelOffSetX,
        y: baseY + scattersLabelOffSetY,
        fillColor: 'transparent',
        meta: {
          name: studentName,
          isLabelOnly: true,
          labelColor: '#000000',
        },
      };

      return {
        name: studentName,
        data: [...statusPoints, nameLabel],
      };
    });

    // 🟪 Include students without any behaviour records
    const allStudentNames = Object.keys(seatCoordinates);
    const studentsWithoutData = allStudentNames.filter(name => !groupedData[name]);

    const placeholderSeries = studentsWithoutData.map(studentName => {
      const original = seatCoordinates[studentName] || { x: 1, y: 1 };
      const baseX = original.x + scattersOffsetX;
      const baseY = original.y + scattersOffsetY;

      const statusPoints = STATUS_TYPES.map(statusType => {
        const { dx, dy } = positionsByStatus[statusType];
        return {
          x: baseX + dx,
          y: baseY + dy,
          fillColor: '#ccc',
          marker: {
            size: 3.5,
          },
          meta: {
            name: studentName,
            status: statusType,
            hasData: false,
            activeCount: 0,
          },
        };
      });

      const nameLabel = {
        x: baseX + scattersLabelOffSetX,
        y: baseY + scattersLabelOffSetY,
        fillColor: 'transparent',
        meta: {
          name: studentName,
          isLabelOnly: true,
          labelColor: '#000000',
        },
      };

      return {
        name: studentName,
        data: [...statusPoints, nameLabel],
      };
    });

    const teacherSeries = {
      name: 'Teacher',
      data: [
        {
          x: teacherPosition.x + scattersOffsetX,
          y: teacherPosition.y + scattersOffsetY,
          fillColor: '#8e44ad',
          custom: { size: 6 },
          meta: {
            name: 'Teacher',
            isTeacher: true,
          },
        },
        {
          x: teacherPosition.x + scattersOffsetX,
          y: teacherPosition.y + scattersOffsetY - 0.06,
          fillColor: 'transparent',
          custom: { size: 0 },
          meta: {
            name: '👩‍🏫 Teacher',
            isLabelOnly: true,
            labelColor: '#000000',
          },
        }
      ]
    };

    return [...studentSeries, ...placeholderSeries, teacherSeries];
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
      size: 5,
      shape: 'square',
      hover: { size: 8, sizeOffset: 0 },
    },

    xaxis: {
      show: false,
      min: -0.05,
      max: 1.1,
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
        colors: ['#000000']
      },
      background: { enabled: false },
      dropShadow: { enabled: false },
      offsetY: 0,
    },

    tooltip: {
      custom: function ({ seriesIndex, dataPointIndex, w }) {
        const point = w.config.series[seriesIndex].data[dataPointIndex];
        if (point?.meta?.isLabelOnly) return '';
        if (point?.meta?.isTeacher) {
          return `
            <div style="padding: 8px;">
              <strong style="color:${point.fillColor};">👩‍🏫 Teacher</strong><br/>
              <span>Position: (${point.x.toFixed(2)}, ${point.y.toFixed(2)})</span>
            </div>
          `;
        }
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
