import { useState } from "react";
import Avatar from "./Avatar";
import EditPostForm from "./EditPostForm";
import parseDate from "../util/date";
import { useAuth } from "../context/AuthContext";

const PostCard = ({ post, onDelete, onUpdate, onUseridClick }) => {
  const { _id, userid, name, url, text, createdAt } = post;
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const onClose = () => setEditing(false);
  const owner = user && post.userid === user.userid;

  return (
    <li className="post">
      <section className="post-container">
        <Avatar url={url} name={name} />
        <div className="post-body">
          <span className="post-name">{name}</span>
          <span className="post-username" onClick={() => onUseridClick(post)}>
            @{userid}
          </span>
          <span className="post-date">{parseDate(createdAt)}</span>
          <p>{text}</p>
          {editing && (
            <EditPostForm post={post} onUpdate={onUpdate} onClose={onClose} />
          )}
        </div>
      </section>
      {owner && (
        <div className="post-action">
          <button className="post-action-btn" onClick={() => onDelete(_id)}>
            x
          </button>
          <button className="post-action-btn" onClick={() => setEditing(true)}>
            ✎
          </button>
        </div>
      )}
    </li>
  );
};

export default PostCard;

