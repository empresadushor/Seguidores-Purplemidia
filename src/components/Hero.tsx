import { TrendingUp, Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="text-center">
          <div className="mb-6 flex justify-center sm:mb-8">
            <div className="relative flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm sm:gap-3 sm:px-6 sm:py-3">
              <TrendingUp className="h-4 w-4 text-emerald-400 sm:h-5 sm:w-5" />
              <span className="text-xs font-medium sm:text-sm">Crescimento Real e Orgânico</span>
            </div>
          </div>

          <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:mb-6 sm:text-5xl sm:leading-tight lg:text-7xl">
            Impulsione seu perfil com
            <span className="mt-1 block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent sm:mt-2">
              Seguidores Reais e Brasileiros
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl px-2 text-base leading-7 text-slate-300 sm:mb-10 sm:px-0 sm:text-lg sm:leading-8 lg:text-xl">
            Receba engajamento segmentado, ganhe mais autoridade e credibilidade para seu perfil pessoal ou comercial. Tudo isso com entrega 100% segura e anônima.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#planos"
              className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/50 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              <span className="relative z-10">Ver Planos</span>
            </a>

            <a
              href="#como-funciona"
              className="group inline-flex w-full items-center justify-center rounded-full border-2 border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              Como Funciona
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 lg:gap-8 max-w-3xl mx-auto">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-center shadow-xl sm:p-8">
              <div className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">50k+</div>
              <div className="mt-2 text-sm font-medium text-white/90 sm:text-base">Clientes Satisfeitos</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-center shadow-xl sm:p-8">
              <div className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">2M+</div>
              <div className="mt-2 text-sm font-medium text-white/90 sm:text-base">Seguidores Entregues</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-center shadow-xl sm:p-8">
              <div className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">99%</div>
              <div className="mt-2 text-sm font-medium text-white/90 sm:text-base">Taxa de Satisfação</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-center shadow-xl sm:p-8">
              <div className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">24h</div>
              <div className="mt-2 text-sm font-medium text-white/90 sm:text-base">Entrega Média</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-slate-800/50 to-slate-100"></div>
    </section>
  );
}
