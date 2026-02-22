'use client';

import { useState } from 'react';
import Link from 'next/link';

const promptTemplates = [
  { category: '写作', templates: [
    { name: '文章润色', prompt: '请润色以下文章，使其更加流畅、专业：\n\n[文章内容]' },
    { name: '标题生成', prompt: '请为以下内容生成5个吸引人的标题：\n\n[内容]' },
    { name: '文案创作', prompt: '请帮我写一段[类型]文案，要求：[要求]' },
  ]},
  { category: '编程', templates: [
    { name: '代码解释', prompt: '请解释以下代码的功能和工作原理：\n\n```\n[代码]\n```' },
    { name: '代码debug', prompt: '以下代码有[问题描述]，请帮我修复：\n\n```\n[代码]\n```' },
    { name: '代码优化', prompt: '请优化以下代码的性能：\n\n```\n[代码]\n```' },
  ]},
  { category: '学习', templates: [
    { name: '概念解释', prompt: '请用通俗易懂的语言解释[概念]，并举例说明' },
    { name: '学习计划', prompt: '请为我制定一个[主题]的学习计划，适合[人群]' },
    { name: '知识点总结', prompt: '请总结[主题]的核心知识点' },
  ]},
  { name: '头脑风暴', prompt: '请针对[主题]提出10个创意想法' },
];

export default function Prompts() {
  const [selected, setSelected] = useState('');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回控制台</Link>
          <h1 className="text-3xl font-bold">✨ 提示词助手</h1>
          <p className="text-slate-400">复制和使用这些提示词模板</p>
        </header>

        <div className="grid gap-6">
          {promptTemplates.map((cat, i) => (
            <div key={i} className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h2 className="text-lg font-semibold mb-4">{cat.category}</h2>
              <div className="space-y-3">
                {cat.templates?.map((t: any, j: number) => (
                  <div key={j} className="bg-slate-700/50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{t.name}</h3>
                      <button
                        onClick={() => copyToClipboard(t.prompt)}
                        className="text-xs px-2 py-1 bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
                      >
                        {copied ? '已复制!' : '复制'}
                      </button>
                    </div>
                    <pre className="text-sm text-slate-300 whitespace-pre-wrap">{t.prompt}</pre>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
