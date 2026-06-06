import { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', []);
  const [filter, setFilter] = useState('all');

  const handleAddTask = ({ title, description, priority }) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total,
      completed,
      remaining: total - completed,
    };
  }, [tasks]);

  const filterCounts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }), [tasks]);

  return (
    <div className="app">
      <div className="app-container">
        <Header />
        <StatsCards {...stats} />
        <TaskForm onAddTask={handleAddTask} />
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          counts={filterCounts}
        />
        <TaskList
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
