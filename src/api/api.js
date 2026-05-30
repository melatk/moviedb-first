export const fetchShows = async () => {
  try {
    const res = await fetch("https://api.tvmaze.com/shows");
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("API Error:", error);
    return [];
  }
};