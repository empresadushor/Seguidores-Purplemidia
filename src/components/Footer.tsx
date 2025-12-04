import { Instagram, Shield, Zap, TrendingUp, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    role: 'Influenciadora Digital',
    content: 'Cresci 50 mil seguidores em 24h! Serviço excepcional e resultados reais.',
    rating: 5
  },
  {
    id: 2,
    name: 'João Santos',
    role: 'Empreendedor',
    content: 'Meu engajamento aumentou 300%. Recomendo para todos que querem crescer no Instagram!',
    rating: 5
  },
  {
    id: 3,
    name: 'Ana Costa',
    role: 'Criadora de Conteúdo',
    content: 'Suporte incrível e entrega rápida. Meu perfil nunca teve tanto alcance!',
    rating: 5
  }
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            O que nossos clientes dizem
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:mt-4 sm:text-base">
            Milhares de pessoas já transformaram seus perfis com a Purple Mídia
          </p>
        </div>

        <div className="mb-12 grid gap-6 sm:mb-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="rounded-2xl bg-slate-800/50 p-6 backdrop-blur-sm transition-transform hover:scale-105"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-xs text-slate-400 sm:text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-8 grid grid-cols-3 gap-4 border-t border-slate-800 pt-8 sm:gap-6 sm:pt-12">
          <div className="flex flex-col items-center px-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 sm:mb-3 sm:h-12 sm:w-12">
              <Shield className="h-5 w-5 text-emerald-400 sm:h-6 sm:w-6" />
            </div>
            <h3 className="mb-1 text-xs font-semibold sm:text-lg">100% Seguro</h3>
            <p className="text-center text-xs text-slate-400 sm:text-sm">Métodos aprovados pelas plataformas</p>
          </div>

          <div className="flex flex-col items-center px-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/10 sm:mb-3 sm:h-12 sm:w-12">
              <Zap className="h-5 w-5 text-cyan-400 sm:h-6 sm:w-6" />
            </div>
            <h3 className="mb-1 text-xs font-semibold sm:text-lg">Entrega Rápida</h3>
            <p className="text-center text-xs text-slate-400 sm:text-sm">Resultados em até 24 horas</p>
          </div>

          <div className="flex flex-col items-center px-2">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 sm:mb-3 sm:h-12 sm:w-12">
              <TrendingUp className="h-5 w-5 text-emerald-400 sm:h-6 sm:w-6" />
            </div>
            <h3 className="mb-1 text-xs font-semibold sm:text-lg">Crescimento Real</h3>
            <p className="text-center text-xs text-slate-400 sm:text-sm">Perfis ativos e engajados</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 border-t border-slate-800 pt-8 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
                <Instagram className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">Purple Midia</span>
            </div>
            <a
              href="https://www.instagram.com/instagram/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          <p className="text-center text-xs text-slate-400 sm:text-sm">
            © {new Date().getFullYear()} Purple Midia. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
