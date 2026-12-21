import ModulesCatalog from '@/components/ModulesCatalog';
import { COURSE_MODULES } from '@/data/modules';

export default function HomePage() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">Учебные модули</h1>
      <p className="mt-1 text-slate-600">Всего модулей: {COURSE_MODULES.length}</p>
      <ModulesCatalog modules={COURSE_MODULES} />
    </section>
  );
}
