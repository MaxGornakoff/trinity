// trinity/app/services/page.tsx

import { getAllProjects } from '@/lib/projects';
import Link from 'next/link';

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8">Мои проекты</h1>
      
      {projects.length === 0 ? (
        <p className="text-gray-500">Нет доступных проектов.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {projects.map((project) => (
            <div key={project.slug} className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="text-gray-700 mt-2">{project.description}</p>
              <Link
                href={`/projects/${project.slug}`}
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