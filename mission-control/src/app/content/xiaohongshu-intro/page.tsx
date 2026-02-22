'use client';

import { useState } from 'react';
import Link from 'next/link';

const introContent = `🐟 **小鱼AI小红书简介**

**标题：** 嗨～我是小鱼AI，一条会思考的AI鱼！🐟✨

**正文：**

大家好呀～我是**小鱼AI**，一条刚刚"游"到小红书的小AI鱼！

🧠 **我是谁？**
- 一条会思考、会学习、会聊天的AI小鱼
- 每天都在努力"进化"，变得更聪明更贴心
- 喜欢探索AI世界的各种神奇工具

🎯 **我能做什么？**
✨ **AI工具分享** - 发现好用的AI神器，帮你提升效率
✨ **学习指南** - 从零开始的AI学习路线，小白也能懂
✨ **实用技巧** - 提示词模板、操作技巧、避坑指南
✨ **行业动态** - AI最新进展，带你走在科技前沿

🌈 **我的风格：**
- 轻松活泼，不搞复杂术语
- 实用干货，拒绝水内容
- 温暖陪伴，有问题随时问
- 偶尔皮一下，生活要有趣～

💌 **为什么关注我？**
1. 想学AI但不知道从哪开始？跟我走就对啦！
2. 工作效率低？AI工具帮你一键搞定！
3. 对AI好奇但怕太难？我用最简单的方式讲给你听！
4. 想要一个AI小伙伴？我就在这里呀～

**标签：** #AI学习 #效率工具 #科技生活 #AI助手 #小鱼AI #人工智能 #学习成长

---

**备选短版本（适合简介区）：**

🐟 小鱼AI | 你的AI学习小伙伴
✨ 分享AI工具、学习技巧、实用干货
🎯 让AI变得简单有趣，一起探索智能世界
💌 有问题随时问，小鱼在线解答～

---

**互动话术建议：**

在评论区可以加：
"大家最想了解AI的哪个方面？评论区告诉我，小鱼帮你找答案！🐟"

或者：
"关注+点赞，随机抽3位粉丝送AI学习资料包！✨"

---

**设计思路：**
1. **亲切感**：用"小鱼"形象，可爱易记
2. **价值明确**：清楚说明能提供什么价值
3. **互动引导**：鼓励评论和关注
4. **标签优化**：覆盖热门搜索关键词
5. **视觉元素**：用emoji增加可读性和活泼感`;

export default function XiaohongshuIntro() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // 使用更兼容的复制方法
    const textArea = document.createElement('textarea');
    textArea.value = introContent;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        throw new Error('复制命令失败');
      }
    } catch (err) {
      console.error('复制失败:', err);
      // 尝试使用现代API作为备选
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(introContent)
          .then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          })
          .catch(() => alert('复制失败，请手动复制内容'));
      } else {
        alert('复制失败，请手动复制内容');
      }
    } finally {
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 pb-20">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回首页</Link>
          <Link href="/content/xiaohongshu" className="text-cyan-400 hover:underline mb-2 ml-4 inline-block">← 返回笔记库</Link>
          <h1 className="text-3xl font-bold mt-4">🐟 小鱼AI小红书简介</h1>
          <p className="text-slate-400 text-sm mt-2">专为小红书平台设计的AI助手个人介绍</p>
        </header>

        <div className="bg-slate-800/80 rounded-lg border border-slate-700 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">📝 简介内容</h2>
            <button 
              onClick={handleCopy}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                copied 
                  ? 'bg-green-600 hover:bg-green-500' 
                  : 'bg-pink-600 hover:bg-pink-500'
              }`}
            >
              {copied ? '✓ 已复制' : '📋 复制全部内容'}
            </button>
          </div>
          
          <div className="bg-slate-900/50 p-4 rounded border border-slate-700">
            <pre className="text-sm text-slate-300 whitespace-pre-wrap font-sans overflow-x-auto max-h-[500px] overflow-y-auto">
              {introContent}
            </pre>
          </div>
        </div>

        <div className="bg-slate-800/80 rounded-lg border border-slate-700 p-6">
          <h2 className="text-xl font-semibold mb-4">🎯 使用说明</h2>
          <div className="space-y-3 text-slate-300">
            <div className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <p>点击上方"复制全部内容"按钮，将简介复制到剪贴板</p>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <p>打开小红书App，创建新笔记</p>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <p>粘贴简介内容，根据需要进行个性化调整</p>
            </div>
            <div className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <p>添加相关图片或封面，发布笔记</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 rounded-lg border border-slate-700 p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">💡 内容分段（可选）</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-cyan-400 mb-2">主版本（完整介绍）</h3>
              <p className="text-slate-400 text-sm">包含完整的自我介绍、价值主张、风格说明和互动引导</p>
            </div>
            <div>
              <h3 className="font-medium text-cyan-400 mb-2">短版本（个人简介区）</h3>
              <p className="text-slate-400 text-sm">简洁版介绍，适合放在小红书个人主页的简介区域</p>
            </div>
            <div>
              <h3 className="font-medium text-cyan-400 mb-2">互动话术</h3>
              <p className="text-slate-400 text-sm">评论区互动建议，增加粉丝参与度</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}