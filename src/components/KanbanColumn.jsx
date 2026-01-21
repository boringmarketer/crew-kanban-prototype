import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Inbox, ArrowRight, Loader, CheckCircle } from 'lucide-react';
import { TaskCard } from './TaskCard';

const columnIcons = {
  inbox: Inbox,
  'up-next': ArrowRight,
  'in-progress': Loader,
  done: CheckCircle,
};

export function KanbanColumn({ column, tasks, onTaskClick }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const Icon = columnIcons[column.id] || Inbox;

  return (
    <div className="flex-shrink-0 w-80">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-full flex flex-col"
      >
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${column.color}15` }}
            >
              <Icon size={16} style={{ color: column.color }} />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-gray-900">{column.title}</h3>
              <p className="text-xs text-gray-400">{tasks.length} tasks</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
              <Plus size={16} className="text-gray-500" />
            </button>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
              <MoreHorizontal size={16} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Drop Zone */}
        <div
          ref={setNodeRef}
          className={`flex-1 rounded-xl p-2 transition-colors min-h-[200px] ${
            isOver ? 'bg-emerald-50 ring-2 ring-emerald-200' : 'bg-gray-50/50'
          }`}
        >
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onClick={() => onTaskClick(task)}
                  isDone={column.id === 'done'}
                />
              ))}
            </div>
          </SortableContext>

          {/* Empty State */}
          {tasks.length === 0 && (
            <div className="h-32 flex flex-col items-center justify-center text-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: `${column.color}10` }}
              >
                <Icon size={18} style={{ color: column.color }} />
              </div>
              <p className="text-xs text-gray-400">No tasks here</p>
              <button className="mt-2 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
                + Add task
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
