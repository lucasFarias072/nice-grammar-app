

'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import Image from "next/image";

export default function Home() {
  const { user, loading, signOut } = useAuth(); // Usando seu contexto!
  const [scores, setScores] = useState([]);
  const [loadingScores, setLoadingScores] = useState(true);

  useEffect(() => {
    if (!loading) {
      loadScores();
    }
  }, [user, loading]);

  const loadScores = async () => {
    try {
      setLoadingScores(true);
      
      if (user) {
        // Usuário logado: buscar suas pontuações
        const { data, error } = await supabase
          .from('gameplays')
          .select(`
            *,
            games (
              id_game,
              description
            )
          `)
          .eq('id_student', user.id)
          .order('score', { ascending: false })
          .limit(10);

        if (error) throw error;
        setScores(data || []);
      } else {
        // Usuário anônimo: buscar ranking global
        const { data, error } = await supabase
          .from('gameplays')
          .select(`
            *,
            students (
              id_student,
              nickname
            ),
            games (
              id_game,
              description
            )
          `)
          .order('score', { ascending: false })
          .limit(10);

        if (error) throw error;
        setScores(data || []);
      }
    } catch (error) {
      console.error('Erro ao carregar pontuações:', error);
    } finally {
      setLoadingScores(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      
      <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={100} height={20} priority/>

      <header className="shadow-sm p-4">
          <div className="flex gap-4">
            {
              user && 
              <button onClick={signOut} className="bg-[rgb(220,20,60)] text-[rgb(242,242,242)] px-6 py-2 rounded-lg">
                Sair
              </button>
            }
          </div>
      </header>
      
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-[rgb(242,242,242)] mb-2">
            {user ? `Bem-vindo de volta! 👋` : 'Nice Grammar - inglês e gramática com estilo'}
          </h1>
          <h1 className="text-1xl text-[rgb(242,242,242)] mb-2 mt-3">
            {!user ? `Bem-vindo! caro visitante 👋` : 'Nice Grammar - inglês e gramática com estilo'}
          </h1>
          {user && (
            <p className="text-[rgb(242,242,242)]">Continue praticando 🔽</p>
          )}
        </div>

        {/* Call to Action para usuários não logados */}
        {!user && (
          <div className="bg-gradient-to-r from-[rgb(33,66,99)] to-[rgb(0,99,99)] mt-8 rounded-xl p-6 text-center">
            <h3 className="text-xl text[rgb(242,242,242)] mb-2">
              Crie sua conta e salve suas pontuações! 🎯
            </h3>
            <p className="text[rgb(242,242,242)] mb-4">
              Acompanhe seu progresso e compare com outros jogadores.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/login">
                <button className="bg-[rgb(0,99,99)] text-[rgb(242,242,242)] px-6 py-2 rounded-lg hover:bg-[rgb(0,120,99)] transition">
                  Entrar
                </button>
              </Link>
              <Link href="/register">
                <button className="bg-[rgb(242,242,242)] text-[rgb(0,99,99)] border-2 px-6 py-2 rounded-lg hover:bg-blue-50 transition">
                  Criar Conta
                </button>
              </Link>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-3">
          <h3 className="text-2xl mb-2">🎮 Jogos</h3>
        </div>

        {/* Banner do Jogo */}
        <Link href="/jogo-busca-memorizacao">
          <div className="bg-gradient-to-r from-[rgb(0,99,99)] to-[rgb(33,33,33)] text-white p-8 rounded-xl cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:scale-105 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl mb-2">Busca e memorização</h3>
                <p className="text-blue-100 text-center">
                  busque vocabulários em tela de uma forma divertida
                </p>
              </div>
              <div className="text-3xl m-2">▶️</div>
            </div>
          </div>
        </Link>

        <div className='flex items-center justify-between mt-4 mb-4'>
          <h3 className="text-3xl font-bold mb-2">👷 Em breve, mais jogos 🚧🏗️</h3>
        </div>

        {/* Seção de Pontuações */}
        <div className="bg-gradient-to-r from-[rgb(0,99,99)] to-[rgb(33,44,55)] rounded-xl shadow-lg p-6">
          <h2 className="text-2xl text-[rgb(242,242,242)] mb-4">
            {user ? `📊 Suas Pontuações` : '🏆 Ranking Global'}
          </h2>

          {loadingScores ? (
            <p className="text-[rgb(242,242,242)]">Carregando pontuações...</p>
          ) : scores.length > 0 ? (
            <div className="space-y-3">
              {scores.map((score, index) => (
                <div
                  key={score.id_gameplay}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    index === 0 && !user
                      ? 'bg-yellow-50 border-2 border-yellow-400'
                      : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-gray-400">
                      #{index + 1}
                    </span>
                    <div>
                      {!user && (
                        <p className="font-semibold text-gray-900">
                          {score.students?.nickname || 'Anônimo'}
                        </p>
                      )}
                      <p className="text-sm text-gray-600">
                        {score.games?.description || 'Jogo'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(score.date).toLocaleDateString('pt-BR')} - {score.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-blue-600">
                      {score.score}
                    </p>
                    <p className="text-xs text-gray-500">pontos</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-[rgb(242,242,242)] mb-4">
                {
                  user
                  ? 'Você ainda não registrou pontuações em partidas. Inicie um jogo ☝️'
                  : 'Nenhuma pontuação registrada ainda.'
                }
              </p>
              <Link href="/jogo-busca-memorizacao">
                <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition">
                  jogar agora
                </button>
              </Link>
            </div>
          )}
        </div>

      </div>

</main>
    </div>
  );
}
