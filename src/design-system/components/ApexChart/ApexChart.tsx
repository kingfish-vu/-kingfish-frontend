/**
 * React 19-compatible ApexCharts wrapper.
 * The official react-apexcharts uses legacy React APIs (class components).
 * This wrapper uses useRef + useEffect to manage the chart lifecycle directly.
 */
import React, { useRef, useEffect, memo } from 'react';
import ApexCharts from 'apexcharts';
import type { ApexOptions } from 'apexcharts';

export type ChartType =
  | 'line' | 'area' | 'bar' | 'pie' | 'donut' | 'radialBar'
  | 'scatter' | 'bubble' | 'heatmap' | 'treemap' | 'boxPlot'
  | 'candlestick' | 'radar' | 'polarArea' | 'rangeBar' | 'rangeArea'
  | 'funnel';

interface ApexChartProps {
  options: ApexOptions;
  series: ApexOptions['series'];
  type: ChartType;
  height?: number | string;
  width?: number | string;
  className?: string;
}

const ApexChart: React.FC<ApexChartProps> = memo(({
  options,
  series,
  type,
  height = 350,
  width = '100%',
  className,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<ApexCharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const mergedOptions: ApexOptions = {
      ...options,
      chart: {
        ...options.chart,
        type,
        height,
        width: typeof width === 'number' ? width : undefined,
      },
      series,
    };

    const chart = new ApexCharts(chartRef.current, mergedOptions);
    chart.render();
    chartInstanceRef.current = chart;

    return () => {
      chart.destroy();
      chartInstanceRef.current = null;
    };
    // We intentionally only depend on the serialized version to avoid
    // unnecessary re-renders:
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(options), JSON.stringify(series), type, height, width]);

  return <div ref={chartRef} className={className} />;
});

ApexChart.displayName = 'ApexChart';

export default ApexChart;
export { ApexChart };
export type { ApexChartProps };
