'use client';

import { useMemo, useState } from 'react';
import ModuleCard from '@/components/ModuleCard';
import type { CourseModule, ModuleTrack } from '@/data/modules';
import { useFavorites } from '@/hooks/useFavorites';

type TrackFilter = 'Все' | ModuleTrack;
type SortOrder = 'none' | 'asc' | 'desc';

const TRACK_FILTERS: TrackFilter[] = ['Все', 'Frontend', 'Backend', 'Инструменты'];

interface ModulesCatalogProps {
  modules: CourseModule[];
}

export default function ModulesCatalog({ modules }: ModulesCatalogProps) {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<TrackFilter>('Все');
  const [sort, setSort] = useState<SortOrder>('none');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = modules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) &&
        (track === 'Все' || m.track === track) &&
        (!onlyFavorites || favorites.includes(m.id)),
    );
    if (sort === 'asc') return [...filtered].sort((a, b) => a.hours - b.hours);
    if (sort === 'desc') return [...filtered].sort((a, b) => b.hours - a.hours);
    return filtered;
  }, [modules, query, track, sort, onlyFavorites, favorites]);

  return (
    <>
      <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto] md:items-end">
        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          Поиск по названию
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например, React"
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          Сортировка по часам
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOrder)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="none">Без сортировки</option>
            <option value="asc">По возрастанию</option>
            <option value="desc">По убыванию</option>
          </select>
        </label>

        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 select-none hover:bg-slate-50">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => setOnlyFavorites(e.target.checked)}
            className="h-4 w-4 accent-amber-500"
          />
          ★ Только избранное ({favorites.length})
        </label>

        <div className="flex flex-wrap gap-2 md:col-span-3">
          {TRACK_FILTERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrack(t)}
              aria-pressed={track === t}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                track === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-lg text-slate-500">
          Модули не найдены
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((m) => (
            <ModuleCard
              key={m.id}
              id={m.id}
              title={m.title}
              track={m.track}
              hours={m.hours}
              level={m.level}
              shortDesc={m.shortDesc}
              isFavorite={favorites.includes(m.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  );
}
