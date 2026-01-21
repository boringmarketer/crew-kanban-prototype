import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight, Sparkles, Plus, Calendar, Users } from 'lucide-react';
import { AgentAvatar } from './AgentAvatar';
import { agents } from '../data/mockData';

const suggestions = [
  { type: 'agent', text: 'Ask Scout to research payment processors', agent: 'scout' },
  { type: 'agent', text: 'Have Sorter prioritize my week', agent: 'sorter' },
  { type: 'agent', text: 'Get Scribe to summarize the API thread', agent: 'scribe' },
  { type: 'action', text: 'Create new task', icon: Plus },
  { type: 'action', text: 'View today\'s schedule', icon: Calendar },
  { type: 'action', text: 'See team activity', icon: Users },
];

export function CommandBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const filteredSuggestions = query
    ? suggestions.filter(s => s.text.toLowerCase().includes(query.toLowerCase()))
    : suggestions;

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, filteredSuggestions.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filteredSuggestions[selectedIndex]) {
        e.preventDefault();
        // Handle selection
        onClose();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredSuggestions, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />

          {/* Command Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed left-1/2 top-[20%] -translate-x-1/2 w-[560px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-200"
          >
            {/* Input */}
            <div className="flex items-center gap-3 p-4 border-b border-gray-100">
              <Search size={20} className="text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask your crew, create a task, or search..."
                className="flex-1 text-sm text-gray-900 placeholder-gray-400 outline-none"
              />
              <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 text-xs text-gray-500">
                <Command size={12} />
                <span>K</span>
              </div>
            </div>

            {/* Suggestions */}
            <div className="max-h-80 overflow-y-auto p-2">
              {/* Agent Commands Section */}
              <div className="mb-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-3 py-2">
                  Crew Commands
                </p>
                {filteredSuggestions
                  .filter(s => s.type === 'agent')
                  .map((suggestion, index) => {
                    const agent = agents.find(a => a.id === suggestion.agent);
                    const globalIndex = filteredSuggestions.indexOf(suggestion);
                    return (
                      <motion.button
                        key={suggestion.text}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                          selectedIndex === globalIndex
                            ? 'bg-gray-100'
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={onClose}
                      >
                        <AgentAvatar agent={agent} size="sm" />
                        <span className="flex-1 text-sm text-gray-700">{suggestion.text}</span>
                        <ArrowRight size={14} className="text-gray-400" />
                      </motion.button>
                    );
                  })}
              </div>

              {/* Quick Actions Section */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-3 py-2">
                  Quick Actions
                </p>
                {filteredSuggestions
                  .filter(s => s.type === 'action')
                  .map((suggestion, index) => {
                    const Icon = suggestion.icon;
                    const globalIndex = filteredSuggestions.indexOf(suggestion);
                    return (
                      <motion.button
                        key={suggestion.text}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index + 3) * 0.03 }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                          selectedIndex === globalIndex
                            ? 'bg-gray-100'
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={onClose}
                      >
                        <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Icon size={14} className="text-gray-600" />
                        </div>
                        <span className="flex-1 text-sm text-gray-700">{suggestion.text}</span>
                        <ArrowRight size={14} className="text-gray-400" />
                      </motion.button>
                    );
                  })}
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 text-[10px]">↑</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 text-[10px]">↓</kbd>
                  to navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-gray-200 text-[10px]">↵</kbd>
                  to select
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Sparkles size={12} />
                <span>Powered by your Crew</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
