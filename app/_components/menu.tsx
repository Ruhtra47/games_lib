import Link from "next/link";

export default function Menu() {
    return (
        <div className="w-64 min-h-screen bg-slate-900 text-white p-5">
            <h2 className="text-2xl font-bold mb-10">Biblioteca de jogos</h2>
            <nav>
                <ul className="space-y-4">
                    <li>
                        <Link href="/" className="hover:text-blue-400 transition">📚 Início</Link>
                    </li>
                    <li>
                        <Link href="/insert" className="hover:text-blue-400 transition">👾 Inserir</Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}