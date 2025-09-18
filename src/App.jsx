import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', time: '', date: new Date().toISOString().slice(0, 10) });
  const [selectedDate, setSelectedDate] = useState(newTask.date);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.title.trim() !== '') {
      setTasks([...tasks, { ...newTask, completed: false }]);
      setNewTask({ title: '', time: '', date: selectedDate });
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleDone = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const editTask = (index, newTitle) => {
    const updated = [...tasks];
    updated[index].title = newTitle;
    setTasks(updated);
  };

  const filteredTasks = tasks.filter(task => task.date === selectedDate);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 mt-10 rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">🗓️ Daily Planner</h1>
      <div className="mb-4">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>
      <TaskInput newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      <TaskList
        tasks={filteredTasks}
        toggleDone={toggleDone}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;
