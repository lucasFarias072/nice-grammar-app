

'use client';
import Link from 'next/link';

export default function JogoBuscaMemorizacao() {
  return (
    <div className="w-full h-screen">
      <Link href="/">
        <button className="absolute top-4 left-4 z-50 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition shadow-lg flex items-center gap-2">
          ← Voltar
        </button>
      </Link>
      <iframe 
        src="/app/templates/index.html"
        className="w-full h-full border-0"
        title="Jogo de Busca e Memorização"
      />
    </div>
  );
}
