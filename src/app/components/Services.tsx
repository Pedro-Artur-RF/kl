import { Cpu, HardDrive, Settings, Gamepad2, Network, Wrench, Gauge, Shield } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Otimização de CPU",
    description: "Ajuste fino do processador para extrair máximo desempenho em jogos e aplicações pesadas.",
    features: ["Overclock seguro", "Gerenciamento de energia", "Redução de latência"]
  },
  {
    icon: HardDrive,
    title: "Otimização de Disco",
    description: "Acelere seus tempos de carregamento e melhore a responsividade do sistema.",
    features: ["Desfragmentação avançada", "Limpeza profunda", "Organização de arquivos"]
  },
  {
    icon: Settings,
    title: "Configuração do Windows",
    description: "Ajustes especializados no sistema operacional para máximo desempenho em games.",
    features: ["Desabilitar serviços desnecessários", "Otimizar registro", "Modo performance"]
  },
  {
    icon: Gamepad2,
    title: "Otimização In-Game",
    description: "Configurações personalizadas para seus jogos favoritos com foco em FPS.",
    features: ["Perfis por jogo", "Ajuste de gráficos", "Prioridade de processos"]
  },
  {
    icon: Network,
    title: "Otimização de Rede",
    description: "Reduza ping e latência para uma experiência online sem lag.",
    features: ["DNS otimizado", "Redução de latência", "Estabilidade de conexão"]
  },
  {
    icon: Wrench,
    title: "Limpeza e Manutenção",
    description: "Mantenha seu PC sempre no máximo desempenho com limpeza regular.",
    features: ["Remoção de bloatware", "Atualização de drivers", "Monitoramento de saúde"]
  },
  {
    icon: Gauge,
    title: "Overclock Personalizado",
    description: "Aumente a performance com overclock seguro de CPU e GPU.",
    features: ["Testes de estabilidade", "Monitoramento térmico", "Ajuste fino de voltagem"]
  },
  {
    icon: Shield,
    title: "Segurança Gamer",
    description: "Proteção otimizada que não impacta performance em jogos.",
    features: ["Antivírus leve", "Firewall otimizado", "Proteção em tempo real"]
  }
];

export function Services() {
  return (
    <section id="servicos" className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm backdrop-blur-sm inline-block mb-4">
            Nossos Serviços
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            OTIMIZAÇÃO COMPLETA
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Serviços especializados para transformar seu PC em uma máquina de guerra
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative backdrop-blur-md bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all hover:shadow-xl hover:shadow-purple-500/20"
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 rounded-xl transition-all"></div>
                
                <div className="relative">
                  <div className="mb-4">
                    <div className="inline-block p-3 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-all">
                      <Icon className="w-8 h-8 text-purple-400" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-purple-400 mt-1">▸</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="backdrop-blur-md bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Pronto para elevar seu setup?
            </h3>
            <p className="text-gray-300 mb-6">
              Entre em contato e descubra como podemos transformar seu PC em uma máquina de alta performance
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105">
             <a href="https://wa.me/558293534471" target="_blank" rel="noopener noreferrer">Solicitar Orçamento</a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
