"use client";
import { useState } from "react";
import { createShortLink } from "@/lib/createShortLink"; // On suppose que tes fonctions sont dans actions.ts

export default function Home() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult("");

    try {
      // Appel de la fonction serveur pour créer le lien
      const newLink = await createShortLink(url, alias);
      
      // Construction de l'URL raccourcie à afficher 
      const shortUrl = `${window.location.origin}/${newLink.alias}`;
      setResult(shortUrl);
    } catch (err: any) {
      // Affichage du message d'erreur si l'alias est déjà pris 
      setError(err.message);
    }
  };

  return (
    <main className="p-8 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6">URL Shortener</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="URL d'origine (ex: https://google.com)"
          className="border p-2 rounded text-black"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Alias (ex: mon-lien)"
          className="border p-2 rounded text-black"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Raccourcir
        </button>
      </form>

      {/* Affichage de l'erreur (alias pris ou URL invalide)  */}
      {error && <p className="text-red-500 mt-4">{error}</p>}

      {/* Affichage du lien final pour partage  */}
      {result && (
        <div className="mt-6 p-4 bg-green-100 border border-green-400 rounded">
          <p className="text-green-800">Votre lien raccourci :</p>
          <a href={result} className="font-bold underline">{result}</a>
        </div>
      )}
    </main>
  );
}