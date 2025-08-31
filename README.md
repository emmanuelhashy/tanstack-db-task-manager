# TanStack DB CRUD Demo

A comprehensive CRUD application built with React, TypeScript, and Tailwind CSS that demonstrates the key features of TanStack DB.

## 🚀 Features Demonstrated

This application showcases all the core concepts from the [TanStack DB documentation](https://tanstack.com/db/latest/docs/overview):

### 1. Defining Collections
- **Task Collection**: Main CRUD operations with schema validation
- **Category Collection**: Related data with joins

### 2. Using Live Queries
- Reactive queries with real-time updates
- Complex joins between collections
- Filtering and sorting capabilities
- Incremental updates for blazing fast performance

### 3. Making Optimistic Mutations
- Instant UI updates with optimistic state
- Automatic rollback on errors
- Transaction-based mutations
- Real-time feedback to users

### 4. Explicit Transactions
- Complex multi-collection operations
- Bulk operations with rollback support
- Transaction logging and monitoring
- Error handling and recovery



## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: TanStack DB
- **State Management**: TanStack Query + TanStack DB
- **Validation**: Zod schemas
- **UI**: Custom components with modern design

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tanstack-db-crud-demo
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx           # Main application page
│   └── globals.css        # Global styles
├── components/
│   ├── TaskList.tsx       # Task management with live queries
│   ├── TaskForm.tsx       # Create/edit task form
│   └── TransactionDemo.tsx # Explicit transactions demo
├── lib/
│   ├── schema.ts          # Zod schemas for type safety
│   ├── collections.ts     # TanStack DB collections
│   └── db.ts             # Database setup and providers
```

## 🎯 Key Implementation Details

### Collections Setup

```typescript
// Task Collection with QueryCollection
export const taskCollection = createCollection(queryCollectionOptions({
  queryKey: ['tasks'],
  queryFn: mockApi.tasks.getAll,
  getKey: (item) => item.id,
  schema: taskSchema,
  onInsert: async ({ transaction }) => {
    const { changes: newTask } = transaction.mutations[0]
    await mockApi.tasks.create(newTask)
  },
  // ... other mutation handlers
}))
```

### Live Queries

```typescript
// Complex query with joins and filtering
const { data: tasks } = useLiveQuery((q) =>
  q
    .from({ task: taskCollection })
    .leftJoin(
      { category: categoryCollection },
      ({ task, category }) => task.categoryId === category?.id,
      'left'
    )
    .where(({ task }) => task.status === filter)
    .select(({ task, category }) => ({
      ...task,
      categoryName: category?.name || 'Uncategorized',
    }))
)
```

### Optimistic Mutations

```typescript
// Instant UI updates with optimistic state
taskCollection.update(task.id, (draft) => {
  draft.status = newStatus
  draft.updatedAt = new Date()
})
```

### Explicit Transactions

```typescript
// Complex multi-collection transaction
const transaction = taskCollection.createTransaction()
transaction.insert(newTask)
transaction.update(existingTask.id, (draft) => {
  draft.categoryId = newCategoryId
})
await transaction.commit()
```



## 🎨 UI Features

- **Modern Design**: Clean, responsive interface with Tailwind CSS
- **Tab Navigation**: Organized sections for different features
- **Real-time Updates**: Live queries provide instant feedback
- **Form Validation**: Zod schemas ensure data integrity
- **Loading States**: Proper loading indicators and error handling
- **Mobile Responsive**: Works seamlessly on all device sizes

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📚 Learning Resources

- [TanStack DB Documentation](https://tanstack.com/db/latest/docs/overview)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

This is a demo application showcasing TanStack DB features. Feel free to explore the code, experiment with different patterns, and use it as a reference for your own projects.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
