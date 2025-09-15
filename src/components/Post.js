import React, { useState } from "react";

function Post({ text }) {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  return (
    <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
      <p>{text}</p>
      <button onClick={() => setLike(like + 1)}>Like ({like})</button>
      <button onClick={() => setDislike(dislike + 1)} style={{ marginLeft: 8 }}>
        Dislike ({dislike})
      </button>
    </div>
  );
}

export default Post;