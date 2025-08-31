'use client'

import { useState } from 'react'
import { TaskList } from '@/components/TaskList'
import { TaskForm } from '@/components/TaskForm'

export default function Home() {
  const [showTaskForm, setShowTaskForm] = useState(false)

  const handleCreateTask = () => {
    setShowTaskForm(true)
  }

  const handleCloseTaskForm = () => {
    setShowTaskForm(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">Task Management</h2>
                  <button
                    onClick={handleCreateTask}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    + Create Task
                  </button>
                </div>
              </div>
              <div className="p-6">
                <TaskList />
              </div>
            </div>
      </main>

      {showTaskForm && (
        <TaskForm
          onClose={handleCloseTaskForm}
        />
      )}
    </div>
  )
}
