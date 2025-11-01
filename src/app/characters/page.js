"use client";

import { useState } from "react";
import Link from "next/link";

export default function CharacterSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.jikan.moe/v4/characters?q=${searchTerm}`
      );
      if (!response.ok) {
        throw new Error("Data fetching failed");
      }
      const data = await response.json();
      setCharacters(data.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        width: "50%",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          textAlign: "center",
        }}
      >
        Search Anime Characters
      </h1>
      <form
        style={{
          display: "flex",
          justifyContent: "center",
        }}
        onSubmit={handleSearch}
      >
        <input
          style={{
            border: "1px solid #fff",
            padding: "5px",
          }}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ex: Naruto"
        />
        <button
          style={{
            cursor: "pointer",
            backgroundColor: "#fff",
            color: "#000",
            padding: "5px",
          }}
          type="submit"
        >
          Search
        </button>
      </form>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {characters.map((character) => (
          <div
            key={character.mal_id}
            style={{
              padding: "10px",
              textAlign: "center",
            }}
          >
            <Link href={`/characters/${character.mal_id}`}>
              <img
                src={character.images.jpg.image_url}
                alt={character.name}
                style={{ maxWidth: "100%", cursor: "pointer" }}
              />
              <p>{character.name}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
