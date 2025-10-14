'use client'

import { useState, useEffect } from 'react'
import { usersCollection, ordersCollection, productsCollection, type User, type Product, type Order } from '@/lib/collections'
import { processOrder, initializeDemoData } from '@/lib/transactions'

function useSSRSafeData() {
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState<User[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    setMounted(true)
    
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

export default function OrderManager() {
  const [selectedProduct, setSelectedProduct] = useState<string>('')
  const [quantity, setQuantity] = useState<number>(1)
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const { mounted, user, products, orders } = useSSRSafeData()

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

  const selectedProductData = products?.find(p => p.id === selectedProduct)

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Order & Inventory Management</h1>
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-gray-600">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">Order & Inventory Management</h1>
      
      <div className="bg-blue-50 p-4 rounded-lg">
        <h2 className="text-xl font-semibold text-blue-900">User Information</h2>
        {user && user.length > 0 ? (
          <div className="mt-2 text-gray-700">
            <p><strong>Name:</strong> {user[0].name}</p>
            <p><strong>Email:</strong> {user[0].email}</p>
            <p><strong>Free Orders Remaining:</strong> 
              <span className={`ml-2 px-2 py-1 rounded text-sm font-medium ${
                user[0].freeOrders > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {user[0].freeOrders}
              </span>
            </p>
          </div>
        ) : (
          <p>Loading user data...</p>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Place an Order</h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="product" className="block text-sm font-medium text-gray-700">
              Select Product
            </label>
            <select
              id="product"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="mt-1 block w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Choose a product...</option>
              {products?.map((product: Product) => (
                <option key={product.id} value={product.id}>
                  {product.name} - ${product.price} (Stock: {product.quantity})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="mt-1 block w-full px-3 py-2  text-gray-700 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {selectedProductData && (
            <div className="bg-gray-50  text-gray-700 p-3 rounded">
              <h3 className="font-medium text-gray-900">Order Summary</h3>
              <p>Product: {selectedProductData.name}</p>
              <p>Price per unit: ${selectedProductData.price}</p>
              <p>Quantity: {quantity}</p>
              <p className="font-semibold">Total: ${(selectedProductData.price * quantity).toFixed(2)}</p>
            </div>
          )}

          <button
            onClick={handleOrder}
            disabled={isProcessing || !selectedProduct || quantity <= 0 || !user || user.length === 0 || user[0].freeOrders <= 0}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Processing Order...' : 'Place Order'}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {success && (
          <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            <strong>Success:</strong> {success}
          </div>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Inventory</h2>
        <div className="mb-4 p-2 bg-gray-100  text-gray-700 rounded text-sm">
          Products count: {products?.length || 0}
          {products && products.length > 0 && (
            <div className="mt-1">
              Products: {products.map(p => p.name).join(', ')}
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products?.map((product: Product) => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${product.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      product.quantity > 10 ? 'bg-green-100 text-green-800' :
                      product.quantity > 0 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {product.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Order History</h2>
        {orders && orders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders?.map((order: Order) => {
                  const product = products?.find((p: Product) => p.id === order.productId)
                  return (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {order.id.slice(0, 8)}...
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {product?.name || 'Unknown Product'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.createdAt.toLocaleDateString()}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}