import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, ArrowRight, AlertTriangle, Sparkles } from 'lucide-react';
import { AgentAvatar } from './AgentAvatar';
import { agents, dailyBriefing } from '../data/mockData';

export function DailyBriefing({ isOpen, onClose }) {
  if (!isOpen) return null;

  const briefing = dailyBriefing;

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
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[560px] md:max-h-[85vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative p-6 pb-4 bg-gradient-to-b from-amber-50 to-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center shadow-lg shadow-amber-200">
                  <Sun size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{briefing.greeting}</h1>
                  <p className="text-sm text-gray-500">{briefing.date}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                  <p className="text-2xl font-bold text-gray-900">{briefing.stats.inProgress}</p>
                  <p className="text-xs text-gray-500 mt-0.5">In Progress</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-amber-200 shadow-sm">
                  <p className="text-2xl font-bold text-amber-600">{briefing.stats.dueToday}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Due Today</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-red-200 shadow-sm">
                  <p className="text-2xl font-bold text-red-500">{briefing.stats.blocked}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Blocked</p>
                </div>
              </div>
            </div>

            {/* Agent Insights */}
            <div className="flex-1 overflow-y-auto p-6 pt-2 space-y-4">
              {briefing.agentInsights.map((insight, index) => {
                const agent = agents.find(a => a.id === insight.agent);
                return (
                  <motion.div
                    key={insight.agent}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-3"
                  >
                    <AgentAvatar agent={agent} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: agent.color }}>
                        {insight.title}
                      </p>

                      {insight.items && (
                        <ul className="mt-2 space-y-1.5">
                          {insight.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {insight.summary && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-900 font-medium">{insight.summary}</p>
                          {insight.reason && (
                            <p className="text-xs text-gray-500 mt-1">{insight.reason}</p>
                          )}
                        </div>
                      )}

                      {insight.message && (
                        <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                          "{insight.message}"
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 px-4 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                  Start Day
                  <ArrowRight size={16} />
                </button>
                <button className="py-3 px-4 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Adjust Priorities
                </button>
                <button className="py-3 px-4 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Sparkles size={14} />
                  Talk to Crew
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
