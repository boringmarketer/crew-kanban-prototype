import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, X, Sparkles } from 'lucide-react';
import { AgentAvatar } from './AgentAvatar';
import { agents } from '../data/mockData';

function AgentCard({ agent, isExpanded, onToggle }) {
  const hasAction = agent.status !== 'idle';

  return (
    <motion.div
      layout
      className={`rounded-xl border transition-colors ${
        isExpanded
          ? 'bg-white border-gray-200 shadow-sm'
          : 'bg-white/60 border-transparent hover:border-gray-200 hover:bg-white'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full p-3 flex items-start gap-3 text-left"
      >
        <AgentAvatar agent={agent} showStatus />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-gray-900">{agent.name}</span>
            {agent.pendingCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-amber-100 text-amber-700">
                {agent.pendingCount} pending
              </span>
            )}
            {agent.status === 'active' && (
              <span className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-emerald-100 text-emerald-700">
                <span className="w-1 h-1 rounded-full bg-emerald-500 agent-active" />
                Active
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{agent.role}</p>
        </div>

        <motion.div
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight size={16} className="text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && hasAction && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3">
              <div className="ml-12 p-3 rounded-lg bg-gray-50 border border-gray-100">
                <p className="text-sm text-gray-700 leading-relaxed">
                  "{agent.lastAction}"
                </p>
                <p className="text-xs text-gray-400 mt-1.5">{agent.actionTime}</p>

                <div className="flex gap-2 mt-3">
                  <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-black text-white hover:bg-gray-800 transition-colors">
                    View Details
                  </button>
                  <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function CrewPanel({ isOpen, onClose }) {
  const [expandedAgent, setExpandedAgent] = useState('scout');

  const activeAgents = agents.filter(a => a.status !== 'idle');
  const idleAgents = agents.filter(a => a.status === 'idle');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="h-full bg-gray-50/80 backdrop-blur-sm border-l border-gray-200 overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 bg-white/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-gray-900">Your Crew</h2>
                  <p className="text-xs text-gray-500">{activeAgents.length} active</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-200/50 transition-colors"
              >
                <X size={16} className="text-gray-500" />
              </button>
            </div>
          </div>

          {/* Agent List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {/* Active Section */}
            {activeAgents.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-2 mb-2">
                  Working
                </p>
                <div className="space-y-2">
                  {activeAgents.map(agent => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      isExpanded={expandedAgent === agent.id}
                      onToggle={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Idle Section */}
            {idleAgents.length > 0 && (
              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-2 mb-2">
                  Standing By
                </p>
                <div className="space-y-2">
                  {idleAgents.map(agent => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      isExpanded={expandedAgent === agent.id}
                      onToggle={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-200 bg-white/50">
            <button className="w-full py-2.5 px-4 rounded-xl bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
              <Sparkles size={14} />
              Talk to Crew
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
