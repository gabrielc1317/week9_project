import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";

const weapons = [
  "Sword", "Hammer", "Bow", "Blasters", "Spear", "Scythe", "Axe",
  "Gauntlets", "Orb", "Katars", "Rocket Lance", "Greatsword", "Cannon", "Battle Boots"
];

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image_url, setImageUrl] = useState("");
  const [weapon, setWeapon] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase.from("posts").select("*").eq("id", id).single();
      if (error) console.error(error);
      else {
        setTitle(data.title);
        setContent(data.content || "");
        setImageUrl(data.image_url || "");
        setWeapon(data.weapon || "");
      }
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from("posts")
      .update({ title, content, image_url, weapon })
      .eq("id", id);

    if (error) alert("Failed to update post.");
    else navigate(`/post/${id}`);
  };

  return (
    <form onSubmit={handleUpdate} className="space-y-4 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold">Edit Post</h2>

      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" className="w-full p-2" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content (optional)" className="w-full p-2" />
      <input type="url" value={image_url} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL (optional)" className="w-full p-2" />

      <select value={weapon} onChange={(e) => setWeapon(e.target.value)} className="w-full p-2">
        <option value="">No Weapon (General)</option>
        {weapons.map(w => (
          <option key={w} value={w}>{w}</option>
        ))}
      </select>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2">Update Post</button>
    </form>
  );
}