import React, { useState, useEffect } from "react";
import axios from "axios";
import EditPost from "./EditPost";
import {Link} from "react-router-dom";

function ViewPost() {
    const [posts, setPosts] = useState([]);
    const [editId, setEditId] = useState(null);

    const fetchPosts = async () => {
        const res = await axios.get("http://localhost:5001/api/posts");
        setPosts(res.data);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const deletePost = async (id) => {
        await axios.delete(`http://localhost:5001/api/posts/${id}`);
        fetchPosts();
    };

    return(
        <div>
            <h3>All Posts</h3>

            {editId && (
                <EditPost id={editId} refresh={fetchPosts} close={() => setEditId(null)} />
            )}

            <table>
                {posts.map((p) => (
                    <tr key={p._id}>
                    <td>{p.title}</td>

                    <td>{p.content}</td>

                    <td>
                        <img
                            src={`http://localhost:5001/uploads/${p.image}`}
                            alt=""
                            width="100"
                        />
                    </td>

                    <td>
                        <Link to={`/edit/${p._id}`}>
                            <button>Edit</button>
                        </Link>
                    </td>

                    <td>
                        <button onClick={() => deletePost(p._id)}>
                            Delete
                        </button>
                    </td>
                </tr>
                ))}
            </table>
        </div>
    );
}

export default ViewPost;