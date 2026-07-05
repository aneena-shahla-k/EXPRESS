// AddTask.js (JSX only)
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Style.css'; 

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5001/tasks", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="main-container">
      <form onSubmit={handleSubmit} className="task-form">
        <h2 className="form-header">Add New Task</h2>
        
        <div className="form-fields">

          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title name" />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required placeholder="Descriptive details..." rows="4"></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="price">Price</label>
            <input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="Order price" />
          </div>
          
          <div className="form-group file-group">
            <label>Task Image</label>
            <div className="custom-file-upload">
              <label htmlFor="image" className="file-button">Choose File</label>
              <input id="image" type="file" onChange={(e) => setImage(e.target.files[0])} />
              <span className="file-name">{image ? image.name : "No file selected"}</span>
            </div>
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate("/")}>Cancel</button>
          <button type="submit" className="btn-submit">Add Task</button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;