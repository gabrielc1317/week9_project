import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase/supabaseClient';

const weapons = [
  "None", "Sword", "Hammer", "Bow", "Blasters", "Spear", "Scythe", "Axe",
  "Gauntlets", "Orb", "Katars", "Rocket Lance", "Greatsword", "Cannon", "Battle Boots"
];

export default function CreatePostForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [weapon, setWeapon] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // ✅ Needed for redirect

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('posts').insert({
      title,
      content,
      image_url: imageUrl,
      weapon: weapon === "None" ? null : weapon,
      upvotes: 0
    });

    setLoading(false);

    if (error) {
      alert("Failed to create post.");
      console.error(error);
    } else {
      // ✅ Redirect to home after success
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
        required
        className="w-full p-2 border rounded"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Optional content"
        className="w-full p-2 border rounded"
      />
      <input
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="Image URL (optional)"
        className="w-full p-2 border rounded"
      />
      <select
        value={weapon}
        onChange={(e) => setWeapon(e.target.value)}
        className="w-full p-2 border rounded"
      >
        {weapons.map(w => (
          <option key={w} value={w === "None" ? "" : w}>{w}</option>
        ))}
      </select>
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? 'Posting...' : 'Post'}
      </button>
    </form>
  );
}