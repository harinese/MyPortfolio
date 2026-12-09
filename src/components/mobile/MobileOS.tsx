'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useWindowStore } from '@/store/useWindowStore';
import { MobileStatusBar } from './MobileStatusBar';
import { MobileHomeScreen } from './MobileHomeScreen';
import { MobileAppView } from './MobileAppView';
import { MobileRecentsView } from './MobileRecentsView';
import { MobileNavBar } from './MobileNavBar';

/**
 * Root mobile operating system shell rendered on phone-sized viewports (< 768px).
 */
export const MobileOS: React.FC = () => {
  const windows = useWindowStore((s) => s.windows);
  const [isRecentsOpen, setIsRecentsOpen] = useState(false);

  const visibleWindows = windows.filter((w) => !w.isMinimized);
  const activeWindow =
    visibleWindows.length > 0
      ? visibleWindows.reduce((top, cur) => (cur.zIndex > top.zIndex ? cur : top))
      : null;

  return (
    <>
      <MobileStatusBar />

      {/* Home Screen (always rendered underneath active apps) */}
      <MobileHomeScreen />

      {/* Full-screen Active App */}
      <AnimatePresence mode="wait">
        {activeWindow && !isRecentsOpen && (
          <MobileAppView key={activeWindow.id} activeWindow={activeWindow} />
        )}
      </AnimatePresence>

      {/* Recent Apps Task Switcher */}
      <AnimatePresence>
        {isRecentsOpen && (
          <MobileRecentsView onCloseRecents={() => setIsRecentsOpen(false)} />
        )}
      </AnimatePresence>

      {/* 3-Button Mobile Navigation Bar */}
      <MobileNavBar
        activeWindow={activeWindow}
        isRecentsOpen={isRecentsOpen}
        onToggleRecents={() => setIsRecentsOpen((prev) => !prev)}
        onOpenRecents={() => setIsRecentsOpen(true)}
        onCloseRecents={() => setIsRecentsOpen(false)}
      />
    </>
  );
};
