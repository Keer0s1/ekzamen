import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDENT } from '@/data/student';
import './globals.css';

export const metadata: Metadata = {
  title: 'Каталог модулей',
  description: 'Каталог учебных модулей на Next.js, TypeScript и Tailwind CSS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-xl font-bold text-indigo-700">
              Каталог модулей
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              <Link href="/" className="text-slate-600 hover:text-indigo-700">
                Главная
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-indigo-700">
                О проекте
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

        <footer className="sticky bottom-0 z-10 border-t border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-sm text-slate-600 sm:flex-row sm:justify-between">
            <span>
              {STUDENT.fullName}, {STUDENT.group}
            </span>
            <span>© 2026 Каталог модулей</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
