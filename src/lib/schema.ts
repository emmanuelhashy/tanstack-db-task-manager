import { z } from 'zod'

// Task schema for main CRUD operations
export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in-progress', 'completed']).default('pending'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  categoryId: z.string().optional(),
  dueDate: z.date().optional(),
  assignedTo: z.string().optional(),
  tags: z.array(z.string()).default([]),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
})

// Category schema for organizing tasks
export const categorySchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Category name is required'),
  color: z.string().default('#3B82F6'),
  description: z.string().optional(),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
})

export type Task = z.infer<typeof taskSchema>
export type Category = z.infer<typeof categorySchema>
