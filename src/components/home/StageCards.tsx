import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Brain, Cpu, Sparkles } from 'lucide-react';

const stages = [
  {
    id: 'basics',
    title: '编程与数学基础',
    description: 'Python编程、线性代数、概率论，为AI学习打下坚实基础',
    icon: BookOpen,
    color: 'from-blue-500/20 to-blue-600/20',
    borderColor: 'hover:border-blue-500/50',
    path: '/roadmap/ai-fundamentals',
  },
  {
    id: 'ml',
    title: '机器学习',
    description: '从监督学习到无监督学习，掌握核心算法和模型评估方法',
    icon: Brain,
    color: 'from-green-500/20 to-green-600/20',
    borderColor: 'hover:border-green-500/50',
    path: '/roadmap/ai-fundamentals',
  },
  {
    id: 'dl',
    title: '深度学习',
    description: '神经网络原理、CNN、RNN、Transformer等核心架构',
    icon: Cpu,
    color: 'from-purple-500/20 to-purple-600/20',
    borderColor: 'hover:border-purple-500/50',
    path: '/roadmap/cv-roadmap',
  },
  {
    id: 'specialized',
    title: '专业方向',
    description: '计算机视觉、自然语言处理、推荐系统等垂直领域深入',
    icon: Sparkles,
    color: 'from-primary/20 to-primary-dark/20',
    borderColor: 'hover:border-primary/50',
    path: '/roadmap/nlp-roadmap',
  },
];

export default function StageCards() {
  return (
    <section className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          学习阶段
        </h2>
        <p className="text-surface/60 max-w-xl mx-auto">
          从基础到高级，循序渐进地掌握人工智能核心技能
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stages.map((stage, index) => (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              to={stage.path}
              className={`block h-full bg-gradient-to-br ${stage.color} rounded-xl border border-white/10 ${stage.borderColor} p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group`}
            >
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <stage.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-surface mb-2">
                {stage.title}
              </h3>
              <p className="text-sm text-surface/60">
                {stage.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
