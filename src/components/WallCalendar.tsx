'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroImage from './HeroImage';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import MonthNavigator from './MonthNavigator';
import ThemeToggle from './ThemeToggle';
import { useCalendar } from '@/hooks/useCalendar';
import { useDateRange } from '@/hooks/useDateRange';
import { useNotes } from '@/hooks/useNotes';
import { getSeasonForMonth, SEASON_THEMES } from '@/utils/themes';
import { formatDateKey } from '@/utils/calendar';
import { ThemeMode } from '@/types';

export default function WallCalendar() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [direction, setDirection] = useState<1 | -1>(1);
  const calendar = useCalendar();
  const dateRange = useDateRange();
  const notesHook = useNotes();

  const season = getSeasonForMonth(calendar.month);
  const seasonTheme = SEASON_THEMES[season];

  // Apply theme CSS vars
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.setProperty('--color-accent', seasonTheme.accent);
    root.style.setProperty('--color-accent-light', seasonTheme.accentLight);
    root.style.setProperty('--color-accent-dark', seasonTheme.accentDark);
  }, [theme, seasonTheme]);

  const handlePrevMonth = useCallback(() => {
    setDirection(-1);
    calendar.goToPrevMonth();
    dateRange.clearRange();
  }, [calendar, dateRange]);

  const handleNextMonth = useCallback(() => {
    setDirection(1);
    calendar.goToNextMonth();
    dateRange.clearRange();
  }, [calendar, dateRange]);

  const handleToday = useCallback(() => {
    setDirection(1);
    calendar.goToToday();
    dateRange.clearRange();
  }, [calendar, dateRange]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  // Page flip animation variants
  const pageVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 8 : -8,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -8 : 8,
      opacity: 0,
      scale: 0.96,
    }),
  };

  return (
    <div className="wall-calendar" onMouseLeave={() => dateRange.setHoverDate(null)}>
      {/* Spiral binding decoration */}
      <div className="spiral-binding">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="spiral-ring" />
        ))}
      </div>

      {/* Theme toggle */}
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      {/* Hero Image with page flip */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${calendar.monthName}-${calendar.year}`}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            duration: 0.4,
          }}
          style={{ perspective: '1200px' }}
        >
          <HeroImage
            season={season}
            monthIndex={calendar.month}
            monthName={calendar.monthName}
            year={calendar.year}
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom section */}
      <div className="calendar-bottom">
        {/* Notes panel (left side on desktop) */}
        <NotesPanel
          range={dateRange.range}
          notes={notesHook.notes}
          month={calendar.month}
          year={calendar.year}
          onAddNote={notesHook.addNote}
          onDeleteNote={notesHook.deleteNote}
          getNotesForMonth={notesHook.getNotesForMonth}
        />

        {/* Calendar section (right side on desktop) */}
        <div className="calendar-section">
          <MonthNavigator
            monthName={calendar.monthName}
            year={calendar.year}
            onPrev={handlePrevMonth}
            onNext={handleNextMonth}
            onToday={handleToday}
          />

          {/* Selection info bar */}
          {dateRange.range.start && (
            <motion.div
              className="selection-bar"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <span>
                {dateRange.range.end
                  ? `Selected: ${dateRange.range.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — ${dateRange.range.end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                  : `Start: ${dateRange.range.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} → Click end date`}
              </span>
              <button
                className="clear-btn"
                onClick={dateRange.clearRange}
                type="button"
              >
                Clear
              </button>
            </motion.div>
          )}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`grid-${calendar.monthName}-${calendar.year}`}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <CalendarGrid
                grid={calendar.grid}
                isStart={dateRange.isStart}
                isEnd={dateRange.isEnd}
                isInRange={dateRange.isInRange}
                isHoverEnd={dateRange.isHoverEnd}
                hasNotesForDate={notesHook.hasNotesForDate}
                onSelectDate={dateRange.selectDate}
                onHoverDate={dateRange.setHoverDate}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Paper shadow */}
      <div className="paper-shadow" />
    </div>
  );
}
