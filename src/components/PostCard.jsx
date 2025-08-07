import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div className="border rounded p-4">
      <Link to={`/post/${post.id}`} className="text-xl font-bold hover:underline">{post.title}</Link>
      <p className="text-sm text-gray-500">Created: {new Date(post.created_at).toLocaleString()}</p>
      <p className="text-sm">Upvotes: {post.upvotes}</p>
    </div>
  );
}