import Link from "next/link";

async function getCharacterDetails(id) {
  try {
    const response = await fetch(
      `https://api.jikan.moe/v4/characters/${id}/full`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch character details");
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function CharacterDetailsPage({ params }) {
  const { id } = params;
  const character = await getCharacterDetails(id);

  if (!character) {
    return (
      <div>
        <h1>Character not found</h1>
        <Link href="/characters">Back to List</Link>
      </div>
    );
  }

  return (
    <div style={{ margin: "0 auto" }}>
      <Link
        style={{
          backgroundColor: "#fff",
          color: "#000",
          padding: "5px",
        }}
        href="/characters"
      >
        Back to Characters
      </Link>
      <h1
        style={{
          width: "400px",
          margin: "0 auto",
          fontSize: "48px",
        }}
      >
        {character.name}
      </h1>
      <img
        style={{ margin: "0 auto", maxWidth: "50%", maxHeight: "400px" }}
        src={character.images?.jpg?.image_url}
        alt={character.name}
      />
      <h2
        style={{
          width: "50%",
          margin: "0 auto",
          fontSize: "32px",
        }}
      >
        Biography
      </h2>
      <p style={{ whiteSpace: "pre-wrap", width: "50%", margin: "0 auto" }}>
        {character.about}
      </p>
      <h2
        style={{
          width: "50%",
          margin: "0 auto",
          fontSize: "32px",
        }}
      >
        Anime Appearances
      </h2>
      <ul
        style={{
          width: "50%",
          margin: "0 auto",
        }}
      >
        {character.anime.map((appearance) => (
          <li key={appearance.anime.mal_id}>{appearance.anime.title}</li>
        ))}
      </ul>
    </div>
  );
}
