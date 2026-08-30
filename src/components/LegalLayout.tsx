import Nav from './Nav';
import Footer from './Footer';

type Section = { id: string; label: string };

export default function LegalLayout({
  eyebrow,
  title,
  updatedAt,
  sections,
  children,
}: {
  eyebrow: string;
  title: string;
  updatedAt: string;
  sections: Section[];
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="bg-cream min-h-screen">
        <div className="max-w-5xl mx-auto px-6 pt-32 pb-24">
          <p className="eyebrow text-coral mb-3">{eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] mb-3 max-w-2xl">
            {title}
          </h1>
          <p className="text-muted text-sm mb-12">Última atualização: {updatedAt}</p>

          <div className="grid lg:grid-cols-[200px_1fr] gap-12">
            <aside className="hidden lg:block">
              <nav className="sticky top-28 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wide text-ink/40 mb-3">
                  Nesta página
                </p>
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-ink/60 hover:text-coral py-1 transition leading-snug"
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="max-w-2xl">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 mb-10">
      <h2 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-ink mb-4">
        {title}
      </h2>
      <div className="space-y-4 text-[15px] text-ink/70 leading-relaxed">{children}</div>
    </section>
  );
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2 marker:text-coral">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
