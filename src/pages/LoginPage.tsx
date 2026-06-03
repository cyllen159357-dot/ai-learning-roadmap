import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, Mail, Lock, User } from 'lucide-react';
import { useUserStore } from '../stores/useUserStore';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useUserStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      login({
        id: 'user-1',
        name: name || email.split('@')[0],
        email,
      });
      setLoading(false);
      navigate('/profile');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <Brain className="w-10 h-10 text-primary" />
          </Link>
          <h1 className="font-display text-2xl font-bold text-surface">
            {isLogin ? '欢迎回来' : '创建账号'}
          </h1>
          <p className="text-surface/60 mt-2">
            {isLogin ? '登录以继续你的学习之旅' : '开始你的AI学习之路'}
          </p>
        </div>

        <div className="bg-dark-light/50 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm text-surface/70 mb-2">用户名</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface/30" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="输入你的用户名"
                    className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-surface placeholder:text-surface/30 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm text-surface/70 mb-2">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="输入你的邮箱"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-surface placeholder:text-surface/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-surface/70 mb-2">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface/30" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="输入你的密码"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-dark/50 border border-white/10 rounded-lg text-surface placeholder:text-surface/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-surface/70 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-white/20 bg-dark/50 text-primary focus:ring-primary/50"
                  />
                  记住我
                </label>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                  忘记密码？
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '处理中...' : isLogin ? '登录' : '注册'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-surface/60">
            {isLogin ? '还没有账号？' : '已有账号？'}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-primary/80 transition-colors ml-1"
            >
              {isLogin ? '立即注册' : '立即登录'}
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-surface/40 mt-6">
          登录即表示你同意我们的{' '}
          <a href="#" className="text-primary/60 hover:text-primary transition-colors">
            服务条款
          </a>{' '}
          和{' '}
          <a href="#" className="text-primary/60 hover:text-primary transition-colors">
            隐私政策
          </a>
        </p>
      </motion.div>
    </div>
  );
}
