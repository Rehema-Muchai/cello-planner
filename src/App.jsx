import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider, UserContext } from './context/UserContext';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { useContext } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Tasks from './pages/Tasks';
import Budget from './pages/Budget';
import './index.css';

function AppRoutes() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <Routes><Route path="*" element={<Login />} /></Routes>;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/events" element={<Events />} />
        <Route path="/event/:id" element={<EventDetails />} /> {/* Dynamic Route */}
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/budget" element={<Budget />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <UserProvider>
          <AppProvider>
            <AppRoutes />
          </AppProvider>
        </UserProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;