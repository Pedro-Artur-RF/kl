import { Zap, TrendingUp, Shield } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80008020_1px,transparent_1px),linear-gradient(to_bottom,#80008020_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm backdrop-blur-sm">
              🎮 Otimização Profissional para Gamers
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            MAXIMIZE SUA
            <br />
            PERFORMANCE
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Transforme seu PC em uma máquina de alta performance com otimizações profissionais 
            focadas em gaming e produtividade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105">
              Começar Agora
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-purple-500/50 rounded-lg text-white text-lg hover:bg-white/20 transition-all">
              Ver Serviços
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="backdrop-blur-md bg-white/5 border border-purple-500/30 rounded-xl p-6 hover:bg-white/10 transition-all">
              <Zap className="w-12 h-12 text-purple-400 mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">+50% FPS</h3>
              <p className="text-gray-400">Aumento médio de performance em jogos</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/5 border border-purple-500/30 rounded-xl p-6 hover:bg-white/10 transition-all">
              <TrendingUp className="w-12 h-12 text-pink-400 mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">1000+</h3>
              <p className="text-gray-400">PCs otimizados com sucesso</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/5 border border-purple-500/30 rounded-xl p-6 hover:bg-white/10 transition-all">
              <Shield className="w-12 h-12 text-purple-400 mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">100%</h3>
              <p className="text-gray-400">Seguro e reversível</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
