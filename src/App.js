// src/App.js
import React from 'react';
import CreateBlog from './components/CreateBlog';
import BlogList from './components/BlogList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>My Blog App</h1>
      </header>

      <section>
        <h2>Create a New Blog</h2>
        <CreateBlog />
      </section>

      <section>
        <h2>All Blogs</h2>
        <BlogList />
      </section>
    </div>
  );
}

export default App;
