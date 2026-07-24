import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Line Chart SVG Widget
 */
export const LineChartWidget = ({ data = [3, 5, 2, 7, 6, 9, 8], labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], title = 'Weekly Assistance Dispatches' }) => {
  const maxVal = Math.max(...data);
  const minVal = 0;
  const range = maxVal - minVal;

  // Chart coordinates mapping (100 width, 40 height)
  const padding = { x: 8, y: 5 };
  const width = 100 - padding.x * 2;
  const height = 40 - padding.y * 2;

  const points = data.map((val, idx) => {
    const x = padding.x + (idx / (data.length - 1)) * width;
    const y = padding.y + height - ((val - minVal) / range) * height;
    return { x, y, value: val };
  });

  const pathD = points.reduce((acc, p, idx) => {
    return idx === 0 ? `M${p.x},${p.y}` : `${acc} L${p.x},${p.y}`;
  }, '');

  // Gradient area path
  const areaD = `${pathD} L${points[points.length - 1].x},${padding.y + height} L${points[0].x},${padding.y + height} Z`;

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-3">
      <div className="text-left">
        <h4 className="text-xs font-black text-secondary-800 font-display uppercase tracking-wider">{title}</h4>
        <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">Total tickets compiled weekly</p>
      </div>

      <div className="relative w-full h-32">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="0" y1={padding.y} x2="100" y2={padding.y} stroke="#e2e8f0" strokeWidth="0.1" strokeDasharray="1,1" />
          <line x1="0" y1={padding.y + height / 2} x2="100" y2={padding.y + height / 2} stroke="#e2e8f0" strokeWidth="0.1" strokeDasharray="1,1" />
          <line x1="0" y1={padding.y + height} x2="100" y2={padding.y + height} stroke="#e2e8f0" strokeWidth="0.1" />

          {/* Area under line */}
          <motion.path
            d={areaD}
            fill="url(#lineGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />

          {/* Stroke Path */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#2563eb"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />

          {/* Circle pins */}
          {points.map((p, idx) => (
            <g key={idx}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r="0.8"
                fill="#2563eb"
                stroke="white"
                strokeWidth="0.2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.08 }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* X Labels */}
      <div className="flex justify-between text-[9px] font-bold text-secondary-400 px-2">
        {labels.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
};

/**
 * Reusable Bar Chart SVG Widget
 */
export const BarChartWidget = ({ data = [8, 5, 12, 6, 4], labels = ['Repair', 'Towing', 'Tyre', 'Battery', 'Fuel'], title = 'Services by Breakdown Category' }) => {
  const maxVal = Math.max(...data);
  const minVal = 0;
  const range = maxVal - minVal;

  const padding = { left: 5, right: 5, bottom: 4, top: 4 };
  const width = 100 - padding.left - padding.right;
  const height = 40 - padding.top - padding.bottom;

  const barWidth = (width / data.length) * 0.6;
  const barSpacing = (width / data.length) * 0.4;

  const bars = data.map((val, idx) => {
    const x = padding.left + idx * (barWidth + barSpacing) + barSpacing / 2;
    const barHeight = (val / maxVal) * height;
    const y = padding.top + height - barHeight;
    return { x, y, width: barWidth, height: barHeight, value: val };
  });

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-3">
      <div className="text-left">
        <h4 className="text-xs font-black text-secondary-800 font-display uppercase tracking-wider">{title}</h4>
        <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">Distribution breakdown of ticket counts</p>
      </div>

      <div className="relative w-full h-32">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="0" y1={padding.top} x2="100" y2={padding.top} stroke="#e2e8f0" strokeWidth="0.1" strokeDasharray="1,1" />
          <line x1="0" y1={padding.top + height / 2} x2="100" y2={padding.top + height / 2} stroke="#e2e8f0" strokeWidth="0.1" strokeDasharray="1,1" />
          <line x1="0" y1={padding.top + height} x2="100" y2={padding.top + height} stroke="#e2e8f0" strokeWidth="0.1" />

          {/* Bar rendering */}
          {bars.map((bar, idx) => (
            <g key={idx}>
              <motion.rect
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                rx="0.5"
                fill="#3b82f6"
                initial={{ y: padding.top + height, height: 0 }}
                animate={{ y: bar.y, height: bar.height }}
                transition={{ type: 'spring', stiffness: 50, delay: idx * 0.1 }}
                whileHover={{ fill: '#2563eb' }}
              />
              {/* Value Text */}
              <text
                x={bar.x + bar.width / 2}
                y={bar.y - 1}
                textAnchor="middle"
                fontSize="1.5"
                className="font-bold fill-secondary-600 font-display"
              >
                {bar.value}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* X Labels */}
      <div className="flex justify-between text-[9px] font-bold text-secondary-400 text-center px-1">
        {labels.map((lbl) => (
          <span key={lbl} className="w-[18%] truncate">
            {lbl}
          </span>
        ))}
      </div>
    </div>
  );
};

/**
 * Reusable Pie/Donut Chart SVG Widget
 */
export const PieChartWidget = ({ data = [60, 40], labels = ['Tesla SUV', 'Honda Sedan'], colors = ['#2563eb', '#10b981'], title = 'Active Garage Allocations' }) => {
  const total = data.reduce((sum, v) => sum + v, 0);

  // Donut values (radius 15, circumference 2 * Math.PI * 15 = 94.2)
  const radius = 15;
  const circ = 2 * Math.PI * radius; // 94.25

  let accumulatedCirc = 0;

  const slices = data.map((val, idx) => {
    const percentage = val / total;
    const strokeDasharray = `${percentage * circ} ${circ}`;
    const strokeDashoffset = -accumulatedCirc;
    accumulatedCirc += percentage * circ;

    return {
      percentage,
      strokeDasharray,
      strokeDashoffset,
      color: colors[idx] || '#cbd5e1',
      label: labels[idx],
      value: val
    };
  });

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-3">
      <div className="text-left">
        <h4 className="text-xs font-black text-secondary-800 font-display uppercase tracking-wider">{title}</h4>
        <p className="text-[10px] text-secondary-400 font-semibold mt-0.5">Asset shares by vehicle registration</p>
      </div>

      <div className="flex items-center gap-4 py-2">
        {/* SVG Circle chart */}
        <div className="w-24 h-24 shrink-0 relative flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 40 40">
            {slices.map((slice, idx) => (
              <motion.circle
                key={idx}
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth="4"
                strokeDasharray={slice.strokeDasharray}
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: slice.strokeDashoffset }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.15 }}
                className="cursor-pointer"
                whileHover={{ strokeWidth: 5 }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-white rounded-full m-3 border border-secondary-100 shadow-inner">
            <span className="text-xs font-black text-secondary-800 font-display">{total}</span>
            <span className="text-[8px] text-secondary-400 font-bold uppercase tracking-wider">Total</span>
          </div>
        </div>

        {/* Legends list */}
        <div className="flex-1 space-y-2.5 text-xs text-secondary-500 font-semibold text-left">
          {slices.map((slice, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-md shrink-0" style={{ backgroundColor: slice.color }} />
                <span className="truncate max-w-[90px]">{slice.label}</span>
              </div>
              <span className="text-secondary-800 font-black">
                {slice.value} ({Math.round(slice.percentage * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
