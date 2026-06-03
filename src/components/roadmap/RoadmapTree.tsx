import { motion } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Roadmap, Topic } from '../../types';
import { getTopicById } from '../../data/topics';
import { useUserStore } from '../../stores/useUserStore';
import TopicNode from './TopicNode';

interface RoadmapTreeProps {
  roadmap: Roadmap;
}

export default function RoadmapTree({ roadmap }: RoadmapTreeProps) {
  const [expandedStages, setExpandedStages] = useState<Set<string>>(
    new Set(roadmap.stages.map((s) => s.id))
  );
  const { progress, isLoggedIn } = useUserStore();

  const completedTopics = progress?.completedTopics || [];
  const currentTopic = progress?.currentTopic;

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => {
      const next = new Set(prev);
      if (next.has(stageId)) {
        next.delete(stageId);
      } else {
        next.add(stageId);
      }
      return next;
    });
  };

  const isTopicLocked = (topic: Topic, stageTopics: string[], stageIndex: number): boolean => {
    if (progress && !isLoggedIn) {
      const stageStartIndex = roadmap.stages
        .slice(0, stageIndex)
        .reduce((acc, s) => acc + s.topics.length, 0);
      const topicIndex = stageStartIndex + stageTopics.indexOf(topic.id);
      const completedCount = completedTopics.length;

      if (topicIndex > completedCount && completedCount < roadmap.stages[0].topics.length) {
        const firstIncompleteIndex = roadmap.stages[0].topics.findIndex(
          (t) => !completedTopics.includes(t)
        );
        return topic.id !== roadmap.stages[0].topics[firstIncompleteIndex];
      }

      if (topicIndex > completedCount) {
        return true;
      }
    }
    return false;
  };

  const getTopicStatus = (topicId: string): 'completed' | 'current' | 'locked' | 'available' => {
    if (completedTopics.includes(topicId)) return 'completed';
    if (currentTopic === topicId) return 'current';
    return 'available';
  };

  return (
    <div className="space-y-6">
      {roadmap.stages.map((stage, stageIndex) => {
        const isExpanded = expandedStages.has(stage.id);
        const stageTopics = stage.topics.map((id) => getTopicById(id)).filter(Boolean) as Topic[];

        const completedInStage = stageTopics.filter((t) =>
          completedTopics.includes(t.id)
        ).length;
        const stageProgress = stageTopics.length > 0 ? (completedInStage / stageTopics.length) * 100 : 0;

        return (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: stageIndex * 0.1 }}
            className="rounded-xl bg-dark-light/30 border border-white/10 overflow-hidden"
          >
            <button
              onClick={() => toggleStage(stage.id)}
              className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">{stage.order}</span>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg text-surface">{stage.title}</h3>
                  <p className="text-sm text-surface/50">
                    {completedInStage}/{stageTopics.length} 已完成
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stageProgress}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-primary to-primary-dark"
                  />
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-surface/50" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-surface/50" />
                )}
              </div>
            </button>

            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-6 pb-6 space-y-3"
              >
                {stageTopics.map((topic, topicIndex) => {
                  const isCompleted = getTopicStatus(topic.id) === 'completed';
                  const isLocked = isTopicLocked(topic, stage.topics, stageIndex);

                  return (
                    <TopicNode
                      key={topic.id}
                      topic={topic}
                      index={topicIndex}
                      isCompleted={isCompleted}
                      isLocked={isLocked}
                    />
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
