import React, { useState } from "react";
import axios from "axios";

function AddPost() {
    const [title,setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = async () => {
        await axios.post("http://localhost:5001/api/posts", {
            title,
            content,
        });
        alert ("Post added successfully");
        setTitle("");
        setContent("");
    };

    return(
        <div>
            <h3>Add Post</h3>
            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button onClick={handleSubmit}>Add Post</button>
        </div>
    );
}

export default AddPost;