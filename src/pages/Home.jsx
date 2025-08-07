import { useState } from 'react';
import PostList from '../components/PostList';

export default function Home() {
  const [selectedWeapon, setSelectedWeapon] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  const weapons = [
    'Sword', 'Hammer', 'Bow', 'Blasters', 'Spear', 'Scythe', 'Axe',
    'Gauntlets', 'Orb', 'Katars', 'Rocket Lance', 'Greatsword', 'Cannon', 'Battle Boots'
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Big Forum Title */}
      <h1 className="text-5xl font-extrabold text-center text-indigo-800 drop-shadow">
         Brawlhalla Forum 
      </h1>

      {/* Filter Bar */}
      <div className="flex flex-wrap justify-center gap-4 bg-white shadow p-4 rounded-md">
        <select
          value={selectedWeapon}
          onChange={(e) => setSelectedWeapon(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All Weapons</option>
          {weapons.map(w => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>

        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title"
          className="p-2 border rounded w-60"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="created_at">Newest</option>
          <option value="upvotes">Top</option>
        </select>
      </div>

      {/* Post List */}
      <PostList
        selectedWeapon={selectedWeapon}
        searchTerm={searchTerm}
        sortBy={sortBy}
      />
    </div>
  );
}