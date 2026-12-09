'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IoClose, IoLayersOutline, IoTrashOutline } from 'react-icons/io5';
import { DOCK_ICONS } from '@/components/apps/icons';
import { useWindowStore } from '@/store/useWindowStore';
import { EASE_OUT_EXPO } from '@/lib/animations';
import type { AppId } from '@/types/window';

const APP_SUBTITLES: Record<AppId, string> = {
  about: 'Bio, education & social links',
  skills: 'Languages, frameworks & tools',
  projects: 'Flagship, freelance & enterprise apps',
  certificates: 'Hackathons & verified credentials',
  photo: 'Developer portrait gallery',
  chat: 'Enterprise RAG portfolio assistant',
};

interface MobileRecentsViewProps {
  onCloseRecents: () => void;
}

/**
 * Mobile task switcher showing all open apps with individual close and clear-all controls.
 */
export const MobileRecentsView: React.FC<MobileRecentsViewProps> = ({ onCloseRecents }) => {
  const windows = useWindowStore((s) => s.windows);
  const restoreWindow = useWindowStore((s) => s.restoreWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const closeAllWindows = useWindowStore((s) => s.closeAllWindows);

  const sortedWindows = [...windows].sort((a, b) => b.zIndex - a.zIndex);

  const handleSelectApp = (id: string) => {
    restoreWindow(id);
    onCloseRecents();
  };

  const handleClearAll = () => {
    closeAllWindows();
    onCloseRecents();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
      className="fixed inset-x-0 top-8 bottom-14 z-[45] bg-black/80 backdrop-blur-2xl flex flex-col px-4 py-4 select-none"
      onClick={onCloseRecents}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between mb-4 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          <IoLayersOutline className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold text-white">Recent Apps</h2>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium text-white/70 tabular-nums">
            {sortedWindows.length}
          </span>
        </div>

        {sortedWindows.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-[11px] font-medium text-white/85 active:scale-95 transition-transform cursor-pointer"
          >
            <IoTrashOutline className="w-3.5 h-3.5 text-rose-400" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* App Cards List */}
      {sortedWindows.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/40">
            <IoLayersOutline className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-white/80">No recent apps</p>
            <p className="text-xs text-white/45">
              Open an app from the home screen to see it here.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="flex-1 overflow-y-auto space-y-3 pb-2"
          onClick={(e) => e.stopPropagation()}
        >
          <AnimatePresence initial={false}>
            {sortedWindows.map((win) => (
              <motion.div
                key={win.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, x: 80, scale: 0.9 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                onClick={() => handleSelectApp(win.id)}
                className="p-4 rounded-2xl mac-glass border border-white/15 flex items-center justify-between gap-3 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/90 shrink-0">
                    <div className="w-6 h-6">{DOCK_ICONS[win.appId]}</div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {win.title}
                    </p>
                    <p className="text-[11px] text-white/50 truncate">
                      {APP_SUBTITLES[win.appId]}
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeWindow(win.id);
                  }}
                  className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/70 hover:text-white active:scale-90 transition-all shrink-0 cursor-pointer"
                  aria-label={`Close ${win.title}`}
                >
                  <IoClose className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};
