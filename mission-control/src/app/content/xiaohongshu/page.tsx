'use client';

import { useState } from 'react';
import Link from 'next/link';
import { xiaohongshuNotes } from '@/data/xiaohongshu';

export default function Xiaohongshu() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-rose-800 to-pink-900 text-white p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-4">
          <Link href="/" className="text-pink-300 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">📕 小红书笔记库</h1>
          <p className="text-pink-300 text-sm">共 {xiaohongshuNotes.length} 篇笔记（完整原始内容）</p>
        </header>

        <div className="space-y-2">
          {xiaohongshuNotes.map((note) => (
            <div key={note.id} className="bg-pink-900/80 rounded-lg border border-pink-700 overflow-hidden">
              <div 
                className="p-3 cursor-pointer"
                onClick={() => setExpanded(expanded === note.id ? null : note.id)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-sm">{note.id}. {note.title}</h3>
                    <p className="text-pink-300 text-xs">{note.tags}</p>
                  </div>
                  <span className="text-lg text-pink-500">{expanded === note.id ? '▼' : '▶'}</span>
                </div>
              </div>
              
              {expanded === note.id && (
                <div className="px-3 pb-3 border-t border-pink-700">
                  <pre className="text-sm text-pink-100 whitespace-pre-wrap font-sans mt-3 max-h-[500px] overflow-y-auto bg-pink-950/50 p-3 rounded">
                    {note.content}
                  </pre>
                  <button 
                    onClick={() => {
                      // 使用更兼容的复制方法
                      const textArea = document.createElement('textarea');
                      textArea.value = note.content;
                      textArea.style.position = 'fixed';
                      textArea.style.left = '-999999px';
                      textArea.style.top = '-999999px';
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();
                      
                      try {
                        const successful = document.execCommand('copy');
                        if (successful) {
                          alert('笔记内容已复制到剪贴板！');
                        } else {
                          throw new Error('复制命令失败');
                        }
                      } catch (err) {
                        console.error('复制失败:', err);
                        // 尝试使用现代API作为备选
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(note.content)
                            .then(() => alert('笔记内容已复制到剪贴板！'))
                            .catch(() => alert('复制失败，请手动复制内容'));
                        } else {
                          alert('复制失败，请手动复制内容');
                        }
                      } finally {
                        document.body.removeChild(textArea);
                      }
                    }}
                    className="mt-2 w-full bg-pink-700 hover:bg-pink-600 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    📋 复制内容
                  </button>
                  {note.originalFile && (
                    <p className="text-xs text-pink-400 mt-2">
                      原始文件：{note.originalFile}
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