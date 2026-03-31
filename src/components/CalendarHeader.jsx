import React from 'react';

const CalendarHeader = ({ monthName, onPrevMonth, onNextMonth }) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <button
        onClick={onPrevMonth}
        className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        &lt;
      </button>
      <h2 className="text-xl font-semibold text-gray-800">{monthName}</h2>
      <button
        onClick={onNextMonth}
        className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        &gt;
      </button>
    </div>
  );
};

export default CalendarHeader;
