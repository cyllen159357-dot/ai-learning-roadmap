# 人工智能学习路线规划 - 技术架构文档

## 1. 架构设计

```mermaid
graph LR
    subgraph Frontend
        A[React App] --> B[React Router]
        A --> C[Zustand Store]
        A --> D[Tailwind CSS]
    end
    
    subgraph Data Layer
        E[Mock Data] --> F[TypeScript Types]
    end
    
    A --> E
    A --> F
```

**说明**：单页应用架构，前端完全独立，数据层使用本地mock数据模拟后端API响应。

## 2. 技术选型

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS
- **状态管理**: Zustand
- **路由**: React Router v6
- **图标**: Lucide React
- **动画**: Framer Motion
- **数据**: 本地 Mock JSON

## 3. 路由定义

| 路由 | 页面 | 描述 |
|------|------|------|
| `/` | HomePage | 首页，英雄区域 + 学习阶段导航 + 精选路线 |
| `/roadmap` | RoadmapPage | 学习路线页面，展示完整路线图 |
| `/roadmap/:id` | RoadmapDetailPage | 特定路线详情 |
| `/topic/:id` | TopicDetailPage | 知识点详情页 |
| `/customize` | CustomizePage | 路线定制页面 |
| `/profile` | ProfilePage | 个人中心，学习进度和记录 |
| `/login` | LoginPage | 登录/注册页面 |

## 4. 数据模型

### 4.1 知识点 (Topic)

```typescript
interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: '入门' | '进阶' | '高级';
  category: string;
  resources: Resource[];
  projects: Project[];
  prerequisites: string[]; // 依赖的知识点ID
}
```

### 4.2 学习路线 (Roadmap)

```typescript
interface Roadmap {
  id: string;
  title: string;
  description: string;
  direction: 'CV' | 'NLP' | '推荐系统' | '通用';
  stages: Stage[];
}

interface Stage {
  id: string;
  title: string;
  order: number;
  topics: string[]; // 知识点ID列表
}
```

### 4.3 用户学习进度 (UserProgress)

```typescript
interface UserProgress {
  userId: string;
  completedTopics: string[];
  currentTopic: string | null;
  startedAt: string;
  lastActivityAt: string;
}
```

### 4.4 学习资源 (Resource)

```typescript
interface Resource {
  type: 'book' | 'video' | 'article' | 'github';
  title: string;
  url: string;
  description?: string;
}
```

## 5. 组件结构

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── StageCards.tsx
│   │   └── FeaturedRoadmaps.tsx
│   ├── roadmap/
│   │   ├── RoadmapTree.tsx
│   │   ├── TopicNode.tsx
│   │   └── StageProgress.tsx
│   ├── topic/
│   │   ├── TopicHeader.tsx
│   │   ├── ResourceList.tsx
│   │   └── ProjectCard.tsx
│   ├── profile/
│   │   ├── ProgressDashboard.tsx
│   │   └── ActivityTimeline.tsx
│   └── common/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Modal.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── RoadmapPage.tsx
│   ├── TopicDetailPage.tsx
│   ├── CustomizePage.tsx
│   ├── ProfilePage.tsx
│   └── LoginPage.tsx
├── stores/
│   └── useUserStore.ts
├── data/
│   ├── roadmaps.ts
│   ├── topics.ts
│   └── mockData.ts
├── types/
│   └── index.ts
└── App.tsx
```

## 6. 页面组件详细设计

### 首页 (HomePage)

```
- HeroSection: 全屏英雄区，渐变背景，动态粒子效果
- StageCards: 4列网格，学习阶段卡片
- FeaturedRoadmaps: 横向滚动路线卡片
```

### 学习路线页 (RoadmapPage)

```
- 左侧：路线树形导航
- 右侧：主线内容区，SVG绘制路线图
- TopicNode: 可点击节点，展开详情预览
```

### 知识点详情页 (TopicDetailPage)

```
- Tab组件切换：理论/实践/资源
- 面包屑导航
- 相关知识点推荐
```

### 个人中心 (ProfilePage)

```
- 顶部：用户信息卡片
- 中部：进度仪表盘（SVG圆环）
- 底部：学习活动时间线
```

## 7. Mock数据说明

由于无后端服务，所有数据使用本地TypeScript文件模拟：

- `roadmaps.ts`: 3条预设学习路线数据
- `topics.ts`: 20+个知识点及其关联资源
- `mockData.ts`: 用户进度模拟数据

用户操作（标记已学、保存路线）仅在本地状态中生效，刷新后重置。
