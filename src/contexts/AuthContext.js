// src/contexts/AuthContext.js
'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null) // Adicionar profile do students
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Verificar sessão atual
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setUser(session?.user ?? null)
      
      // Buscar perfil do student se usuário existe
      if (session?.user) {
        await loadProfile(session.user.id)
      }
      
      setLoading(false)
    })

    // Escutar mudanças de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth event:', event, 'User:', session?.user?.id)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          await loadProfile(session.user.id)
        } else {
          setProfile(null)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  // Função para carregar perfil do student
  const loadProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('id_student', userId)
        .single()

      if (error) {
        console.error('Erro ao carregar perfil:', error)
        return
      }

      setProfile(data)
    } catch (error) {
      console.error('Erro ao carregar perfil:', error)
    }
  }

  const signUp = async (email, password, nickname) => {
    try {
      // 1. Criar usuário no auth
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { nickname }, // Metadata para o trigger usar
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) throw error

      // 2. O perfil em 'students' será criado automaticamente pelo trigger!
      // Mas vamos aguardar um pouco e tentar carregar
      if (data.user) {
        // Aguardar o trigger processar (pequeno delay)
        await new Promise(resolve => setTimeout(resolve, 1000))
        await loadProfile(data.user.id)
      }

      return { data, error: null }
    } catch (error) {
      console.error('Erro no signUp:', error)
      return { data: null, error }
    }
  }

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ 
      email, 
      password 
    })
    
    if (error) {
      console.error('Erro no signIn:', error)
    } else {
      console.log('Login bem-sucedido:', data.user?.id)
      // Carregar perfil após login
      if (data.user) {
        await loadProfile(data.user.id)
      }
    }
    
    return { data, error }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      profile, // Exportar profile também
      loading, 
      signUp, 
      signIn, 
      signOut 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)