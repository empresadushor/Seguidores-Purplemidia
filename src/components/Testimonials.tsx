import { useState, useEffect } from 'react';

const screenshots = [
  {
    id: 1,
    image: '/WhatsApp Image 2025-11-27 at 20.54.33.jpeg',
    alt: 'Resultado de crescimento - Cliente 1',
  },
  {
    id: 2,
    image: '/WhatsApp Image 2025-11-27 at 20.54.34.jpeg',
    alt: 'Resultado de crescimento - Cliente 2',
  },
  {
    id: 3,
    image: '/WhatsApp Image 2025-11-27 at 20.54.34 (1).jpeg',
    alt: 'Resultado de crescimento - Cliente 3',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            RESULTADOS COMPROVADOS
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Veja o antes e depois de clientes realizados
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-3xl sm:mt-16">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {screenshots.map((screenshot) => (
                <div
                  key={screenshot.id}
                  className="w-full flex-shrink-0"
                >
                  <img
                    src={screenshot.image}
                    alt={screenshot.alt}
                    className="h-auto w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-emerald-600'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Ir para screenshot ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
