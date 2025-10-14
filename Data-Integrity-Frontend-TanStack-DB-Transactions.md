# Data Integrity in the Frontend with TanStack DB Transactions

## Introduction

Frontend developers have long struggled with maintaining data integrity in client-side applications. Consider this common scenario: a user places an order for a laptop, and your app needs to:

1. Deduct one free order from their account
2. Create the order record
3. Reduce the laptop's inventory count

What happens if step 2 succeeds but step 3 fails? You're left with inconsistent data - the user lost a free order but the inventory wasn't updated. Traditional state management solutions like Redux or Context API don't provide built-in transaction support, leaving developers to manually handle rollbacks and error recovery.

TanStack DB introduces **atomic transactions** to the frontend, bringing database-level data integrity to client-side applications. With transactions, either all operations succeed together, or they all fail together (no partial updates, no data corruption).

In this Tutorial, we'll explore Tanstack DB's transaction by building client-side applications with atomic operations, rollback capabilities, and optimistic updates.

## Understanding TanStack DB Transactions

Before diving into our order management demo, let's understand the core concepts that make TanStack DB transactions so powerful.

TanStack DB transactions follow the **ACID principles**:

- **Atomicity**: All operations succeed or all fail
- **Consistency**: Data remains in a valid state
- **Isolation**: Concurrent transactions don't interfere
- **Durability**: Committed changes persist



Unlike traditional databases that lock data during transactions, TanStack DB uses **optimistic updates**. The UI updates immediately (giving users instant feedback), but the transaction can still rollback if the underlying operations fail.

Every TanStack DB transaction follows this pattern:

1. **Create** the transaction with a `mutationFn`
2. **Mutate** collections with optimistic updates
3. **Execute** the `mutationFn` (API calls, validations, etc.)
4. **Commit** if successful, or **rollback** if failed

Here is a basic Implementation:

```javascript
const tx = createTransaction({
  mutationFn: async ({ transaction }) => {
    // Send all mutations to API
    await api.saveChanges(transaction.mutations)
  }
})

tx.mutate(() => {
  collection.insert({ id: "1", text: "Buy milk" })
  collection.update("2", draft => { draft.completed = true })
})

await tx.isPersisted.promise
```

## Building Our Order Management Demo

Let's build a complete order management system that demonstrates data integrity with TanStack DB transactions. Our app will handle:

- Users with limited free orders
- Product inventory management  
- Atomic order processing with rollback capabilities
- Real-time UI updates with transaction feedback

### Project Setup

Let's start by creating a new Next.js project and installing the required dependencies:

```bash
# Create a new Next.js project with TypeScript
npx create-next-app@latest tanstack-db-order-manager --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Navigate to the project directory
cd tanstack-db-order-manager

# Install TanStack DB and required dependencies
npm install @tanstack/react-db zod uuid
npm install --save-dev @types/uuid
```

Now let's set up our TanStack DB collections with proper schemas:

```typescript
// src/lib/collections.ts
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
```

Next, create the users collection with local-only persistence:

```typescript
// src/lib/collections.ts
export const usersCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'users',
    getKey: (user: User) => user.id,
    schema: UserSchema,
    onInsert: async ({ transaction }) => {
      console.log('User inserted:', transaction.mutations[0]?.modified)
    },
    onUpdate: async ({ transaction }) => {
      console.log('User updated:', transaction.mutations[0]?.modified)
    },
    onDelete: async ({ transaction }) => {
      console.log('User deleted:', transaction.mutations[0]?.key)
    },
  })
)
```

Create the orders collection with local-only persistence:

```typescript
export const ordersCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'orders',
    getKey: (order: Order) => order.id,
    schema: OrderSchema,
    onInsert: async ({ transaction }) => {
      console.log('Order inserted:', transaction.mutations[0]?.modified)
    },
    onUpdate: async ({ transaction }) => {
      console.log('Order updated:', transaction.mutations[0]?.modified)
    },
    onDelete: async ({ transaction }) => {
      console.log('Order deleted:', transaction.mutations[0]?.key)
    },
  })
)
```

