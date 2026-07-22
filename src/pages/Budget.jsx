import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Budget.css';

function Budget() {
  const { expenses, addExpense, deleteExpense } = useContext(AppContext);
  const [newExpense, setNewExpense] = useState({ item: '', category: 'General', amount: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (newExpense.item && newExpense.amount) {
      addExpense({ ...newExpense, amount: Number(newExpense.amount) });
      setNewExpense({ item: '', category: 'General', amount: '' });
    }
  };

  const totalBudget = 10000; // Mock total budget
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = totalBudget - totalSpent;
  const percentage = Math.min((totalSpent / totalBudget) * 100, 100);

  return (
    <div className="budget-page">
      <div className="page-header">
        <h1 className="page-title">Budget Ledger</h1>
      </div>

      <form onSubmit={handleAdd} className="add-expense-form">
        <input type="text" placeholder="Expense item (e.g. Flowers)" value={newExpense.item} onChange={e => setNewExpense({...newExpense, item: e.target.value})} required />
        <input type="text" placeholder="Category" value={newExpense.category} onChange={e => setNewExpense({...newExpense, category: e.target.value})} />
        <input type="number" placeholder="Amount ($)" value={newExpense.amount} onChange={e => setNewExpense({...newExpense, amount: e.target.value})} required />
        <button type="submit">+ Add Expense</button>
      </form>

      <div className="budget-overview">
        <div className="budget-card"><h3>Total Budget</h3><p className="budget-amount">${totalBudget.toLocaleString()}</p></div>
        <div className="budget-card spent"><h3>Total Spent</h3><p className="budget-amount">${totalSpent.toLocaleString()}</p></div>
        <div className="budget-card remaining"><h3>Remaining</h3><p className="budget-amount">${remaining.toLocaleString()}</p></div>
      </div>

      <div className="budget-progress">
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${percentage}%` }}></div></div>
        <p className="progress-text">{percentage.toFixed(1)}% of budget used</p>
      </div>

      <div className="expenses-table">
        <table>
          <thead>
            <tr><th>Item</th><th>Category</th><th>Amount</th><th>Action</th></tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.item}</td>
                <td><span className="category-tag">{expense.category}</span></td>
                <td className="amount">${expense.amount.toLocaleString()}</td>
                <td><button onClick={() => deleteExpense(expense.id)} className="delete-row-btn">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Budget;