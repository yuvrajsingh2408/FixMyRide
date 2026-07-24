import React, { useState, useRef, useEffect } from 'react';

/**
 * Reusable Virtualized Table Component
 * Avoids DOM bloating by only rendering rows in the current scroll viewport.
 */
const VirtualTable = ({ items = [], rowHeight = 48, viewportHeight = 400, renderHeader, renderRow }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef(null);

  const totalHeight = items.length * rowHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - 2);
  const endIndex = Math.min(items.length - 1, Math.floor((scrollTop + viewportHeight) / rowHeight) + 2);

  const visibleItems = items.slice(startIndex, endIndex + 1);
  const offsetY = startIndex * rowHeight;

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div className="w-full border border-slate-700 bg-slate-800 rounded-xl overflow-hidden shadow-lg">
      {renderHeader && (
        <div className="bg-slate-900 border-b border-slate-700 font-semibold text-slate-300 select-none">
          {renderHeader()}
        </div>
      )}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        style={{ height: viewportHeight, overflowY: 'auto' }}
        className="relative"
      >
        <div style={{ height: totalHeight, width: '100%', position: 'relative' }}>
          <div
            style={{
              transform: `translateY(${offsetY}px)`,
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0
            }}
          >
            {visibleItems.map((item, index) => renderRow(item, startIndex + index))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTable;
