import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/40 border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-600 blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-purple-500 to-purple-700 p-3 clip-hexagon">
                <span className="text-white text-xl font-bold">KL</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                KL OTIMIZAÇÕES
              </h1>
              <p className="text-xs text-purple-300">PERFORMANCE GAMING</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-white hover:text-purple-400 transition-colors">
              Início
            </a>
            <a href="#servicos" className="text-white hover:text-purple-400 transition-colors">
              Serviços
            </a>
            <a href="#contato" className="text-white hover:text-purple-400 transition-colors">
              Contato
            </a>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
              <a href="https://wa.me/558293534471" target="_blank" rel="noopener noreferrer">Solicitar Orçamento</a>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <a 
              href="#inicio" 
              className="text-white hover:text-purple-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </a>
            <a 
              href="#servicos" 
              className="text-white hover:text-purple-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Serviços
            </a>
            <a 
              href="#contato" 
              className="text-white hover:text-purple-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </a>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
              Solicitar Orçamento
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
