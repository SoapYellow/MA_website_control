import React, { useRef, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const GanttChart = ({ ganttChartData, xRange, freezeState, onRangeClick }) => {

  const chartRef = useRef(null);

  const effectiveRange =
    freezeState?.isFrozen && freezeState?.frozenRange
      ? freezeState.frozenRange
      : xRange;
  console.log(ganttChartData);
  console.log('🟡 Gantt xRange:', xRange);
  console.log('🟢 Gantt Effective Range:', effectiveRange);

  
  // Imperatively update x-axis limits when effectiveRange changes
useEffect(() => {
  if (
    chartRef.current &&
    effectiveRange?.min &&
    effectiveRange?.max &&
    !isNaN(effectiveRange.min) &&
    !isNaN(effectiveRange.max)
  ) {
    console.log("🛠 Updating Gantt chart xaxis:", effectiveRange);
    chartRef.current.chart?.updateOptions({
      xaxis: {
        min: effectiveRange.min,
        max: effectiveRange.max,
      },
    }, false, true); // redraw=false, animate=true
  }
}, [effectiveRange]);


  return (
    <ReactApexChart
      ref={chartRef}
      key={`gantt-${freezeState?.isFrozen}-${effectiveRange?.min}-${effectiveRange?.max}`}
      options={{
        chart: {
          type: 'rangeBar',
          zoom: { enabled: false },
          events: {
            dataPointSelection: function (event, chartContext, config) {
              try {
                const dataPoint =
                  chartContext?.w?.config?.series?.[0]?.data?.[config.dataPointIndex];
                if (dataPoint?.y) {
                  onRangeClick(
                    dataPoint.y[0],
                    dataPoint.y[1],
                    dataPoint.x,
                    dataPoint.label,
                    dataPoint.status
                  );
                }
              } catch (error) {
                console.error('Error on Gantt bar click:', error);
              }
            },
          },
        },

        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: '60%',
          },
        },

        xaxis: {
          type: 'datetime',
          labels: {
            show: true,
            datetimeUTC: false,
            datetimeFormatter: {
              hour: 'HH:mm:ss',
              minute: 'HH:mm:ss',
            },
          },
          
       
        },

        dataLabels: {
          enabled: true,
          formatter: function (val, opts) {
            const data = opts.w.config.series[0].data[opts.dataPointIndex];
            const label = data?.label || 'No Label';
        
            return `${label}`;
          },
          style: { colors: ['#fff'], fontSize: '12px' },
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
      series={[
                {
                  data: (ganttChartData || [])
                    .filter((d) =>
                      d?.y?.length === 2 &&
                      typeof d.y[0] === 'number' &&
                      typeof d.y[1] === 'number' &&
                      d.y[1] >= effectiveRange.min &&  // only if it ends after range starts
                      d.y[0] <= effectiveRange.max     // and starts before range ends
                    ),
                }
              ]}

      type="rangeBar"
      height={400}
    />
  );
};

export default GanttChart;
