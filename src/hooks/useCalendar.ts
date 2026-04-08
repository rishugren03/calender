'use client';

import { useState, useCallback } from 'react';
import { getMonthGrid, MONTH_NAMES } from '@/utils/calendar';
import { getHolidaysForMonth } from '@/utils/holidays';
import { DayInfo } from '@/types';

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const grid = getMonthGrid(year, month);
  const holidays = getHolidaysForMonth(year, month);

  // Attach holidays to grid
  const gridWithHolidays: DayInfo[] = grid.map((dayInfo) => {
    if (dayInfo.isCurrentMonth && holidays.has(dayInfo.day)) {
      return { ...dayInfo, holiday: holidays.get(dayInfo.day) };
    }
    return dayInfo;
  });

  const monthName = MONTH_NAMES[month];

  const goToPrevMonth = useCallback(() => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  }, [month]);

  const goToNextMonth = useCallback(() => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  }, [month]);

  const goToToday = useCallback(() => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }, []);

  return {
    year,
    month,
    monthName,
    grid: gridWithHolidays,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  };
}
