import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import './Task.css'; // Create this CSS file

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get("http://localhost:5001/tasks");
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`http://localhost:5001/tasks/${id}`);
        setTasks(tasks.filter((task) => task._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>My Tasks</h2>
        <Link to="/add" className="add-btn-link">+ Add Task</Link>
      </div>

      <div className="task-grid">
        {tasks.map((task) => (
          <div className="task-card" key={task._id}>
            {task.image && (
              <div className="task-image-wrapper">
                <img src={`http://localhost:5001${task.image}`} alt="Task" />
              </div>
            )}
            <div className="task-content">
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p>${task.price}</p>
              <div className="task-actions">
                <Link to={`/edit/${task._id}`} className="edit-link">Edit</Link>
                <button onClick={() => deleteTask(task._id)} className="delete-btn">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {tasks.length === 0 && <p className="empty-msg">No tasks found. Add one to get started!</p>}
    </div>
  );
};

export default TaskList;