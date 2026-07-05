import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditPost() {
    const {id} = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        axios.get(`http://localhost:5001/api/posts/${id}`)
        .then(res => {
            setTitle(res.data.title);
            setContent(res.data.content);
        });
    }, [id]);

    const updatePost = async () => {
        await axios.put(`http://localhost:5001/api/posts/${id}`, {
            title,
            content,
        });
        alert("Post update");
        navigate("/view");
    };

    return(
        <div>
            <h3>Edit Post</h3>

            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <input value={content} onChange={(e) => setContent(e.target.value)} />

            <button onClick={updatePost}>Update</button>
        </div>
    );
}

export default EditPost;