'use client';

import { useState, useCallback } from 'react';
import { DateRange, SelectionState } from '@/types';
import { isSameDay } from '@/utils/calendar';

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [selectionState, setSelectionState] = useState<SelectionState>('idle');
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const selectDate = useCallback((date: Date) => {
    switch (selectionState) {
      case 'idle':
      case 'range-complete':
        setRange({ start: date, end: null });
        setSelectionState('start-selected');
        break;
      case 'start-selected':
        if (range.start && isSameDay(date, range.start)) {
          // Clicked same date - treat as single day selection
          setRange({ start: date, end: date });
          setSelectionState('range-complete');
        } else if (range.start && date < range.start) {
          // Clicked before start - swap
          setRange({ start: date, end: range.start });
          setSelectionState('range-complete');
        } else {
          setRange((prev) => ({ ...prev, end: date }));
          setSelectionState('range-complete');
        }
        break;
    }
  }, [selectionState, range.start]);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setSelectionState('idle');
    setHoverDate(null);
  }, []);

  const isStart = useCallback((date: Date) => {
    return range.start ? isSameDay(date, range.start) : false;
  }, [range.start]);

  const isEnd = useCallback((date: Date) => {
    return range.end ? isSameDay(date, range.end) : false;
  }, [range.end]);

  const isInRange = useCallback((date: Date) => {
    if (!range.start) return false;

    // During hover preview
    if (selectionState === 'start-selected' && hoverDate) {
      const s = range.start.getTime();
      const h = hoverDate.getTime();
      const d = date.getTime();
      const min = Math.min(s, h);
      const max = Math.max(s, h);
      return d > min && d < max;
    }

    // Completed range
    if (!range.end) return false;
    const d = date.getTime();
    const s = range.start.getTime();
    const e = range.end.getTime();
    return d > Math.min(s, e) && d < Math.max(s, e);
  }, [range, selectionState, hoverDate]);

  const isHoverEnd = useCallback((date: Date) => {
    if (selectionState !== 'start-selected' || !hoverDate) return false;
    return isSameDay(date, hoverDate);
  }, [selectionState, hoverDate]);

  return {
    range,
    selectionState,
    hoverDate,
    selectDate,
    clearRange,
    isStart,
    isEnd,
    isInRange,
    isHoverEnd,
    setHoverDate,
  };
}
