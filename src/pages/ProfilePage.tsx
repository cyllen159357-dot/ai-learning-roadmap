import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, BookOpen, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { useUserStore } from '../stores/useUserStore';
import { topics } from '../data/topics';
import Card from '../components/common/Card';

export default function ProfilePage() {
  const { user, isLoggedIn, progress } = useUserStore();

  if (!isLoggedIn || !progress) {
    return (
      <div className="min-h-screen pt-20 container mx-auto px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-surface mb-4">请先登录</h1>
          <Link to="/login" className="btn-primary">
            前往登录
          </Link>
        </div>
      </div>
    );
  }

  const completedTopics = progress.completedTopics.map((id) => topics.find((t) => t.id === id)).filter(Boolean);
  const totalTopics = topics.length;
  const progressPercentage = Math.round((progress.completedTopics.length / totalTopics) * 100);

  const recentActivities = progress.activities.slice(-5).reverse();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl md:text-4xl font-bold text-surface mb-2">
            个人中心
          </h1>
          <p className="text-surface/60">查看你的学习进度和记录</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="p-8">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-surface">{user?.name}</h2>
                  <p className="text-surface/60">{user?.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-lg bg-dark/50">
                  <div className="text-3xl font-bold text-gradient mb-1">{completedTopics.length}</div>
                  <div className="text-sm text-surface/60 flex items-center justify-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    已完成
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg bg-dark/50">
                  <div className="text-3xl font-bold text-gradient mb-1">
                    {progress.currentTopic ? '1' : '0'}
                  </div>
                  <div className="text-sm text-surface/60 flex items-center justify-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    进行中
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg bg-dark/50">
                  <div className="text-3xl font-bold text-gradient mb-1">{progressPercentage}%</div>
                  <div className="text-sm text-surface/60 flex items-center justify-center gap-1">
                    <Clock className="w-4 h-4" />
                    总进度
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-surface/60">总体进度</span>
                  <span className="text-sm text-primary">{progressPercentage}%</span>
                </div>
                <div className="w-full h-3 bg-dark rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-primary to-primary-dark"
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6">
              <h3 className="font-semibold text-surface mb-4">最近活动</h3>
              {recentActivities.length > 0 ? (
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const topic = topics.find((t) => t.id === activity.topicId);
                    return (
                      <div
                        key={activity.id}
                        className="flex items-start gap-3 p-3 rounded-lg bg-dark/50"
                      >
                        <div
                          className={`w-2 h-2 mt-2 rounded-full ${
                            activity.action === 'completed'
                              ? 'bg-green-400'
                              : 'bg-primary'
                          }`}
                        />
                        <div>
                          <div className="text-sm text-surface">
                            {activity.action === 'completed' ? '完成' : '开始'}了{' '}
                            <span className="text-primary">{topic?.title}</span>
                          </div>
                          <div className="text-xs text-surface/40 mt-1">
                            {formatDate(activity.timestamp)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-surface/50 text-sm">暂无学习记录</p>
              )}
            </Card>
          </motion.div>
        </div>

        {completedTopics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-surface">已完成知识点</h3>
                <Link
                  to="/roadmap"
                  className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  继续学习
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedTopics.map((topic) => (
                  topic && (
                    <Link
                      key={topic.id}
                      to={`/topic/${topic.id}`}
                      className="p-4 rounded-lg bg-dark/50 hover:bg-primary/10 transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-surface group-hover:text-primary transition-colors">
                          {topic.title}
                        </span>
                      </div>
                      <span className="text-xs text-surface/50">{topic.category}</span>
                    </Link>
                  )
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
