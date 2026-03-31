import React, { useState } from 'react';
import CalendarHeader from './CalendarHeader';
import DaysGrid from './DaysGrid';
import { getMonthName } from '../utils/calendarUtils';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date()); // State to hold the currently displayed month/year

  const handlePrevMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate.getFullYear(), prevDate.getMonth() - 1, 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate.getFullYear(), prevDate.getMonth() + 1, 1);
      return newDate;
    });
  };

  const year = currentDate.getFullYear();
  const monthIndex = currentDate.getMonth();
  const today = new Date();

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 w-96 max-w-full">
      <CalendarHeader
        monthName={`${getMonthName(monthIndex)} ${year}`}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
      />
      <DaysGrid
        year={year}
        monthIndex={monthIndex}
        today={today}
      />
    </div>
  );
};

export default Calendar;
