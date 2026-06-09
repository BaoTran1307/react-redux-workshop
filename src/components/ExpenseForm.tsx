import type { Expense } from '../types/expense'
import { CATEGORIES } from '../constants'


function ExpenseForm({ onAdd }: { onAdd: (expense: Expense) => void }) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
     const form = e.currentTarget as HTMLFormElement
  const data = new FormData(form)

  onAdd({
    id: crypto.randomUUID(),
    description: data.get('description') as string,
    amount: parseFloat(data.get('amount') as string),
    category: data.get('category') as string,
    date: new Date().toISOString().slice(0, 10),
  })

  form.reset()
    // TODO: create a new expense and add it to the list
  }

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h2>Add Expense</h2>
      <label>
        Name
        <input
          name="description"
          placeholder="e.g. Lunch"
          required
        />
      </label>
      <label>
        Amount ($)
        <input
          name="amount"
          type="number"
          placeholder="0.00"
          min={0}
          step="0.01"
          required
        />
      </label>
      <label>
        Category
        <select name="category" required>
          <option value="">Select category</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <button type="submit">Add Expense</button>
    </form>
  )
}

export default ExpenseForm
