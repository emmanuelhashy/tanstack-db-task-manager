import { createCollection, localOnlyCollectionOptions } from '@tanstack/react-db'
import { QueryClient } from '@tanstack/react-query'
import { v4 as uuidv4 } from 'uuid'
import { taskSchema, categorySchema, type Task, type Category } from './schema'

// Create a new query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
})

// Mock API functions for demonstration
let mockTasks: Task[] = [
  {
    id: '1',
    title: 'Learn TanStack DB',
    description: 'Study the documentation and build a demo app',
    status: 'in-progress',
    priority: 'high',
    tags: ['learning', 'react'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: 'Build CRUD App',
    description: 'Create a comprehensive CRUD application',
    status: 'pending',
    priority: 'medium',
    tags: ['development', 'demo'],
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
]

const mockApi = {
  tasks: {
    getAll: async (): Promise<Task[]> => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      return mockTasks
    },
    create: async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      const newTask: Task = {
        ...task,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      mockTasks.push(newTask)
      return newTask
    },
    update: async (id: string, updates: Partial<Task>): Promise<Task> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      const taskIndex = mockTasks.findIndex(t => t.id === id)
      if (taskIndex !== -1) {
        mockTasks[taskIndex] = { ...mockTasks[taskIndex], ...updates, updatedAt: new Date() }
      }
      const updatedTask: Task = {
        ...updates,
        id,
        updatedAt: new Date(),
      } as Task
      return updatedTask
    },
    delete: async (id: string): Promise<void> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      mockTasks = mockTasks.filter(t => t.id !== id)
    },
  },
  categories: {
    getAll: async (): Promise<Category[]> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      return [
        {
          id: '1',
          name: 'Work',
          color: '#EF4444',
          description: 'Work-related tasks',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          id: '2',
          name: 'Personal',
          color: '#10B981',
          description: 'Personal tasks',
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
      ]
    },
    create: async (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      const newCategory: Category = {
        ...category,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      return newCategory
    },
    update: async (id: string, updates: Partial<Category>): Promise<Category> => {
      await new Promise(resolve => setTimeout(resolve, 300))
      const updatedCategory: Category = {
        ...updates,
        id,
        updatedAt: new Date(),
      } as Category
      return updatedCategory
    },
    delete: async (id: string): Promise<void> => {
      await new Promise(resolve => setTimeout(resolve, 300))
    },
  },
}

// 1. Defining collections - Task Collection with QueryCollection
export const taskCollection = createCollection(localOnlyCollectionOptions({
  id: 'tasks',
  getKey: (item) => item.id,
  schema: taskSchema,
}))

// Initialize the collection with initial data
mockApi.tasks.getAll().then((initialTasks) => {
  initialTasks.forEach(task => {
    taskCollection.insert(task)
  })
})

// Category Collection
export const categoryCollection = createCollection(localOnlyCollectionOptions({
  id: 'categories',
  getKey: (item) => item.id,
  schema: categorySchema,
}))

// Initialize the category collection with initial data
mockApi.categories.getAll().then((initialCategories) => {
  initialCategories.forEach(category => {
    categoryCollection.insert(category)
  })
})



// Export queryClient for use in other files
export { queryClient }
