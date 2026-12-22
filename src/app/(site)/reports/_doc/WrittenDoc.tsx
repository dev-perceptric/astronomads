import { roman } from '@/lib/roman';
import type { WrittenReport } from '@/lib/reports/writer/format';
import s from './written.module.css';

/** A report written for one person (or one couple): the opening letter, the chapters and the practices. */
export default function WrittenDoc({ report, label, meta }: { report: WrittenReport; label: string; meta?: string }) {
  const [first, ...rest] = report.chapters;
  // The large first letter goes on the first full paragraph (a letter's "Dear Maya," is too short for it).
  const leadAt = first ? first.blocks.findIndex((b) => b.kind === 'p' && b.text.split(' ').length > 20) : -1;
  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">{label}</p>
        <h1 className={s.title}>{report.title}</h1>
        {meta && <p className={s.meta}>{meta}</p>}
      </header>
      {report.chapters.length > 2 && (
        <nav className={s.toc} aria-label="Chapters">
          <p className={s.tocLabel}>In this reading</p>
          <ol>
            {report.chapters.map((c, i) => (
              <li key={i}>
                <a href={`#ch-${i}`}>{c.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {[first, ...rest].filter(Boolean).map((c, i) => (
        <section key={i} id={`ch-${i}`} className={s.chapter}>
          <p className={s.kicker}>{roman(i + 1)}</p>
          {c.title && <h2 className={s.h2}>{c.title}</h2>}
          {c.blocks.map((b, j) =>
            b.kind === 'h3' ? (
              <h3 key={j} className={s.h3}>
                {b.text}
              </h3>
            ) : b.kind === 'list' ? (
              <ul key={j} className={s.practices}>
                {b.items.map((x, k) => (
                  <li key={k}>{x}</li>
                ))}
              </ul>
            ) : (
              <p key={j} className={i === 0 && j === leadAt ? `${s.p} ${s.lead}` : s.p}>
                {b.text}
              </p>
            ),
          )}
        </section>
      ))}
    </article>
  );
}
