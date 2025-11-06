import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [posts, setPosts] = useState(() => {
    // Load posts from localStorage on first render
    const savedPosts = localStorage.getItem("posts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  useEffect(() => {
    // Save posts to localStorage whenever they change
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    setPosts([...posts, post]);
  };

  const deletePost = (index) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      const newPosts = posts.filter((_, i) => i !== index);
      setPosts(newPosts);
    }
  };

  const editPost = (index, updatedPost) => {
    const newPosts = [...posts];
    newPosts[index] = updatedPost;
    setPosts(newPosts);
  };

  return (
    <div>
      <Header />
      <PostForm addPost={addPost} />
      <PostList posts={posts} deletePost={deletePost} editPost={editPost} />
    </div>
  );
}

export default App;
