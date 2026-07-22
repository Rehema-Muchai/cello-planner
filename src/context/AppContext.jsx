import { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  // 1. Clean English Dummy Data
  const [events, setEvents] = useState([
    { id: 1, title: "Nancy's Graduation", date: '2026-08-15', location: 'Maldives Resort', budget: 5000, status: 'Planning' },
    { id: 2, title: 'Tech Club Annual Dinner', date: '2026-09-22', location: 'Kiambu Mall Hall', budget: 8500, status: 'Upcoming' },
    { id: 3, title: 'John & Sarah Wedding', date: '2026-10-10', location: 'Nairobi Garden', budget: 12000, status: 'Draft' }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Book venue', category: 'Venue', status: 'done' },
    { id: 2, title: 'Send invitations', category: 'Guests', status: 'in-progress' },
    { id: 3, title: 'Order catering', category: 'Food', status: 'todo' },
    { id: 4, title: 'Hire photographer', category: 'Media', status: 'todo' }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, item: 'Venue Deposit', category: 'Venue', amount: 1500 },
    { id: 2, item: 'Catering Deposit', category: 'Food', amount: 800 },
    { id: 3, item: 'Photography', category: 'Media', amount: 600 }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Add Functions
  const addEvent = (newEvent) => setEvents([...events, { ...newEvent, id: Date.now(), status: 'Planning' }]);
  const addTask = (newTask) => setTasks([...tasks, { ...newTask, id: Date.now(), status: 'todo' }]);
  const addExpense = (newExpense) => setExpenses([...expenses, { ...newExpense, id: Date.now() }]);

  // Delete Functions (For the buttons)
  const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const deleteExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  // Update Function (For Edit button)
  const updateEventTitle = (id, newTitle) => {
    setEvents(events.map(e => e.id === id ? { ...e, title: newTitle } : e));
  };

  return (
    <AppContext.Provider value={{ 
      events, tasks, expenses, 
      loading, error,
      addEvent, addTask, addExpense,
      deleteEvent, deleteTask, deleteExpense,
      updateEventTitle
    }}>
      {children}
    </AppContext.Provider>
  );
}