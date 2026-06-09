import { useState } from 'react'
import type { Expense } from './types/expense'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import './App.css'

function App() {
  const [expenses, setExpenses ] = useState<Expense[]>([]);
   // 2. Thêm handleAddExpense
  function handleAddExpense(expense: Expense) {
    setExpenses((prev) => [expense, ...prev]);
  }

  // 3. Thêm handleDeleteExpense
  function handleDeleteExpense(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }


  return (
    <div className="app-layout">
      <aside>
        <h1>Expense Manager</h1>
        <ExpenseForm onAdd={handleAddExpense} />
      </aside>
      <main>
        <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
      </main>
    </div>
  )
}

export default App
