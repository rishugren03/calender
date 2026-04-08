'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Note, DateRange } from '@/types';
import { formatDateKey, formatDateRange } from '@/utils/calendar';

interface NotesPanelProps {
  range: DateRange;
  notes: Note[];
  month: number;
  year: number;
  onAddNote: (dateKey: string, text: string) => void;
  onDeleteNote: (id: string) => void;
  getNotesForMonth: (year: number, month: number) => Note[];
}

export default function NotesPanel({
  range,
  notes,
  month,
  year,
  onAddNote,
  onDeleteNote,
  getNotesForMonth,
}: NotesPanelProps) {
  const [noteText, setNoteText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const monthNotes = getNotesForMonth(year, month);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [noteText]);

  const getDateKey = (): string => {
    if (range.start && range.end) {
      return `range:${formatDateKey(range.start)}:${formatDateKey(range.end)}`;
    }
    if (range.start) {
      return formatDateKey(range.start);
    }
    return `month:${year}-${String(month + 1).padStart(2, '0')}`;
  };

  const getDateLabel = (): string => {
    if (range.start && range.end) {
      return formatDateRange(range.start, range.end);
    }
    if (range.start) {
      return range.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    return 'This month';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(getDateKey(), noteText);
    setNoteText('');
  };

  const formatNoteDate = (dateKey: string): string => {
    if (dateKey.startsWith('range:')) {
      const parts = dateKey.split(':');
      const start = new Date(parts[1] + 'T00:00:00');
      const end = new Date(parts[2] + 'T00:00:00');
      return formatDateRange(start, end);
    }
    if (dateKey.startsWith('month:')) {
      const [y, m] = dateKey.replace('month:', '').split('-');
      return new Date(parseInt(y), parseInt(m) - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
    const d = new Date(dateKey + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="notes-panel">
      <h3 className="notes-title">Notes</h3>

      {/* Selection info */}
      <div className="notes-selection-info">
        <span className="notes-date-label">{getDateLabel()}</span>
        {range.start && (
          <span className="notes-hint">
            {range.end ? 'Range selected' : 'Select end date...'}
          </span>
        )}
      </div>

      {/* Note input */}
      <form className="notes-form" onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          className="notes-textarea"
          placeholder="Write a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          rows={3}
        />
        <button
          className="notes-add-btn"
          type="submit"
          disabled={!noteText.trim()}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Note
        </button>
      </form>

      {/* Lines decoration */}
      <div className="notes-lines">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="notes-line" />
        ))}
      </div>

      {/* Saved notes */}
      <div className="notes-list">
        {monthNotes.length === 0 ? (
          <p className="notes-empty">No notes for this month yet.</p>
        ) : (
          monthNotes.map((note) => (
            <div key={note.id} className="note-card" style={{ borderLeftColor: note.color }}>
              <div className="note-card-header">
                <span className="note-card-date">{formatNoteDate(note.dateKey)}</span>
                <button
                  className="note-delete-btn"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label="Delete note"
                  type="button"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <p className="note-card-text">{note.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
