import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();
        const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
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
    <div>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        Title: <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <br /><br />
        Description: <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <br /><br />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <br /><br />
        
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
};

export default AddTask;