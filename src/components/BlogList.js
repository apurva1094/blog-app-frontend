// src/components/BlogList.js
import React, { useEffect, useState } from 'react';
import API from '../api';

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await API.get('/blogs'); // make sure API is set up correctly
        setBlogs(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) return <p>Loading blogs...</p>;
  if (blogs.length === 0) return <p>No blogs found.</p>;

  return (
    <div>
      {blogs.map((blog) => (
        <div key={blog._id} className="blog-card">
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
        </div>
      ))}
    </div>
  );
}

export default BlogList;
