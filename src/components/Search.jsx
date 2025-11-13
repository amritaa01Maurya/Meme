import React from "react";
import { Search as SearchIcon } from "lucide-react";

function Search({ search, setSearch }) {
  return (
    <div className="flex items-center justify-center mb-8">
      <div className="bg-white w-full max-w-3xl p-3 rounded-xl shadow flex items-center gap-3">
        <input
          type="text"
          placeholder="Search memes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none"
        />

        <button className="p-2 bg-black text-white rounded-lg">
          <SearchIcon size={18} />
        </button>
      </div>
    </div>
  );
}

export default Search;
