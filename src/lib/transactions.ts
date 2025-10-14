import { createTransaction } from '@tanstack/react-db'
import { usersCollection, ordersCollection, productsCollection, type User, type Order, type Product } from './collections'
import { v4 as uuidv4 } from 'uuid'

export const processOrderTransaction = createTransaction({
  autoCommit: false,
  mutationFn: async ({ transaction }) => {
    try {
      const mutations = transaction.mutations
      
      for (const mutation of mutations) {
        switch (mutation.collection.id) {
          case 'users':
            await simulateApiCall('updateUser')
            break
          case 'orders':
            await simulateApiCall('createOrder')
            break
          case 'products':
            await simulateApiCall('updateInventory')
            break
          default:
            throw new Error(`Unknown collection: ${mutation.collection.id}`)
        }
      }

      await transaction.commit()
    } catch (error) {
      await transaction.rollback()
      throw error
    }
  },
})

async function simulateApiCall(operation: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 100))
  
  if (Math.random() < 0.1) {
    throw new Error(`${operation} failed: Network error`)
  }
}

export async function processOrder(
  userId: string,
  productId: string,
  quantity: number
): Promise<{ success: boolean; rollbackOccurred: boolean }> {
  const user = usersCollection.get(userId)
  const product = productsCollection.get(productId)

  if (!user) {
    throw new Error('User not found')
  }

  if (!product) {
    throw new Error('Product not found')
  }

  if (user.freeOrders <= 0) {
    throw new Error('No free orders remaining')
  }

  if (product.quantity < quantity) {
    throw new Error('Insufficient product quantity in inventory')
  }

  let rollbackOccurred = false

  const orderTransaction = createTransaction({
    autoCommit: true,
    mutationFn: async ({ transaction }) => {
      try {
        const mutations = transaction.mutations
        
        for (const mutation of mutations) {
          switch (mutation.collection.id) {
            case 'users':
              await simulateApiCall('updateUser')
              break
            case 'orders':
              await simulateApiCall('createOrder')
              break
            case 'products':
              await simulateApiCall('updateInventory')
              break
            default:
              throw new Error(`Unknown collection: ${mutation.collection.id}`)
          }
        }
        
      } catch (error) {
        await new Promise(resolve => setTimeout(resolve, 5000))
        rollbackOccurred = true
        throw error
      }
    },
  })

  orderTransaction.mutate(() => {
    usersCollection.update(userId, (draft) => {
      draft.freeOrders -= 1
    })

    const newOrder: Order = {
      id: uuidv4(),
      userId,
      productId,
      quantity,
      status: 'pending',
      createdAt: new Date(),
    }
    ordersCollection.insert(newOrder)

    productsCollection.update(productId, (draft) => {
      draft.quantity -= quantity
    })
  })

  try {
    await orderTransaction.isPersisted.promise
    return { success: true, rollbackOccurred: false }
  } catch {
    return { success: false, rollbackOccurred: rollbackOccurred }
  }
}

export function initializeDemoData() {
  const demoUser: User = {
    id: 'user-1',
    name: 'John Doe',
    email: 'john@example.com',
    freeOrders: 4,
  }

  const demoProducts: Product[] = [
    {
      id: 'product-1',
      name: 'Laptop',
      price: 999.99,
      quantity: 10,
      description: 'High-performance laptop',
    },
    {
      id: 'product-2',
      name: 'Mouse',
      price: 29.99,
      quantity: 50,
      description: 'Wireless mouse',
    },
    {
      id: 'product-3',
      name: 'Keyboard',
      price: 79.99,
      quantity: 25,
      description: 'Mechanical keyboard',
    },
  ]

  const existingUser = usersCollection.get('user-1')
  const existingProducts = Array.from(productsCollection.values())
  
  if (!existingUser) {
    usersCollection.insert(demoUser)
  }

  if (existingProducts.length === 0) {
    demoProducts.forEach(product => {
      productsCollection.insert(product)
    })
  }
}