Now, create the products collection with local-only persistence:

```typescript
export const productsCollection = createCollection(
  localOnlyCollectionOptions({
    id: 'products',
    getKey: (product: Product) => product.id,
    schema: ProductSchema,
    onInsert: async ({ transaction }) => {
      console.log('Product inserted:', transaction.mutations[0]?.modified)
    },
    onUpdate: async ({ transaction }) => {
      console.log('Product updated:', transaction.mutations[0]?.modified)
    },
    onDelete: async ({ transaction }) => {
      console.log('Product deleted:', transaction.mutations[0]?.key)
    },
  })
)
```

### Setting Up Providers

Next, we need to set up the TanStack Query provider for our app. Create the providers file:

```typescript
// src/app/providers.tsx
'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient()

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

Update your app layout to include the providers:

```typescript
// src/app/layout.tsx
import { Providers } from './providers'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
```

Update your main page to render the OrderManager component:

```typescript
// src/app/page.tsx
'use client'

import OrderManager from '@/components/OrderManager'

export default function Home() {
  return <OrderManager />
}
```

### Building the Transaction Engine

Let's build our transaction engine progressively, understanding each piece as we go.

First, we need the core imports and a way to simulate real-world API failures:

```typescript
// src/lib/transactions.ts
import { createTransaction } from '@tanstack/react-db'
import { v4 as uuidv4 } from 'uuid'
import { usersCollection, ordersCollection, productsCollection, type User, type Order, type Product } from './collections'

async function simulateApiCall(operation: string, data: unknown): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 100))

  if (Math.random() < 0.1) {
    throw new Error(`${operation} failed: Network error`)
  }

  console.log(`${operation} succeeded:`, data)
}
```

Here, we import TanStack DB's `createTransaction` function and our collections. The `simulateApiCall` function mimics real API behavior with network delays and random failures which is crucial for testing our transaction rollback logic.

Before creating any transaction, we'll validate our inputs:

```typescript
// src/lib/transactions.ts
export async function processOrder(
  userId: string,
  productId: string,
  quantity: number
): Promise<{ success: boolean; rollbackOccurred: boolean }> {
  const user = usersCollection.get(userId)
  const product = productsCollection.get(productId)

  if (!user) throw new Error('User not found')
  if (!product) throw new Error('Product not found')
  if (user.freeOrders <= 0) throw new Error('No free orders remaining')
  if (product.quantity < quantity) throw new Error('Insufficient inventory')

  let rollbackOccurred = false
```

The `processOrder` function checks that the user exists, has free orders available, and that the product has sufficient inventory. This prevents us from starting transactions that are doomed to fail.

Now let's create the atomic transaction with its mutation function. Add the following to the `processOrder` function:

```typescript
  // src/lib/transactions.ts
  const orderTransaction = createTransaction({
    autoCommit: true,
    mutationFn: async ({ transaction }) => {
      try {
        const mutations = transaction.mutations

        for (const mutation of mutations) {
          switch (mutation.collection.id) {
            case 'users':
              await simulateApiCall('updateUser', mutation.modified)
              break
            case 'orders':
              await simulateApiCall('createOrder', mutation.modified)
              break
            case 'products':
              await simulateApiCall('updateInventory', mutation.modified)
              break
            default:
              throw new Error(`Unknown collection: ${mutation.collection.id}`)
          }
        }
      } catch (error) {
        rollbackOccurred = true
        throw error
      }
    },
  })
```

The `mutationFn` is where the magic happens. TanStack DB calls this function with all the mutations we're about to make. We simulate API calls for each mutation and if any fail, the entire transaction rolls back automatically. `autoCommit: true` lets TanStack DB handle commit/rollback automatically

Now we'll add the mutations that will update our UI immediately:

```typescript
  // src/lib/transactions.ts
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
```

Inside `mutate()`, we perform all our data changes. `mutate()` adds all mutations to the transaction. The `usersCollection.update` mutation deducts free order from the user collection, `ordersCollection.insert` create the order, and `productsCollection.update` deducts product quantity from inventory. The UI updates instantly, but TanStack DB keeps track of these changes. If the `mutationFn` fails, these changes get rolled back automatically. 

Finally, we wait for the transaction to complete and handle the result:

```typescript
  // src/lib/transactions.ts
  try {
    await orderTransaction.isPersisted.promise
    return { success: true, rollbackOccurred: false }
  } catch (error) {
    return { success: false, rollbackOccurred: true }
  }
}
```

Here, we wait for `isPersisted.promise` to resolve. If the `mutationFn` succeeds, this resolves and our changes are committed. If it fails, this rejects and all changes are rolled back.

Let's add some demo data to make our app functional:

```typescript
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
```

Here, we create a demo user with 4 free orders and some sample products. The duplicate checks ensure we don't create multiple copies when the component re-renders.

### Building the Reactive UI Component

Let's build our UI component progressively, understanding how each piece creates a reactive, transaction-aware interface.

First, we'll set up our imports and component structure:

```typescript
// src/components/OrderManager.tsx
'use client'

