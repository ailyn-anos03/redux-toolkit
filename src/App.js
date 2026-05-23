import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask, updateTask } from './taskSlice';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === '') {
      return;
    }

    if (editIndex !== null) {
      dispatch(
        updateTask({
          index: editIndex,
          updatedTask: task,
        })
      );

      setEditIndex(null);
    } else {
      dispatch(addTask(task));
    }

    setTask('');
  };

  const handleEdit = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    dispatch(deleteTask(index));
  };

  return (
    <div className="App">
      <h1>Redux Task App</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddTask}>
          {editIndex !== null ? 'Update Task' : 'Add Task'}
        </button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            <span>{item}</span>

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;