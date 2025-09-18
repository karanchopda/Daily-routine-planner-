import React from 'react';

function TaskInput({ newTask, setNewTask, addTask }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <input
        type="time"
        name="time"
        value={newTask.time}
        onChange={handleChange}
        className="border p-2 rounded w-full sm:w-1/3"
      />
      <input
        type="text"
        name="title"
        value={newTask.title}
        onChange={handleChange}
        onKeyDown={handleKeyPress}
        placeholder="Enter your task..."
        className="border p-2 rounded w-full"
      />
      <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add</button>
    </div>
  );
}

export default TaskInput;