import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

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
    try {
      await axios.delete(`http://localhost:5001/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Tasks</h2>
        <Link to="/add" className="btn btn-primary">
          + Add New Task
        </Link>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-light">
            <tr>
              <th>Image</th>
              <th>Task Title</th>
              <th>Description</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <tr key={task._id}>
                  <td>
                    {task.image ? (
                      <img
                        src={`http://localhost:5001${task.image}`}
                        alt="Task"
                        className="rounded"
                        style={{ width: "150px", height: "120px", objectFit: "cover" }}
                      />
                    ) : (
                      <span className="text-muted small">No Image</span>
                    )}
                  </td>
                  <td className="fw-bold">{task.title}</td>
                  <td className="text-muted" style={{ maxWidth: "300px" }}>
                    <div className="text-truncate">{task.description}</div>
                  </td>
                  <td className="text-center">
                    <div className="btn-group" role="group">
                      <Link
                        to={`/edit/${task._id}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteTask(task._id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4 text-muted">
                  No tasks found. Click "Add New Task" to start.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskList;