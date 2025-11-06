import React from "react";
import PostItem from "./PostItem";

function PostList({ posts, deletePost, editPost }) {
  return (
    <div className="posts-container">
      {posts.map((post, index) => (
        <PostItem
          key={index}
          index={index}
          post={post}
          deletePost={deletePost}
          editPost={editPost}
        />
      ))}
    </div>
  );
}

export default PostList;
