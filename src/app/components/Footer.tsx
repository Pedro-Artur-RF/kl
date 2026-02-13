export function Footer() {
  return (
    <footer className="relative border-t border-purple-500/20 backdrop-blur-md bg-black/60">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-600 blur-xl opacity-50"></div>
                <div className="relative bg-gradient-to-br from-purple-500 to-purple-700 p-2 clip-hexagon">
                  <span className="text-white text-lg font-bold">KL</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  KL OTIMIZAÇÕES
                </h3>
                <p className="text-xs text-purple-300">PERFORMANCE GAMING</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Especialistas em otimização de PCs para gamers. Maximize sua performance e domine seus jogos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold mb-4">Redes Sociais</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.instagram.com/kl_otimizacoes/" target="blank" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Twitter/X
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-purple-500/20 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 KL Otimizações. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
