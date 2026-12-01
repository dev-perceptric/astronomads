import type { ReactNode } from 'react';
import Stipple from '@/components/Stipple';
import s from '../tools/hub.module.css';

/** The dark hero at the top of the shop, services and support pages. */
export default function Hero({ label, title, lead, children }: { label: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className={`nm-section nm-void ${s.hero}`}>
      <Stipple kind="field" tone="astral" className={s.field} />
      <div className={`nm-bracket ${s.heroFrame}`}>
        <p className="nm-label">{label}</p>
        <h1 className={`${s.title} fade-up`}>{title}</h1>
        <p className={s.lead}>{lead}</p>
        {children}
      </div>
    </section>
  );
}
