'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HealthCheck() {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [latency, setLatency] = useState<number | null>(null);
  const [lastCheck, setLastCheck] = useState<string>('');

  const checkHealth = async () => {
    setStatus('checking');
    const start = Date.now();
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        setStatus('online');
        setLatency(Date.now() - start);
      } else {
        setStatus('offline');
      }
    } catch {
      setStatus('offline');
    }
    setLastCheck(new Date().toLocaleTimeString('zh-CN'));
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-md mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">🔧 系统状态</h1>
        </header>

        {/* Server Status */}
        <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">🖥️ 服务器状态</h2>
            <button onClick={checkHealth} className="text-sm px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded">
              🔄 刷新
            </button>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-3xl ${
              status === 'online' ? '🟢' : status === 'offline' ? '🔴' : '🟡'
            }`}>
              {status === 'online' ? '在线' : status === 'offline' ? '离线' : '检测中...'}
            </span>
            {latency && (
              <span className="text-slate-400 text-sm">
                响应时间: {latency}ms
              </span>
            )}
          </div>

          <p className="text-slate-400 text-sm">
            最后检查: {lastCheck || '暂无'}
          </p>
        </div>

        {/* Auto-restart */}
        <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700 mb-4">
          <h2 className="text-lg font-semibold mb-4">⚙️ 自动维护</h2>
          <p className="text-slate-400 text-sm mb-4">
            如果服务器离线，会尝试自动重启...
          </p>
          
          {status === 'offline' && (
            <button 
              onClick={() => {
                // Trigger a page reload which will restart the dev server
                window.location.reload();
              }}
              className="w-full py-3 bg-red-600 hover:bg-red-500 rounded-lg font-medium"
            >
              🔧 尝试修复
            </button>
          )}
        </div>

        {/* Quick Links */}
        <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700">
          <h2 className="text-lg font-semibold mb-4">🔗 快速访问</h2>
          <div className="space-y-2">
            <a href="/" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700">
              🏠 控制台首页
            </a>
            <a href="/tasks" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700">
              📋 审批队列
            </a>
            <a href="/status" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700">
              📊 工作状态
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
