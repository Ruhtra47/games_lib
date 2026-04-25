"use client";

import { useState } from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";
import CardData from "../_utils/data_model";
import { db } from "../_utils/database";
import { isValueExpired } from "next/dist/client/components/segment-cache/cache-map";

export default function GameForm() {
    const [gameName, setGameName] = useState("");
    const [publishedDate, setPublishedDate] = useState(new Date());
    const [platforms, setPlatforms] = useState<string[]>([]);

    const [image, setImage] = useState("");
    const [imageError, setImageError] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault(); // Isso aqui fazia impedir a página de dar refresh quando enviar

        const newGame: CardData = {
            id: uuidv4(),
            game_name: gameName,
            image: image,
            published_date: publishedDate,
            platforms: platforms,
        }

        try {
            db.insert(newGame);

            toast.success("Jogo adicionado com sucesso!");

            setGameName("");
            setImage("");
            setPublishedDate(new Date());
            setPlatforms([]);
        } catch (error) {
            toast.error("Algo deu errado ao inserir seu novo jogo :(");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="w-full -h-full space-y-6 p-10 rounded-xl shadow">
            <h1 className="text-2xl font-bold">Adicionar novo jogo</h1>

            <div>
                <label className="block text-sm font-medium">Nome do jogo</label>
                <input type="text" required value={gameName} onChange={(e) => setGameName(e.target.value)} className="w-full border rounded-lg p-2m mt-1" />
            </div>

            <div>
                <label className="block text-sm font-medium">Endereço da imagem</label>
                <input type="url" required value={image} onChange={(e) => {
                    setImage(e.target.value);
                    setImageError(false);
                    setImageLoaded(false);
                }} className="w-full border rounded-lg p-2m mt-1" />
            </div>

            {image && (
                <div className="mt-4">
                    {!imageError ? (
                        <div className="space-y-2 flex justify-center">
                            {!imageLoaded && (
                                <p className="text-sm text-gray-400">Carregando imagem...</p>
                            )}

                            <img src={image} alt="Imagem da capa do jogo"
                                onLoad={() => setImageLoaded(true)}
                                onError={() => {
                                    setImageError(true);
                                    setImageLoaded(false);
                                }}
                                className={`max-h-60 rounded-lg border ${imageLoaded ? "block" : "hidden"}`}
                            />
                        </div>
                    ) : (
                        <p className="text-red-500 text-sm font-medium">Imagem não encontrada!</p>
                    )}
                </div>
            )}

            <div>
                <label className="block text-sm font-medium">Data de publicação</label>
                <input type="date" required value={publishedDate.toISOString().split("T")[0]} onChange={(e) => setPublishedDate(new Date(e.target.value))} className="w-full border rounded-lg p-2m mt-1" />
            </div>

            <div>
                <label className="block text-sm font-medium">Plataformas</label>

                {platforms.map((p, i) => (
                    <div key={i} className="flex gap-2">
                        <input type="text" placeholder="Plataforma" value={p} onChange={(e) => {
                            const updated = [...platforms]; updated[i] = e.target.value; setPlatforms(updated)
                        }} className="flex-1 border rounded-lg p-2" />

                        <button type="button" onClick={() => {
                            if (platforms.length === 1) return;
                            setPlatforms(platforms.filter((_, j) => j !== i));
                        }}>🗑</button>
                    </div>
                ))}

                <button type="button" onClick={() => setPlatforms([...platforms, ""])} className="mt-2 px-4 py-2 rounded-lg text-black bg-blue-300 hover:bg-blue-500">
                    ➕ Adicionar plataforma
                </button>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all hover:bg-blue-700 active:scale-[0.98] shadow-md">
                Adicionar jogo
            </button>
        </form>
    )
}