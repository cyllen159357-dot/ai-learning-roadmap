import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserProgress, LearningActivity } from '../types';
import { mockUser, mockUserProgress } from '../data/mockData';

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  progress: UserProgress | null;
  login: (user: User) => void;
  logout: () => void;
  startTopic: (topicId: string) => void;
  completeTopic: (topicId: string) => void;
  setCurrentTopic: (topicId: string | null) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      progress: null,

      login: (user: User) => {
        set({
          user,
          isLoggedIn: true,
          progress: {
            ...mockUserProgress,
            userId: user.id,
          },
        });
      },

      logout: () => {
        set({
          user: null,
          isLoggedIn: false,
          progress: null,
        });
      },

      startTopic: (topicId: string) => {
        const { progress } = get();
        if (!progress) return;

        const activity: LearningActivity = {
          id: `act-${Date.now()}`,
          topicId,
          action: 'started',
          timestamp: new Date().toISOString(),
        };

        set({
          progress: {
            ...progress,
            currentTopic: topicId,
            lastActivityAt: activity.timestamp,
            activities: [...progress.activities, activity],
          },
        });
      },

      completeTopic: (topicId: string) => {
        const { progress } = get();
        if (!progress) return;

        const activity: LearningActivity = {
          id: `act-${Date.now()}`,
          topicId,
          action: 'completed',
          timestamp: new Date().toISOString(),
        };

        const completedTopics = progress.completedTopics.includes(topicId)
          ? progress.completedTopics
          : [...progress.completedTopics, topicId];

        set({
          progress: {
            ...progress,
            completedTopics,
            currentTopic: null,
            lastActivityAt: activity.timestamp,
            activities: [...progress.activities, activity],
          },
        });
      },

      setCurrentTopic: (topicId: string | null) => {
        const { progress } = get();
        if (!progress) return;

        set({
          progress: {
            ...progress,
            currentTopic: topicId,
          },
        });
      },
    }),
    {
      name: 'ai-learning-user-storage',
    }
  )
);
