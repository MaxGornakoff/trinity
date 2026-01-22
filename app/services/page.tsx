// trinity/app/services/page.tsx

import { getAllServices } from '@/lib/services';
import Link from 'next/link';

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8">Мои услуги</h1>
      
      {services.length === 0 ? (
        <p className="text-gray-500">Нет доступных услуг.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {services.map((service) => (
            <div key={service.slug} className="bg-white p-6 rounded shadow">
              <div className="text-2xl mb-2">{service.icon || '🛠️'}</div>
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="text-gray-700 mt-2">{service.description}</p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 inline-block text-blue-600 hover:underline"
              >
                Подробнее →
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Link href="/" className="text-blue-600 hover:underline">
          &larr; На главную
        </Link>
      </div>
    </div>
  );
}