import Link from 'next/link';
import { TableOfContents } from '@/components/TableOfContents';
import { FAQ } from '@/components/FAQ';
import { CTABox } from '@/components/CTABox';
import type { Post } from '@/lib/types';

const labels = {
  en: { updated: 'Updated', jump: 'Jump to', quick: 'Quick answer', next: 'Next steps', contents: 'On this page' },
  fr: { updated: 'Mis à jour le', jump: 'Accès rapide', quick: 'En bref', next: 'À lire aussi', contents: 'Sur cette page' },
  de: { updated: 'Aktualisiert am', jump: 'Direkt zu', quick: 'Kurz erklärt', next: 'Weiterführende Links', contents: 'Auf dieser Seite' },
  es: { updated: 'Actualizado el', jump: 'Ir a', quick: 'En resumen', next: 'Sigue leyendo', contents: 'En esta página' },
};

export function ArticleLayout({ post }: { post: Post }) {
  const lang = post.lang ?? 'en';
  const t = labels[lang as keyof typeof labels] ?? labels.en;
  const updatedDate = post.updatedAt && new Intl.DateTimeFormat(lang, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(post.updatedAt));

  return (
    <article className="article stack">
      <header>
        <h1>{post.title}</h1>
        <p className="lede">{post.description}</p>
        {updatedDate ? (
          <p className="muted">{t.updated} <time dateTime={post.updatedAt}>{updatedDate}</time></p>
        ) : null}

        {post.jumpLinks?.length ? (
          <div className="card">
            <strong>{t.jump}</strong>
            <ul className="list">
              {post.jumpLinks.map((j) => (
                <li key={j.href}>
                  <a href={j.href}>{j.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      <div className="grid">
        <div className="stack">
          {/* Quick answer block: visible fast */}
          {post.quickAnswer?.length ? (
            <section className="card" aria-label={t.quick}>
              <strong>{t.quick}</strong>
              <ul className="list">
                {post.quickAnswer.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* MDX content */}
          <div className="stack">{post.content}</div>

          {/* CTA */}
          {post.cta ? (
            <CTABox title={post.cta.title} body={post.cta.body} buttonLabel={post.cta.buttonLabel} buttonHref={post.cta.buttonHref} />
          ) : null}

          <hr className="hr" />

          {/* FAQ */}
          {post.faq?.length ? <FAQ items={post.faq} /> : null}

          {/* Next steps */}
          {post.internalLinks?.length ? (
            <section className="card">
              <h2 id="next-steps">{t.next}</h2>
              <ul className="list">
                {post.internalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.anchor}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="toc" aria-label={t.contents}>
          <div className="card">
            <strong>{t.contents}</strong>
            <TableOfContents headings={post.headings} />
          </div>
        </aside>
      </div>
    </article>
  );
}
