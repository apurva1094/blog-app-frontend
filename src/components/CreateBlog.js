import { useState } from "react";
import API from "../api";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/blogs", { title, content });
      alert("Blog created!");
      setTitle("");
      setContent("");
      window.location.reload();
    } catch (err) {
      console.error("Error creating blog:", err);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
        required
      />
      <button type="submit">Create Blog</button>
    </form>
  );
}

export default CreateBlog;
