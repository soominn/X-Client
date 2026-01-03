import React, { useState } from "react";

const NewPostForm = ({ postService, onError, onCreated }) => {
  const [post, setPost] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    postService
      .createPost(post)
      .then((created) => {
        setPost("");
        onCreated(created); // 2. 목록에 새 글 추가!
      })
      .catch(onError);
  };

  const onChange = (event) => {
    setPost(event.target.value);
  };

  return (
    <form className="post-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="포스트를 등록하세요"
        value={post}
        required
        autoFocus
        onChange={onChange}
        className="form-input post-input"
      />
      <button type="submit" className="form-btn">
        포스트
      </button>
    </form>
  );
};

export default NewPostForm;

