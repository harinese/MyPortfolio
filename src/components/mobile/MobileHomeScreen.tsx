'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  IoTerminal,
  IoDocumentText,
  IoLogoGithub,
  IoLogoLinkedin,
  IoLogoInstagram,
  IoMail,
  IoSparkles,
} from 'react-icons/io5';
import { FaXTwitter } from 'react-icons/fa6';
import { APP_REGISTRY } from '@/components/apps/registry';
import { DOCK_ICONS } from '@/components/apps/icons';
import { useWindowStore } from '@/store/useWindowStore';
import { useTerminalStore } from '@/store/useTerminalStore';
import type { AppId } from '@/types/window';

interface MobileAppTile {
  id: AppId | 'terminal' | 'resume';
  label: string;
  accentBg: string;
  icon: React.ReactNode;
}

const APP_TILES: MobileAppTile[] = [
  {
    id: 'about',
    label: 'About Me',
    accentBg: 'from-sky-500/25 to-blue-600/10 border-sky-400/25 text-sky-300',
    icon: DOCK_ICONS.about,
  },
  {
    id: 'skills',
    label: 'Skills',
    accentBg: 'from-indigo-500/25 to-indigo-600/10 border-indigo-400/25 text-indigo-300',
    icon: DOCK_ICONS.skills,
  },
  {
    id: 'projects',
    label: 'Projects',
    accentBg: 'from-violet-500/25 to-purple-600/10 border-violet-400/25 text-violet-300',
    icon: DOCK_ICONS.projects,
  },
  {
    id: 'certificates',
    label: 'Certificates',
    accentBg: 'from-amber-500/25 to-orange-600/10 border-amber-400/25 text-amber-300',
    icon: DOCK_ICONS.certificates,
  },
  {
    id: 'photo',
    label: 'Photos',
    accentBg: 'from-rose-500/25 to-pink-600/10 border-rose-400/25 text-rose-300',
    icon: DOCK_ICONS.photo,
  },
  {
    id: 'chat',
    label: 'Hari AI',
    accentBg: 'from-cyan-500/25 to-teal-600/10 border-cyan-400/30 text-cyan-300',
    icon: DOCK_ICONS.chat,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    accentBg: 'from-emerald-500/25 to-emerald-700/10 border-emerald-400/30 text-emerald-300',
    icon: <IoTerminal className="w-full h-full" />,
  },
  {
    id: 'resume',
    label: 'Resume.pdf',
    accentBg: 'from-red-500/25 to-rose-700/10 border-red-400/25 text-red-300',
    icon: <IoDocumentText className="w-full h-full" />,
  },
];

const QUICK_LINKS = [
  {
    id: 'mail',
    label: 'Email',
    href: 'mailto:haribabusr78@gmail.com',
    icon: <IoMail className="w-5 h-5 text-rose-300" />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hari-babu-nese-a29b27237/',
    icon: <IoLogoLinkedin className="w-5 h-5 text-blue-400" />,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/harinese/',
    icon: <IoLogoGithub className="w-5 h-5 text-white" />,
  },
  {
    id: 'twitter',
    label: 'X',
    href: 'https://x.com/Hari_Nese',
    icon: <FaXTwitter className="w-4 h-4 text-white/90" />,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/hari.nese/',
    icon: <IoLogoInstagram className="w-5 h-5 text-pink-400" />,
  },
];

/**
 * Mobile launcher home screen with clock widget, app grid, and social quick dock.
 */
export const MobileHomeScreen: React.FC = () => {
  const [clock, setClock] = useState({ time: '', date: '' });
  const windows = useWindowStore((s) => s.windows);
  const openApp = useWindowStore((s) => s.openApp);
  const setCliMode = useTerminalStore((s) => s.setCliMode);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock({
        time: now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
        date: now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        }),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTileTap = (id: MobileAppTile['id']) => {
    if (id === 'terminal') {
      setCliMode(true);
      return;
    }
    if (id === 'resume') {
      window.open("/Hari'sResume.pdf", '_blank');
      return;
    }
    const appDef = APP_REGISTRY.find((app) => app.id === id);
    if (appDef) {
      openApp(appDef.id, appDef.title, appDef.defaultSize, appDef.defaultPosition);
    }
  };

  return (
    <div className="absolute inset-x-0 top-8 bottom-14 z-10 flex flex-col justify-between px-5 py-5 overflow-y-auto select-none">
      {/* Top Clock & Identity Widget */}
      <motion.button
        onClick={() => handleTileTap('about')}
        initial={false}
        whileTap={{ scale: 0.98 }}
        className="w-full text-left p-4 rounded-2xl mac-glass border border-white/15 shadow-lg shadow-black/25 space-y-2 cursor-pointer"
      >
        <div className="flex items-baseline justify-between">
          <span className="text-4xl font-light tracking-tight text-white tabular-nums">
            {clock.time || '00:00'}
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/25 text-[10px] font-medium text-cyan-300">
            <IoSparkles className="w-3 h-3" />
            <span>Portfolio OS</span>
          </span>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-white/60">{clock.date}</p>
          <p className="text-sm font-semibold text-white">Hari Babu S R</p>
          <p className="text-[11px] text-white/55">
            MCA Student &amp; Full-Stack Architect
          </p>
        </div>
      </motion.button>

      {/* App Grid */}
      <div className="grid grid-cols-4 gap-x-3 gap-y-5 my-auto py-4">
        {APP_TILES.map((tile) => {
          const isOpen = windows.some((w) => w.appId === tile.id);
          return (
            <motion.button
              key={tile.id}
              onClick={() => handleTileTap(tile.id)}
              initial={false}
              whileTap={{ scale: 0.88 }}
              className="flex flex-col items-center gap-1.5 cursor-pointer group"
              aria-label={`Open ${tile.label}`}
            >
              <div
                className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${tile.accentBg} border backdrop-blur-md flex items-center justify-center shadow-lg shadow-black/30 transition-transform duration-150 group-active:scale-95`}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  {tile.icon}
                </div>
                {isOpen && (
                  <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400/80" />
                )}
              </div>
              <span className="text-[11px] font-medium text-white/90 text-center leading-tight line-clamp-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                {tile.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Quick Social Dock */}
      <motion.div
        initial={false}
        className="w-full px-3 py-2.5 rounded-2xl mac-glass border border-white/15 flex items-center justify-around shadow-xl shadow-black/30"
      >
        {QUICK_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center active:scale-90 transition-transform duration-150"
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
          </a>
        ))}
      </motion.div>
    </div>
  );
};
