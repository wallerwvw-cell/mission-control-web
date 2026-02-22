import { NextResponse } from 'next/server';

// 模拟数据（用于 Vercel 部署或本地开发时备用）
const mockUsageData = {
  totalInputTokens: 154834,
  totalOutputTokens: 9305,
  totalTokens: 185888,
  totalCost: 0.04,
  sessions: 10,
  recentSessions: [
    { agentId: 'main', model: 'deepseek-chat', inputTokens: 27070, outputTokens: 101, totalTokens: 27171, percentUsed: 42, age: 112860 },
    { agentId: 'main', model: 'MiniMax-M2.5', inputTokens: 31485, outputTokens: 1107, totalTokens: 19729, percentUsed: 10, age: 1654295 },
    { agentId: 'main', model: 'MiniMax-M2.5', inputTokens: 31485, outputTokens: 1107, totalTokens: 19729, percentUsed: 10, age: 1654295 },
    { agentId: 'main', model: 'MiniMax-M2.5', inputTokens: 2702, outputTokens: 897, totalTokens: 13999, percentUsed: 7, age: 34054304 },
    { agentId: 'main', model: 'MiniMax-M2.5', inputTokens: 2702, outputTokens: 897, totalTokens: 13999, percentUsed: 7, age: 34054304 },
  ],
  modelBreakdown: [
    { model: 'deepseek-chat', count: 1, totalTokens: 27070, avgTokens: 27070 },
    { model: 'MiniMax-M2.5', count: 9, totalTokens: 158818, avgTokens: 17646 },
  ],
  timestamp: new Date().toISOString(),
  source: 'mock' // 标识数据来源
};

// 真实数据获取函数（仅在本地开发时可用）
async function getRealUsageData() {
  if (process.env.NODE_ENV === 'production') {
    // 在生产环境（Vercel）上无法调用本地 openclaw 命令
    return null;
  }

  try {
    const { exec } = await import('child_process');
    const { promisify } = await import('util');
    const execAsync = promisify(exec);

    const { stdout, stderr } = await execAsync('openclaw status --json');
    
    if (stderr) {
      console.error('OpenClaw error:', stderr);
      return null;
    }

    const jsonStart = stdout.indexOf('{');
    if (jsonStart === -1) {
      throw new Error('No JSON found in output');
    }
    
    const jsonStr = stdout.substring(jsonStart);
    const openclawData = JSON.parse(jsonStr);

    const sessions = openclawData.sessions?.recent || [];
    
    let totalInputTokens = 0;
    let totalOutputTokens = 0;
    let totalTokens = 0;
    const modelMap = new Map();
    
    sessions.forEach((session: any) => {
      totalInputTokens += session.inputTokens || 0;
      totalOutputTokens += session.outputTokens || 0;
      totalTokens += session.totalTokens || 0;
      
      const model = session.model || 'unknown';
      if (!modelMap.has(model)) {
        modelMap.set(model, {
          count: 0,
          totalTokens: 0,
          sessions: []
        });
      }
      const modelData = modelMap.get(model);
      modelData.count++;
      modelData.totalTokens += session.totalTokens || 0;
      modelData.sessions.push(session);
    });

    const modelBreakdown = Array.from(modelMap.entries()).map(([model, data]: [string, any]) => ({
      model,
      count: data.count,
      totalTokens: data.totalTokens,
      avgTokens: Math.round(data.totalTokens / data.count)
    }));

    const recentSessions = sessions.slice(0, 5).map((session: any) => ({
      agentId: session.agentId || 'main',
      model: session.model || 'unknown',
      inputTokens: session.inputTokens || 0,
      outputTokens: session.outputTokens || 0,
      totalTokens: session.totalTokens || 0,
      percentUsed: session.percentUsed || 0,
      age: session.age || 0
    }));

    const totalCost = (totalTokens * 0.0002 / 1000).toFixed(2);

    return {
      totalInputTokens,
      totalOutputTokens,
      totalTokens,
      totalCost: parseFloat(totalCost),
      sessions: sessions.length,
      recentSessions,
      modelBreakdown,
      timestamp: new Date().toISOString(),
      source: 'real' // 标识数据来源
    };
    
  } catch (error) {
    console.error('Failed to get real usage data:', error);
    return null;
  }
}

export async function GET() {
  try {
    // 尝试获取真实数据
    const realData = await getRealUsageData();
    
    // 如果获取到真实数据，返回真实数据；否则返回模拟数据
    const usageData = realData || mockUsageData;
    
    return NextResponse.json(usageData);
    
  } catch (error) {
    console.error('API error:', error);
    
    // 出错时返回模拟数据
    return NextResponse.json({
      ...mockUsageData,
      error: error instanceof Error ? error.message : 'Unknown error',
      source: 'mock-fallback'
    });
  }
}