import { useState, useEffect } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { KanbanColumn } from './components/KanbanColumn';
import { CrewPanel } from './components/CrewPanel';
import { DailyBriefing } from './components/DailyBriefing';
import { CommandBar } from './components/CommandBar';
import { columns, tasks as initialTasks } from './data/mockData';

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [currentView, setCurrentView] = useState('board');
  const [isCrewOpen, setIsCrewOpen] = useState(true);
  const [isBriefingOpen, setIsBriefingOpen] = useState(false);
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  // Keyboard shortcut for command bar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandBarOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Show briefing on first load (simulating morning)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBriefingOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeTask = tasks.find(t => t.id === active.id);
    if (!activeTask) return;

    // If dropped on a column
    if (columns.find(c => c.id === over.id)) {
      setTasks(tasks.map(t =>
        t.id === active.id ? { ...t, column: over.id } : t
      ));
    }
    // If dropped on another task (reordering)
    else if (active.id !== over.id) {
      const overTask = tasks.find(t => t.id === over.id);
      if (overTask && activeTask.column === overTask.column) {
        const oldIndex = tasks.findIndex(t => t.id === active.id);
        const newIndex = tasks.findIndex(t => t.id === over.id);
        setTasks(arrayMove(tasks, oldIndex, newIndex));
      } else if (overTask) {
        // Move to different column at specific position
        setTasks(tasks.map(t =>
          t.id === active.id ? { ...t, column: overTask.column } : t
        ));
      }
    }
  };

  const getTasksForColumn = (columnId) => {
    return tasks.filter(t => t.column === columnId);
  };

  return (
    <div className="min-h-screen bg-background bg-dot-grid">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onCommandBarOpen={() => setIsCommandBarOpen(true)}
        onBriefingOpen={() => setIsBriefingOpen(true)}
        onCrewToggle={() => setIsCrewOpen(!isCrewOpen)}
        isCrewOpen={isCrewOpen}
      />

      <div className="flex h-[calc(100vh-64px)]">
        {/* Main Board */}
        <main className="flex-1 overflow-x-auto">
          <div className="p-6">
            {/* Board Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">Product Launch</h1>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-emerald-100 text-emerald-700">
                  On Track
                </span>
              </div>
              <p className="text-sm text-gray-500">
                8 tasks remaining · 4 completed this week
              </p>
            </motion.div>

            {/* Kanban Board */}
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <div className="flex gap-6">
                {columns.map((column, index) => (
                  <motion.div
                    key={column.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <KanbanColumn
                      column={column}
                      tasks={getTasksForColumn(column.id)}
                      onTaskClick={setSelectedTask}
                    />
                  </motion.div>
                ))}
              </div>
            </DndContext>
          </div>
        </main>

        {/* Crew Panel */}
        <CrewPanel
          isOpen={isCrewOpen}
          onClose={() => setIsCrewOpen(false)}
        />
      </div>

      {/* Daily Briefing Modal */}
      <DailyBriefing
        isOpen={isBriefingOpen}
        onClose={() => setIsBriefingOpen(false)}
      />

      {/* Command Bar */}
      <CommandBar
        isOpen={isCommandBarOpen}
        onClose={() => setIsCommandBarOpen(false)}
      />
    </div>
  );
}

export default App;
