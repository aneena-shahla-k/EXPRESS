import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditPost() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    useEffect(() => {

        axios
            .get(`http://localhost:5001/api/posts/${id}`)
            .then((res) => {

                setTitle(res.data.title);
                setContent(res.data.content);
                setOldImage(res.data.image);

            });

    }, [id]);

    const updatePost = async () => {

        const formData = new FormData();

        formData.append("title", title);
        formData.append("content", content);

        if (image) {
            formData.append("image", image);
        }

        await axios.put(
            `http://localhost:5001/api/posts/${id}`,
            formData
        );

        alert("Post updated successfully");

        navigate("/view");
    };

    return (

        <div>

            <h3>Edit Post</h3>

            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
            />

            <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Content"
            />

            <br /><br />

            {/* OLD IMAGE */}

            {oldImage && (
                <img
                    src={`http://localhost:5001/uploads/${oldImage}`}
                    alt=""
                    width="150"
                />
            )}

            <br /><br />

            {/* NEW IMAGE */}

            <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
            />

            <br /><br />

            <button onClick={updatePost}>
                Update
            </button>

        </div>
    );
}

export default EditPost;