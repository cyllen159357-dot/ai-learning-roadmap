import { UserProgress, User } from '../types';

export const mockUser: User = {
  id: 'user-1',
  name: 'AI学习者',
  email: 'learner@example.com',
  avatar: undefined,
};

export const mockUserProgress: UserProgress = {
  userId: 'user-1',
  completedTopics: ['python-basics', 'math-basics'],
  currentTopic: 'ml-intro',
  startedAt: '2024-01-15T08:00:00Z',
  lastActivityAt: '2024-01-20T14:30:00Z',
  activities: [
    {
      id: 'act-1',
      topicId: 'python-basics',
      action: 'completed',
      timestamp: '2024-01-18T10:00:00Z',
    },
    {
      id: 'act-2',
      topicId: 'math-basics',
      action: 'completed',
      timestamp: '2024-01-20T14:30:00Z',
    },
    {
      id: 'act-3',
      topicId: 'ml-intro',
      action: 'started',
      timestamp: '2024-01-20T14:35:00Z',
    },
  ],
};
