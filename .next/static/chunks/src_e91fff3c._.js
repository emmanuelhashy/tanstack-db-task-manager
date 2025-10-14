(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/schema.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cartItemSchema",
    ()=>cartItemSchema,
    "cartSchema",
    ()=>cartSchema,
    "inventorySchema",
    ()=>inventorySchema,
    "orderItemSchema",
    ()=>orderItemSchema,
    "orderSchema",
    ()=>orderSchema,
    "productSchema",
    ()=>productSchema,
    "transactionLogSchema",
    ()=>transactionLogSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z>");
;
const productSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Product name is required'),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Price must be positive'),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Category is required'),
    sku: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'SKU is required'),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().url().optional(),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(true),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date()),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date())
});
const inventorySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(0, 'Quantity cannot be negative'),
    reservedQuantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(0).default(0),
    minStockLevel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(0).default(0),
    maxStockLevel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(0).optional(),
    location: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    lastUpdated: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date())
});
const orderItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    productName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().positive('Quantity must be positive'),
    unitPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Unit price must be positive'),
    totalPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Total price must be positive')
});
const orderSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    customerId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    customerName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    customerEmail: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
    ]).default('pending'),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(orderItemSchema),
    subtotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Subtotal must be positive'),
    tax: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0, 'Tax cannot be negative'),
    shipping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0, 'Shipping cannot be negative'),
    total: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Total must be positive'),
    shippingAddress: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        street: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        state: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        zipCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()
    }),
    paymentMethod: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    paymentStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending',
        'paid',
        'failed',
        'refunded'
    ]).default('pending'),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date()),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date())
});
const cartItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().positive('Quantity must be positive'),
    addedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date())
});
const cartSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    customerId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(cartItemSchema).default([]),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date()),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date())
});
const transactionLogSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    transactionId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'reserve',
        'commit',
        'rollback',
        'release'
    ]),
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int(),
    timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date().default(()=>new Date()),
    metadata: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any()).optional()
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/ecommerce-collections.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "cartCollection",
    ()=>cartCollection,
    "createCheckoutTransaction",
    ()=>createCheckoutTransaction,
    "createInventoryTransaction",
    ()=>createInventoryTransaction,
    "getCartItems",
    ()=>getCartItems,
    "getCartTotal",
    ()=>getCartTotal,
    "initializeEcommerceData",
    ()=>initializeEcommerceData,
    "inventoryCollection",
    ()=>inventoryCollection,
    "mockApi",
    ()=>mockApi,
    "orderCollection",
    ()=>orderCollection,
    "processCheckout",
    ()=>processCheckout,
    "productCollection",
    ()=>productCollection,
    "queryClient",
    ()=>queryClient,
    "removeFromCart",
    ()=>removeFromCart,
    "transactionLogCollection",
    ()=>transactionLogCollection,
    "updateCartItemQuantity",
    ()=>updateCartItemQuantity,
    "updateInventory",
    ()=>updateInventory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/db/dist/esm/collection.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$transactions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/db/dist/esm/transactions.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/db/dist/esm/local-only.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/esm-browser/v4.js [app-client] (ecmascript) <export default as v4>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schema.ts [app-client] (ecmascript)");
