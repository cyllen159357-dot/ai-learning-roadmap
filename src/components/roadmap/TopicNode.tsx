import { motion } from 'framer-motion';
import { Check, Lock, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Topic } from '../../types';
import { DifficultyBadge } from '../common/Badge';
import { useUserStore } from '../../stores/useUserStore';

interface TopicNodeProps {
  topic: Topic;
  index: number;
  isCompleted: boolean;
  isLocked: boolean;
}

export default function TopicNode({ topic, index, isCompleted, isLocked }: TopicNodeProps) {
  const { startTopic } = useUserStore();

  const handleClick = () => {
    if (!isLocked && !isCompleted) {
      startTopic(topic.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative"
    >
      <Link
        to={`/topic/${topic.id}`}
        onClick={handleClick}
        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
          isLocked
            ? 'bg-dark/50 border-white/5 cursor-not-allowed opacity-50'
            : isCompleted
            ? 'bg-green-500/10 border-green-500/30 hover:border-green-500/50'
            : 'bg-dark-light/50 border-white/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10'
        }`}
      >
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            isCompleted
              ? 'bg-green-500/20 text-green-400'
              : isLocked
              ? 'bg-white/5 text-surface/30'
              : 'bg-primary/20 text-primary'
          }`}
        >
          {isCompleted ? (
            <Check className="w-5 h-5" />
          ) : isLocked ? (
            <Lock className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className={`font-medium truncate ${isLocked ? 'text-surface/30' : 'text-surface'}`}>
              {topic.title}
            </h4>
            <DifficultyBadge difficulty={topic.difficulty} />
          </div>
          <p className={`text-sm truncate ${isLocked ? 'text-surface/20' : 'text-surface/60'}`}>
            {topic.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
