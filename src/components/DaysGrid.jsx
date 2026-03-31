import React from 'react';
import { getDaysInMonth, getStartDayOfMonth, getWeekdayNames } from '../utils/calendarUtils';

const DaysGrid = ({ year, monthIndex, today }) => {
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const startDay = getStartDayOfMonth(year, monthIndex); // 0 = Sunday, 1 = Monday, etc.
  const weekdayNames = getWeekdayNames();

  const totalDays = [...Array(startDay).fill(null), ...daysInMonth];

  const isToday = (day) => {
    return (
      today.getFullYear() === year &&
      today.getMonth() === monthIndex &&
      today.getDate() === day
    );
  };

  return (
    <div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-500 mb-2">
        {weekdayNames.map((name, index) => (
          <div key={index}>{name.substring(0, 3)}</div> // Display first 3 letters of weekday
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {totalDays.map((day, index) => (
          <div
            key={index}
            className={`p-2 text-center rounded-md text-gray-700
              ${day ? 'cursor-pointer hover:bg-gray-100' : 'text-gray-400'}
              ${isToday(day) ? 'bg-blue-500 text-white font-bold' : ''}
            `}
          >
            {day || ''}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DaysGrid;
