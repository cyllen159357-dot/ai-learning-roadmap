import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import { roadmaps, getRoadmapById } from '../data/roadmaps';
import { Direction } from '../types';
import RoadmapTree from '../components/roadmap/RoadmapTree';

const directionIcons: Record<Direction, typeof Eye> = {
  CV: Eye,
  NLP: MessageSquare,
  推荐系统: ThumbsUp,
  通用: Eye,
};

export default function RoadmapPage() {
  const { id } = useParams<{ id: string }>();

  if (id) {
    const roadmap = getRoadmapById(id);
    if (!roadmap) {
      return (
        <div className="min-h-screen pt-20 container mx-auto px-4">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-surface mb-4">路线不存在</h1>
            <Link to="/roadmap" className="text-primary hover:underline">
              返回路线列表
            </Link>
          </div>
        </div>
      );
    }

    const Icon = directionIcons[roadmap.direction];

    return (
      <div className="min-h-screen pt-20 pb-12">
        <div className="container mx-auto px-4">
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 text-surface/60 hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            返回路线列表
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-surface/50 uppercase tracking-wider">
                {roadmap.direction}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-surface mb-4">
              {roadmap.title}
            </h1>
            <p className="text-surface/60 max-w-2xl">{roadmap.description}</p>
          </div>

          <RoadmapTree roadmap={roadmap} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-surface mb-4">
            学习路线
          </h1>
          <p className="text-surface/60">
            选择适合你的学习方向，开启AI学习之旅
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roadmaps.map((roadmap) => {
            const Icon = directionIcons[roadmap.direction];
            return (
              <Link
                key={roadmap.id}
                to={`/roadmap/${roadmap.id}`}
                className="block p-6 rounded-xl bg-dark-light/50 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-surface group-hover:text-primary transition-colors">
                      {roadmap.title}
                    </h3>
                    <p className="text-sm text-surface/50">{roadmap.direction}</p>
                  </div>
                </div>
                <p className="text-surface/60 text-sm mb-4">{roadmap.description}</p>
                <div className="flex items-center gap-4 text-xs text-surface/50">
                  <span>{roadmap.stages.length} 个阶段</span>
                  <span>·</span>
                  <span>{roadmap.stages.reduce((acc, s) => acc + s.topics.length, 0)} 个知识点</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
