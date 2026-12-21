import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TRACK_STYLES } from '@/components/ModuleCard';
import { COURSE_MODULES } from '@/data/modules';

interface ModulePageProps {
  params: Promise<{ id: string }>;
}

function findModule(id: string) {
  return COURSE_MODULES.find((m) => String(m.id) === id);
}

export function generateStaticParams() {
  return COURSE_MODULES.map((m) => ({ id: String(m.id) }));
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { id } = await params;
  const mod = findModule(id);
  return { title: mod ? `${mod.title} — Каталог модулей` : 'Модуль не найден' };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { id } = await params;
  const mod = findModule(id);
  if (!mod) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/" className="text-sm font-medium text-indigo-700 hover:underline">
        ← Назад к каталогу
      </Link>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${TRACK_STYLES[mod.track]}`}>
          {mod.track}
        </span>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">{mod.title}</h1>

        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-700">
          <div>
            <dt className="inline font-semibold">Часов: </dt>
            <dd className="inline">{mod.hours}</dd>
          </div>
          <div>
            <dt className="inline font-semibold">Уровень: </dt>
            <dd className="inline">{mod.level}</dd>
          </div>
        </dl>

        <p className="mt-4 text-slate-600">{mod.shortDesc}</p>
        <p className="mt-2 text-slate-700">{mod.fullDesc}</p>

        <h2 className="mt-6 text-lg font-semibold text-slate-900">Темы модуля</h2>
        <ul className="mt-2 list-inside list-disc space-y-1 text-slate-700">
          {mod.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
