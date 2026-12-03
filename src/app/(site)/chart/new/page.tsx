import type { Metadata } from 'next';
import BirthForm from '@/components/BirthForm';
import ExampleWheel from '@/components/ExampleWheel';
import s from '../../home.module.css';

const title = 'Free Birth Chart Calculator';
const description = 'Draw your free birth chart to the minute: every planet, house and aspect at the moment you were born, with Placidus houses checked against Swiss Ephemeris.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/chart/new' },
  openGraph: { title, description, url: '/chart/new' },
};

/** The birth chart form, on its own page, beside an example chart. */
export default function NewChartPage() {
  return (
    <div className={s.root}>
      <section className={`${s.section} ${s.marble} ${s.light}`} id="start">
        <p className={s.label}>Free birth chart</p>
        <h1 className={s.sectionTitle}>Draw your chart</h1>
        <div className={s.startGrid}>
          <div className={s.formCol}>
            <BirthForm />
          </div>
          <figure className={s.exampleCol}>
            <div className={`${s.bracket} ${s.bracketMarble}`}>
              <ExampleWheel />
            </div>
            <figcaption className={s.caption}>Example: Nova, born 20 March 1996 at 06:40 in Lisbon</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
