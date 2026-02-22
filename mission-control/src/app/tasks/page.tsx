'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { tasks } from '@/data/tasks';

type TaskStatus = 'pending' | 'approved' | 'rejected' | 'published';

export default function Tasks() {
  const searchParams = useSearchParams();
  const initialFilter = (searchParams.get('filter') as 'all' | TaskStatus) || 'all';
  
  const [expanded, setExpanded] = useState<string | null>('1'); // 默认展开第一个
  const [taskList, setTaskList] = useState(tasks);
  const [filter, setFilter] = useState<'all' | TaskStatus>(initialFilter);

  const approveTask = (id: string) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, status: 'approved' as const } : t));
  };

  const rejectTask = (id: string) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, status: 'rejected' as const } : t));
  };

  const publishTask = (id: string) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, status: 'published' as const } : t));
  };

  const pendingTasks = taskList.filter(t => t.status === 'pending');
  const approvedTasks = taskList.filter(t => t.status === 'approved');
  const publishedTasks = taskList.filter(t => t.status === 'published');

  const filteredTasks = filter === 'all' ? taskList : taskList.filter(t => t.status === filter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="text-cyan-400 hover:underline mb-2 inline-block">← 返回</Link>
          <h1 className="text-2xl font-bold">📋 内容审批队列</h1>
          <p className="text-gray-400 text-sm">共 {taskList.length} 个任务，{pendingTasks.length} 个待审批</p>
        </header>

        {/* 筛选器 */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded text-sm ${filter === 'all' ? 'bg-cyan-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            全部 ({taskList.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1 rounded text-sm ${filter === 'pending' ? 'bg-yellow-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            待审批 ({pendingTasks.length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-3 py-1 rounded text-sm ${filter === 'approved' ? 'bg-green-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            已通过 ({approvedTasks.length})
          </button>
          <button
            onClick={() => setFilter('published')}
            className={`px-3 py-1 rounded text-sm ${filter === 'published' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            已发布 ({publishedTasks.length})
          </button>
        </div>

        {/* 任务列表 */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div key={task.id} className="bg-gray-800/80 rounded-lg border border-gray-700 overflow-hidden">
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpanded(expanded === task.id ? null : task.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        task.status === 'pending' ? 'bg-yellow-900 text-yellow-300' :
                        task.status === 'approved' ? 'bg-green-900 text-green-300' :
                        task.status === 'published' ? 'bg-blue-900 text-blue-300' :
                        'bg-red-900 text-red-300'
                      }`}>
                        {task.status === 'pending' ? '待审批' :
                         task.status === 'approved' ? '已通过' :
                         task.status === 'published' ? '已发布' : '已拒绝'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        task.priority === 'high' ? 'bg-red-900 text-red-300' :
                        task.priority === 'medium' ? 'bg-orange-900 text-orange-300' :
                        'bg-green-900 text-green-300'
                      }`}>
                        {task.priority === 'high' ? '高优先级' :
                         task.priority === 'medium' ? '中优先级' : '低优先级'}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-700 rounded text-xs">{task.category}</span>
                    </div>
                    <h3 className="font-medium">{task.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{task.description}</p>
                    <p className="text-gray-500 text-xs mt-2">创建时间：{task.createdAt}</p>
                  </div>
                  <span className="text-xl text-gray-500 ml-4">{expanded === task.id ? '▼' : '▶'}</span>
                </div>
              </div>
              
              {expanded === task.id && (
                <div className="px-4 pb-4 border-t border-gray-700">
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans mt-3 max-h-[500px] overflow-y-auto bg-gray-900/50 p-4 rounded" data-task-id={task.id}>
                    {task.content}
                  </pre>
                  
                  {/* 复制按钮 */}
                  <button 
                    onClick={() => {
                      const preElement = document.querySelector(`[data-task-id="${task.id}"]`);
                      if (!preElement) return;
                      
                      const content = preElement.textContent || '';
                      const textArea = document.createElement('textarea');
                      textArea.value = content;
                      textArea.style.position = 'fixed';
                      textArea.style.left = '-999999px';
                      textArea.style.top = '-999999px';
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();
                      
                      try {
                        const successful = document.execCommand('copy');
                        if (successful) {
                          alert('内容已复制到剪贴板！');
                        } else {
                          throw new Error('复制命令失败');
                        }
                      } catch (err) {
                        console.error('复制失败:', err);
                        // 尝试使用现代API作为备选
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(content)
                            .then(() => alert('内容已复制到剪贴板！'))
                            .catch(() => alert('复制失败，请手动复制内容'));
                        } else {
                          alert('复制失败，请手动复制内容');
                          // 自动选中内容供用户手动复制
                          const range = document.createRange();
                          range.selectNode(preElement);
                          window.getSelection()?.removeAllRanges();
                          window.getSelection()?.addRange(range);
                        }
                      } finally {
                        document.body.removeChild(textArea);
                      }
                    }}
                    className="mt-3 w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    📋 复制内容
                  </button>
                  
                  {/* 审批按钮（仅待审批状态显示） */}
                  {task.status === 'pending' && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => approveTask(task.id)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded text-sm transition-colors"
                      >
                        ✅ 通过
                      </button>
                      <button
                        onClick={() => rejectTask(task.id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded text-sm transition-colors"
                      >
                        ❌ 拒绝
                      </button>
                    </div>
                  )}
                  
                  {/* 发布按钮（已通过状态显示） */}
                  {task.status === 'approved' && (
                    <button
                      onClick={() => publishTask(task.id)}
                      className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-sm transition-colors"
                    >
                      🚀 发布
                    </button>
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