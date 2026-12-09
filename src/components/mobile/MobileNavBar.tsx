'use client';

import React from 'react';
import {
  IoCaretBackOutline,
  IoEllipseOutline,
  IoSquareOutline,
} from 'react-icons/io5';
import { useWindowStore } from '@/store/useWindowStore';
import { useTerminalStore } from '@/store/useTerminalStore';
import type { WindowState } from '@/types/window';

interface MobileNavBarProps {
  activeWindow: WindowState | null;
  isRecentsOpen: boolean;
  onToggleRecents: () => void;
  onOpenRecents: () => void;
  onCloseRecents: () => void;
}

/**
 * Android-style 3-button bottom navigation bar (Back, Home, Recents).
 */
export const MobileNavBar: React.FC<MobileNavBarProps> = ({
  activeWindow,
  isRecentsOpen,
  onToggleRecents,
  onOpenRecents,
  onCloseRecents,
}) => {
  const windows = useWindowStore((s) => s.windows);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeAll = useWindowStore((s) => s.minimizeAll);
  const isCliMode = useTerminalStore((s) => s.isCliMode);
  const setCliMode = useTerminalStore((s) => s.setCliMode);

  const handleBack = () => {
    if (isCliMode) {
      setCliMode(false);
      return;
    }
    if (isRecentsOpen) {
      onCloseRecents();
      return;
    }
    if (activeWindow) {
      closeWindow(activeWindow.id);
    }
  };

  const handleHome = () => {
    if (isCliMode) {
      setCliMode(false);
    }
    onCloseRecents();
    minimizeAll();
  };

  const handleRecents = () => {
    if (isCliMode) {
      setCliMode(false);
      onOpenRecents();
      return;
    }
    onToggleRecents();
  };

  const canGoBack = isCliMode || isRecentsOpen || Boolean(activeWindow);

  return (
    <nav
      aria-label="Mobile navigation bar"
      className="fixed bottom-0 left-0 right-0 h-14 z-[210] bg-black/80 backdrop-blur-2xl border-t border-white/10 flex items-center justify-around px-6 select-none"
    >
      {/* Back Button */}
      <button
        onClick={handleBack}
        className={`flex items-center justify-center w-14 h-10 rounded-full transition-all active:scale-90 cursor-pointer ${
          canGoBack ? 'text-white/90 hover:bg-white/10' : 'text-white/35'
        }`}
        aria-label="Back"
        title="Back (close active view)"
      >
        <IoCaretBackOutline className="w-5 h-5" />
      </button>

      {/* Home Button */}
      <button
        onClick={handleHome}
        className="flex items-center justify-center w-14 h-10 rounded-full text-white/90 hover:bg-white/10 transition-all active:scale-90 cursor-pointer"
        aria-label="Home"
        title="Home screen"
      >
        <IoEllipseOutline className="w-5 h-5 stroke-[2.2]" />
      </button>

      {/* Recents / App Switcher Button */}
      <button
        onClick={handleRecents}
        className={`relative flex items-center justify-center w-14 h-10 rounded-full transition-all active:scale-90 cursor-pointer ${
          isRecentsOpen
            ? 'text-cyan-400 bg-white/10'
            : 'text-white/90 hover:bg-white/10'
        }`}
        aria-label="Recent Apps"
        title="Recent Apps"
      >
        <IoSquareOutline className="w-4 h-4 stroke-[2.2]" />
        {windows.length > 0 && (
          <span className="absolute top-1.5 right-3 min-w-[14px] h-[14px] px-1 rounded-full bg-cyan-500 text-[9px] font-bold text-black flex items-center justify-center tabular-nums">
            {windows.length}
          </span>
        )}
      </button>
    </nav>
  );
};
