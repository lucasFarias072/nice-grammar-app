

'use client'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await signIn(email, password)

    if (error) {
      setError('Email ou senha inválidos')
      setLoading(false)
    } else {
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[rgb(33,66,99)] to-[rgb(33,33,33)] px-4">
      <div className="max-w-md w-full bg-gradient-to-r from-[rgb(33,33,33)] to-[rgb(33,66,99)] rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Entrar</h2>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">{error}</div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[rgb(242,242,242)] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[rgb(242,242,242)] mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-[rgb(33,66,99)] text-white py-2 rounded-lg hover:bg-[rgb(22,55,88)]"
          >
            {loading ? 'entrando...' : 'entrar'}
          </button>
        </div>

        <p className="text-center text-sm text-[rgb(242,242,242)] mt-4">
          Não tem conta?{' '}
          <Link href="/register" className="text-[rgb(0,200,255)]">
            Cadastre-se
          </Link>
        </p>

        <Link href="/" className="block text-center text-sm text-[rgb(242,242,242)] mt-4 hover:text-gray-900">
          ← Voltar para home
        </Link>
      </div>
    </div>
  )
}