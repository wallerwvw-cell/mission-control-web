'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MissionControl() {
  const [notes, setNotes] = useState('');

  // 顶部导航 - 快速访问
  const topNav = [
    { name: 'AI日报', url: 'https://wallerwvw-cell.github.io/ai-daily-news/', icon: '📰' },
    { name: 'GitHub', url: 'https://github.com/wallerwvw-cell', icon: '🐙' },
    { name: 'Notion', url: 'https://www.notion.so', icon: '📓' },
    { name: '闲鱼', url: 'https://2.taobao.com', icon: '🐟' },
    { name: '临时任务', url: '/temp', icon: '📁' },
  ];

  // 工作状态 stats
  const workStats = [
    { label: '自动任务', value: 2, total: 3, color: 'text-cyan-400', href: '/status' },
    { label: '今日工作', value: 7, color: 'text-purple-400', href: '/status' },
    { label: '内容素材', value: 59, detail: 'B站29+小红书30', color: 'text-yellow-400', href: '/content/bilibili' },
  ];

  // 审批队列 stats
  const approvalStats = [
    { label: '待审批', value: 4, color: 'text-yellow-500', href: '/tasks?filter=pending' },
    { label: '待发布', value: 1, color: 'text-blue-500', href: '/tasks?filter=approved' },
    { label: '已发布', value: 0, color: 'text-green-500', href: '/tasks?filter=published' },
  ];

  const aiTools = [
    { name: 'AI对话', desc: '与AI助手对话', icon: '💬', href: '/ai' },
    { name: '提示词助手', desc: '生成优质提示词', icon: '✨', href: '/prompts' },
    { name: '文案生成', desc: '创作各类文案', icon: '✍️', href: '/writer' },
    { name: '代码助手', desc: '编程问题解答', icon: '💻', href: '/code' },
  ];

  const contentTools = [
    { name: '审批队列', desc: '待审批内容', icon: '📋', href: '/tasks' },
    { name: '工作状态', desc: '实时监控', icon: '📊', href: '/status' },
    { name: '使用统计', desc: 'Token使用量', icon: '📈', href: '/usage' },
    { name: '系统状态', desc: '健康检查', icon: '🔧', href: '/health' },
    { name: 'B站脚本', desc: '视频脚本库', icon: '🎬', href: '/content/bilibili' },
    { name: '小红书', desc: '笔记文案库', icon: '📕', href: '/content/xiaohongshu' },
    { name: '小鱼AI简介', desc: '小红书个人介绍', icon: '🐟', href: '/content/xiaohongshu-intro' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* 顶部导航栏 */}
      <nav className="bg-slate-800/80 border-b border-slate-700 px-4 py-2">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            🐟 小鱼科技
          </h1>
          <div className="flex items-center gap-1">
            {topNav.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="px-3 py-1.5 text-sm rounded-lg hover:bg-slate-700 flex items-center gap-1"
              >
                <span>{item.icon}</span>
                <span className="hidden sm:inline">{item.name}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4 pb-20">
        {/* 日期和时间 */}
        <div className="text-center mb-6">
          <p className="text-slate-400 text-sm">{new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
        </div>

        {/* Two Column Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Left: 工作状态 */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <Link href="/status" className="text-lg font-semibold mb-3 flex items-center gap-2 hover:text-cyan-400">
              📊 工作状态
            </Link>
            <div className="grid grid-cols-3 gap-2">
              {workStats.map((stat, i) => (
                <Link key={i} href={stat.href} className="block bg-slate-700/50 rounded-lg p-2 text-center hover:bg-slate-700">
                  <p className="text-slate-400 text-xs">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.value}{stat.total && <span className="text-xs text-slate-500">/{stat.total}</span>}</p>
                  {stat.detail && <p className="text-[10px] text-slate-500">{stat.detail}</p>}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: 审批队列 */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <Link href="/tasks" className="text-lg font-semibold mb-3 flex items-center gap-2 hover:text-cyan-400">
              📋 审批队列
            </Link>
            <div className="grid grid-cols-3 gap-2">
              {approvalStats.map((stat, i) => (
                <Link key={i} href={stat.href} className="block bg-slate-700/50 rounded-lg p-2 text-center hover:bg-slate-700">
                  <p className="text-slate-400 text-xs">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* AI Tools */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-3">🤖 AI工具</h2>
          <div className="grid grid-cols-2 gap-2">
            {aiTools.map((tool, i) => (
              <Link key={i} href={tool.href} className="block p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <span className="text-lg mr-1">{tool.icon}</span>
                <span className="text-sm">{tool.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Content Tools */}
        <div>
          <h2 className="text-lg font-semibold mb-3">📝 内容库</h2>
          <div className="grid grid-cols-2 gap-2">
            {contentTools.map((tool, i) => (
              <Link key={i} href={tool.href} className="block p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <span className="text-lg mr-1">{tool.icon}</span>
                <span className="text-sm">{tool.name}</span>
                <span className="text-xs text-slate-400 block">{tool.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
