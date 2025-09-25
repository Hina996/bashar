// Save this file as: src/app/page.tsx
// Place your profile picture at: /public/profile.jpg (or change the <img src> path below)

import React from "react";

type Props = {};

export default function Home({}: Props) {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Header: name + picture side-by-side */}
        <header className="flex items-center gap-6">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
          />

          <div>
            <h1 className="text-3xl font-bold">Aap ka Naam Yahan</h1>
            <p className="text-sm text-gray-500 mt-1">Short tagline ya position</p>
          </div>
        </header>

        {/* Information section below the header */}
        <section className="mt-6 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-semibold mb-2">Hina khalid</h2>
          <p>
            mera nam hina khalid hai. ma pakistan main rhti hn. hum 5 behan bhai hain.
          </p>

          <p className="mt-3">
            Example: "Main Frontend Developer hoon jise Next.js aur Tailwind ka
            shauq hai. Main clean aur responsive UI design karta/ti hoon aur
            chhote se le kar baray projects tak kaam kar chuka/ki hoon."
          </p>
        </section>

        {/* Buttons / call to action */}
        <div className="mt-6 flex gap-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:opacity-95">
            Contact
          </button>
          <button className="px-4 py-2 border rounded-lg">Portfolio</button>
        </div>
      </div>
    </main>
  );
}
