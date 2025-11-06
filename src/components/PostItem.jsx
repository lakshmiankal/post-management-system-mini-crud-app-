import React, { useState } from "react";

function PostItem({ post, index, deletePost, editPost, removing }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);

  const handleEdit = () => {
    if (isEditing) editPost(index, { title }); // Save changes
    setIsEditing(!isEditing); // Toggle edit mode
  };

  return (
    <div
      className={`post-card ${isEditing ? "editing" : ""} ${removing ? "removing" : ""}`}
    >
      {isEditing ? (
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      ) : (
        <span>{post.title}</span>
      )}
      <div>
        <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
        <button onClick={() => deletePost(index)}>Delete</button>
      </div>
    </div>
  );
}

export default PostItem;
