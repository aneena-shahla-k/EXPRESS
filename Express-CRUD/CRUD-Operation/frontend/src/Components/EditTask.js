import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditTask = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/tasks/${id}`);
        setTitle(res.data.title);
        setDescription(res.data.description);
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
    <div>
      <h2>Edit Task</h2>
      <form onSubmit={handleSubmit}>
        Title: <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <br /><br />
        Description: <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <br /><br />

        {currentImage && (
          <img
            src={`http://localhost:5001${currentImage}`}
            alt="Task"
            width="120"
          />
        )}
        
        <br /><br />

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />

        <br /><br />

        <button type="submit">Update Task</button>
      </form>
    </div>
  );
};

export default EditTask;