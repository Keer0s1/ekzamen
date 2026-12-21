import Link from 'next/link';
import type { ModuleLevel, ModuleTrack } from '@/data/modules';

export interface ModuleCardProps {
  id: number;
  title: string;
  track: ModuleTrack;
  hours: number;
  level: ModuleLevel;
  shortDesc: string;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export const TRACK_STYLES: Record<ModuleTrack, string> = {
  Frontend: 'bg-sky-100 text-sky-800',
  Backend: 'bg-emerald-100 text-emerald-800',
  Инструменты: 'bg-amber-100 text-amber-800',
};

export default function ModuleCard({
  id,
  title,
  track,
  hours,
  level,
  shortDesc,
  isFavorite,
  onToggleFavorite,
}: ModuleCardProps) {
  return (
    <article className="relative h-full rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/modules/${id}`} className="flex h-full flex-col p-5">
        <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${TRACK_STYLES[track]}`}>
          {track}
        </span>
        <h2 className="mt-3 pr-8 text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-2 flex-1 text-sm text-slate-600">{shortDesc}</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
          <span className="font-medium text-slate-700">{hours} ч.</span>
          <span className="text-slate-500">Уровень: {level}</span>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onToggleFavorite(id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        className={`absolute right-3 top-3 rounded-full p-1.5 text-2xl leading-none transition hover:scale-110 ${
          isFavorite ? 'text-amber-400' : 'text-slate-300 hover:text-amber-400'
        }`}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </article>
  );
}
