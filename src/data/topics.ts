import { Topic } from '../types';

export const topics: Topic[] = [
  {
    id: 'python-basics',
    title: 'Python编程基础',
    description: '掌握Python基本语法、数据结构和常用库',
    difficulty: '入门',
    category: '编程基础',
    content: `# Python编程基础

Python是AI领域最常用的编程语言，本专题帮助你快速掌握其核心语法。

## 学习内容

- Python基本语法（变量、数据类型、运算符）
- 条件语句和循环结构
- 函数定义和参数传递
- 数据结构（列表、元组、字典、集合）
- 文件操作和异常处理
- 常用标准库（os, sys, json, datetime）

## 核心概念

\`\`\`python
# 示例：列表推导式
squares = [x**2 for x in range(10)]

# 示例：字典操作
person = {'name': 'Alice', 'age': 25}
person.update({'city': 'Beijing'})
\`\`\``,
    resources: [
      { type: 'book', title: 'Python Crash Course', url: 'https://ehmatthes.github.io/pcc_2e/', description: 'Python入门经典书籍' },
      { type: 'video', title: 'B站Python入门教程', url: 'https://www.bilibili.com/video/BV1wD4y1o7AS', description: '适合零基础学习' },
      { type: 'article', title: 'Python官方文档', url: 'https://docs.python.org/3/', description: '最权威的学习资料' },
    ],
    projects: [
      { id: 'p1', title: '简易计算器', description: '用Python实现一个支持四则运算的计算器', url: 'https://github.com/realpython/materials/tree/master/python-basics-exercises', difficulty: '入门' },
    ],
    prerequisites: [],
  },
  {
    id: 'math-basics',
    title: '数学基础',
    description: '线性代数、概率论、微积分的核心知识点',
    difficulty: '入门',
    category: '数学基础',
    content: `# 数学基础

AI的底层逻辑是数学，本专题覆盖机器学习所需的三大数学基础。

## 学习内容

### 线性代数
- 向量和矩阵运算
- 矩阵的逆、行列式
- 特征值与特征向量
- 奇异值分解(SVD)

### 概率论
- 概率分布（正态分布、二项分布）
- 贝叶斯定理
- 期望值和方差
- 最大似然估计

### 微积分
- 导数与偏导数
- 链式法则
- 梯度下降法`,
    resources: [
      { type: 'book', title: '线性代数及其应用', url: 'https://www.amazon.com/Linear-Algebra-Its-Applications-5th/dp/032198238X', description: '经典线性代数教材' },
      { type: 'video', title: '3Blue1Brown线性代数', url: 'https://www.youtube.com/watch?v=fNk_zzaMoSs', description: '可视化理解线性代数' },
      { type: 'article', title: '机器学习数学基础', url: 'https://www.deeplearning.ai/ai-notes/linear-algebra/', description: '快速回顾核心概念' },
    ],
    projects: [
      { id: 'p2', title: '矩阵运算库实现', description: '用NumPy实现基本的矩阵运算', url: 'https://github.com/rougier/numpy-100', difficulty: '入门' },
    ],
    prerequisites: ['python-basics'],
  },
  {
    id: 'ml-intro',
    title: '机器学习入门',
    description: '理解机器学习基本概念和常用算法',
    difficulty: '入门',
    category: '机器学习',
    content: `# 机器学习入门

机器学习是AI的核心分支，本专题带你理解监督学习和无监督学习。

## 学习内容

- 机器学习概述与发展历程
- 监督学习 vs 无监督学习 vs 强化学习
- 线性回归与逻辑回归
- 决策树与随机森林
- 模型评估与交叉验证
- 过拟合与正则化`,
    resources: [
      { type: 'book', title: '机器学习实战', url: 'https://github.com/ageron/handson-ml3', description: '通过代码理解ML算法' },
      { type: 'video', title: '吴恩达机器学习', url: 'https://www.coursera.org/learn/machine-learning', description: '经典入门课程' },
    ],
    projects: [
      { id: 'p3', title: '房价预测模型', description: '使用线性回归预测房价', url: 'https://www.kaggle.com/c/house-prices-advanced-regression-techniques', difficulty: '入门' },
    ],
    prerequisites: ['math-basics'],
  },
  {
    id: 'dl-intro',
    title: '深度学习入门',
    description: '神经网络基础和常用深度学习框架',
    difficulty: '进阶',
    category: '深度学习',
    content: `# 深度学习入门

深度学习推动了AI的第三次浪潮，本专题介绍神经网络核心原理。

## 学习内容

- 感知机与多层感知机(MLP)
- 激活函数（ReLU, Sigmoid, Tanh）
- 前向传播与反向传播
- 损失函数与优化器
- TensorFlow/PyTorch基础
- 神经网络的调参技巧`,
    resources: [
      { type: 'book', title: '深度学习入门', url: 'https://www.deeplearningbook.org/', description: '基于Python的实践指南' },
      { type: 'video', title: '李宏毅深度学习', url: 'https://www.youtube.com/watch?v=Ye01ieudfbk', description: '中文深度学习经典课程' },
    ],
    projects: [
      { id: 'p4', title: '手写数字识别', description: '用PyTorch构建MLP识别MNIST', url: 'https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html', difficulty: '进阶' },
    ],
    prerequisites: ['ml-intro'],
  },
  {
    id: 'cv-basics',
    title: '计算机视觉基础',
    description: '图像处理和视觉任务常用技术',
    difficulty: '进阶',
    category: '计算机视觉',
    content: `# 计算机视觉基础

计算机视觉使机器能够"看懂"世界，本专题覆盖核心CV技术。

## 学习内容

- 图像基础（像素、通道、分辨率）
- 卷积神经网络(CNN)原理
- 经典CNN架构（LeNet, AlexNet, VGG）
- 目标检测（R-CNN, YOLO）
- 图像分割（FCN, U-Net）
- 人脸识别基础`,
    resources: [
      { type: 'book', title: '深度学习与计算机视觉', url: 'https://www.sciencedirect.com/book/9780128197220/computer-vision', description: '理论与实践结合' },
      { type: 'github', title: 'Awesome-CV', url: 'https://github.com/jbhuang0604/awesome-computer-vision', description: 'CV资源汇总' },
    ],
    projects: [
      { id: 'p5', title: '图像分类器', description: '使用CNN对CIFAR-10分类', url: 'https://github.com/kuangliu/pytorch-cifar', difficulty: '进阶' },
    ],
    prerequisites: ['dl-intro'],
  },
  {
    id: 'nlp-basics',
    title: '自然语言处理基础',
    description: '文本处理和语言模型基础',
    difficulty: '进阶',
    category: '自然语言处理',
    content: `# 自然语言处理基础

NLP让机器理解人类语言，本专题介绍文本处理核心技术。

## 学习内容

- 文本预处理（分词、词性标注、命名实体识别）
- 词向量表示（Word2Vec, GloVe）
- RNN与LSTM原理
- 序列到序列模型(Seq2Seq)
- 注意力机制
- Transformer架构基础`,
    resources: [
      { type: 'book', title: '自然语言处理入门', url: 'https://web.stanford.edu/~jurafsky/slp3/', description: '系统学习NLP' },
      { type: 'article', title: 'The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/', description: '图解Transformer' },
    ],
    projects: [
      { id: 'p6', title: '情感分析器', description: '用LSTM构建情感分类模型', url: 'https://github.com/allenai/allennlp-models/tree/main/allennlp_models/classification', difficulty: '进阶' },
    ],
    prerequisites: ['dl-intro'],
  },
  {
    id: 'llm-intro',
    title: '大语言模型入门',
    description: 'GPT系列模型原理和提示工程',
    difficulty: '高级',
    category: '大语言模型',
    content: `# 大语言模型入门

ChatGPT引爆了大模型时代，本专题带你理解LLM核心原理。

## 学习内容

- GPT系列模型发展历程
- 生成式预训练Transformer原理
- Prompt Engineering技巧
- 微调方法（LoRA, P-Tuning）
- RLHF人类反馈强化学习
- LLM应用开发基础`,
    resources: [
      { type: 'article', title: 'GPT是如何工作的', url: 'https://www.assemblyai.com/blog/how-gpt-and-other-llms-work/', description: '通俗易懂的原理解析' },
      { type: 'video', title: 'Stanford CS224N', url: 'https://www.youtube.com/watch?v=rmVRLeJRkl4', description: 'NLP与深度学习课程' },
    ],
    projects: [
      { id: 'p7', title: '聊天机器人', description: '基于GPT-2构建对话系统', url: 'https://github.com/huggingface/transformers/tree/main/examples/pytorch/language-modeling', difficulty: '高级' },
    ],
    prerequisites: ['nlp-basics'],
  },
  {
    id: 'cv-advanced',
    title: '计算机视觉进阶',
    description: '目标检测、语义分割等高级任务',
    difficulty: '高级',
    category: '计算机视觉',
    content: `# 计算机视觉进阶

深入学习CV前沿技术，掌握目标检测和分割的核心算法。

## 学习内容

- Faster R-CNN/YOLO/SSD等检测算法
- FCN/U-Net/Mask R-CNN分割网络
- 目标检测评估指标(mAP)
- 模型压缩与加速
- 迁移学习和数据增强
- Vision Transformer(ViT)`,
    resources: [
      { type: 'article', title: 'YOLOv7论文', url: 'https://arxiv.org/abs/2207.02696', description: '最新YOLO算法' },
      { type: 'github', title: 'Detectron2', url: 'https://github.com/facebookresearch/detectron2', description: 'Facebook的检测框架' },
    ],
    projects: [
      { id: 'p8', title: '实时目标检测', description: '使用YOLOv8构建检测系统', url: 'https://github.com/ultralytics/ultralytics', difficulty: '高级' },
    ],
    prerequisites: ['cv-basics'],
  },
  {
    id: 'nlp-advanced',
    title: '自然语言处理进阶',
    description: '预训练模型和高级NLP任务',
    difficulty: '高级',
    category: '自然语言处理',
    content: `# 自然语言处理进阶

深入NLP前沿，掌握预训练模型和复杂语言任务。

## 学习内容

- BERT/GPT系列模型对比
- 预训练语言模型微调
- 文本生成与摘要
- 问答系统和阅读理解
- 知识图谱基础
- 多模态模型概述`,
    resources: [
      { type: 'article', title: 'Attention is All You Need', url: 'https://arxiv.org/abs/1706.03762', description: 'Transformer原始论文' },
      { type: 'article', title: 'BERT原理详解', url: 'https://huggingface.co/bert-base-cased', description: '双向Transformer' },
    ],
    projects: [
      { id: 'p9', title: '文本摘要生成', description: '使用BART构建摘要系统', url: 'https://github.com/huggingface/transformers/tree/main/examples/pytorch/summarization', difficulty: '高级' },
    ],
    prerequisites: ['nlp-basics'],
  },
  {
    id: 'rl-intro',
    title: '强化学习入门',
    description: '智能决策和策略优化的核心概念',
    difficulty: '进阶',
    category: '强化学习',
    content: `# 强化学习入门

强化学习使AI能够通过试错学习决策策略。

## 学习内容

- 强化学习基本框架（Agent, Environment, Reward）
- 马尔可夫决策过程(MDP)
- Q-Learning与DQN
- 策略梯度方法
- Actor-Critic算法
- 深度强化学习应用`,
    resources: [
      { type: 'book', title: '强化学习入门', url: 'https://www.andrew.cmu.edu/course/10-703/', description: '从基础到应用' },
      { type: 'video', title: 'CS285 Deep RL', url: 'https://www.youtube.com/watch?v=05tQ8o0f8Xc', description: '伯克利深度RL课程' },
    ],
    projects: [
      { id: 'p10', title: '游戏AI', description: '用DQN实现Atari游戏AI', url: 'https://github.com/ntasfi/PyGame-Learning-Environment', difficulty: '进阶' },
    ],
    prerequisites: ['dl-intro'],
  },
];

export const getTopicById = (id: string): Topic | undefined => {
  return topics.find(topic => topic.id === id);
};

export const getTopicsByCategory = (category: string): Topic[] => {
  return topics.filter(topic => topic.category === category);
};

export const getPrerequisites = (topicId: string): Topic[] => {
  const topic = getTopicById(topicId);
  if (!topic) return [];
  return topic.prerequisites.map(id => getTopicById(id)).filter((t): t is Topic => t !== undefined);
};
