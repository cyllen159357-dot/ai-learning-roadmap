import { Brain } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Brain className="w-6 h-6 text-primary" />
              <span className="font-display text-lg font-bold text-gradient">
                AI学习路线
              </span>
            </Link>
            <p className="text-surface/60 text-sm max-w-md">
              帮助每一位AI学习者找到属于自己的学习路径，从入门到精通，系统化掌握人工智能核心技能。
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-surface mb-4">学习路线</h4>
            <ul className="space-y-2 text-sm text-surface/60">
              <li><Link to="/roadmap/ai-fundamentals" className="hover:text-primary transition-colors">AI入门基础</Link></li>
              <li><Link to="/roadmap/cv-roadmap" className="hover:text-primary transition-colors">计算机视觉</Link></li>
              <li><Link to="/roadmap/nlp-roadmap" className="hover:text-primary transition-colors">自然语言处理</Link></li>
              <li><Link to="/roadmap/recommender-roadmap" className="hover:text-primary transition-colors">推荐系统</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-surface mb-4">关于</h4>
            <ul className="space-y-2 text-sm text-surface/60">
              <li><a href="#" className="hover:text-primary transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">联系方式</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">使用条款</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">隐私政策</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-surface/40">
          <p>© 2024 AI学习路线. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
}
