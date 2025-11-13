import React, { useEffect, useState } from "react";

import { getMemes } from "./Api";
import Search from "./Search";
import MemeCard from "./MemeCard";


function Memes() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadData() {
      const data = await getMemes();
      setMemes(data);
    }
    loadData();
  }, []);

  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-purple-100 p-20">
      <h1 className="text-4xl font-bold text-center mb-8">Meme Search </h1>

      <Search search={search} setSearch={setSearch} />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {filteredMemes.map((meme) => (
          <MemeCard key={meme.id} meme={meme} />
        ))}
      </div>

      {filteredMemes.length === 0 && (
        <p className="text-center text-gray-600 mt-10 text-lg">
          No memes found!
        </p>
      )}
    </div>
  );
}

export default Memes;
