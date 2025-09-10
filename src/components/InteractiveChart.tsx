import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
  id: string;
}

interface InteractiveChartProps {
  width?: number;
  height?: number;
  initialData?: DataPoint[];
  showRegressionLine?: boolean;
  allowAddPoints?: boolean;
  allowMovePoints?: boolean;
  onDataChange?: (data: DataPoint[]) => void;
  onRegressionChange?: (slope: number, intercept: number) => void;
}

const InteractiveChart: React.FC<InteractiveChartProps> = ({
  width = 280,
  height = 180,
  initialData = [],
  showRegressionLine = true,
  allowAddPoints = true,
  allowMovePoints = true,
  onDataChange,
  onRegressionChange
}) => {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [draggedPoint, setDraggedPoint] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Chart dimensions and padding
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Calculate scale
  const xMax = Math.max(10, ...data.map(d => d.x));
  const yMax = Math.max(10, ...data.map(d => d.y));
  const xScale = (x: number) => padding + (x / xMax) * chartWidth;
  const yScale = (y: number) => height - padding - (y / yMax) * chartHeight;

  // Calculate linear regression
  const calculateRegression = (points: DataPoint[]) => {
    if (points.length < 2) return { slope: 0, intercept: 0 };

    const n = points.length;
    const sumX = points.reduce((sum, p) => sum + p.x, 0);
    const sumY = points.reduce((sum, p) => sum + p.y, 0);
    const sumXY = points.reduce((sum, p) => sum + p.x * p.y, 0);
    const sumXX = points.reduce((sum, p) => sum + p.x * p.x, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return { slope, intercept };
  };

  const { slope, intercept } = calculateRegression(data);

  useEffect(() => {
    onDataChange?.(data);
  }, [data, onDataChange]);

  useEffect(() => {
    onRegressionChange?.(slope, intercept);
  }, [slope, intercept, onRegressionChange]);

  const handleSVGClick = (event: React.MouseEvent) => {
    if (!allowAddPoints || draggedPoint) return;

    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const x = event.clientX - svgRect.left;
    const y = event.clientY - svgRect.top;

    // Convert screen coordinates to data coordinates
    const dataX = ((x - padding) / chartWidth) * xMax;
    const dataY = ((height - y - padding) / chartHeight) * yMax;

    if (dataX >= 0 && dataX <= xMax && dataY >= 0 && dataY <= yMax) {
      const newPoint: DataPoint = {
        x: Math.round(dataX * 10) / 10,
        y: Math.round(dataY * 10) / 10,
        id: `point-${Date.now()}`
      };

      setData(prev => [...prev, newPoint]);
    }
  };

  const handlePointMouseDown = (pointId: string) => {
    if (allowMovePoints) {
      setDraggedPoint(pointId);
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!draggedPoint || !svgRef.current) return;

    const svgRect = svgRef.current.getBoundingClientRect();
    const x = event.clientX - svgRect.left;
    const y = event.clientY - svgRect.top;

    const dataX = Math.max(0, Math.min(xMax, ((x - padding) / chartWidth) * xMax));
    const dataY = Math.max(0, Math.min(yMax, ((height - y - padding) / chartHeight) * yMax));

    setData(prev => prev.map(point => 
      point.id === draggedPoint 
        ? { ...point, x: Math.round(dataX * 10) / 10, y: Math.round(dataY * 10) / 10 }
        : point
    ));
  };

  const handleMouseUp = () => {
    setDraggedPoint(null);
  };

  const handleDoubleClick = (pointId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setData(prev => prev.filter(point => point.id !== pointId));
  };

  // Generate regression line points
  const regressionLineStart = { x: 0, y: intercept };
  const regressionLineEnd = { x: xMax, y: slope * xMax + intercept };

  return (
    <div className="card-interactive">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        onClick={handleSVGClick}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: allowAddPoints ? 'crosshair' : 'default' }}
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect x={padding} y={padding} width={chartWidth} height={chartHeight} fill="url(#grid)" />

        {/* Axes */}
        <line 
          x1={padding} y1={height - padding} 
          x2={width - padding} y2={height - padding} 
          stroke="var(--color-text-primary)" 
          strokeWidth="2" 
        />
        <line 
          x1={padding} y1={padding} 
          x2={padding} y2={height - padding} 
          stroke="var(--color-text-primary)" 
          strokeWidth="2" 
        />

        {/* Axis labels */}
        {[0, 2, 4, 6, 8, 10].map(value => (
          <g key={`x-${value}`}>
            <text
              x={xScale(value)}
              y={height - padding + 15}
              textAnchor="middle"
              fontSize="10"
              fill="var(--color-text-primary)"
            >
              {value}
            </text>
            <text
              x={padding - 15}
              y={yScale(value) + 3}
              textAnchor="middle"
              fontSize="10"
              fill="var(--color-text-primary)"
            >
              {value}
            </text>
          </g>
        ))}

        {/* Regression line */}
        {showRegressionLine && data.length >= 2 && (
          <motion.line
            x1={xScale(regressionLineStart.x)}
            y1={yScale(Math.max(0, Math.min(yMax, regressionLineStart.y)))}
            x2={xScale(regressionLineEnd.x)}
            y2={yScale(Math.max(0, Math.min(yMax, regressionLineEnd.y)))}
            stroke="var(--color-accent)"
            strokeWidth="3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}

        {/* Data points */}
        {data.map(point => (
          <motion.circle
            key={point.id}
            cx={xScale(point.x)}
            cy={yScale(point.y)}
            r="6"
            fill="var(--color-data-point)"
            stroke="white"
            strokeWidth="2"
            style={{ cursor: allowMovePoints ? 'grab' : 'default' }}
            onMouseDown={() => handlePointMouseDown(point.id)}
            onDoubleClick={(e) => handleDoubleClick(point.id, e)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        ))}

        {/* Instructions overlay */}
        {data.length === 0 && allowAddPoints && (
          <text
            x={width / 2}
            y={height / 2}
            textAnchor="middle"
            fontSize="14"
            fill="var(--color-text-primary)"
            opacity="0.5"
          >
            点击添加数据点
          </text>
        )}
      </svg>

      {/* Statistics display */}
      {data.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(255,255,255,0.9)',
            padding: '8px',
            borderRadius: '6px',
            fontSize: '12px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div>斜率: {slope.toFixed(2)}</div>
          <div>截距: {intercept.toFixed(2)}</div>
        </motion.div>
      )}
    </div>
  );
};

export default InteractiveChart;