import { createCollection, localOnlyCollectionOptions } from '@tanstack/react-db'
import { z } from 'zod'

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  freeOrders: z.number().min(0),
  email: z.string().email(),
})

export const OrderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  productId: z.string(),
  quantity: z.number().min(1),
  status: z.enum(['pending', 'completed', 'failed']),
  createdAt: z.date(),
})

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().min(0),
  quantity: z.number().min(0),
  description: z.string().optional(),
})

export type User = z.infer<typeof UserSchema>
export type Order = z.infer<typeof OrderSchema>
export type Product = z.infer<typeof ProductSchema>

export const usersCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'users',
    getKey: (user: User) => user.id,
    schema: UserSchema,
  })
)

export const ordersCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'orders',
    getKey: (order: Order) => order.id,
    schema: OrderSchema,
  })
)

export const productsCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'products',
    getKey: (product: Product) => product.id,
    schema: ProductSchema,
  })
)