;
;
;
// Comprehensive polyfill for crypto.randomUUID in Node.js environment
if (typeof globalThis.crypto === 'undefined') {
    globalThis.crypto = {};
}
if (typeof globalThis.crypto.randomUUID !== 'function') {
    globalThis.crypto.randomUUID = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
}
// Also set it on the global crypto object
if (typeof globalThis.crypto === 'undefined') {
    globalThis.crypto = {
        randomUUID: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])()
    };
} else if (typeof globalThis.crypto.randomUUID !== 'function') {
    globalThis.crypto.randomUUID = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
}
;
// Create a new query client for e-commerce
const queryClient = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClient"]({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10
        }
    }
});
// Mock API functions for e-commerce operations
const mockApi = {
    products: {
        getAll: async ()=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return [
                {
                    id: '1',
                    name: 'Wireless Headphones',
                    description: 'High-quality wireless headphones with noise cancellation',
                    price: 199.99,
                    category: 'Electronics',
                    sku: 'WH-001',
                    imageUrl: 'https://example.com/headphones.jpg',
                    isActive: true,
                    createdAt: new Date('2024-01-01'),
                    updatedAt: new Date('2024-01-01')
                },
                {
                    id: '2',
                    name: 'Smart Watch',
                    description: 'Fitness tracking smart watch with heart rate monitor',
                    price: 299.99,
                    category: 'Electronics',
                    sku: 'SW-002',
                    imageUrl: 'https://example.com/smartwatch.jpg',
                    isActive: true,
                    createdAt: new Date('2024-01-02'),
                    updatedAt: new Date('2024-01-02')
                },
                {
                    id: '3',
                    name: 'Coffee Maker',
                    description: 'Automatic drip coffee maker with programmable timer',
                    price: 89.99,
                    category: 'Kitchen',
                    sku: 'CM-003',
                    imageUrl: 'https://example.com/coffeemaker.jpg',
                    isActive: true,
                    createdAt: new Date('2024-01-03'),
                    updatedAt: new Date('2024-01-03')
                }
            ];
        },
        create: async (product)=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return {
                ...product,
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                createdAt: new Date(),
                updatedAt: new Date()
            };
        },
        update: async (id, updates)=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return {
                ...updates,
                id,
                updatedAt: new Date()
            };
        },
        delete: async (id)=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
        }
    },
    inventory: {
        getAll: async ()=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return [
                {
                    id: '1',
                    productId: '1',
                    quantity: 50,
                    reservedQuantity: 0,
                    minStockLevel: 10,
                    maxStockLevel: 100,
                    location: 'Warehouse A',
                    lastUpdated: new Date()
                },
                {
                    id: '2',
                    productId: '2',
                    quantity: 25,
                    reservedQuantity: 0,
                    minStockLevel: 5,
                    maxStockLevel: 50,
                    location: 'Warehouse A',
                    lastUpdated: new Date()
                },
                {
                    id: '3',
                    productId: '3',
                    quantity: 15,
                    reservedQuantity: 0,
                    minStockLevel: 5,
                    maxStockLevel: 30,
                    location: 'Warehouse B',
                    lastUpdated: new Date()
                }
            ];
        },
        update: async (id, updates)=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return {
                ...updates,
                id,
                lastUpdated: new Date()
            };
        }
    },
    orders: {
        create: async (order)=>{
            await new Promise((resolve)=>setTimeout(resolve, 500));
            return {
                ...order,
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                createdAt: new Date(),
                updatedAt: new Date()
            };
        },
        update: async (id, updates)=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return {
                ...updates,
                id,
                updatedAt: new Date()
            };
        },
        getAll: async ()=>{
            await new Promise((resolve)=>setTimeout(resolve, 300));
            return [];
        }
    },
    payments: {
        processPayment: async (orderId, amount, paymentMethod)=>{
            await new Promise((resolve)=>setTimeout(resolve, 1000));
            // Simulate payment processing with 90% success rate
            if (Math.random() > 0.1) {
                return {
                    success: true,
                    transactionId: "txn_".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])())
                };
            } else {
                return {
                    success: false,
                    error: 'Payment declined by bank'
                };
            }
        }
    }
};
const productCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'products',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["productSchema"]
}));
const inventoryCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'inventory',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inventorySchema"]
}));
const orderCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'orders',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderSchema"]
}));
const cartCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'cart',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartSchema"]
}));
const transactionLogCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'transactionLogs',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transactionLogSchema"]
}));
// Initialize collections with mock data
const initializeCollections = async ()=>{
    try {
        const [products, inventory] = await Promise.all([
            mockApi.products.getAll(),
            mockApi.inventory.getAll()
        ]);
        // Insert products
        for (const product of products){
            try {
                productCollection.insert(product);
            } catch (error) {
                console.error('Failed to insert product:', product.id, error);
            }
        }
        // Insert inventory
        for (const inv of inventory){
            try {
                inventoryCollection.insert(inv);
            } catch (error) {
                console.error('Failed to insert inventory:', inv.id, error);
            }
        }
        // Create a default cart
        const defaultCart = {
            id: 'default-cart',
            items: [],
            createdAt: new Date(),
            updatedAt: new Date()
        };
        try {
            cartCollection.insert(defaultCart);
        } catch (error) {
            console.error('Failed to insert default cart:', error);
        }
    } catch (error) {
        console.error('Failed to initialize collections:', error);
    }
};
const initializeEcommerceData = async ()=>{
    try {
        await initializeCollections();
        console.log('E-commerce data initialized successfully');
    } catch (error) {
        console.error('Failed to initialize e-commerce data:', error);
    }
};
const createCheckoutTransaction = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$transactions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTransaction"])({
        // We no longer inspect transaction.mutations here. Mutation side-effects
        // (e.g., payment) are handled by the caller after commit.
        mutationFn: async ()=>{},
        autoCommit: true
    });
};
const createInventoryTransaction = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$transactions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTransaction"])({
        mutationFn: async (param)=>{
            let { transaction } = param;
            console.log('Processing inventory transaction:', transaction.mutations);
            // Simulate inventory API calls
            const mutations = transaction.mutations;
            for (const mutation of mutations){
                if (mutation.type === 'update' && mutation.collection.id === 'inventory') {
                    const inventory = mutation.item;
                    await mockApi.inventory.update(inventory.id, inventory);
                }
            }
        },
        autoCommit: true
    });
};
const addToCart = async (productId, quantity)=>{
    try {
        const cartData = await cartCollection.toArrayWhenReady();
        const cart = cartData.find((c)=>c.id === 'default-cart');
        if (!cart) return;
        const existingItem = cart.items.find((item)=>item.productId === productId);
        if (existingItem) {
            cartCollection.update('default-cart', (draft)=>{
                const itemIndex = draft.items.findIndex((item)=>item.productId === productId);
                if (itemIndex !== -1) {
                    draft.items[itemIndex].quantity += quantity;
                }
            });
        } else {
            cartCollection.update('default-cart', (draft)=>{
                draft.items.push({
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                    productId,
                    quantity,
                    addedAt: new Date()
                });
            });
        }
    } catch (error) {
        console.error('Failed to add to cart:', error);
    }
};
const removeFromCart = (productId)=>{
    cartCollection.update('default-cart', (draft)=>{
        draft.items = draft.items.filter((item)=>item.productId !== productId);
    });
};
const updateCartItemQuantity = (productId, quantity)=>{
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    cartCollection.update('default-cart', (draft)=>{
        const itemIndex = draft.items.findIndex((item)=>item.productId === productId);
        if (itemIndex !== -1) {
            draft.items[itemIndex].quantity = quantity;
        }
    });
};
const getCartTotal = async ()=>{
    try {
        const cartData = await cartCollection.toArrayWhenReady();
        const cart = cartData.find((c)=>c.id === 'default-cart');
        if (!cart) return 0;
        const productsData = await productCollection.toArrayWhenReady();
        return cart.items.reduce((total, item)=>{
            const product = productsData.find((p)=>p.id === item.productId);
            if (!product) return total;
            return total + product.price * item.quantity;
        }, 0);
    } catch (error) {
        console.error('Failed to get cart total:', error);
        return 0;
    }
};
const getCartItems = async ()=>{
    try {
        const cartData = await cartCollection.toArrayWhenReady();
        const cart = cartData.find((c)=>c.id === 'default-cart');
        if (!cart) return [];
        const productsData = await productCollection.toArrayWhenReady();
        return cart.items.map((item)=>{
            const product = productsData.find((p)=>p.id === item.productId);
            return {
                ...item,
                product,
                totalPrice: product ? product.price * item.quantity : 0
            };
        }).filter((item)=>item.product);
    } catch (error) {
        console.error('Failed to get cart items:', error);
        return [];
    }
};
const processCheckout = async (customerInfo)=>{
    const cartData = await cartCollection.toArrayWhenReady();
    const cart = cartData.find((c)=>c.id === 'default-cart');
    if (!cart || cart.items.length === 0) {
        throw new Error('Cart is empty');
    }
    // Create checkout transaction
    const checkoutTx = createCheckoutTransaction();
    try {
        // Get products and inventory data before transaction
        const productsData = await productCollection.toArrayWhenReady();
        const inventoryData = await inventoryCollection.toArrayWhenReady();
        // Pre-generate a stable order id to reference post-commit
        const orderId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
        let createdOrderDuringTx = null;
        // Start the transaction
        checkoutTx.mutate(()=>{
            // Create order items from cart
            const orderItems = cart.items.map((item)=>{
                const product = productsData.find((p)=>p.id === item.productId);
                if (!product) throw new Error("Product not found: ".concat(item.productId));
                return {
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                    productId: item.productId,
                    productName: product.name,
                    quantity: item.quantity,
                    unitPrice: product.price,
                    totalPrice: product.price * item.quantity
                };
            });
            // Calculate totals
            const subtotal = orderItems.reduce((sum, item)=>sum + item.totalPrice, 0);
            const tax = subtotal * 0.08 // 8% tax
            ;
            const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
            ;
            const total = subtotal + tax + shipping;
            // Create the order
            const order = {
                id: orderId,
                customerId: customerInfo.customerId,
                customerName: customerInfo.customerName,
                customerEmail: customerInfo.customerEmail,
                status: 'pending',
                items: orderItems,
                subtotal,
                tax,
                shipping,
                total,
                shippingAddress: customerInfo.shippingAddress,
                paymentMethod: customerInfo.paymentMethod,
                paymentStatus: 'pending',
                createdAt: new Date(),
                updatedAt: new Date()
            };
            // Insert the order
            orderCollection.insert(order);
            createdOrderDuringTx = order;
            // Update inventory for each item
            for (const item of orderItems){
                const inventory = inventoryData.find((inv)=>inv.productId === item.productId);
                if (!inventory) {
                    throw new Error("Inventory not found for product: ".concat(item.productId));
                }
                if (inventory.quantity < item.quantity) {
                    throw new Error("Insufficient stock for product: ".concat(item.productName));
                }
                console.log('Updating inventory for product:', item.productId, 'inventory:', inventory);
                // Reserve the inventory
                try {
                    inventoryCollection.update(inventory.id, (draft)=>{
                        console.log('Updating inventory draft:', draft);
                        draft.quantity -= item.quantity;
                        draft.reservedQuantity += item.quantity;
                        draft.lastUpdated = new Date();
                    });
                    console.log('Inventory update successful for product:', item.productId);
                } catch (error) {
                    console.error('Failed to update inventory for product:', item.productId, error);
                    throw error;
                }
            }
            // Clear the cart
            cartCollection.update('default-cart', (draft)=>{
                draft.items = [];
                draft.updatedAt = new Date();
            });
        });
        // Wait for transaction to complete
        await checkoutTx.isPersisted.promise;
        // Process payment AFTER commit using the created order captured during tx
        if (!createdOrderDuringTx) {
            throw new Error('Order not found after checkout');
        }
        const paymentResult = await mockApi.payments.processPayment(createdOrderDuringTx.id, createdOrderDuringTx.total, createdOrderDuringTx.paymentMethod);
        if (!paymentResult.success) {
            throw new Error("Payment failed: ".concat(paymentResult.error));
        }
        console.log('Checkout completed successfully');
        return {
            success: true,
            transactionId: checkoutTx.id
        };
    } catch (error) {
        console.error('Checkout failed:', error);
        // Transaction will automatically rollback
        throw error;
    }
};
const updateInventory = async (productId, quantityChange, reason)=>{
    const inventoryTx = createInventoryTransaction();
    try {
        inventoryTx.mutate(()=>{
            const inventory = inventoryCollection.toArrayWhenReady().find((inv)=>inv.productId === productId);
            if (!inventory) {
                throw new Error("Inventory not found for product: ".concat(productId));
            }
            const newQuantity = inventory.quantity + quantityChange;
            if (newQuantity < 0) {
                throw new Error('Cannot reduce inventory below zero');
            }
            inventoryCollection.update(inventory.id, (draft)=>{
                draft.quantity = newQuantity;
                draft.lastUpdated = new Date();
            });
            // Log the transaction
            transactionLogCollection.insert({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                transactionId: inventoryTx.id,
                action: quantityChange > 0 ? 'commit' : 'reserve',
                productId,
                quantity: Math.abs(quantityChange),
                timestamp: new Date(),
                metadata: {
                    reason,
                    change: quantityChange
                }
            });
        });
        await inventoryTx.isPersisted.promise;
        console.log('Inventory updated successfully');
        return {
            success: true
        };
    } catch (error) {
        console.error('Inventory update failed:', error);
        throw error;
    }
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/providers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Providers",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ecommerce$2d$collections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ecommerce-collections.ts [app-client] (ecmascript)");
'use client';
;
;
;
function Providers(param) {
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ecommerce$2d$collections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["queryClient"],
        children: children
    }, void 0, false, {
        fileName: "[project]/src/app/providers.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_e91fff3c._.js.map