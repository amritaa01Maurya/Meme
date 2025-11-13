import React from "react";


function MemeCard({ meme }) {
  return (
    <div className="bg-white p-4 shadow rounded-xl hover:shadow-lg transition cursor-pointer">
      <img
        src={meme.url}
        alt={meme.name}
        className="w-full h-30 object-cover rounded-md mb-3"
      />

      <h2 className="font-semibold text-center text-sm mb-1">
        {meme.name}
      </h2>

      <p className="text-xs text-gray-500 text-center">
        captions: {meme.captions}
      </p>
    </div>
  );
}

export default MemeCard;
