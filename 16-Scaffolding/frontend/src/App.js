import React from "react";
import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import ViewPost from "./components/ViewPost";
import AddPost from "./components/AddPost";
import EditPost from "./components/EditPost";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px"}}>
        <h2>MERN CRUD with Routing</h2>

        <nav>
          <Link to="/add">Add Post</Link> |{" "}
          <Link to="/view">View Post</Link>
        </nav>

        <hr/>

        {/* Routes */}
        <Routes>
          <Route path = "/add" element={<AddPost />} />
          <Route path = "/view" element={<ViewPost />} />
          <Route path = "/edit/:id" element={<EditPost />} />

          {/* Default Route */}
          <Route path="/" element={<ViewPost/>} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
