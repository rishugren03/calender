'use client';

import React from 'react';
import DayCell from './DayCell';
import { DayInfo } from '@/types';
import { DAY_NAMES, formatDateKey } from '@/utils/calendar';

interface CalendarGridProps {
  grid: DayInfo[];
  isStart: (date: Date) => boolean;
  isEnd: (date: Date) => boolean;
  isInRange: (date: Date) => boolean;
  isHoverEnd: (date: Date) => boolean;
  hasNotesForDate: (dateKey: string) => boolean;
  onSelectDate: (date: Date) => void;
  onHoverDate: (date: Date | null) => void;
}

export default function CalendarGrid({
  grid,
  isStart,
  isEnd,
  isInRange,
  isHoverEnd,
  hasNotesForDate,
  onSelectDate,
  onHoverDate,
}: CalendarGridProps) {
  return (
    <div className="calendar-grid-container">
      <div className="calendar-grid">
        {/* Day name headers */}
        {DAY_NAMES.map((name, i) => (
          <div
            key={name}
            className={`day-header ${i >= 5 ? 'day-header--weekend' : ''}`}
          >
            {name}
          </div>
        ))}

        {/* Day cells */}
        {grid.map((dayInfo, index) => (
          <DayCell
            key={`${dayInfo.date.toISOString()}-${index}`}
            dayInfo={dayInfo}
            isStart={isStart(dayInfo.date)}
            isEnd={isEnd(dayInfo.date)}
            isInRange={isInRange(dayInfo.date)}
            isHoverEnd={isHoverEnd(dayInfo.date)}
            hasNote={hasNotesForDate(formatDateKey(dayInfo.date))}
            onClick={() => onSelectDate(dayInfo.date)}
            onMouseEnter={() => onHoverDate(dayInfo.date)}
          />
        ))}
      </div>
    </div>
  );
}
