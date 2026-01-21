import { motion } from 'framer-motion';
import {
  Search,
  Command,
  Sun,
  Bell,
  Sparkles,
  LayoutGrid,
  List,
  Calendar,
  Activity,
  ChevronDown,
} from 'lucide-react';

const views = [
  { id: 'board', label: 'Board', icon: LayoutGrid },
  { id: 'list', label: 'List', icon: List },
  { id: 'timeline', label: 'Timeline', icon: Calendar },
  { id: 'activity', label: 'Activity', icon: Activity },
];

export function Header({ currentView, onViewChange, onCommandBarOpen, onBriefingOpen, onCrewToggle, isCrewOpen }) {
  return (
    <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Crew</span>
          </motion.div>

          {/* View Switcher */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            {views.map(view => {
              const Icon = view.icon;
              const isActive = currentView === view.id;
              return (
                <button
                  key={view.id}
                  onClick={() => onViewChange(view.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="viewIndicator"
                      className="absolute inset-0 bg-white rounded-md shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon size={14} className="relative z-10" />
                  <span className="relative z-10 hidden sm:inline">{view.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center - Search */}
        <button
          onClick={onCommandBarOpen}
          className="flex items-center gap-3 px-4 py-2 bg-gray-100 hover:bg-gray-200/70 rounded-xl transition-colors min-w-[300px]"
        >
          <Search size={16} className="text-gray-400" />
          <span className="text-sm text-gray-500">Search or ask your crew...</span>
          <div className="ml-auto flex items-center gap-1 px-1.5 py-0.5 bg-white rounded-md border border-gray-200 text-xs text-gray-500">
            <Command size={10} />
            <span>K</span>
          </div>
        </button>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Briefing Button */}
          <motion.button
            onClick={onBriefingOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-white text-sm font-medium shadow-md shadow-amber-200 hover:shadow-lg hover:shadow-amber-200 transition-shadow"
          >
            <Sun size={16} />
            <span className="hidden sm:inline">Daily Briefing</span>
          </motion.button>

          {/* Notifications */}
          <button className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors">
            <Bell size={18} className="text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {/* Crew Toggle */}
          <button
            onClick={onCrewToggle}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              isCrewOpen
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Sparkles size={14} />
            <span className="hidden sm:inline">Crew</span>
            <ChevronDown size={14} className={`transition-transform ${isCrewOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Avatar */}
          <button className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
            A
          </button>
        </div>
      </div>
    </header>
  );
}
