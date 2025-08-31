'use client'

import { useLiveQuery } from '@tanstack/react-db'
import { taskCollection, categoryCollection } from '@/lib/collections'
import { useState } from 'react'
import dynamic from 'next/dynamic'

// Client-side only component that uses useLiveQuery
function TaskListWithQuery() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all')
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all')

  // Live query for tasks
  const { data: tasks = [], isLoading } = useLiveQuery(
    (q) => q
      .from({ task: taskCollection })
      .select(({ task }) => ({
        id: task.id,
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        categoryId: task.categoryId,
        dueDate: task.dueDate,
        tags: task.tags,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
      }))
  )

  // Separate live query for categories
  const { data: categories = [] } = useLiveQuery(
    (q) => q
      .from({ category: categoryCollection })
      .select(({ category }) => ({
        id: category.id,
        name: category.name,
        color: category.color,
      }))
  )



  // 3. Making optimistic mutations - Task status toggle
  const toggleTaskStatus = (taskId: string, newStatus: 'pending' | 'in-progress' | 'completed') => {
    taskCollection.update(taskId, (draft) => {
      draft.status = newStatus
      draft.updatedAt = new Date()
    })
  }

  const bulkCompleteTasks = async () => {
    const pendingTasks = tasks.filter(task => task.status === 'pending')
    
    // Simulate a transaction by updating multiple tasks
    pendingTasks.forEach(task => {
      taskCollection.update(task.id, (draft) => {
        draft.status = 'completed'
        draft.updatedAt = new Date()
      })
    })
  }

  const deleteTask = (taskId: string) => {
    taskCollection.delete(taskId)
  }

  // Helper function to safely format dates
  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return 'N/A'
    try {
      const dateObj = date instanceof Date ? date : new Date(date)
      return dateObj.toISOString().split('T')[0]
    } catch {
      return 'N/A'
    }
  }

  // Filter tasks based on status and priority
  const filteredTasks = tasks.filter(task => {
    const statusMatch = filter === 'all' || task.status === filter
    const priorityMatch = priorityFilter === 'all' || task.priority === priorityFilter
    return statusMatch && priorityMatch
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'pending' | 'in-progress' | 'completed')}
            className="px-3 text-black py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'all' | 'low' | 'medium' | 'high')}
            className="px-3 text-black py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">
                {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
              </h3>
              {filter === 'all' && (
                <button
                  onClick={bulkCompleteTasks}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  Complete All Pending
                </button>
              )}
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredTasks.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500">
                No tasks found. Create your first task to get started!
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div key={task.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="text-lg font-medium text-gray-900">{task.title}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          task.priority === 'high' ? 'bg-red-100 text-red-800' :
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      {task.description && (
                        <p className="mt-1 text-sm text-gray-600">{task.description}</p>
                      )}
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                        <span>Created: {formatDate(task.createdAt)}</span>
                        {task.dueDate && (
                          <span>Due: {formatDate(task.dueDate)}</span>
                        )}
                      </div>
                      
                      {/* Category and Tags */}
                      <div className="mt-3 flex items-center gap-3">
                        {/* Category Badge */}
                        {(() => {
                          const category = categories.find(cat => cat.id === task.categoryId)
                          const categoryName = category?.name || 'Uncategorized'
                          const categoryColor = category?.color || '#6B7280'
                          
                          return (
                            <span 
                              className="px-2 py-1 text-xs font-medium rounded-full"
                              style={{ 
                                backgroundColor: `${categoryColor}20`, 
                                color: categoryColor,
                                border: `1px solid ${categoryColor}40`
                              }}
                            >
                              📁 {categoryName}
                            </span>
                          )
                        })()}
                        
                        {/* Tags */}
                        {task.tags && task.tags.length > 0 && (
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500">🏷️</span>
                            {task.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full border border-gray-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <select
                        value={task.status}
                        onChange={(e) => toggleTaskStatus(task.id, e.target.value as 'pending' | 'in-progress' | 'completed')}
                        className="px-3 text-black py-1 text-sm border border-gray-300 rounded-md"
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Export the client-side only component with dynamic import
export const TaskList = dynamic(() => Promise.resolve(TaskListWithQuery), {
  ssr: false,
  loading: () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
})
