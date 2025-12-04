import { Instagram } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 sm:h-10 sm:w-10">
            <Instagram className="h-5 w-5 text-white sm:h-6 sm:w-6" />
          </div>
          <span className="text-lg font-bold text-slate-900 sm:text-xl">Purple Midia</span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#planos"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-600"
          >
            Planos
          </a>
          <a
            href="#como-funciona"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-600"
          >
            Como Funciona
          </a>
          <a
            href="#depoimentos"
            className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-600"
          >
            Depoimentos
          </a>
        </div>

        <a
          href="#planos"
          className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl sm:px-6 sm:py-2.5 sm:text-sm"
        >
          Começar Agora
        </a>
      </nav>
    </header>
  );
}
