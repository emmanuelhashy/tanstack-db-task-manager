(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/schema.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categorySchema",
    ()=>categorySchema,
    "taskSchema",
    ()=>taskSchema,
    "transactionLogSchema",
    ()=>transactionLogSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z>");
;
const taskSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    completed: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().default(false),
    categoryId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    priority: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'low',
        'medium',
        'high'
    ]).default('medium'),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
});
const categorySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    color: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default('#3B82F6'),
    taskCount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().default(0),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
});
const transactionLogSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    transactionId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    action: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'create',
        'update',
        'delete',
        'rollback'
    ]),
    entityType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'task',
        'category'
    ]),
    entityId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date(),
    metadata: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any()).optional()
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/collections.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "batchUpdateTasks",
    ()=>batchUpdateTasks,
    "categoryCollection",
    ()=>categoryCollection,
    "createBatchTransaction",
    ()=>createBatchTransaction,
    "createTask",
    ()=>createTask,
    "createTaskTransaction",
    ()=>createTaskTransaction,
    "deleteTask",
    ()=>deleteTask,
    "demonstrateManualRollback",
    ()=>demonstrateManualRollback,
    "demonstrateRollback",
    ()=>demonstrateRollback,
    "initializeData",
    ()=>initializeData,
    "queryClient",
    ()=>queryClient,
    "taskCollection",
    ()=>taskCollection,
    "transactionLogCollection",
    ()=>transactionLogCollection,
    "updateTask",
    ()=>updateTask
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
const queryClient = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClient"]({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10
        }
    }
});
const taskCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'tasks',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["taskSchema"]
}));
const categoryCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'categories',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["categorySchema"]
}));
const transactionLogCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$collection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCollection"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$local$2d$only$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localOnlyCollectionOptions"])({
    id: 'transactionLogs',
    getKey: (item)=>item.id,
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transactionLogSchema"]
}));
// Initialize collections with sample data
const initializeCollections = async ()=>{
    try {
        // Create default categories
        const defaultCategories = [
            {
                id: '1',
                name: 'Work',
                color: '#3B82F6',
                taskCount: 0,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: '2',
                name: 'Personal',
                color: '#10B981',
                taskCount: 0,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: '3',
                name: 'Shopping',
                color: '#F59E0B',
                taskCount: 0,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
        // Insert categories
        for (const category of defaultCategories){
            try {
                categoryCollection.insert(category);
            } catch (error) {
                console.error('Failed to insert category:', category.id, error);
            }
        }
        // Create sample tasks
        const sampleTasks = [
            {
                id: '1',
                title: 'Complete project proposal',
                description: 'Write and submit the Q1 project proposal',
                completed: false,
                categoryId: '1',
                priority: 'high',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: '2',
                title: 'Buy groceries',
                description: 'Milk, bread, eggs, and vegetables',
                completed: false,
                categoryId: '3',
                priority: 'medium',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: '3',
                title: 'Exercise',
                description: '30 minutes of cardio',
                completed: true,
                categoryId: '2',
                priority: 'low',
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
        // Insert tasks
        for (const task of sampleTasks){
            try {
                taskCollection.insert(task);
            } catch (error) {
                console.error('Failed to insert task:', task.id, error);
            }
        }
        console.log('Collections initialized successfully');
    } catch (error) {
        console.error('Failed to initialize collections:', error);
    }
};
const initializeData = async ()=>{
    try {
        await initializeCollections();
        console.log('Data initialized successfully');
    } catch (error) {
        console.error('Failed to initialize data:', error);
    }
};
const createTaskTransaction = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$transactions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTransaction"])({
        mutationFn: async (param)=>{
            let { transaction } = param;
            console.log('Processing task transaction:', transaction.id);
            // Following the documented pattern: process mutations and send to API
            const mutations = transaction.mutations;
            // Simulate API calls for each mutation
            for (const mutation of mutations){
                if (mutation.type === 'insert' && mutation.collection.id === 'tasks') {
                    const task = mutation.item;
                    console.log('Sending task to API:', task.title);
                    // Simulate API delay
                    await new Promise((resolve)=>setTimeout(resolve, 300));
                }
                if (mutation.type === 'update' && mutation.collection.id === 'categories') {
                    const category = mutation.item;
                    console.log('Updating category via API:', category.name);
                    // Simulate API delay
                    await new Promise((resolve)=>setTimeout(resolve, 200));
                }
            }
        },
        autoCommit: true
    });
};
const createBatchTransaction = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$db$2f$dist$2f$esm$2f$transactions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTransaction"])({
        mutationFn: async (param)=>{
            let { transaction } = param;
            console.log('Processing batch transaction:', transaction.id);
            // Following documentation: send all mutations to API as a batch
            const mutations = transaction.mutations;
            console.log("Sending ".concat(mutations.length, " mutations to API"));
            // Simulate batch API call delay
            await new Promise((resolve)=>setTimeout(resolve, 500));
            // Simulate occasional API failure for demo (as shown in docs)
            if (Math.random() < 0.2) {
                throw new Error('API batch operation failed');
            }
        },
        autoCommit: true
    });
};
const createTask = async (taskData)=>{
    const tx = createTaskTransaction();
    try {
        // Following documentation: group operations in mutate()
        tx.mutate(()=>{
            const newTask1 = {
                ...taskData,
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                createdAt: new Date(),
                updatedAt: new Date()
            };
            // Insert task
            taskCollection.insert(newTask1);
            // Update category task count
            categoryCollection.update(taskData.categoryId, (draft)=>{
                draft.taskCount += 1;
                draft.updatedAt = new Date();
            });
            // Log the transaction
            transactionLogCollection.insert({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                transactionId: tx.id,
                action: 'create',
                entityType: 'task',
                entityId: newTask1.id,
                timestamp: new Date(),
                metadata: {
                    title: newTask1.title,
                    categoryId: newTask1.categoryId
                }
            });
        });
        // Following documentation: wait for transaction to complete
        await tx.isPersisted.promise;
        console.log('Task created successfully');
        return {
            success: true,
            taskId: newTask.id
        };
    } catch (error) {
        console.error('Failed to create task:', error);
        throw error;
    }
};
const updateTask = async (taskId, updates)=>{
    const tx = createTaskTransaction();
    try {
        tx.mutate(()=>{
            taskCollection.update(taskId, (draft)=>{
                Object.assign(draft, updates);
                draft.updatedAt = new Date();
            });
            // Log the transaction
            transactionLogCollection.insert({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                transactionId: tx.id,
                action: 'update',
                entityType: 'task',
                entityId: taskId,
                timestamp: new Date(),
                metadata: updates
            });
        });
        await tx.isPersisted.promise;
        console.log('Task updated successfully');
        return {
            success: true
        };
    } catch (error) {
        console.error('Failed to update task:', error);
        throw error;
    }
};
const deleteTask = async (taskId)=>{
    const tx = createTaskTransaction();
    try {
        // Get task data before deletion
        const tasks = await taskCollection.toArrayWhenReady();
        const task = tasks.find((t)=>t.id === taskId);
        if (!task) {
            throw new Error('Task not found');
        }
        tx.mutate(()=>{
            taskCollection.delete(taskId);
            // Update category task count
            categoryCollection.update(task.categoryId, (draft)=>{
                draft.taskCount = Math.max(0, draft.taskCount - 1);
                draft.updatedAt = new Date();
            });
            // Log the transaction
            transactionLogCollection.insert({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                transactionId: tx.id,
                action: 'delete',
                entityType: 'task',
                entityId: taskId,
                timestamp: new Date(),
                metadata: {
                    title: task.title,
                    categoryId: task.categoryId
                }
            });
        });
        await tx.isPersisted.promise;
        console.log('Task deleted successfully');
        return {
            success: true
        };
    } catch (error) {
        console.error('Failed to delete task:', error);
        throw error;
    }
};
const batchUpdateTasks = async (taskIds, updates)=>{
    const tx = createBatchTransaction();
    try {
        tx.mutate(()=>{
            for (const taskId of taskIds){
                taskCollection.update(taskId, (draft)=>{
                    Object.assign(draft, updates);
                    draft.updatedAt = new Date();
                });
                // Log each update
                transactionLogCollection.insert({
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                    transactionId: tx.id,
                    action: 'update',
                    entityType: 'task',
                    entityId: taskId,
                    timestamp: new Date(),
                    metadata: {
                        batchUpdate: true,
                        updates
                    }
                });
            }
        });
        await tx.isPersisted.promise;
        console.log("Batch updated ".concat(taskIds.length, " tasks successfully"));
        return {
            success: true
        };
    } catch (error) {
        console.error('Failed to batch update tasks:', error);
        throw error;
    }
};
const demonstrateRollback = async ()=>{
    const tx = createTaskTransaction();
    try {
        // Following documentation: group operations in mutate()
        tx.mutate(()=>{
            // Create a task
            const newTask1 = {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                title: 'This will be rolled back',
                description: 'This task will be rolled back',
                completed: false,
                categoryId: '1',
                priority: 'medium',
                createdAt: new Date(),
                updatedAt: new Date()
            };
            taskCollection.insert(newTask1);
            // Intentionally cause an error to trigger rollback (as shown in docs)
            throw new Error('Intentional error to demonstrate rollback');
        });
        // Following documentation: wait for transaction completion
        await tx.isPersisted.promise;
    } catch (error) {
        console.log('Transaction rolled back as expected:', error.message);
        // Log the rollback
        transactionLogCollection.insert({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            transactionId: tx.id,
            action: 'rollback',
            entityType: 'task',
            entityId: 'rollback-demo',
            timestamp: new Date(),
            metadata: {
                reason: 'Intentional error for demo'
            }
        });
    }
};
const demonstrateManualRollback = async ()=>{
    const tx = createTaskTransaction();
    try {
        // Following documentation: group operations in mutate()
        tx.mutate(()=>{
            // Create a task
            const newTask1 = {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                title: 'This will be manually rolled back',
                description: 'This task will be manually rolled back',
                completed: false,
                categoryId: '1',
                priority: 'medium',
                createdAt: new Date(),
                updatedAt: new Date()
            };
            taskCollection.insert(newTask1);
        });
        // Following documentation: manually rollback when needed
        setTimeout(()=>{
            console.log('Manually rolling back transaction...');
            tx.rollback();
        }, 1000);
        // Following documentation: wait for transaction completion
        await tx.isPersisted.promise;
    } catch (error) {
        console.log('Transaction manually rolled back:', error.message);
    }
};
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$collections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/collections.ts [app-client] (ecmascript)");
'use client';
;
;
;
function Providers(param) {
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$collections$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["queryClient"],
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

//# sourceMappingURL=src_b1ac22af._.js.map