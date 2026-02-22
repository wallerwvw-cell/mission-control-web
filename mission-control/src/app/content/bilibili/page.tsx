'use client';

import { useState } from 'react';
import Link from 'next/link';
import { bilibiliVideos } from '@/data/bilibili';

export default function Bilibili() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-4">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">🎬 B站视频脚本库</h1>
          <p className="text-slate-400 text-sm">共 {bilibiliVideos.length} 个视频脚本（完整原始内容）</p>
        </header>

        <div className="space-y-2">
          {bilibiliVideos.map((video) => (
            <div key={video.id} className="bg-slate-800/80 rounded-lg border border-slate-700 overflow-hidden">
              <div 
                className="p-3 cursor-pointer"
                onClick={() => setExpanded(expanded === video.id ? null : video.id)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-sm">{video.id}. {video.title}</h3>
                    <p className="text-slate-400 text-xs">{video.desc}</p>
                  </div>
                  <span className="text-lg text-slate-500">{expanded === video.id ? '▼' : '▶'}</span>
                </div>
              </div>
              
              {expanded === video.id && (
                <div className="px-3 pb-3 border-t border-slate-700">
                  <pre className="text-sm text-slate-300 whitespace-pre-wrap font-sans mt-3 max-h-[500px] overflow-y-auto bg-slate-900/50 p-3 rounded">
                    {video.content}
                  </pre>
                  <button 
                    onClick={() => {
                      // 使用更兼容的复制方法
                      const textArea = document.createElement('textarea');
                      textArea.value = video.content;
                      textArea.style.position = 'fixed';
                      textArea.style.left = '-999999px';
                      textArea.style.top = '-999999px';
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();
                      
                      try {
                        const successful = document.execCommand('copy');
                        if (successful) {
                          alert('脚本已复制到剪贴板！');
                        } else {
                          throw new Error('复制命令失败');
                        }
                      } catch (err) {
                        console.error('复制失败:', err);
                        // 尝试使用现代API作为备选
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(video.content)
                            .then(() => alert('脚本已复制到剪贴板！'))
                            .catch(() => alert('复制失败，请手动复制内容'));
                        } else {
                          alert('复制失败，请手动复制内容');
                        }
                      } finally {
                        document.body.removeChild(textArea);
                      }
                    }}
                    className="mt-2 w-full bg-cyan-700 hover:bg-cyan-600 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    📋 复制脚本
                  </button>
                  {video.originalFile && (
                    <p className="text-xs text-slate-400 mt-2">
                      原始文件：{video.originalFile}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}