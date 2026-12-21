import type { Metadata } from 'next';
import { STUDENT } from '@/data/student';

export const metadata: Metadata = { title: 'О проекте — Каталог модулей' };

export default function AboutPage() {
  return (
    <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">О проекте</h1>
      <p className="mt-3 text-slate-700">
        «Каталог модулей» — учебное приложение на Next.js (App Router), TypeScript и Tailwind CSS.
        Оно показывает список модулей курса с направлением, количеством часов, уровнем сложности
        и кратким описанием. Данные хранятся в типизированном файле <code>src/data/modules.ts</code>.
      </p>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-slate-700">
        <dt className="font-semibold">ФИО:</dt>
        <dd>{STUDENT.fullName}</dd>
        <dt className="font-semibold">Группа:</dt>
        <dd>{STUDENT.group}</dd>
      </dl>
    </section>
  );
}
