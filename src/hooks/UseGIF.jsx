import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

const useGIF = (tag) => {
  const [gif, setGif] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchData() {
    try {
      setLoading(true);

      let imageSrc = "";

      if (tag && tag.trim() !== "") {
        // 🎯 Use SEARCH endpoint for accurate results
        const offset = Math.floor(Math.random() * 50); // pick random gif each time
        const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${tag}&limit=1&offset=${offset}&rating=g`;
        const output = await axios.get(url);

        if (output.data.data.length > 0) {
          imageSrc = output.data.data[0].images.downsized_large.url;
        } else {
          imageSrc = ""; // no results
        }
      } else {
        // 🎯 Use RANDOM endpoint when no tag given
        const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&rating=g`;
        const output = await axios.get(url);
        imageSrc = output.data.data.images.downsized_large.url;
      }

      setGif(imageSrc);
    } catch (error) {
      console.error("Error fetching GIF:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [tag]);

  return { gif, loading, fetchData };
};

export default useGIF;
