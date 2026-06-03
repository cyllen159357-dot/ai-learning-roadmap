import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, MessageSquare, ThumbsUp, Sparkles, ArrowRight, Check } from 'lucide-react';
import { Direction, CustomizeOptions } from '../types';
import { roadmaps } from '../data/roadmaps';
import Card from '../components/common/Card';

const directions: { value: Direction; label: string; icon: typeof Eye; description: string }[] = [
  {
    value: 'CV',
    label: '计算机视觉',
    icon: Eye,
    description: '图像分类、目标检测、图像分割等',
  },
  {
    value: 'NLP',
    label: '自然语言处理',
    icon: MessageSquare,
    description: '文本分类、机器翻译、对话系统等',
  },
  {
    value: '推荐系统',
    label: '推荐系统',
    icon: ThumbsUp,
    description: '协同过滤、深度推荐等',
  },
  {
    value: '通用',
    label: '通用AI',
    icon: Sparkles,
    description: '综合学习，不限定特定方向',
  },
];

const experienceOptions: CustomizeOptions['experience'][] = [
  '零基础',
  '有一点编程基础',
  '有相关经验',
];

const weeklyHoursOptions = [
  { value: 5, label: '1-5小时/周', description: '碎片化学习' },
  { value: 10, label: '5-10小时/周', description: '稳定学习' },
  { value: 20, label: '10-20小时/周', description: '强化学习' },
  { value: 40, label: '20+小时/周', description: '全职学习' },
];

export default function CustomizePage() {
  const [step, setStep] = useState(1);
  const [options, setOptions] = useState<CustomizeOptions>({
    direction: null,
    experience: '有一点编程基础',
    weeklyHours: 10,
  });
  const [generated, setGenerated] = useState(false);

  const handleDirectionSelect = (direction: Direction) => {
    setOptions((prev) => ({ ...prev, direction }));
    setGenerated(false);
  };

  const handleGenerate = () => {
    setGenerated(true);
  };

  const recommendedRoadmap = options.direction
    ? roadmaps.find((r) => r.direction === options.direction)
    : roadmaps[0];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="font-display text-3xl md:text-4xl font-bold text-surface mb-2">
            定制学习路线
          </h1>
          <p className="text-surface/60">根据你的目标和情况，获得专属的学习路径</p>
        </motion.div>

        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step >= s
                      ? 'bg-primary text-dark'
                      : 'bg-white/10 text-surface/50'
                  }`}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-16 h-0.5 ${
                      step > s ? 'bg-primary' : 'bg-white/10'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-8 mt-4 text-sm">
            <span className={step >= 1 ? 'text-primary' : 'text-surface/50'}>选择方向</span>
            <span className={step >= 2 ? 'text-primary' : 'text-surface/50'}>设置参数</span>
            <span className={step >= 3 ? 'text-primary' : 'text-surface/50'}>获取路线</span>
          </div>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-xl font-semibold text-surface mb-6 text-center">
              你想从事哪个AI方向？
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {directions.map((dir) => (
                <button
                  key={dir.value}
                  onClick={() => handleDirectionSelect(dir.value)}
                  className={`p-6 rounded-xl border text-left transition-all duration-300 ${
                    options.direction === dir.value
                      ? 'bg-primary/10 border-primary shadow-lg shadow-primary/20'
                      : 'bg-dark-light/50 border-white/10 hover:border-primary/50'
                  }`}
                >
                  <dir.icon
                    className={`w-10 h-10 mb-4 ${
                      options.direction === dir.value ? 'text-primary' : 'text-surface/50'
                    }`}
                  />
                  <h3 className="font-semibold text-surface mb-1">{dir.label}</h3>
                  <p className="text-sm text-surface/50">{dir.description}</p>
                </button>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setStep(2)}
                disabled={!options.direction}
                className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一步
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-xl font-semibold text-surface mb-6 text-center">
              你的基础和学习时间
            </h2>

            <div className="space-y-8">
              <div>
                <label className="block text-surface mb-3">你的基础</label>
                <div className="grid grid-cols-3 gap-3">
                  {experienceOptions.map((exp) => (
                    <button
                      key={exp}
                      onClick={() => setOptions((prev) => ({ ...prev, experience: exp }))}
                      className={`p-4 rounded-lg border text-center transition-all ${
                        options.experience === exp
                          ? 'bg-primary/10 border-primary'
                          : 'bg-dark-light/50 border-white/10 hover:border-primary/50'
                      }`}
                    >
                      <span className="text-sm text-surface">{exp}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-surface mb-3">每周可投入时间</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {weeklyHoursOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setOptions((prev) => ({ ...prev, weeklyHours: opt.value }))}
                      className={`p-4 rounded-lg border text-center transition-all ${
                        options.weeklyHours === opt.value
                          ? 'bg-primary/10 border-primary'
                          : 'bg-dark-light/50 border-white/10 hover:border-primary/50'
                      }`}
                    >
                      <div className="text-sm text-surface">{opt.label}</div>
                      <div className="text-xs text-surface/50 mt-1">{opt.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button onClick={() => setStep(1)} className="btn-secondary">
                上一步
              </button>
              <button onClick={() => { handleGenerate(); setStep(3); }} className="btn-primary flex items-center gap-2">
                生成路线
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && generated && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-xl font-semibold text-surface mb-6 text-center">
              为你推荐的学习路线
            </h2>

            {recommendedRoadmap && (
              <Card className="max-w-2xl mx-auto p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-surface">
                      {recommendedRoadmap.title}
                    </h3>
                    <p className="text-sm text-surface/50">{recommendedRoadmap.direction}</p>
                  </div>
                </div>

                <p className="text-surface/60 mb-6">{recommendedRoadmap.description}</p>

                <div className="flex items-center gap-4 text-sm text-surface/50 mb-6">
                  <span>{recommendedRoadmap.stages.length} 个阶段</span>
                  <span>·</span>
                  <span>
                    {recommendedRoadmap.stages.reduce((acc, s) => acc + s.topics.length, 0)} 个知识点
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-surface/50">
                    预计完成时间：约{' '}
                    <span className="text-primary">
                      {Math.ceil(
                        recommendedRoadmap.stages.reduce((acc, s) => acc + s.topics.length, 0) /
                          (options.weeklyHours / 5)
                      )}{' '}
                      周
                    </span>
                  </div>
                  <Link
                    to={`/roadmap/${recommendedRoadmap.id}`}
                    className="btn-primary flex items-center gap-2"
                  >
                    开始学习
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            )}

            <div className="flex justify-center gap-4 mt-8">
              <button onClick={() => setStep(2)} className="btn-secondary">
                重新设置
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
