// 小红书笔记数据 - 从原始文件导入
export interface XiaohongshuNote {
  id: number;
  title: string;
  tags: string;
  content: string;
  originalFile?: string;
}

// 从 workspace/内容创作/ 目录读取原始数据
// 这里先创建模拟数据，稍后可以替换为实际文件读取
export const xiaohongshuNotes: XiaohongshuNote[] = [
  {
    id: 1,
    title: '5个免费AI神器｜学生党/打工人的效率救星',
    tags: '#AI工具 #效率神器 #免费资源 #学生党 #打工人的日常 #ChatGPT #Kimi #人工智能 #宝藏APP推荐 #2026',
    content: `姐妹们！今天分享5个我每天都在用的免费AI工具🙌

1️⃣ **ChatGPT（免费版）**
📌 最强AI对话工具，写文案、解答问题、翻译都能搞定
🔗 chat.openai.com

2️⃣ **Kimi**
📌 中文AI助手，支持长文本分析，免费且无需翻墙
🔗 kimi.moonshot.cn

3️⃣ **通义千问**
📌 阿里出品，代码能力超强，还能AI绘图
🔗 tongyi.aliyun.com

4️⃣ **Perplexity**
📌 AI搜索工具，回答问题的同时附上来源
🔗 perplexity.ai

5️⃣ **Gamma**
📌 AI自动做PPT，输入主题一键生成
🔗 gamma.app

---

💡 **使用建议**

- ChatGPT + Kimi 组合：日常对话+中文处理
- 写代码：通义千问yyds
- 找资料：Perplexity 秒出结果
- 做PPT：Gamma 10分钟搞定1小时的工作

🏷️ **标签**
#AI工具 #效率神器 #免费资源 #学生党 #打工人的日常 #ChatGPT #Kimi #人工智能 #宝藏APP推荐 #2026

📌 **封面设计建议**
**风格**：浅色背景 + 大字标题 + 工具图标
**文字**："5个免费AI神器" + "学生党/打工人必看"
**元素**：每个工具的logo/图标

⏰ **发布时机**
- 周四/周五 18:00-20:00
- 周末 10:00-12:00

📊 **预期效果**
- 目标阅读：5000+
- 点赞：200+
- 收藏：300+
- 评论：50+`,
    originalFile: '小红书笔记1-5个免费AI工具.md'
  },
  {
    id: 2,
    title: '5个ChatGPT高阶提示词模板｜工作效率翻倍💼',
    tags: '#ChatGPT #提示词 #AI工具 #效率提升 #职场技巧',
    content: `🌟 1. 角色扮演法
你是一位有10年经验的[职业]，请帮我[具体任务]

🌟 2. 例子引导法
请按照以下例子格式回答：例子：[插入例子] 问题：[你的问题]

🌟 3. 分步思考法
请一步步思考，然后给出最终答案

🌟 4. 检查修正法
请先回答，然后检查是否有误，最后修正

🌟 5. 格式指定法
请用[格式]输出，内容包括：1.[要点1] 2.[要点2] 3.[要点3]

---

💡 **使用场景**
- 写邮件：用格式指定法
- 学习新知识：用分步思考法
- 专业问题：用角色扮演法
- 风格统一：用例子引导法

📊 **效果对比**
- 普通提问：回答泛泛
- 高级提示：精准、专业、高效

🏷️ **标签**
#ChatGPT #提示词 #AI工具 #效率提升 #职场技巧 #AI技巧 #工作效率`,
    originalFile: '小红书笔记2-ChatGPT提示词模板.md'
  },
  {
    id: 3,
    title: 'Midjourney关键词模板｜AI绘画入门必备',
    tags: '#AI绘画 #Midjourney #关键词 #设计 #AI工具',
    content: `Midjourney关键词模板

**基础结构**：
[主体描述], [风格], [灯光], [色彩], [细节], [画质]

---

🎨 **常用风格关键词**
- 摄影：photorealistic, 8k, ultra detailed
- 动漫：anime style, Studio Ghibli
- 油画：oil painting, Van Gogh style
- 3D：3D render, Blender, Octane render
- 水彩：watercolor painting
- 素描：sketch, pencil drawing

💡 **灯光关键词**
- 自然光：natural lighting, soft light
- 戏剧光：dramatic lighting, cinematic lighting
- 霓虹光：neon lighting, cyberpunk lighting
- 黄金光：golden hour, sunset lighting

🌈 **色彩关键词**
- 鲜艳：vibrant colors, colorful
- 单色：monochromatic, black and white
- 柔和：pastel colors, soft palette
- 复古：vintage colors, retro palette

---

📝 **完整示例**
"a beautiful girl with long hair, anime style, soft lighting, pastel colors, detailed eyes, masterpiece, best quality"

💡 **提示**
1. 英文关键词效果更好
2. 用逗号分隔不同元素
3. 越靠前的关键词权重越高
4. 可以添加 --ar 16:9 等参数

🏷️ **标签**
#AI绘画 #Midjourney #关键词 #设计 #AI工具 #绘画教程 #AI艺术`,
    originalFile: '小红书笔记3-Midjourney关键词.md'
  },
  {
    id: 4,
    title: '3个AI效率神器｜打工人必备｜每天多摸鱼2小时',
    tags: '#AI工具 #效率神器 #打工人 #摸鱼 #Kimi #通义千问 #Gamma #PPT',
    content: `1️⃣ **Kimi - 长文本处理**
📌 PDF总结、论文分析、长文章提取
💰 免费不限次
🔗 kimi.moonshot.cn

2️⃣ **通义千问 - 代码助手**
📌 写代码、Debug、优化代码
💰 免费
🔗 tongyi.aliyun.com

3️⃣ **Gamma - PPT神器**
📌 输入主题自动生成PPT
💰 免费版够用
🔗 gamma.app

---

💡 **使用场景**
- 周一：用Kimi分析周报数据
- 周二：用通义千问写代码
- 周三：用Gamma做汇报PPT
- 周四：组合使用提高效率
- 周五：提前完成工作，安心摸鱼

⏰ **时间节省**
- 传统方式：8小时工作
- AI辅助：6小时完成
- 每天多出：2小时摸鱼时间

📊 **实测效果**
- 文档分析：从1小时 → 10分钟
- 代码编写：从3小时 → 1小时
- PPT制作：从4小时 → 30分钟

🏷️ **标签**
#AI工具 #效率神器 #打工人 #摸鱼 #Kimi #通义千问 #Gamma #PPT #工作效率 #时间管理`,
    originalFile: '小红书笔记4-3个AI效率神器.md'
  },
  {
    id: 5,
    title: '用AI做自媒体1个月的血泪教训｜这些坑千万别踩',
    tags: '#自媒体 #AI做自媒体 #踩坑 #经验分享 #小红书运营',
    content: `❌ **坑1：完全依赖AI**
✅ 正确：AI写初稿+自己修改+加入真实案例

❌ **坑2：不做调研就发**
✅ 正确：先研究同领域爆款+结合自己优势

❌ **坑3：更新不规律**
✅ 正确：固定更新时间+提前储备内容

❌ **坑4：不关注数据**
✅ 正确：每周分析数据+复盘原因

---

💡 **我的改进方案**

**内容创作流程**：
1. AI生成初稿（10分钟）
2. 人工修改优化（20分钟）
3. 添加个人案例（10分钟）
4. 检查排版标签（5分钟）
5. 定时发布（1分钟）

**数据复盘**：
- 每天：查看阅读、点赞、收藏
- 每周：分析爆款原因
- 每月：调整内容策略

📊 **1个月成果**
- 粉丝增长：从0 → 500+
- 爆款笔记：3篇（1000+阅读）
- 平均阅读：200-300
- 互动率：5-8%

🏷️ **标签**
#自媒体 #AI做自媒体 #踩坑 #经验分享 #小红书运营 #内容创作 #AI工具 #新手避坑`,
    originalFile: '小红书笔记5-AI自媒体避坑.md'
  }
];