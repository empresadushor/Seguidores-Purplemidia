import { Check, Star, BadgeCheck, Search, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const plans = [
  {
    name: 'Influencer Monetizado',
    followers: '50.000',
    originalPrice: 'R$ 897,90',
    price: 'R$ 297,90',
    bonus: '500.000 Visualizações',
    paymentLink: 'https://ambienteseguro.org.ua/c/621132af8c',
    features: [
      'Perfil com conteúdos Monetizado',
      'Gerente de conta dedicado',
      'Suporte VIP ilimitado',
      'Garantia de 180 dias',
    ],
    popular: false,
    verified: false,
  },
  {
    name: 'Premium Verificado',
    followers: '10.000',
    originalPrice: 'R$ 389,90',
    price: 'R$ 129,90',
    bonus: '200.000 Visualizações',
    paymentLink: 'https://ambienteseguro.org.ua/c/7d71a0c40b',
    features: [
      'Selo de verificado oficial',
      'Seguidores Brasileiros Premium',
      'Suporte VIP 24/7',
      'Garantia estendida',
    ],
    popular: false,
    verified: true,
  },
  {
    name: 'Verificado',
    followers: '',
    originalPrice: 'R$ 297,90',
    price: 'R$ 97,90',
    bonus: 'BÔNUS SURPRESA',
    paymentLink: 'https://ambienteseguro.org.ua/c/9a496419f6',
    features: [
      'Selo de verificado oficial',
      'Processo seguro e garantido',
      'Suporte especializado',
      'Entrega imediata',
    ],
    popular: false,
    verified: true,
  },
  {
    name: 'Profissional',
    followers: '10.000',
    originalPrice: 'R$ 179,90',
    price: 'R$ 59,90',
    bonus: '150.000 Visualizações',
    paymentLink: 'https://ambienteseguro.org.ua/c/1d755c4e2a',
    features: [
      'Seguidores Brasileiros Premium',
      'Entrega imediata',
      'Suporte 24/7',
      'Garantia de 90 dias',
    ],
    popular: true,
    verified: false,
  },
  {
    name: 'Crescimento',
    followers: '5.000',
    originalPrice: 'R$ 119,90',
    price: 'R$ 39,90',
    bonus: '50.000 Visualizações',
    paymentLink: 'https://ambienteseguro.org.ua/c/4c7600fd83',
    features: [
      'Seguidores Brasileiros Premium',
      'Entrega imediata',
      'Suporte prioritário',
      'Garantia de 60 dias',
    ],
    popular: false,
    verified: false,
  },
  {
    name: 'Iniciante',
    followers: '1.500',
    originalPrice: 'R$ 89,90',
    price: 'R$ 29,90',
    bonus: '20.000 Visualizações',
    paymentLink: 'https://ambienteseguro.org.ua/c/c5420aa110',
    features: [
      'Seguidores Brasileiros Premium',
      'Entrega imediata',
      'Suporte por email',
      'Garantia de 30 dias',
    ],
    popular: false,
    verified: false,
  },
];

const calculateDiscount = (original: string, current: string): number => {
  const originalValue = parseFloat(original.replace('R$ ', '').replace('.', '').replace(',', '.'));
  const currentValue = parseFloat(current.replace('R$ ', '').replace('.', '').replace(',', '.'));
  return Math.round(((originalValue - currentValue) / originalValue) * 100);
};

export default function Pricing() {
  const [usernames, setUsernames] = useState<{ [key: string]: string }>({});
  const [loadingState, setLoadingState] = useState<'idle' | 'searching' | 'found'>('idle');
  const [selectedPlan, setSelectedPlan] = useState<string>('');

  const handleUsernameChange = (planName: string, value: string) => {
    setUsernames({ ...usernames, [planName]: value });
  };

  const handleBuyNow = async (planName: string, paymentLink: string) => {
    const username = usernames[planName];
    if (!username || username.trim() === '') {
      alert('Por favor, insira seu @ do Instagram');
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    setSelectedPlan(planName);
    setLoadingState('searching');

    setTimeout(() => {
      setLoadingState('found');

      setTimeout(() => {
        window.location.href = paymentLink;
      }, 2000);
    }, 2000);
  };

  if (loadingState !== 'idle') {
    return (
      <section className="fixed inset-0 z-50 flex items-center justify-center bg-white px-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-md">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-green-600 p-8 text-center shadow-2xl sm:p-12">
              {loadingState === 'searching' && (
                <>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 sm:mb-6 sm:h-20 sm:w-20">
                    <Search className="h-8 w-8 animate-pulse text-white sm:h-10 sm:w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Estamos procurando o seu perfil
                  </h3>
                  <p className="mt-3 text-sm text-white/90 sm:mt-4 sm:text-base">
                    Aguarde um momento...
                  </p>
                </>
              )}

              {loadingState === 'found' && (
                <>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 sm:mb-6 sm:h-20 sm:w-20">
                    <CheckCircle2 className="h-8 w-8 text-white sm:h-10 sm:w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Perfil encontrado!
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-white sm:mt-4 sm:text-xl">
                    {usernames[selectedPlan]}
                  </p>
                  <p className="mt-2 text-sm text-white/90 sm:text-base">
                    Redirecionando para o pagamento...
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="planos" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-sm font-semibold leading-7 text-emerald-600 sm:text-base">Planos</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Escolha o plano ideal para você
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Pacotes transparentes com resultados garantidos. Comece a crescer hoje mesmo.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl ${
                plan.popular
                  ? 'bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-2xl ring-2 ring-emerald-500'
                  : plan.verified && plan.name === 'Premium Verificado'
                  ? 'bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg ring-2 ring-amber-300'
                  : 'bg-slate-50 shadow-lg ring-1 ring-slate-200'
              } p-6 transition-all duration-300 hover:scale-105 sm:p-8`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 sm:-top-4">
                  <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-lg sm:px-4 sm:py-1.5 sm:text-sm">
                    <Star className="h-3 w-3 fill-current sm:h-4 sm:w-4" />
                    Mais Popular
                  </div>
                </div>
              )}


              <div className="flex-1">
                <h3
                  className={`flex items-center gap-2 text-xl font-bold sm:text-2xl ${
                    plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-900' : 'text-slate-900'
                  }`}
                >
                  {plan.name}
                  {plan.verified && (
                    <BadgeCheck className="h-5 w-5 text-blue-500 fill-white sm:h-6 sm:w-6" />
                  )}
                </h3>

                <div className="mt-3 flex flex-col gap-1 sm:mt-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-base font-medium line-through sm:text-lg ${
                        plan.popular ? 'text-white/60' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-700/60' : 'text-slate-500'
                      }`}
                    >
                      {plan.originalPrice}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-2 py-0.5 text-xs font-bold text-white shadow-sm">
                      Economize {calculateDiscount(plan.originalPrice, plan.price)}%
                    </span>
                  </div>
                  <span
                    className={`text-3xl font-bold tracking-tight sm:text-4xl ${
                      plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-900' : 'text-slate-900'
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>

                {plan.followers && (
                  <p
                    className={`mt-2 text-xl font-bold sm:mt-3 sm:text-2xl ${
                      plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-800' : 'text-slate-800'
                    }`}
                  >
                    {plan.followers} seguidores
                  </p>
                )}

                {plan.bonus && (
                  <div className="mt-2 inline-flex items-center rounded-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 px-2.5 py-0.5 text-xs font-semibold text-white shadow-md sm:mt-3 sm:px-3 sm:py-1">
                    Bônus: {plan.bonus}
                  </div>
                )}

                <ul className="mt-6 space-y-2 sm:mt-8 sm:space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 sm:gap-3">
                      <Check
                        className={`h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5 ${
                          plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-600' : 'text-emerald-600'
                        }`}
                      />
                      <span
                        className={`text-xs leading-5 sm:text-sm sm:leading-6 ${
                          plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-800' : 'text-slate-700'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 sm:mt-6">
                <label
                  htmlFor={`username-${plan.name}`}
                  className={`block text-xs font-medium mb-1.5 sm:text-sm sm:mb-2 ${
                    plan.popular ? 'text-white' : plan.verified && plan.name === 'Premium Verificado' ? 'text-amber-900' : 'text-slate-700'
                  }`}
                >
                  Seu @ do Instagram
                </label>
                <input
                  type="text"
                  id={`username-${plan.name}`}
                  value={usernames[plan.name] || ''}
                  onChange={(e) => handleUsernameChange(plan.name, e.target.value)}
                  placeholder="@seuperfil"
                  className={`w-full rounded-lg px-3 py-2 text-sm border-2 focus:outline-none focus:ring-2 transition-all sm:px-4 sm:py-2.5 ${
                    plan.popular
                      ? 'bg-white/90 border-white text-slate-900 placeholder:text-slate-400 focus:ring-white'
                      : plan.verified && plan.name === 'Premium Verificado'
                      ? 'bg-white border-amber-300 text-amber-900 placeholder:text-amber-400 focus:ring-amber-500'
                      : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-emerald-500'
                  }`}
                />
                {usernames[plan.name] && usernames[plan.name].trim() !== '' && (
                  <p className="mt-1.5 text-xs text-emerald-600 sm:text-sm">
                    Sua compra será confirmada no WhatsApp
                  </p>
                )}
              </div>

              <button
                onClick={() => handleBuyNow(plan.name, plan.paymentLink)}
                className={`mt-3 w-full rounded-full px-5 py-3 text-center text-sm font-semibold transition-all duration-300 sm:mt-4 sm:px-6 sm:py-3.5 ${
                  plan.popular
                    ? 'bg-white text-emerald-600 shadow-lg hover:bg-slate-50'
                    : plan.verified && plan.name === 'Premium Verificado'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                Comprar Agora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
