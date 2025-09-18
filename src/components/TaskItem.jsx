import React, { useState } from 'react';

function TaskItem({ task, index, toggleDone, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  return (
    <li className="flex justify-between items-center border p-2 rounded">
      <div className="flex-1">
        <p className={`text-sm ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.time}</p>
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="border p-1 mt-1 w-full"
          />
        ) : (
          <p className={`font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.title}</p>
        )}
      </div>
      <div className="flex gap-2 ml-4">
        {isEditing ? (
          <>
            <button
              onClick={() => { editTask(index, editTitle); setIsEditing(false); }}
              className="text-green-600 hover:underline"
            >Save</button>
            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-600 hover:underline"
            >Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => toggleDone(index)} className="text-blue-600 hover:underline">
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button onClick={() => setIsEditing(true)} className="text-yellow-600 hover:underline">Edit</button>
            <button onClick={() => deleteTask(index)} className="text-red-600 hover:underline">Delete</button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
