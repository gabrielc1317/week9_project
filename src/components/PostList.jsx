import { useEffect, useState } from 'react';
import { supabase } from '../supabase/supabaseClient';
import PostCard from './PostCard';

export default function PostList({ selectedWeapon, searchTerm, sortBy }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      let query = supabase.from('posts').select('*');
      if (selectedWeapon) query = query.eq('weapon', selectedWeapon);
      if (searchTerm) query = query.ilike('title', `%${searchTerm}%`);
      query = query.order(sortBy || 'created_at', { ascending: false });
      const { data } = await query;
      setPosts(data);
    };
    fetchPosts();
  }, [selectedWeapon, searchTerm, sortBy]);

  return (
    <div className="space-y-4">
      {posts?.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}