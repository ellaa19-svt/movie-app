import "./App.css"

import { useState } from "react"

const App = () => {
  
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();
    const query = search.trim();
    if (!query) {
      setError("Enter a movie title to search.");
      setResult(null);
      return;
    }

    const apiKey = "5bf1b610";
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await fetch(url);
      if (!res.ok) throw new Error("Unable to search for movies. Please try again.");

      const data = await res.json();
      if (data.Response === "False") {
        setError(data.Error || "No movies found.");
        return;
      }

      setResult(data.Search || []);
    }
    catch(err) {
      setError(err.message || "Unable to search for movies. Please try again.");
    }
    finally {
      setLoading(false);
    }

  }
  
  return (
    <>
        <div className = "container">
          <h1>Movie Search App</h1>
          <form onSubmit = {searchMovie}>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            <button disabled={loading}>{loading ? "Searching..." : "Search"}</button>
          </form>

          {error && <h3 role="alert">{error}</h3>}

          <div className = "movie-list">
            {result?.map((val) => (
              <div className="movie" key={val.imdbID}>
                <img src={val.Poster} alt={`${val.Title} poster`} />
                <h2>{val.Title}</h2>
              </div>
            ))}
          </div>
        </div>
    </>
  )
}

export default App