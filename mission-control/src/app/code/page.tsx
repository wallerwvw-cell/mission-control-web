'use client';

import { useState } from 'react';
import Link from 'next/link';

const languages = [
  { id: 'python', name: 'Python', icon: '🐍' },
  { id: 'javascript', name: 'JavaScript', icon: '📜' },
  { id: 'typescript', name: 'TypeScript', icon: '💠' },
  { id: 'html', name: 'HTML/CSS', icon: '🎨' },
  { id: 'sql', name: 'SQL', icon: '🗄️' },
  { id: 'other', name: '其他', icon: '💻' },
];

const quickQuestions = [
  '帮我解释这段代码',
  '这段代码有什么问题',
  '如何优化这段代码',
  '用更简洁的方式重写',
  '添加中文注释',
  '写一个类似的例子',
];

export default function Code() {
  const [selectedLang, setSelectedLang] = useState('python');
  const [code, setCode] = useState('');
  const [question, setQuestion] = useState('');
  const [output, setOutput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    
    // 模拟AI分析
    setTimeout(() => {
      const result = `📝 代码分析结果

🔍 输入的代码：
\`\`\`
${code.slice(0, 100)}${code.length > 100 ? '...' : ''}
\`\`\`

---
💡 分析：

1. **代码功能**：这段代码实现了${selectedLang === 'python' ? 'Python' : selectedLang}的某个功能

2. **优点**：
   - 代码结构清晰
   - 逻辑正确

3. **建议**：
   - 可以添加异常处理
   - 考虑性能优化
   - 建议添加文档注释

4. **可能的错误**：
   - 需要确保输入数据格式正确
   - 注意边界条件处理

---
🤖 如需具体帮助，请描述您的问题（如：报错信息、想要实现的功能等）`;
      setOutput(result);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleQuickQuestion = (q: string) => {
    setQuestion(q);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-4">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">💻 代码助手</h1>
          <p className="text-slate-400 text-sm">粘贴代码，AI帮你分析、解答问题</p>
        </header>

        {/* 语言选择 */}
        <div className="mb-4">
          <h2 className="text-sm font-medium mb-2 text-slate-400">选择编程语言</h2>
          <div className="grid grid-cols-3 gap-2">
            {languages.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setSelectedLang(lang.id)}
                className={`p-2 rounded-lg text-center text-sm border ${
                  selectedLang === lang.id 
                    ? 'bg-cyan-600 border-cyan-500' 
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <span className="text-lg">{lang.icon}</span>
                <span className="block text-xs mt-1">{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 代码输入 */}
        <div className="mb-4">
          <h2 className="text-sm font-medium mb-2 text-slate-400">粘贴你的代码</h2>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="在这里粘贴代码..."
            className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg p-3 text-white font-mono text-sm placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* 快捷问题 */}
        <div className="mb-4">
          <h2 className="text-sm font-medium mb-2 text-slate-400">快捷问题</h2>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleQuickQuestion(q)}
                className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-full"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* 问题输入 */}
        <div className="mb-4">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="或者直接描述你的问题..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* 分析按钮 */}
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !code.trim()}
          className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed mb-4"
        >
          {isAnalyzing ? '🤔 AI分析中...' : '🔍 分析代码'}
        </button>

        {/* 输出 */}
        {output && (
          <div className="bg-slate-800/80 rounded-lg border border-slate-700 p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-medium text-slate-400">分析结果</h2>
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
