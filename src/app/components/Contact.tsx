import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm backdrop-blur-sm inline-block mb-4">
            Fale Conosco
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            ENTRE EM CONTATO
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Estamos prontos para atender você e otimizar seu PC
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
          
          {/* Email */}
          <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Mail className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Email</h4>
                <p className="text-gray-400">klotimiza@protonmail.com</p>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Phone className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Telefone</h4>
                <a
                  href="https://wa.me/558293534471"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-purple-400 transition"
                >
                  (82) 9353-4471
                </a>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <MessageSquare className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Redes Sociais</h4>
                <p className="text-gray-400">@klotimizacoes</p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <MapPin className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Horário</h4>
                <p className="text-gray-400">Segunda a Sexta: 9h às 18h</p>
                <p className="text-gray-400">Sábado: 9h às 13h</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
