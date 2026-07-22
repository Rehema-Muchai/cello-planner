import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './Tasks.css';

function Tasks() {
  const { tasks, addTask, deleteTask } = useContext(AppContext);
  const [newTask, setNewTask] = useState({ title: '', category: 'General' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      addTask(newTask);
      setNewTask({ title: '', category: 'General' });
    }
  };

  const columns = [
    { id: 'todo', title: 'To Do', color: '#9575CD' },
    { id: 'in-progress', title: 'In Progress', color: '#D4AF37' },
    { id: 'done', title: 'Completed', color: '#10B981' }
  ];

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1 className="page-title">Task Board</h1>
      </div>

      <form onSubmit={handleAdd} className="add-task-form">
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={newTask.title} 
          onChange={e => setNewTask({...newTask, title: e.target.value})} 
          required 
        />
        <select value={newTask.category} onChange={e => setNewTask({...newTask, category: e.target.value})}>
          <option>General</option>
          <option>Venue</option>
          <option>Food</option>
          <option>Media</option>
          <option>Guests</option>
        </select>
        <button type="submit">+ Add Task</button>
      </form>

      <div className="kanban-board">
        {columns.map((column) => (
          <div key={column.id} className="kanban-column">
            <div className="column-header" style={{ borderBottomColor: column.color }}>
              <h3>{column.title}</h3>
              <span>{tasks.filter(t => t.status === column.id).length}</span>
            </div>
            <div className="column-content">
              {tasks.filter(t => t.status === column.id).map(task => (
                <div key={task.id} className="task-card">
                  <span className="task-category">{task.category}</span>
                  <h4>{task.title}</h4>
                  <div className="task-actions">
                    <button onClick={() => {
                       // Simple status cycler for demo
                       const next = column.id === 'todo' ? 'in-progress' : column.id === 'in-progress' ? 'done' : 'todo';
                       // In a real app, you'd have an updateTask function in context
                    }} className="move-btn">Move →</button>
                    <button onClick={() => deleteTask(task.id)} className="delete-btn">✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;