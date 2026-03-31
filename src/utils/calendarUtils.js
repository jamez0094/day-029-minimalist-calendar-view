export const getDaysInMonth = (year, monthIndex) => {
  // MonthIndex is 0-based (0 for January, 11 for December)
  // Date(year, monthIndex + 1, 0) gives the last day of the current month.
  // Example: new Date(2023, 1, 0) gives Jan 31, 2023
  const date = new Date(year, monthIndex + 1, 0);
  const numDays = date.getDate();
  return Array.from({ length: numDays }, (_, i) => i + 1);
};

export const getStartDayOfMonth = (year, monthIndex) => {
  // Returns the day of the week (0-6) for the first day of the month.
  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const date = new Date(year, monthIndex, 1);
  return date.getDay();
};

export const getWeekdayNames = () => {
  return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
};

export const getMonthName = (monthIndex) => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return monthNames[monthIndex];
};
