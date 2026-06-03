export type Difficulty = '入门' | '进阶' | '高级';
export type Direction = 'CV' | 'NLP' | '推荐系统' | '通用';
export type ResourceType = 'book' | 'video' | 'article' | 'github';

export interface Resource {
  type: ResourceType;
  title: string;
  url: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  difficulty: Difficulty;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  category: string;
  content: string;
  resources: Resource[];
  projects: Project[];
  prerequisites: string[];
}

export interface Stage {
  id: string;
  title: string;
  order: number;
  topics: string[];
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  direction: Direction;
  stages: Stage[];
  coverImage?: string;
}

export interface LearningActivity {
  id: string;
  topicId: string;
  action: 'started' | 'completed';
  timestamp: string;
}

export interface UserProgress {
  userId: string;
  completedTopics: string[];
  currentTopic: string | null;
  startedAt: string;
  lastActivityAt: string;
  activities: LearningActivity[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface CustomizeOptions {
  direction: Direction | null;
  experience: '零基础' | '有一点编程基础' | '有相关经验';
  weeklyHours: number;
}
