'use client';

import React from 'react';
import { motion } from 'motion/react';
import { IoClose } from 'react-icons/io5';
import { APP_REGISTRY } from '@/components/apps/registry';
import { DOCK_ICONS } from '@/components/apps/icons';
import { useWindowStore } from '@/store/useWindowStore';
import { EASE_OUT_EXPO } from '@/lib/animations';
import type { WindowState } from '@/types/window';

interface MobileAppViewProps {
  activeWindow: WindowState;
}

/**
 * Full-screen mobile app container positioned between status bar and 3-button nav bar.
 */
export const MobileAppView: React.FC<MobileAppViewProps> = ({ activeWindow }) => {
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const appDef = APP_REGISTRY.find((a) => a.id === activeWindow.appId);
  if (!appDef) return null;

  const AppComponent = appDef.component;
  const icon = DOCK_ICONS[activeWindow.appId];

  return (
    <motion.div
      key={activeWindow.id}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 24 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className="fixed inset-x-0 top-8 bottom-14 z-40 flex flex-col bg-[hsl(225_12%_9%/0.96)] backdrop-blur-2xl border-t border-white/[0.06]"
    >
      {/* Mobile App Top Bar */}
      <div className="h-11 px-4 flex items-center justify-between bg-white/[0.04] border-b border-white/[0.08] shrink-0 select-none">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-5 h-5 text-white/85 shrink-0">{icon}</div>
          <span className="text-xs font-semibold text-white/90 truncate">
            {activeWindow.title}
          </span>
        </div>

        <button
          onClick={() => closeWindow(activeWindow.id)}
          className="w-7 h-7 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/70 active:scale-90 transition-transform cursor-pointer"
          aria-label={`Close ${activeWindow.title}`}
        >
          <IoClose className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable App Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 overscroll-contain">
        <AppComponent />
      </div>
    </motion.div>
  );
};
