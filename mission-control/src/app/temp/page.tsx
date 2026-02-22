'use client';

import Link from 'next/link';

const tempTasks = [
  { 
    name: '七色花手抄报', 
    url: 'https://wallerwvw-cell.github.io/ai-daily-news/七色花手抄报.html', 
    icon: '🎨',
    desc: '七色花手抄报生成工具',
    date: '2026-02-20'
  },
];

export default function Temp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">📁 临时任务</h1>
          <p className="text-slate-400 text-sm">偶尔用到的小工具，忘了可以来这里找~</p>
        </header>

        <div className="space-y-3">
          {tempTasks.map((task, i) => (
            <a
              key={i}
              href={task.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:bg-slate-700"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{task.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium">{task.name}</h3>
                  <p className="text-slate-400 text-sm">{task.desc}</p>
                </div>
                <span className="text-xs text-slate-500">{task.date}</span>
              </div>
            </a>
          ))}
        </div>

        {tempTasks.length === 0 && (
          <p className="text-center text-slate-500 py-8">暂无临时任务</p>
        )}
      </div>
    </div>
  );
}