import { useState, useEffect } from 'react'
import { usersCollection, ordersCollection, productsCollection, type User, type Product, type Order } from '@/lib/collections'
import { processOrder, initializeDemoData } from '@/lib/transactions'
```

Here, we import React hooks for state management and our TanStack DB collections. The `'use client'` directive ensures this component runs on the client side, which is essential for TanStack DB's reactivity.

Now, let's create a custom hook for SSR-safe data fetching that subscribes to collection changes:

```typescript
// src/components/OrderManager.tsx
function useSSRSafeData() {
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState<User[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    setMounted(true)
    
    // Subscribe to collection changes for real-time updates
    const unsubscribeUsers = usersCollection.subscribeChanges(() => {
      const userData = Array.from(usersCollection.values())
      setUser(userData.filter((u: User) => u.id === 'user-1'))
    }, { includeInitialState: true })
    
    const unsubscribeProducts = productsCollection.subscribeChanges(() => {
      const productData = Array.from(productsCollection.values())
      setProducts(productData)
    }, { includeInitialState: true })
    
    const unsubscribeOrders = ordersCollection.subscribeChanges(() => {
      const orderData = Array.from(ordersCollection.values())
      setOrders(orderData)
    }, { includeInitialState: true })

    initializeDemoData()

    return () => {
      unsubscribeUsers()
      unsubscribeProducts()
      unsubscribeOrders()
    }
  }, [])

  return { mounted, user, products, orders }
}
```

This hook is the heart of our reactive UI. `subscribeChanges` automatically updates our component state whenever collections change. The `includeInitialState: true` option ensures we get the current data immediately. The cleanup function prevents memory leaks by unsubscribing when the component unmounts.

Next, we'll set up our component's state for user interactions:

```typescript
// src/components/OrderManager.tsx
export default function OrderManager() {
  const [selectedProduct, setSelectedProduct] = useState<string>('')
  const [quantity, setQuantity] = useState<number>(1)
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const { mounted, user, products, orders } = useSSRSafeData()
```

We manage form state (`selectedProduct`, `quantity`), processing state (`isProcessing`), and user feedback (`error`, `success`). The `mounted` state ensures we only render after client-side hydration.

Now let's create the function that handles order processing with transaction feedback:

```typescript
// src/components/OrderManager.tsx
  const handleOrder = async () => {
    if (!selectedProduct || quantity <= 0) {
      setError('Please select a product and enter a valid quantity')
      return
    }

    setIsProcessing(true)
    setError('')
    setSuccess('')

    try {
      const result = await processOrder('user-1', selectedProduct, quantity)
      
      if (result.success) {
        setSuccess('Order processed successfully!')
        setSelectedProduct('')
        setQuantity(1)
      } else if (result.rollbackOccurred) {
        setError('Order failed and was rolled back due to API error')
      } else {
        setError('Order failed for an unknown reason')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsProcessing(false)
    }
  }
```

This function calls our `processOrder` transaction and provides clear feedback to users. The `result.success` and `result.rollbackOccurred` flags let us distinguish between successful orders and rollback scenarios.

Next, we'll build the user information section:

```typescript
// src/components/OrderManager.tsx
  const selectedProductData = products?.find(p => p.id === selectedProduct)

  if (!mounted) {
    return <div className="p-8 text-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Order Management System
        </h1>
        
        {/* User Information */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">User Information</h2>
          {user.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <span className="font-medium">Name:</span> {user[0].name}
              </div>
              <div>
                <span className="font-medium">Email:</span> {user[0].email}
              </div>
              <div>
                <span className="font-medium">Free Orders:</span> 
                <span className={`ml-2 px-2 py-1 rounded text-sm ${
                  user[0].freeOrders > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {user[0].freeOrders}
                </span>
              </div>
            </div>
          )}
        </div>
```

This section displays user information with real-time updates. The free orders count changes color based on availability, and updates instantly when transactions occur.

Now, let's build the order form with product selection:

```typescript
// src/components/OrderManager.tsx
        {/* Product Selection */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Place Order</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isProcessing}
              >
                <option value="">Choose a product...</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - ${product.price} (Stock: {product.quantity})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isProcessing}
              />
            </div>
          </div>
```

The product dropdown shows real-time inventory levels, and the quantity input is validated. Both inputs are disabled during transaction processing to prevent conflicts.

Let's add the order summary and processing button:

```typescript
// src/components/OrderManager.tsx
          {selectedProductData && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-900">Order Summary</h3>
              <p className="text-blue-700">
                {quantity} × {selectedProductData.name} = ${(selectedProductData.price * quantity).toFixed(2)}
              </p>
              <p className="text-sm text-blue-600">
                Remaining stock: {selectedProductData.quantity - quantity}
              </p>
            </div>
          )}

          <button
            onClick={handleOrder}
            disabled={isProcessing || !selectedProduct || user[0]?.freeOrders <= 0}
            className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Processing...' : 'Place Order'}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-800">{success}</p>
            </div>
          )}
        </div>
```

The order summary calculates totals and shows remaining stock. The button is disabled when processing or when prerequisites aren't met. Success and error messages provide clear transaction feedback.

Now let's display the current inventory:

```typescript
// src/components/OrderManager.tsx
        {/* Product Inventory */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Product Inventory</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <p className="text-gray-600">${product.price}</p>
                <p className="text-sm text-gray-500">Stock: {product.quantity}</p>
                {product.description && (
                  <p className="text-sm text-gray-400 mt-2">{product.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
```

This section displays all products with their current inventory levels. Stock quantities update instantly when orders are processed or rolled back.

Finally, we'll display the order history:

```typescript
// src/components/OrderManager.tsx
        {/* Order History */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Order History</h2>
          {orders.length === 0 ? (
            <p className="text-gray-500">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => {
                const product = products.find(p => p.id === order.productId)
                return (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{product?.name}</h3>
                        <p className="text-sm text-gray-600">
                          Quantity: {order.quantity} | 
                          Status: <span className={`px-2 py-1 rounded text-xs ${
                            order.status === 'completed' ? 'bg-green-100 text-green-800' :
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {order.status}
                          </span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {order.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

The order history shows all transactions with their status. New orders appear instantly, and failed orders show their rollback status.

Here is what our final build looks like:

Notice how All UI changes are reverted automatically as Order failed and was rolled back due to an error from one of the simulated API calls.

You can find the complete source code for this demo on [GitHub](https://github.com/emmanuelhashy/tanstack-db-transactions-demo).

## Conclusion

Data integrity isn’t just a backend concern, it matters just as much on the frontend. TanStack DB transactions bring database-level consistency to the client side, solving one of the most challenging problems in frontend development. Instead of relying on manual error handling for operations that span multiple data sources, you can use transactions to ensure atomicity and predictable rollbacks.

In this tutorial, we built an order management application that demonstrates atomic operations, rollback handling, and optimistic updates (showing how these concepts work together to create a seamless and reliable user experience).
By combining atomic transactions with optimistic UI updates, you can build applications that feel instant to users while maintaining strict data consistency behind the scenes.