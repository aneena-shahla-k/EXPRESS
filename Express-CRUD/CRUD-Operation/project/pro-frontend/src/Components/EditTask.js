import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import './Style.css';

const EditTask = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/tasks/${id}`);
        setTitle(res.data.title);
        setDescription(res.data.description);
        setPrice(res.data.price);
        setCurrentImage(res.data.image);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTask();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    if (image) formData.append("image", image);

    try {
      await axios.put(`http://localhost:5001/tasks/${id}`, formData, {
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
        <h2 className="form-header">Edit Task</h2>
        
        <div className="form-fields">

          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows="4"></textarea>
          </div>

          <div className="form-group">
            <label>Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>

          

          <div className="form-group">
            <label>Current Image</label>
            {currentImage ? (
              <img src={`http://localhost:5001${currentImage}`} alt="Current" className="preview-img" />
            ) : <p className="small-text">No image uploaded</p>}
          </div>

          <div className="form-group file-group">
            <label>Change Image (Optional)</label>
            <div className="custom-file-upload">
              <label htmlFor="edit-image" className="file-button">Choose New File</label>
              <input id="edit-image" type="file" onChange={(e) => setImage(e.target.files[0])} />
              <span className="file-name">{image ? image.name : "No file selected"}</span>
            </div>
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate("/")}>Cancel</button>
          <button type="submit" className="btn-submit">Update Task</button>
        </div>
      </form>
    </div>
  );
};

export default EditTask;