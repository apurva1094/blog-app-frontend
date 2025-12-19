// src/components/CreateBlog.js
import React, { useState, useEffect } from 'react';
import API from '../api';

function CreateBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');

  // Automatically clear message after 3 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 3000);
      return () => clearTimeout(timer); // cleanup
    }
  }, [message]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setMessage('Please fill in both title and content.');
      return;
    }

    try {
      await API.post('/blogs', { title, content });
      setMessage('🎉 Blog created successfully!');
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Error creating blog:', error);
      setMessage('⚠️ Something went wrong. Please try again.');
    }
  };

  return (
    <div>
      {message && (
        <p
          style={{
            marginBottom: '10px',
            color: message.includes('successfully') ? 'green' : 'red',
            transition: 'opacity 0.3s'
          }}
        >
          {message}
        </p>
      )}
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows="5"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <button type="submit">Create Blog</button>
      </form>
    </div>
  );
}

export default CreateBlog;
