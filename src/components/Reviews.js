import React, { useState } from "react";

export default function Reviews({ reviews, onAddReview }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddReview(text);
      setText("");
    }
  };

  return (
    <div className="reviews">
      <h2>Reviews</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Leave a review..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        <button type="submit">Add Review</button>
      </form>
      <ul>
        {reviews.map((rev, i) => (
          <li key={i}>{rev}</li>
        ))}
      </ul>
    </div>
  );
}
