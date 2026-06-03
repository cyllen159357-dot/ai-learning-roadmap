import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Github, Video, FileText, Check, Play } from 'lucide-react';
import { getTopicById, getPrerequisites } from '../data/topics';
import { DifficultyBadge } from '../components/common/Badge';
import { useUserStore } from '../stores/useUserStore';
import { motion } from 'framer-motion';
import { ResourceType } from '../types';

const resourceIcons: Record<ResourceType, typeof BookOpen> = {
  book: BookOpen,
  video: Video,
  article: FileText,
  github: Github,
};

export default function TopicDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { progress, isLoggedIn, completeTopic, startTopic } = useUserStore();

  const topic = getTopicById(id || '');

  if (!topic) {
    return (
      <div className="min-h-screen pt-20 container mx-auto px-4">
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold text-surface mb-4">知识点不存在</h1>
          <Link to="/roadmap" className="text-primary hover:underline">
            返回路线
          </Link>
        </div>
      </div>
    );
  }

  const prerequisites = getPrerequisites(topic.id);
  const isCompleted = progress?.completedTopics.includes(topic.id) || false;
  const isStarted = progress?.currentTopic === topic.id || prerequisites.every(p => progress?.completedTopics.includes(p.id));

  const handleComplete = () => {
    if (!isCompleted) {
      completeTopic(topic.id);
    }
  };

  const handleStart = () => {
    if (!isStarted && !isCompleted) {
      startTopic(topic.id);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-2 text-surface/60 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          返回路线
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <DifficultyBadge difficulty={topic.difficulty} />
            <span className="text-surface/50 text-sm">{topic.category}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-surface mb-4">
            {topic.title}
          </h1>
          <p className="text-surface/60 text-lg max-w-3xl">{topic.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-xl bg-dark-light/50 border border-white/10"
            >
              <h2 className="font-semibold text-xl text-surface mb-4">理论内容</h2>
              <div className="prose prose-invert prose-sm max-w-none">
                <div
                  className="text-surface/80 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: topic.content.replace(/\n/g, '<br/>').replace(/#\s(.+)/g, '<h3 class="text-lg font-semibold text-surface mt-6 mb-3">$1</h3>').replace(/\*\*(.+?)\*\*/g, '<strong class="text-primary">$1</strong>').replace(/`(.+?)`/g, '<code class="bg-dark px-1.5 py-0.5 rounded text-primary text-sm">$1</code>') }}
                />
              </div>
            </motion.div>

            {topic.projects.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-6 rounded-xl bg-dark-light/50 border border-white/10"
              >
                <h2 className="font-semibold text-xl text-surface mb-4">实践项目</h2>
                <div className="space-y-4">
                  {topic.projects.map((project) => (
                    <div
                      key={project.id}
                      className="p-4 rounded-lg bg-dark/50 border border-white/5 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-surface">{project.title}</h4>
                        <DifficultyBadge difficulty={project.difficulty} />
                      </div>
                      <p className="text-sm text-surface/60 mb-3">{project.description}</p>
                      <a
                        href={project.url}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        查看项目
                      </a>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 rounded-xl bg-dark-light/50 border border-white/10"
            >
              {!isLoggedIn ? (
                <Link
                  to="/login"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  登录后保存进度
                </Link>
              ) : !isCompleted ? (
                isStarted ? (
                  <button
                    onClick={handleComplete}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    标记为已完成
                  </button>
                ) : (
                  <button
                    onClick={handleStart}
                    className="w-full btn-secondary flex items-center justify-center gap-2"
                  >
                    <Play className="w-5 h-5" />
                    开始学习
                  </button>
                )
              ) : (
                <div className="w-full py-3 bg-green-500/10 border border-green-500/30 rounded-lg text-center text-green-400 flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  已完成
                </div>
              )}
            </motion.div>

            {prerequisites.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="p-6 rounded-xl bg-dark-light/50 border border-white/10"
              >
                <h3 className="font-semibold text-surface mb-4">先修知识</h3>
                <div className="space-y-2">
                  {prerequisites.map((prereq) => (
                    <Link
                      key={prereq.id}
                      to={`/topic/${prereq.id}`}
                      className="block p-3 rounded-lg bg-dark/50 hover:bg-primary/10 transition-colors"
                    >
                      <span className="text-sm text-surface">{prereq.title}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="p-6 rounded-xl bg-dark-light/50 border border-white/10"
            >
              <h3 className="font-semibold text-surface mb-4">学习资源</h3>
              <div className="space-y-3">
                {topic.resources.map((resource, index) => {
                  const Icon = resourceIcons[resource.type];
                  return (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-3 rounded-lg bg-dark/50 hover:bg-primary/10 transition-colors group"
                    >
                      <Icon className="w-5 h-5 text-surface/50 group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-surface group-hover:text-primary transition-colors">
                          {resource.title}
                        </div>
                        {resource.description && (
                          <div className="text-xs text-surface/50 mt-0.5">
                            {resource.description}
                          </div>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
