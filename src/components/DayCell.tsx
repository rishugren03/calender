'use client';

import React from 'react';
import { DayInfo } from '@/types';

interface DayCellProps {
  dayInfo: DayInfo;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  isHoverEnd: boolean;
  hasNote: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}

export default function DayCell({
  dayInfo,
  isStart,
  isEnd,
  isInRange,
  isHoverEnd,
  hasNote,
  onClick,
  onMouseEnter,
}: DayCellProps) {
  const { day, isCurrentMonth, isToday, isWeekend, holiday } = dayInfo;

  const classNames = [
    'day-cell',
    !isCurrentMonth && 'day-cell--muted',
    isToday && 'day-cell--today',
    isWeekend && 'day-cell--weekend',
    isStart && 'day-cell--start',
    isEnd && 'day-cell--end',
    isInRange && 'day-cell--in-range',
    isHoverEnd && 'day-cell--hover-end',
    holiday && 'day-cell--holiday',
    hasNote && 'day-cell--has-note',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classNames}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      title={holiday || undefined}
      aria-label={`${day}${holiday ? `, ${holiday}` : ''}`}
      type="button"
    >
      <span className="day-number">{day}</span>
      <div className="day-indicators">
        {holiday && <span className="day-dot day-dot--holiday" />}
        {hasNote && <span className="day-dot day-dot--note" />}
      </div>
    </button>
  );
}
