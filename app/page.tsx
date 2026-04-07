"use client";
import { useState } from "react";
import { createShortLink } from "@/lib/createShortLink";

export default function Home() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult("");

    try {
      const newLink = await createShortLink(url, alias);
      const shortUrl = `${window.location.origin}/${newLink.alias}`;
      setResult(shortUrl);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-indigo-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[30%] h-[30%] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto pt-24 px-6">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-4">
            Link Shortener<span className="text-indigo-500 text-6xl">.</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Shorten your links with elegance and speed.
          </p>
        </header>

        {/* Form Card */}
        <div className="bg-slate-900/50 border border-slate-800 backdrop-blur-xl p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Destination URL</label>
              <input
                type="url"
                placeholder="https://your-long-url.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Personnalized Alias</label>
              <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
                <span className="pl-3 text-slate-500 text-sm hidden sm:inline">mp-5-2-chi.vercel.app</span>
                <input
                  type="text"
                  placeholder="my-alias"
                  className="flex-1 bg-transparent p-3 text-white focus:outline-none placeholder:text-slate-600"
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Generation..." : "Shorten the link"}
            </button>
          </form>

          {/* Messages */}
          {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3">
              <span className="text-red-400 text-sm">⚠️ {error}</span>
            </div>
          )}

          {result && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="p-[1px] bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl">
                <div className="bg-slate-900 rounded-[11px] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-slate-200 font-mono text-sm break-all">{result}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result)}
                    className="whitespace-nowrap px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    Copy the link
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center text-slate-600 text-xs uppercase tracking-widest">
          Propulsed by Next.js & MongoDB • 2026
        </footer>
      </main>
    </div>
  );
}