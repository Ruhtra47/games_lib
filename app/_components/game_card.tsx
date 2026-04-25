import Image from "next/image";

import CardData from "../_utils/data_model";

export default function GameCard({ data }: { data: CardData }) {
    return (
        <div className="max-w-sm rounded-2xl overflow-hidden bg-gray-700 shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48 w-full">
                <Image src={data.image} alt={data.game_name} fill className="object-cover" />
            </div>

            <div className="p-4 space-y-2">
                <h2 className="text-lg font-semibold">{data.game_name}</h2>

                <p className="text-sm text-gray-50">Published: {data.published_date.toString()}</p>

                <div className="flex flex-wrap gap-2 pt-2">
                    {data.platforms.map((p) => (
                        <span key={p} className="px-2 py-1 text-xs rounded-md bg-gray-500 text-white">
                            {p}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}