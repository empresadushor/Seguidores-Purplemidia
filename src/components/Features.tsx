import { Lock, Users, BarChart3, HeadphonesIcon, Sparkles, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Users,
    title: 'Perfis Reais',
    description: 'Todos os seguidores são de contas reais e ativas, sem bots ou perfis falsos.',
  },
  {
    icon: Lock,
    title: 'Segurança Garantida',
    description: 'Processo 100% seguro que não compromete sua conta ou viola termos de uso.',
  },
  {
    icon: Clock,
    title: 'Entrega Rápida',
    description: 'Resultados visíveis em até 24 horas. Crescimento gradual e natural.',
  },
  {
    icon: BarChart3,
    title: 'Crescimento Orgânico',
    description: 'Métodos aprovados que simulam crescimento natural para máxima segurança.',
  },
  {
    icon: Sparkles,
    title: 'Qualidade Premium',
    description: 'Seguidores engajados que realmente interagem com seu conteúdo.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte Dedicado',
    description: 'Equipe disponível para ajudar em qualquer dúvida ou necessidade.',
  },
];

export default function Features() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  return (
    <section id="como-funciona" className="bg-slate-50 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-sm font-semibold leading-7 text-emerald-600 sm:text-base">
            Por que escolher a Purple Midia?
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Tudo que você precisa para crescer
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Oferecemos soluções completas e seguras para impulsionar sua presença digital com
            qualidade e transparência.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-7xl sm:mt-16">
          <div className="hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl sm:p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                <div className="relative">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg sm:mb-4 sm:h-14 sm:w-14">
                    <feature.icon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-slate-900 sm:mb-3 sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="sm:hidden">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl bg-white p-8 shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5"></div>

                <div className="relative">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg">
                    {(() => {
                      const Feature = features[currentIndex].icon;
                      return <Feature className="h-7 w-7 text-white" />;
                    })()}
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-slate-900">
                    {features[currentIndex].title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-600">{features[currentIndex].description}</p>
                </div>

                <div className="mt-6 flex justify-center gap-2">
                  {features.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-300'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:bg-emerald-50"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5 text-slate-700" />
              </button>

              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 translate-x-4 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:bg-emerald-50"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5 text-slate-700" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
