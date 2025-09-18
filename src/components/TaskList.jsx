import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, toggleDone, deleteTask, editTask }) {
  if (tasks.length === 0) return <p className="text-gray-500 text-center">No tasks yet.</p>;

  return (
    <ul className="space-y-2">
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          index={index}
          toggleDone={toggleDone}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;