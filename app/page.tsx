'use client';

import Image from "next/image";

import { db } from "./_utils/database";
import GameCard from "./_components/game_card";

export default function Home() {
  const games = db.getAll();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-white mb-8">Biblioteca de jogos</h1>

      {games.length === 0 ? (
        <p className="text-gray-400">Nenhum jogo cadastrado ainda.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {games.map((g) => (
            <GameCard key={g.id} data={g} />
          ))}
        </div>
      )}
    </div>
  );
}
