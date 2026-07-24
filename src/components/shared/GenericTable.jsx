import React from 'react';
import { FaChevronUp, FaChevronDown, FaSearch } from 'react-icons/fa';
import Pagination from '../Pagination';
import EmptyState from '../EmptyState';
import SkeletonLoader from '../SkeletonLoader';

/**
 * Reusable Universal Table component supporting sorting, searching, and pagination
 */
const GenericTable = ({
  columns = [],
  data = [],
  isLoading = false,
  emptyTitle = 'No Records Found',
  emptyDescription = 'There is no data to display in this list.',
  sortField,
  sortDirection,
  onSort,
  onRowClick,
  // Pagination config
  currentPage,
  totalPages,
  onPageChange
}) => {

  const renderSortIcon = (colKey) => {
    if (!onSort || sortField !== colKey) return null;
    return sortDirection === 'asc' ? (
      <FaChevronUp className="text-primary-500" size={8} />
    ) : (
      <FaChevronDown className="text-primary-500" size={8} />
    );
  };

  if (isLoading) {
    return <SkeletonLoader type="table" count={5} />;
  }

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="bg-white border border-secondary-200/60 rounded-2xl shadow-xs overflow-hidden flex flex-col justify-between">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-secondary-100 bg-secondary-50/50 text-secondary-455 font-bold font-display uppercase tracking-wider">
              {columns.map((col) => {
                const isSortable = col.sortable && onSort;
                return (
                  <th
                    key={col.key}
                    onClick={() => isSortable && onSort(col.key)}
                    className={`px-6 py-4 ${isSortable ? 'cursor-pointer hover:bg-secondary-100/50 select-none' : ''}`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span>{col.header}</span>
                      {isSortable && renderSortIcon(col.key)}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary-100 text-secondary-600 font-semibold">
            {data.map((item, rowIdx) => (
              <tr
                key={item.id || rowIdx}
                onClick={() => onRowClick && onRowClick(item)}
                className={`transition-colors ${onRowClick ? 'cursor-pointer hover:bg-secondary-50/50' : 'hover:bg-secondary-50/30'}`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    {col.render ? col.render(item) : item[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination component integrations */}
      {currentPage && totalPages && onPageChange && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default GenericTable;
