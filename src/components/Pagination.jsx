import React from 'react';

export default function Pagination({ offset, limit, nextOffset, onChange }) {
  const isPrevDisabled = offset === 0;
  const isNextDisabled = !nextOffset || nextOffset === offset;

  return (
    <div className="flex items-center gap-3 mt-4">
      <button
        className={`px-3 py-1 rounded ${isPrevDisabled ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}`}
        disabled={isPrevDisabled}
        onClick={() => onChange(Math.max(0, offset - limit))}
      >
        Prev
      </button>

      <button
        className={`px-3 py-1 rounded ${isNextDisabled ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}`}
        disabled={isNextDisabled}
        onClick={() => onChange(nextOffset ?? offset)}
      >
        Next
      </button>

      <span className="text-sm text-gray-600">Offset: {offset}</span>
    </div>
  );
}
