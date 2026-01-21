import { motion } from 'framer-motion';
import {
  Binoculars,
  Folders,
  PenTool,
  Trophy,
  Shield
} from 'lucide-react';

const iconMap = {
  binoculars: Binoculars,
  folders: Folders,
  'pen-tool': PenTool,
  trophy: Trophy,
  shield: Shield,
};

export function AgentAvatar({ agent, size = 'md', showStatus = false, isThinking = false }) {
  const Icon = iconMap[agent.avatar] || Binoculars;

  const sizes = {
    sm: { container: 'w-7 h-7', icon: 14 },
    md: { container: 'w-9 h-9', icon: 18 },
    lg: { container: 'w-12 h-12', icon: 24 },
  };

  const statusColors = {
    active: 'bg-emerald-500',
    pending: 'bg-amber-500',
    warning: 'bg-red-500',
    idle: 'bg-gray-300',
  };

  return (
    <div className="relative">
      <motion.div
        className={`${sizes[size].container} rounded-lg flex items-center justify-center`}
        style={{ backgroundColor: `${agent.color}15` }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {isThinking ? (
          <div className="flex gap-0.5">
            <span className="thinking-dot w-1 h-1 rounded-full" style={{ backgroundColor: agent.color }} />
            <span className="thinking-dot w-1 h-1 rounded-full" style={{ backgroundColor: agent.color }} />
            <span className="thinking-dot w-1 h-1 rounded-full" style={{ backgroundColor: agent.color }} />
          </div>
        ) : (
          <Icon size={sizes[size].icon} style={{ color: agent.color }} strokeWidth={2} />
        )}
      </motion.div>

      {showStatus && (
        <motion.span
          className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${statusColors[agent.status]}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        />
      )}
    </div>
  );
}
