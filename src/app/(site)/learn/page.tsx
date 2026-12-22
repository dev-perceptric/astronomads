import type { Metadata } from 'next';
import Link from 'next/link';
import Stipple from '@/components/Stipple';
import { POSTS, TOPICS, blogHref, countOf, findPosts, popular, readQuery, topicOf, type Post, type Query } from '@/lib/blog';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import BlogFilters from './BlogFilters';
import Cover from './_article/Cover';
import b from './blog.module.css';

/*
 * The blog: the lead story, then every article on the site as a list with covers, excerpts and pages.
 * Topic, sign, search and page number are all in the address (/learn?topic=signs&page=2).
 */
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const signName = (k?: string) => SIGN_FACTS.find((s) => s.key === k)?.name;
const count = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'article' : 'articles'}`;

function heading({ topic, sign, q }: Query) {
  const name = topicOf(topic)?.name;
  if (q) return `Results for “${q}”`;
  if (name && sign) return `${name}: ${signName(sign)}`;
  return name ?? (sign ? `Everything on ${signName(sign)}` : 'All articles');
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = readQuery(await searchParams);
  const topic = topicOf(q.topic);
  const front = !topic && !q.sign && !q.q;
  const page = q.page > 1 ? `, page ${q.page}` : '';
  const title = front ? `Astrology Blog: Signs, Placements, Aspects and Houses${page}` : `${heading(q)}${page} · Astrology Blog`;
  const description = topic && !q.sign && !q.q ? `${topic.line} ${count(countOf(topic.key))} from Astronomads.` : `${count(POSTS.length)} on astrology from Astronomads: the signs, your placements, aspects, houses and how two charts get along.`;
  const url = blogHref(q);
  return {
    title: { absolute: `${title} · Astronomads` },
    description,
    alternates: { canonical: url },
    // Searches and sign views repeat what the topic pages list, so search engines follow their links only.
    robots: q.q || q.sign ? { index: false, follow: true } : undefined,
    openGraph: { title, description, url, images: [{ url: '/og/zodiac-aquarius.png', width: 1200, height: 630 }] },
  };
}

function Meta({ post }: { post: Post }) {
  return (
    <span className={b.meta}>
      {topicOf(post.topic)!.name} <span aria-hidden="true">·</span> {post.minutes} minute read
    </span>
  );
}

function Pages({ q, page, pages }: { q: Query; page: number; pages: number }) {
  if (pages < 2) return null;
  const near = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages);
  const link = (n: number) => `${blogHref({ ...q, page: n })}#articles`;
  return (
    <nav className={b.pages} aria-label="Pages of articles">
      {page > 1 ? <Link href={link(page - 1)} rel="prev">Previous page</Link> : <span />}
      <ol>
        {near.map((n, i) => (
          <li key={n}>
            {i > 0 && n - near[i - 1] > 1 && <span className={b.gap}>…</span>}
            <Link href={link(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}>
              {n}
            </Link>
          </li>
        ))}
      </ol>
      {page < pages ? <Link href={link(page + 1)} rel="next">Next page</Link> : <span />}
    </nav>
  );
}

export default async function BlogPage({ searchParams }: Props) {
  const q = readQuery(await searchParams);
  const found = findPosts(q);
  const topic = topicOf(q.topic);
  const front = !topic && !q.sign && !q.q && found.page === 1;
  // The front page opens with its first article as the lead story, so the list starts at the second.
  const [lead, ...rest] = found.posts;
  const list = front ? rest : found.posts;
  const site = (process.env.SITE_URL || 'https://astronomads.com').replace(/\/$/, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The Astronomads blog',
    url: `${site}/learn`,
    publisher: { '@type': 'Organization', name: 'Astronomads', url: site },
    blogPost: found.posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, description: p.excerpt, url: `${site}${p.href}`, author: { '@type': 'Organization', name: 'Astronomads', url: site } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className={`nm-section nm-void ${b.hero}`}>
        <Stipple kind="field" tone="astral" className={b.field} />
        <header className={b.head}>
          <h1 className="fade-up">The blog</h1>
          <p>Signs, placements, houses and love, explained in plain words by Astronomads.</p>
        </header>
        {front && (
          <Link href={lead.href} className={b.lead}>
            <Cover art={lead.cover} seed={lead.href} className={b.leadCover} />
            <span className={b.leadText}>
              <Meta post={lead} />
              <span className={b.leadTitle}>{lead.title}</span>
              <span className={b.leadExcerpt}>{lead.excerpt}</span>
              <span className={b.more}>Read the article</span>
            </span>
          </Link>
        )}
      </section>

      <section className={`nm-section nm-marble ${b.body}`} id="articles">
        <BlogFilters topics={TOPICS.map((t) => ({ value: t.key, label: t.name }))} signs={SIGN_FACTS.map((s) => ({ value: s.key, label: s.name }))} topic={q.topic} sign={q.sign} q={q.q} />
        <div className={b.cols}>
          <div>
            <div className={b.listHead}>
              <h2>{heading(q)}</h2>
              <p role="status">
                {count(found.total)}
                {found.pages > 1 && `, page ${found.page} of ${found.pages}`}
              </p>
              {topic && !q.q && (
                <p className={b.topicLine}>
                  {topic.line}
                  {topic.hub && (
                    <>
                      {' '}
                      <Link href={topic.hub.href}>{topic.hub.text}</Link>
                    </>
                  )}
                </p>
              )}
            </div>
            {list.length ? (
              <ol className={b.list}>
                {list.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={b.post}>
                      <Cover art={p.cover} seed={p.href} />
                      <span className={b.postText}>
                        <Meta post={p} />
                        <span className={b.postTitle}>{p.title}</span>
                        <span className={b.excerpt}>{p.excerpt}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <div className={b.none}>
                <p>No articles match that yet. Try a planet with a sign or a house, like “Moon in Cancer”.</p>
                <Link href="/learn#articles" className="nm-btn nm-btn-primary">
                  See all articles
                </Link>
              </div>
            )}
            <Pages q={q} page={found.page} pages={found.pages} />
          </div>
          <aside className={b.side}>
            <h2>Popular reads</h2>
            <ol className={b.popular}>
              {popular().map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.title}</Link>
                </li>
              ))}
            </ol>
            <h2>Topics</h2>
            <ul className={b.topics}>
              {TOPICS.map((t) => (
                <li key={t.key}>
                  <Link href={`${blogHref({ topic: t.key })}#articles`} aria-current={t.key === q.topic ? 'true' : undefined}>
                    {t.name} <span>{countOf(t.key).toLocaleString('en-US')}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
