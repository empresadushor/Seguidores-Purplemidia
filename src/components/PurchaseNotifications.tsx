import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface Notification {
  id: number;
  name: string;
  followers: string;
  location: string;
}

const notifications: Omit<Notification, 'id'>[] = [
  { name: 'João Silva', followers: '5.000 seguidores', location: 'São Paulo, SP' },
  { name: 'Maria Santos', followers: '10.000 seguidores', location: 'Rio de Janeiro, RJ' },
  { name: 'Pedro Costa', followers: '25.000 seguidores', location: 'Belo Horizonte, MG' },
  { name: 'Ana Oliveira', followers: '50.000 seguidores', location: 'Brasília, DF' },
  { name: 'Carlos Souza', followers: '5.000 seguidores', location: 'Porto Alegre, RS' },
  { name: 'Juliana Lima', followers: '100.000 seguidores', location: 'Curitiba, PR' },
  { name: 'Rafael Mendes', followers: '25.000 seguidores', location: 'Salvador, BA' },
  { name: 'Camila Rocha', followers: '10.000 seguidores', location: 'Fortaleza, CE' },
  { name: 'Lucas Martins', followers: '75.000 seguidores', location: 'Recife, PE' },
  { name: 'Fernanda Alves', followers: '50.000 seguidores', location: 'Manaus, AM' },
];

export default function PurchaseNotifications() {
  const [activeNotification, setActiveNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showNotification = () => {
      const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
      setActiveNotification({ ...randomNotification, id: Date.now() });
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 4000);
    };

    const interval = setInterval(showNotification, 8000);

    return () => clearInterval(interval);
  }, []);

  if (!activeNotification) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-500 ${
        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
      }`}
    >
      <div className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-2xl ring-1 ring-slate-900/5">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle className="h-5 w-5 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900">{activeNotification.name}</p>
          <p className="text-xs text-slate-600">
            Comprou <span className="font-medium text-emerald-600">{activeNotification.followers}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">{activeNotification.location}</p>
        </div>
      </div>
    </div>
  );
}
