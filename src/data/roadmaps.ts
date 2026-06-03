import { Roadmap } from '../types';

export const roadmaps: Roadmap[] = [
  {
    id: 'ai-fundamentals',
    title: 'AI入门基础路线',
    description: '为零基础学习者设计的AI学习路径，从Python编程到机器学习基础',
    direction: '通用',
    stages: [
      {
        id: 'stage-1',
        title: '编程基础',
        order: 1,
        topics: ['python-basics'],
      },
      {
        id: 'stage-2',
        title: '数学基础',
        order: 2,
        topics: ['math-basics'],
      },
      {
        id: 'stage-3',
        title: '机器学习',
        order: 3,
        topics: ['ml-intro'],
      },
      {
        id: 'stage-4',
        title: '深度学习',
        order: 4,
        topics: ['dl-intro'],
      },
    ],
  },
  {
    id: 'cv-roadmap',
    title: '计算机视觉路线',
    description: '专注于计算机视觉方向的学习路径，从基础到目标检测、图像分割等高级任务',
    direction: 'CV',
    stages: [
      {
        id: 'stage-1',
        title: '编程与数学',
        order: 1,
        topics: ['python-basics', 'math-basics'],
      },
      {
        id: 'stage-2',
        title: '机器学习与深度学习',
        order: 2,
        topics: ['ml-intro', 'dl-intro'],
      },
      {
        id: 'stage-3',
        title: '计算机视觉基础',
        order: 3,
        topics: ['cv-basics'],
      },
      {
        id: 'stage-4',
        title: '计算机视觉进阶',
        order: 4,
        topics: ['cv-advanced'],
      },
    ],
  },
  {
    id: 'nlp-roadmap',
    title: '自然语言处理路线',
    description: '专注于NLP方向的学习路径，从文本处理到大语言模型',
    direction: 'NLP',
    stages: [
      {
        id: 'stage-1',
        title: '编程与数学',
        order: 1,
        topics: ['python-basics', 'math-basics'],
      },
      {
        id: 'stage-2',
        title: '机器学习与深度学习',
        order: 2,
        topics: ['ml-intro', 'dl-intro'],
      },
      {
        id: 'stage-3',
        title: 'NLP基础',
        order: 3,
        topics: ['nlp-basics'],
      },
      {
        id: 'stage-4',
        title: 'NLP进阶与大模型',
        order: 4,
        topics: ['nlp-advanced', 'llm-intro'],
      },
    ],
  },
  {
    id: 'recommender-roadmap',
    title: '推荐系统路线',
    description: '学习推荐系统核心算法和工程实践',
    direction: '推荐系统',
    stages: [
      {
        id: 'stage-1',
        title: '编程与数学',
        order: 1,
        topics: ['python-basics', 'math-basics'],
      },
      {
        id: 'stage-2',
        title: '机器学习基础',
        order: 2,
        topics: ['ml-intro', 'dl-intro'],
      },
      {
        id: 'stage-3',
        title: '推荐算法',
        order: 3,
        topics: ['ml-intro'],
      },
      {
        id: 'stage-4',
        title: '深度推荐',
        order: 4,
        topics: ['dl-intro'],
      },
    ],
  },
];

export const getRoadmapById = (id: string): Roadmap | undefined => {
  return roadmaps.find(roadmap => roadmap.id === id);
};

export const getRoadmapsByDirection = (direction: string): Roadmap[] => {
  if (direction === '通用') {
    return roadmaps.filter(r => r.direction === '通用');
  }
  return roadmaps.filter(r => r.direction === direction);
};
