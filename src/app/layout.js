import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'Plataforma de Ensino gramatical de Inglês',
    description: 'Sistema de prática gramátical',
}

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
        <body className={inter.className}>
            <AuthProvider>
            {children}
            </AuthProvider>
        </body>
        </html>
    )
}