import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";
import CommentForm from "../components/CommentForm";

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const fetchPost = async () => {
    const { data, error } = await supabase.from("posts").select("*").eq("id", id).single();
    if (error) console.error(error);
    else setPost(data);
  };

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", id)
      .order("created_at");
    if (error) console.error(error);
    else setComments(data);
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const handleUpvote = async () => {
    if (!post) return;
    const { error } = await supabase
      .from("posts")
      .update({ upvotes: post.upvotes + 1 })
      .eq("id", id);

    if (!error) fetchPost(); // Refresh after upvote
  };

  const handleDelete = async () => {
    const confirm = window.confirm("Are you sure you want to delete this post?");
    if (!confirm) return;

    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (!error) navigate("/"); // Redirect after delete
  };

  if (!post) return <p>Loading post...</p>;

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold">{post.title}</h2>
      <p className="text-sm text-gray-500">Created: {new Date(post.created_at).toLocaleString()}</p>
      {post.weapon && <p className="italic text-sm">Weapon: {post.weapon}</p>}

      {post.image_url && (
        <img src={post.image_url} alt="Post visual" className="w-full rounded max-h-96 object-contain" />
      )}
      {post.content && <p>{post.content}</p>}

      <div className="flex items-center gap-4 mt-4">
        <button onClick={handleUpvote} className="bg-green-600 text-white px-4 py-2 rounded">
          Upvote ({post.upvotes})
        </button>
        <button onClick={() => navigate(`/edit/${post.id}`)} className="bg-yellow-500 text-white px-4 py-2 rounded">
          Edit
        </button>
        <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">
          Delete
        </button>
      </div>

      <hr className="my-6" />

      <h3 className="text-xl font-semibold">Comments</h3>
      <CommentForm postId={post.id} onCommentAdded={fetchComments} />

      <div className="space-y-3 mt-4">
        {comments.length === 0 && <p>No comments yet.</p>}
        {comments.map(comment => (
          <div key={comment.id} className="border p-3 rounded bg-white">
            <p>{comment.content}</p>
            <p className="text-xs text-gray-500 mt-1">{new Date(comment.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}