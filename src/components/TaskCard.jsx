import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Calendar,
  CheckCircle2,
  Circle,
  ChevronDown,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { AgentAvatar } from './AgentAvatar';
import { agents } from '../data/mockData';

const priorityStyles = {
  urgent: 'border-l-red-500 border-l-4',
  high: 'border-l-amber-500 border-l-4',
  medium: 'border-l-blue-500 border-l-4',
  low: 'border-l-gray-300 border-l-4',
};

const tagColors = {
  bug: 'bg-red-50 text-red-700',
  urgent: 'bg-red-50 text-red-700',
  infrastructure: 'bg-purple-50 text-purple-700',
  backend: 'bg-blue-50 text-blue-700',
  content: 'bg-emerald-50 text-emerald-700',
  marketing: 'bg-pink-50 text-pink-700',
  feature: 'bg-indigo-50 text-indigo-700',
  ux: 'bg-amber-50 text-amber-700',
  docs: 'bg-gray-100 text-gray-700',
  design: 'bg-violet-50 text-violet-700',
  performance: 'bg-cyan-50 text-cyan-700',
  'tech-debt': 'bg-orange-50 text-orange-700',
  payments: 'bg-emerald-50 text-emerald-700',
};

export function TaskCard({ task, onClick, isDone = false }) {
  const [showSuggestion, setShowSuggestion] = useState(true);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const agent = task.agentSuggestion
    ? agents.find(a => a.id === task.agentSuggestion.agent)
    : null;

  const completedSubtasks = task.subtasks?.filter(s => s.done).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`
        bg-white rounded-xl border border-gray-200 shadow-sm
        cursor-grab active:cursor-grabbing
        transition-shadow hover:shadow-md
        ${priorityStyles[task.priority] || ''}
        ${isDone ? 'opacity-70' : ''}
      `}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-medium text-sm leading-snug ${isDone ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          {isDone && (
            <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
          )}
        </div>

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {task.tags.map(tag => (
              <span
                key={tag}
                className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${tagColors[tag] || 'bg-gray-100 text-gray-600'}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Subtasks Progress */}
        {totalSubtasks > 0 && (
          <div className="mt-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
              <span className="text-[10px] font-medium text-gray-500">
                {completedSubtasks}/{totalSubtasks}
              </span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-3">
          {task.dueDate ? (
            <div className={`flex items-center gap-1 text-xs ${
              task.dueDate === 'Today' || task.dueDate === 'Tomorrow'
                ? 'text-amber-600 font-medium'
                : 'text-gray-500'
            }`}>
              {task.dueDate === 'Today' ? (
                <AlertTriangle size={12} />
              ) : (
                <Calendar size={12} />
              )}
              <span>{task.dueDate}</span>
            </div>
          ) : task.completedAt ? (
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={12} />
              <span>Completed {task.completedAt}</span>
            </div>
          ) : (
            <div />
          )}

          {agent && showSuggestion && (
            <div className="flex items-center gap-1">
              <AgentAvatar agent={agent} size="sm" />
            </div>
          )}
        </div>
      </div>

      {/* Agent Suggestion */}
      <AnimatePresence>
        {agent && showSuggestion && !isDone && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gray-100"
          >
            <div
              className="p-3 m-2 rounded-lg"
              style={{ backgroundColor: `${agent.color}08` }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start gap-2">
                <AgentAvatar agent={agent} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium" style={{ color: agent.color }}>
                    {agent.name} suggests:
                  </p>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {task.agentSuggestion.message}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-3 ml-9">
                {task.agentSuggestion.actions.map((action, i) => (
                  <button
                    key={action}
                    className={`px-2.5 py-1 text-[10px] font-medium rounded-full transition-colors ${
                      i === 0
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      if (action === 'Dismiss' || action === 'Not now') {
                        setShowSuggestion(false);
                      }
                    }}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
