import React from "react";
import UseGIF from "../hooks/UseGIF";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY; // ✅ for Vite


const Random = () => {

    const {gif, loading, fetchData} = UseGIF();

  return (
    <div className="w-1/2 bg-green-400 h-[450px] mt-[25px] rounded-lg border border-black flex flex-col items-center gap-y-5 p-4">
      <h1 className="text-2xl underline uppercase font-semibold">
        Random Gif
      </h1>

      {/* Spinner or Image */}
      <div className="flex justify-center items-center h-[300px] w-full">
        {loading ? (
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-black"></div>
        ) : (
          gif && <img src={gif} alt="Random Gif" className="max-h-[300px]" />
        )}
      </div>

      <button
        onClick={() => fetchData()}
        className="px-6 py-2 bg-black text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition duration-200">
        Generate
      </button>
    </div>
  );
};

export default Random;
