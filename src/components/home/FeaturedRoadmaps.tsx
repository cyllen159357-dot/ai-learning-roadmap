import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import { roadmaps } from '../../data/roadmaps';
import { Direction } from '../../types';

const directionIcons: Record<Direction, typeof Eye> = {
  CV: Eye,
  NLP: MessageSquare,
  推荐系统: ThumbsUp,
  通用: Eye,
};

const directionColors: Record<Direction, string> = {
  CV: 'from-orange-500/20 to-red-500/20 border-orange-500/30',
  NLP: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30',
  推荐系统: 'from-green-500/20 to-teal-500/20 border-green-500/30',
  通用: 'from-primary/20 to-primary-dark/20 border-primary/30',
};

export default function FeaturedRoadmaps() {
  const featuredRoadmaps = roadmaps.slice(0, 3);

  return (
    <section className="py-20 bg-dark-light/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
              精选学习路线
            </h2>
            <p className="text-surface/60">
              根据不同学习方向定制的专属路径
            </p>
          </div>
          <Link
            to="/roadmap"
            className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            查看全部
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredRoadmaps.map((roadmap, index) => {
            const Icon = directionIcons[roadmap.direction];
            const colorClass = directionColors[roadmap.direction];

            return (
              <motion.div
                key={roadmap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/roadmap/${roadmap.id}`}
                  className={`block h-full bg-gradient-to-br ${colorClass} rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs text-surface/50 uppercase tracking-wider">
                      {roadmap.direction}
                    </span>
                  </div>

                  <h3 className="font-semibold text-xl text-surface mb-3 group-hover:text-primary transition-colors">
                    {roadmap.title}
                  </h3>

                  <p className="text-sm text-surface/60 mb-6 line-clamp-2">
                    {roadmap.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-surface/50">
                      {roadmap.stages.length} 个阶段
                    </span>
                    <span className="flex items-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      开始学习
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <Link
          to="/roadmap"
          className="md:hidden flex items-center justify-center gap-2 text-primary mt-8"
        >
          查看全部路线
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
