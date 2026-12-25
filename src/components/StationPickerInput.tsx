import React, { useState, useEffect, useRef } from 'react';
import { Station } from '../types';
import {
  searchAllIndianStations,
  resolveOrCreateIndianStation,
  saveCustomStation
} from '../data/allIndianStations';
import { saveCustomStationInCloud } from '../firebase';
import { MapPin, X, Compass, PlusCircle } from 'lucide-react';

interface StationPickerInputProps {
  id?: string;
  label?: string;
  role: 'FROM' | 'TO';
  station: Station;
  onSelectStation: (station: Station) => void;
  onOpenDirectory?: () => void;
  onOpenAddCustom?: (initialQuery: string) => void;
  compact?: boolean;
  placeholder?: string;
  showHeaderAddButton?: boolean;
}

export const StationPickerInput: React.FC<StationPickerInputProps> = ({
  id,
  label,
  role,
  station,
  onSelectStation,
  onOpenDirectory,
  onOpenAddCustom,
  compact = false,
  placeholder = 'Type city, station name, or code...',
  showHeaderAddButton = false
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isOrigin = role === 'FROM';
  const accentText = isOrigin ? 'text-[#005288]' : 'text-[#F15A24]';
  const selectedRowClass = isOrigin
    ? 'bg-blue-50 border border-blue-200'
    : 'bg-orange-50 border border-orange-200';
  const highlightedRowClass = isOrigin
    ? 'bg-blue-100/70 border border-blue-300'
    : 'bg-orange-100/70 border border-orange-300';
  const codeBadgeClass = isOrigin
    ? 'text-[#005288] bg-blue-100/70 border border-blue-200'
    : 'text-[#F15A24] bg-orange-100/70 border border-orange-200';

  const formattedStation = `${station.name} (${station.code})`;
  const matches = searchAllIndianStations(isEditing ? draftText : '', 25);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [draftText, isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsEditing(false);
        setDraftText('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector(`[data-option-index="${highlightedIndex}"]`);
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, isOpen]);

  const commitStation = (nextStation: Station) => {
    onSelectStation(nextStation);
    setIsOpen(false);
    setIsEditing(false);
    setDraftText('');
    inputRef.current?.blur();
  };

  const resolveAndCommitQuery = (query: string) => {
    const resolved = resolveOrCreateIndianStation(query.trim());
    saveCustomStation(resolved);
    saveCustomStationInCloud(resolved).catch(() => {});
    commitStation(resolved);
  };

  const handleFocus = () => {
    setIsEditing(true);
    setDraftText(formattedStation);
    setIsOpen(true);
    requestAnimationFrame(() => {
      inputRef.current?.select();
    });
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(true);
    setDraftText('');
    setIsOpen(true);
    setHighlightedIndex(0);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setIsEditing(false);
      setDraftText('');
      inputRef.current?.blur();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      if (matches.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % matches.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      if (matches.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + matches.length) % matches.length);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (matches.length > 0) {
        const picked = matches[highlightedIndex] || matches[0];
        commitStation(picked);
      } else if (draftText.trim().length >= 2) {
        resolveAndCommitQuery(draftText);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setIsEditing(true);
    setDraftText(val);
    setIsOpen(true);
  };

  const displayValue = isEditing ? draftText : formattedStation;

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <div className="flex items-center justify-between mb-1">
          <label
            htmlFor={id}
            className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider"
          >
            {label}
          </label>
          {showHeaderAddButton && onOpenAddCustom && (
            <button
              type="button"
              onClick={() => onOpenAddCustom(isEditing ? draftText : '')}
              className={`text-[10px] font-bold hover:underline whitespace-nowrap shrink-0 ${accentText}`}
            >
              + Add Station
            </button>
          )}
        </div>
      )}

      <div className="relative">
        <div
          className={`absolute inset-y-0 left-0 flex items-center pointer-events-none ${accentText} ${
            compact ? 'pl-2.5' : 'pl-3.5'
          }`}
        >
          <MapPin className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        </div>

        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          autoComplete="off"
          value={displayValue}
          onFocus={handleFocus}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288] focus:border-transparent transition ${
            compact ? 'pl-8 pr-8 py-1.5 text-xs' : 'pl-10 pr-9 py-2.5 text-sm'
          }`}
        />

        {(displayValue.length > 0 || !isEditing) && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleClear}
            aria-label={`Clear ${isOrigin ? 'Origin' : 'Destination'} station`}
            title={`Clear ${isOrigin ? 'Origin' : 'Destination'}`}
            className={`absolute inset-y-0 right-0 flex items-center text-slate-400 hover:text-slate-700 transition ${
              compact ? 'pr-2' : 'pr-2.5'
            }`}
          >
            <X className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          ref={listRef}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl max-h-72 overflow-y-auto z-50 p-2 space-y-1 min-w-[260px]"
        >
          <div className="flex items-center justify-between px-2 py-1 border-b border-slate-100 text-[11px] text-slate-500 font-bold">
            <span>{isOrigin ? 'Select Origin Station' : 'Select Destination Station'}</span>
            <span className="text-[10px] font-normal text-slate-400">↑↓ Enter</span>
          </div>

          {matches.length > 0 ? (
            matches.map((item, idx) => {
              const isCurrent = item.code === station.code;
              const isHighlighted = idx === highlightedIndex;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={isCurrent || isHighlighted}
                  data-option-index={idx}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => commitStation(item)}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-xs transition ${
                    isHighlighted
                      ? highlightedRowClass
                      : isCurrent
                      ? selectedRowClass
                      : 'border border-transparent hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 flex items-center gap-1.5 truncate">
                      <span className="truncate">{item.name}</span>
                      {item.platforms && (
                        <span className="text-[10px] text-slate-400 font-normal shrink-0">
                          ({item.platforms} PF)
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {item.city}, {item.state}
                    </div>
                  </div>
                  <span
                    className={`font-mono tabular-nums font-bold px-2 py-0.5 rounded text-xs shrink-0 ${codeBadgeClass}`}
                  >
                    {item.code}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-3 text-center text-xs text-slate-500 space-y-2">
              <p>No listed station matches &ldquo;{draftText.trim()}&rdquo;</p>
              {draftText.trim().length >= 2 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => resolveAndCommitQuery(draftText)}
                    className="px-3 py-1.5 bg-[#005288] text-white rounded-lg text-xs font-bold hover:bg-[#003d66] transition whitespace-nowrap"
                  >
                    Use &ldquo;{draftText.trim().toUpperCase()}&rdquo;
                  </button>
                  {onOpenAddCustom && (
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setIsOpen(false);
                        onOpenAddCustom(draftText.trim());
                      }}
                      className="px-3 py-1.5 bg-[#F15A24] text-white rounded-lg text-xs font-bold hover:bg-[#d84e1d] transition whitespace-nowrap"
                    >
                      + Custom Details
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {(onOpenDirectory || onOpenAddCustom) && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 px-2 text-[11px]">
              {onOpenDirectory ? (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setIsOpen(false);
                    setIsEditing(false);
                    onOpenDirectory();
                  }}
                  className="text-[#005288] font-bold hover:underline flex items-center gap-1 whitespace-nowrap"
                >
                  <Compass className="w-3 h-3" />
                  <span>Browse directory</span>
                </button>
              ) : (
                <span />
              )}
              {onOpenAddCustom && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAddCustom(isEditing ? draftText.trim() : '');
                  }}
                  className="text-[#F15A24] font-bold hover:underline flex items-center gap-1 whitespace-nowrap"
                >
                  <PlusCircle className="w-3 h-3" />
                  <span>Add station</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
