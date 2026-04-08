'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MonthNavigatorProps {
  monthName: string;
  year: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function MonthNavigator({
  monthName,
  year,
  onPrev,
  onNext,
  onToday,
}: MonthNavigatorProps) {
  return (
    <div className="month-navigator">
      <button
        className="nav-btn"
        onClick={onPrev}
        aria-label="Previous month"
        type="button"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <motion.div
        className="month-title-wrapper"
        key={`${monthName}-${year}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <h2 className="month-title">
          {monthName} <span className="month-year">{year}</span>
        </h2>
      </motion.div>

      <button
        className="nav-btn"
        onClick={onNext}
        aria-label="Next month"
        type="button"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <button
        className="nav-btn nav-btn--today"
        onClick={onToday}
        type="button"
      >
        Today
      </button>
    </div>
  );
}
