# Mission Control 远程部署指南

## 📱 远程访问方案

### 方案一：Vercel 部署（推荐）
最简单快速的远程访问方案，完全免费。

#### 部署步骤：
1. **准备代码**
   ```bash
   cd /Users/alex/.openclaw/workspace/mission-control
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 创建新仓库，例如 `mission-control-web`
   - 推送代码：
   ```bash
   git remote add origin https://github.com/你的用户名/mission-control-web.git
   git branch -M main
   git push -u origin main
   ```

3. **部署到 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 登录
   - 导入 `mission-control-web` 仓库
   - 点击 "Deploy"
   - 等待部署完成（约1-2分钟）

4. **访问地址**
   - 部署完成后会获得一个类似 `https://mission-control-web.vercel.app` 的地址
   - 此地址可在全球任何地方访问

#### 功能说明：
- ✅ **审批队列**：显示待审批内容
- ✅ **小红书笔记库**：完整的小红书文案
- ✅ **B站脚本库**：视频脚本内容
- ✅ **使用统计**：显示模拟的使用数据（远程模式）
- ❌ **实时使用数据**：远程无法访问本地 OpenClaw

### 方案二：ngrok 内网穿透（临时方案）
快速创建临时远程访问链接。

#### 部署步骤：
1. **安装 ngrok**
   ```bash
   # macOS
   brew install ngrok
   
   # 或从官网下载：https://ngrok.com/download
   ```

2. **获取认证令牌**
   - 注册 https://ngrok.com
   - 获取免费认证令牌
   - 配置：
   ```bash
   ngrok config add-authtoken 你的令牌
   ```

3. **启动隧道**
   ```bash
   # 确保 mission-control 在运行
   cd /Users/alex/.openclaw/workspace/mission-control
   npm run dev
   
   # 在另一个终端启动 ngrok
   ngrok http 3000
   ```

4. **访问地址**
   - ngrok 会提供一个类似 `https://abc123.ngrok.io` 的地址
   - 此地址可在全球任何地方访问（临时，每次启动不同）

#### 特点：
- ⏱️ **临时性**：每次启动获得不同地址
- 🔓 **公开访问**：任何人都可以访问
- ⚡ **快速**：无需部署，立即生效

### 方案三：Cloudflare Tunnel（稳定方案）
创建稳定的私有隧道，更安全。

#### 部署步骤：
1. **安装 Cloudflare Tunnel**
   ```bash
   # macOS
   brew install cloudflare/cloudflare/cloudflared
   ```

2. **登录 Cloudflare**
   ```bash
   cloudflared tunnel login
   ```

3. **创建隧道**
   ```bash
   cloudflared tunnel create mission-control
   ```

4. **配置隧道**
   ```bash
   # 创建配置文件
   cloudflared tunnel route dns mission-control mission-control.你的域名.com
   
   # 启动隧道
   cloudflared tunnel run mission-control
   ```

5. **访问地址**
   - 使用自定义域名访问，例如 `https://mission-control.你的域名.com`

#### 特点：
- 🔒 **安全性**：可配置访问控制
- 🌐 **稳定性**：永久地址
- 🎯 **自定义域名**：使用自己的域名

## 🔧 功能对比

| 功能 | 本地访问 | Vercel 部署 | ngrok | Cloudflare Tunnel |
|------|----------|-------------|-------|-------------------|
| 实时使用数据 | ✅ | ❌ | ✅ | ✅ |
| 审批队列 | ✅ | ✅ | ✅ | ✅ |
| 内容库 | ✅ | ✅ | ✅ | ✅ |
| 永久地址 | ❌ | ✅ | ❌ | ✅ |
| 安全性 | 高 | 中 | 低 | 高 |
| 设置复杂度 | 低 | 中 | 低 | 高 |
| 成本 | 免费 | 免费 | 免费 | 免费/付费 |

## 🚀 推荐部署流程

### 快速开始（推荐新手）：
1. **使用 Vercel 部署** - 最简单，永久地址
2. **本地开发时** - 访问 `http://localhost:3000` 获取实时数据
3. **远程访问时** - 使用 Vercel 地址查看内容（模拟数据）

### 进阶方案：
1. **使用 Cloudflare Tunnel** - 创建安全的私有隧道
2. **配置自定义域名** - 使用自己的域名
3. **设置访问控制** - 限制特定用户访问

## 📊 数据同步说明

### 远程访问时的数据限制：
1. **使用统计页面**：
   - 本地访问：显示实时 OpenClaw 使用数据
   - 远程访问：显示模拟数据（基于历史统计）

2. **内容数据**：
   - 所有内容（小红书、B站、审批队列）都使用硬编码数据
   - 本地和远程显示相同的内容

3. **未来扩展**：
   - 可考虑添加数据库（如 Supabase）存储内容
   - 实现内容同步功能
   - 添加用户认证系统

## 🔐 安全建议

1. **Vercel 部署**：
   - 建议设置为私有仓库
   - 可配置密码保护（Vercel Pro 功能）

2. **内网穿透**：
   - ngrok：临时使用，不要分享链接
   - Cloudflare Tunnel：配置访问策略

3. **内容安全**：
   - 当前内容为公开示例数据
   - 生产环境应替换为真实数据
   - 考虑添加用户认证

## 📞 技术支持

遇到问题可参考：
- [Vercel 文档](https://vercel.com/docs)
- [ngrok 文档](https://ngrok.com/docs)
- [Cloudflare Tunnel 文档](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/)

或联系开发者获取帮助。