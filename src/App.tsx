import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import { AnimaisPage } from './components/Animais'
import { LivrosPage } from './components/Livros'
import { PessoasPage } from './components/Pessoas'
import { FavoritosPage } from './components/Favoritos'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/animais" replace />} />
          <Route path="/animais" element={<AnimaisPage />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/pessoas" element={<PessoasPage />} />
          <Route path="/favoritos" element={<FavoritosPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App