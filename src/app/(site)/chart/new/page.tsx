import type { Metadata } from 'next';
import BirthForm from '@/components/BirthForm';
import ExampleWheel from '@/components/ExampleWheel';
import s from './new.module.css';

const title = 'Birth Chart Calculator';
const description = 'Draw your birth chart to the minute: every planet, house and aspect at the moment you were born, with Placidus houses checked against Swiss Ephemeris.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/chart/new' },
  openGraph: { title, description, url: '/chart/new' },
};

/** The birth chart form, on its own page, beside an example chart. */
export default function NewChartPage() {
  return (
    <section className="nm-section nm-marble" id="start">
      <p className="nm-label">Birth chart</p>
      <h1 className="nm-title">Draw your chart</h1>
      <div className={s.grid}>
        <div className={s.form}>
          <BirthForm />
        </div>
        <figure className={s.example}>
          <ExampleWheel />
          <figcaption className={s.caption}>Example: Nova, born 20 March 1996 at 06:40 in Lisbon</figcaption>
        </figure>
      </div>
    </section>
  );
}
