'use client';

import { useState } from 'react';
import Link from 'next/link';

const contentTypes = [
  { id: 'xiaohongshu', name: '小红书文案', icon: '📕', placeholder: '请输入产品/话题描述，我会帮你生成小红书风格的种草文案~' },
  { id: 'pyq', name: '朋友圈文案', icon: 'V', placeholder: '请输入想分享的内容，我会帮你生成吸引人的朋友圈文案~' },
  { id: 'duanshipin', name: '短视频脚本', icon: '🎬', placeholder: '请输入视频主题，我会帮你生成短视频脚本~' },
  { id: 'daihuo', name: '带货文案', icon: '🛒', placeholder: '请输入产品信息，我会帮你生成带货文案~' },
  { id: 'ziwoshao', name: '自我介绍', icon: '👋', placeholder: '请输入你的背景和目标，我会帮你生成自我介绍~' },
  { id: 'biaoti', name: '爆款标题', icon: '📝', placeholder: '请输入内容主题，我会帮你生成多个吸引人的标题~' },
];

export default function Writer() {
  const [selectedType, setSelectedType] = useState('xiaohongshu');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    
    // 模拟AI生成
    setTimeout(() => {
      const typeName = contentTypes.find(t => t.id === selectedType)?.name || '文案';
      const result = '【' + typeName + '生成结果】\n\n📝 基于你的输入：' + input + '\n\n---\n💡 生成的文案：\n\n' + input + '是一个非常棒的选择！\n\n姐妹们，今天必须给你们种草这个！\n\n{详细文案内容...}\n\n---\n📌 小贴士：可以根据实际情况微调~\n\n#好物推荐 #必看';
      setOutput(result);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-4">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">✍️ 文案生成</h1>
          <p className="text-slate-400 text-sm">选择文案类型，输入需求，AI帮你生成</p>
        </header>

        {/* 类型选择 */}
        <div className="mb-4">
          <h2 className="text-sm font-medium mb-2 text-slate-400">选择文案类型</h2>
          <div className="grid grid-cols-3 gap-2">
            {contentTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => { setSelectedType(type.id); setOutput(''); }}
                className={`p-2 rounded-lg text-center text-sm border ${
                  selectedType === type.id 
                    ? 'bg-pink-600 border-pink-500' 
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <span className="text-lg">{type.icon}</span>
                <span className="block text-xs mt-1">{type.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 输入 */}
        <div className="mb-4">
          <h2 className="text-sm font-medium mb-2 text-slate-400">输入你的需求</h2>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={contentTypes.find(t => t.id === selectedType)?.placeholder}
            className="w-full h-24 bg-slate-800 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        {/* 生成按钮 */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !input.trim()}
          className="w-full py-3 bg-pink-600 hover:bg-pink-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed mb-4"
        >
          {isGenerating ? '🤔 AI生成中...' : '✨ 生成文案'}
        </button>

        {/* 输出 */}
        {output && (
          <div className="bg-slate-800/80 rounded-lg border border-slate-700 p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-medium text-slate-400">生成结果</h2>
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded"
              >
                📋 复制
              </button>
            </div>
            <pre className="text-sm text-slate-300 whitespace-pre-wrap">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
