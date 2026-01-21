import { useState } from 'react'
import './App.css'

function App() {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [expenses, setExpenses] = useState([])
  const [filter, setFilter] = useState('All')

  const addExpense = () => {
    if (!title || !amount) return
    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        category
      }
    ])
    setTitle('')
    setAmount('')
  }

  const shown =
    filter === 'All'
      ? expenses
      : expenses.filter(e => e.category === filter)

  const total = shown.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="container">
      <h1 className="heading">Expense Tracker</h1>

      <input
        className="input"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        className="input"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <select
        className="input"
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <button className="add-btn" onClick={addExpense}>
        Add Expense
      </button>

      <hr />

      <select
        className="input"
        value={filter}
        onChange={e => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <ul className="list">
        {shown.map(e => (
          <li key={e.id} className="item">
            <span>{e.title} ({e.category})</span>
            <span>₹{e.amount}</span>
          </li>
        ))}
      </ul>

      <h3 className="total">Total: ₹{total}</h3>
    </div>
  )
}

export default App
