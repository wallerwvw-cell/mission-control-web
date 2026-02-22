'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface UsageData {
  totalInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  totalCost: number;
  sessions: number;
  recentSessions: Array<{
    agentId: string;
    model: string;
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    percentUsed: number;
    age: number;
  }>;
  modelBreakdown: Array<{
    model: string;
    count: number;
    totalTokens: number;
    avgTokens: number;
  }>;
  source?: string;
  timestamp?: string;
}

export default function UsagePage() {
  const [usageData, setUsageData] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsageData();
  }, []);

  const fetchUsageData = async () => {
    try {
      setLoading(true);
      
      // 调用本地 API 获取 OpenClaw 使用数据
      const response = await fetch('/api/usage');
      if (!response.ok) {
        throw new Error(`API 错误: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.message || data.error);
      }
      
      setUsageData(data);
      setError(null);
    } catch (err) {
      console.error('获取使用数据失败:', err);
      setError(err instanceof Error ? err.message : '无法获取使用统计数据');
      
      // 如果 API 失败，使用模拟数据作为后备
      const mockData: UsageData = {
        totalInputTokens: 125430,
        totalOutputTokens: 25430,
        totalTokens: 150860,
        totalCost: 0.85,
        sessions: 56,
        recentSessions: [
          { agentId: 'main', model: 'deepseek-chat', inputTokens: 27070, outputTokens: 101, totalTokens: 27171, percentUsed: 42, age: 18999 },
          { agentId: 'main', model: 'MiniMax-M2.5', inputTokens: 45000, outputTokens: 1200, totalTokens: 46200, percentUsed: 23, age: 36000 },
          { agentId: 'main', model: 'deepseek-coder', inputTokens: 32000, outputTokens: 800, totalTokens: 32800, percentUsed: 51, age: 72000 },
        ],
        modelBreakdown: [
          { model: 'deepseek-chat', count: 25, totalTokens: 75000, avgTokens: 3000 },
          { model: 'MiniMax-M2.5', count: 20, totalTokens: 50000, avgTokens: 2500 },
          { model: 'deepseek-coder', count: 11, totalTokens: 25860, avgTokens: 2350 },
        ]
      };
      
      setUsageData(mockData);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString('zh-CN');
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}秒前`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}分钟前`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}小时前`;
    return `${Math.floor(seconds / 86400)}天前`;
  };

  const calculateCost = (tokens: number) => {
    // 简单估算成本（假设平均 $0.0002/1K tokens）
    return (tokens * 0.0002 / 1000).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4">
      {/* 顶部导航 */}
      <nav className="mb-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            ← 返回控制台
          </Link>
          <h1 className="text-xl font-bold">📊 使用统计</h1>
          <button 
            onClick={fetchUsageData}
            className="px-3 py-1 bg-slate-700 rounded-lg hover:bg-slate-600 text-sm"
          >
            刷新
          </button>
        </div>
      </nav>

      {loading ? (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
          <p className="mt-2 text-slate-400">加载使用统计数据...</p>
        </div>
      ) : error ? (
        <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-center">
          <p className="text-red-400">{error}</p>
          <button 
            onClick={fetchUsageData}
            className="mt-2 px-4 py-2 bg-red-700/50 rounded-lg hover:bg-red-700"
          >
            重试
          </button>
        </div>
      ) : usageData && (
        <div className="max-w-4xl mx-auto">
          {/* 总体统计卡片 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-slate-400 text-sm">总输入 Token</p>
              <p className="text-2xl font-bold text-cyan-400">{formatNumber(usageData.totalInputTokens)}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-slate-400 text-sm">总输出 Token</p>
              <p className="text-2xl font-bold text-purple-400">{formatNumber(usageData.totalOutputTokens)}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-slate-400 text-sm">总 Token 数</p>
              <p className="text-2xl font-bold text-yellow-400">{formatNumber(usageData.totalTokens)}</p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-slate-400 text-sm">估算成本</p>
              <p className="text-2xl font-bold text-green-400">${usageData.totalCost}</p>
            </div>
          </div>

          {/* 会话统计 */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
            <h2 className="text-lg font-semibold mb-4">📈 会话统计</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm">总会话数</p>
                <p className="text-3xl font-bold text-white">{usageData.sessions}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">平均 Token/会话</p>
                <p className="text-3xl font-bold text-white">{formatNumber(Math.round(usageData.totalTokens / usageData.sessions))}</p>
              </div>
            </div>
          </div>

          {/* 模型使用分布 */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
            <h2 className="text-lg font-semibold mb-4">🤖 模型使用分布</h2>
            <div className="space-y-3">
              {usageData.modelBreakdown.map((model, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${
                      index === 0 ? 'bg-cyan-500' : 
                      index === 1 ? 'bg-purple-500' : 
                      'bg-yellow-500'
                    }`}></div>
                    <span className="text-sm">{model.model}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{model.count} 次 · {formatNumber(model.totalTokens)} tokens</p>
                    <p className="text-xs text-slate-400">平均 {formatNumber(model.avgTokens)} tokens/次</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 最近会话 */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4">🕐 最近会话</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-slate-400 text-sm border-b border-slate-700">
                    <th className="pb-2">模型</th>
                    <th className="pb-2">输入</th>
                    <th className="pb-2">输出</th>
                    <th className="pb-2">总计</th>
                    <th className="pb-2">使用率</th>
                    <th className="pb-2">时间</th>
                  </tr>
                </thead>
                <tbody>
                  {usageData.recentSessions.map((session, index) => (
                    <tr key={index} className="border-b border-slate-800/50 hover:bg-slate-700/30">
                      <td className="py-3">
                        <span className="text-sm">{session.model}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-cyan-400">{formatNumber(session.inputTokens)}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-purple-400">{formatNumber(session.outputTokens)}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-yellow-400">{formatNumber(session.totalTokens)}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center">
                          <div className="w-16 bg-slate-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full"
                              style={{ width: `${session.percentUsed}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{session.percentUsed}%</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="text-slate-400 text-sm">{formatTime(session.age)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 说明 */}
          <div className="mt-6 text-center text-slate-400 text-sm">
            <p>💡 数据每30分钟自动更新 · 成本估算基于平均价格 $0.0002/1K tokens</p>
            <p className="mt-1">
              数据来源: {usageData.source === 'real' ? '✅ 实时 OpenClaw 数据' : '📊 模拟数据（远程访问模式）'}
              {usageData.timestamp && ` · 更新时间: ${new Date(usageData.timestamp).toLocaleString('zh-CN')}`}
            </p>
            <p className="mt-1">本地访问时显示实时数据，远程访问时使用模拟数据</p>
          </div>
        </div>
      )}
    </div>
  );
}