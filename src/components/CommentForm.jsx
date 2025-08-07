import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";

export default function CommentForm({ postId, onCommentAdded }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    // Attempt to insert comment
    const { error } = await supabase.from("comments").insert([
      {
        post_id: postId,
        content: content.trim(),
      }
    ]);

    if (error) {
      console.error("Failed to submit comment:", error);
      alert("Error submitting comment.");
    } else {
      setContent("");
      if (onCommentAdded) onCommentAdded();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mt-4">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Leave a comment..."
        className="w-full p-2 border rounded"
        required
      />
      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
        Post Comment
      </button>
    </form>
  );
}