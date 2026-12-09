'use client';

import React, { useState, useEffect } from 'react';
import { IoWifi, IoCellular, IoBatteryFull, IoTerminal } from 'react-icons/io5';
import { useTerminalStore } from '@/store/useTerminalStore';

/**
 * Top system status bar rendered in mobile OS mode.
 */
export const MobileStatusBar: React.FC = () => {
  const [time, setTime] = useState('');
  const isCliMode = useTerminalStore((s) => s.isCliMode);
  const toggleCliMode = useTerminalStore((s) => s.toggleCliMode);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 h-8 z-50 px-4 flex items-center justify-between bg-black/55 backdrop-blur-xl border-b border-white/[0.06] text-[11px] font-medium text-white/90 select-none">
      <div className="flex items-center gap-2">
        <span className="font-semibold tracking-tight tabular-nums">{time || '00:00'}</span>
        <span className="text-[10px] text-white/45 font-medium">Hari OS</span>
      </div>

      <div className="flex items-center gap-2.5 text-white/80">
        <button
          onClick={toggleCliMode}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-mono transition-colors cursor-pointer ${
            isCliMode
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              : 'bg-white/[0.06] border-white/10 text-white/75 active:bg-white/15'
          }`}
          aria-label="Toggle CLI Terminal"
        >
          <IoTerminal className="w-2.5 h-2.5 text-emerald-400" />
          <span>CLI</span>
        </button>
        <IoCellular className="w-3.5 h-3.5" />
        <IoWifi className="w-3.5 h-3.5" />
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-white/65 tabular-nums">100%</span>
          <IoBatteryFull className="w-4 h-4 text-emerald-400" />
        </div>
      </div>
    </header>
  );
};
