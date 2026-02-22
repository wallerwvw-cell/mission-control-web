'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type StatusItem = {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'error';
  lastRun: string;
  nextRun: string;
  description: string;
};

type WorkLog = {
  id: string;
  action: string;
  time: string;
  status: 'completed' | 'pending' | 'failed';
};

export default function Status() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const autoTasks: StatusItem[] = [
    { id: '1', name: 'AI日报生成', status: 'idle', lastRun: '22:00 (今天)', nextRun: '22:00 (明天)', description: '自动生成AI新闻日报' },
    { id: '2', name: '闲鱼订单提醒', status: 'idle', lastRun: '21:00 (今天)', nextRun: '09:00 (明天)', description: '每天9/12/18/21点提醒检查订单' },
    { id: '3', name: '心跳检测', status: 'running', lastRun: '持续', nextRun: '持续', description: '监控任务执行状态' },
  ];

  const recentWork: WorkLog[] = [
    { id: '1', action: '完成B站视频脚本 x29', time: '22:40', status: 'completed' },
    { id: '2', action: '完成小红书笔记 x30', time: '22:38', status: 'completed' },
    { id: '3', action: '创建Mission Control', time: '22:30', status: 'completed' },
    { id: '4', action: '优化AI日报 (8分类)', time: '22:20', status: 'completed' },
    { id: '5', action: '闲鱼业务优化方案', time: '22:15', status: 'completed' },
    { id: '6', action: '内容平台策略', time: '22:10', status: 'completed' },
    { id: '7', action: 'xAI动态检查', time: '23:08', status: 'completed' },
  ];

  const stats = [
    { label: '自动任务', value: autoTasks.filter(t => t.status === 'running').length, total: autoTasks.length, color: 'text-cyan-400' },
    { label: '今日工作', value: recentWork.length, color: 'text-purple-400' },
    { label: '内容素材', value: 59, detail: 'B站29 + 小红书30', color: 'text-yellow-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回控制台</Link>
          <h1 className="text-3xl font-bold">📊 工作状态</h1>
          <p className="text-slate-400">实时监控自动任务和我的工作进度</p>
        </header>

        {/* Time Display */}
        <div className="mb-6 bg-slate-800/50 rounded-xl p-6 border border-slate-700 text-center">
          <p className="text-slate-400 text-sm">当前时间</p>
          <p className="text-4xl font-mono text-cyan-400">
            {currentTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </p>
          <p className="text-slate-500">{currentTime.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              <p className="text-slate-400 text-sm">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>
                {stat.value}
                {stat.total && <span className="text-lg text-slate-500">/{stat.total}</span>}
              </p>
            </div>
          ))}
        </div>

        {/* Auto Tasks Status */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            ⚙️ 自动任务状态
          </h2>
          <div className="grid gap-3">
            {autoTasks.map(task => (
              <div key={task.id} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{task.name}</h3>
                      <span className={`w-2 h-2 rounded-full ${
                        task.status === 'running' ? 'bg-green-500 animate-pulse' :
                        task.status === 'error' ? 'bg-red-500' : 'bg-slate-500'
                      }`}></span>
                    </div>
                    <p className="text-slate-400 text-sm">{task.description}</p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-slate-500">上次: {task.lastRun}</p>
                    <p className="text-cyan-400">下次: {task.nextRun}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Work */}
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            📝 最近工作
          </h2>
          <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-700/50">
                <tr>
                  <th className="text-left p-3 text-slate-400 font-medium">时间</th>
                  <th className="text-left p-3 text-slate-400 font-medium">工作内容</th>
                  <th className="text-right p-3 text-slate-400 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {recentWork.map(work => (
                  <tr key={work.id} className="border-t border-slate-700">
                    <td className="p-3 text-slate-400">{work.time}</td>
                    <td className="p-3">{work.action}</td>
                    <td className="text-right p-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        work.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        work.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {work.status === 'completed' ? '✅ 完成' : work.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 bg-slate-800/50 rounded-lg p-4 border border-slate-700">
          <div className="flex justify-between mb-2">
            <span>今日目标进度</span>
            <span className="text-cyan-400">85%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <p className="text-slate-500 text-sm mt-2">已完成40项任务，距离本周目标还有15项</p>
        </div>
      </div>
    </div>
  );
}
