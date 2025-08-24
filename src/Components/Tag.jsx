import React, { useState } from "react";
import useGIF from "../hooks/UseGIF";

const Tag = () => {
  const [tag, setTag] = useState("");
  const { gif, loading, fetchData } = useGIF(tag);

  return (
    <div className="w-1/2 bg-blue-400 h-[450px] mt-[25px] rounded-lg border border-black flex flex-col items-center gap-y-5 p-4">
      <h1 className="text-2xl underline uppercase font-semibold">
        Generate any GIF you want 🎉
      </h1>

      {/* Spinner or Image */}
      <div className="flex justify-center items-center h-[300px] w-full">
        {loading ? (
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-black"></div>
        ) : (
          gif && <img src={gif} alt="Random Gif" className="max-h-[300px]" />
        )}
      </div>

      {/* Input + Button */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Enter a tag..."
          className="px-4 py-2 bg-white text-black font-medium rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={fetchData}
          className="px-6 py-2 bg-black text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
        >
          Generate
        </button>
      </div>
    </div>
  );
};

export default Tag;
