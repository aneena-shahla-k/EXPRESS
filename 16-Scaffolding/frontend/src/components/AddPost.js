import React, { useState } from "react";
import axios from "axios";

function AddPost() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async () => {

        const formData = new FormData();

        formData.append("title", title);
        formData.append("content", content);
        formData.append("image", image);

        await axios.post(
            "http://localhost:5001/api/posts",
            formData
        );

        alert("Post added successfully");

        setTitle("");
        setContent("");
        setImage(null);
    };

    return (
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

            <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
            />

            <button onClick={handleSubmit}>
                Add Post
            </button>

        </div>
    );
}

export default AddPost;