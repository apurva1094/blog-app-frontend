import React, { useEffect, useState } from "react";
import API from "./api"; // axios instance
import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 🔹 Fetch all blogs
  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");
      setBlogs(res.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  // 🔹 Create new blog
  const createBlog = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Title and content required");
      return;
    }

    try {
      await API.post("/blogs", { title, content });
      setTitle("");
      setContent("");
      fetchBlogs(); // refresh list
    } catch (error) {
      console.error("Error creating blog:", error);
    }
  };

  // 🔹 Load blogs on page load
  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto" }}>
      <h1>My Blog App</h1>

      {/* CREATE BLOG */}
      <h2>Create a New Blog</h2>
      <form onSubmit={createBlog}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button type="submit">Create Blog</button>
      </form>

      <hr />

      {/* BLOG LIST */}
      <h2>All Blogs</h2>

      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map((blog) => (
          <div
            key={blog._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
            }}
          >
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
